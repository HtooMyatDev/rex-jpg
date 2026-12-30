import fsp from 'node:fs/promises'
import path from 'node:path'
import dotenv from 'dotenv'
import sharp from 'sharp'
import {
    ListObjectsV2Command,
    PutObjectCommand,
    S3Client,
} from '@aws-sdk/client-s3'
import { resolveR2Endpoint } from '../api/_r2Gallery.js'

dotenv.config({ path: '.env.local' })
dotenv.config()

const ROOT = process.cwd()
const PHOTOS_DIR = path.join(ROOT, 'src', 'assets', 'photos')
const PROFILE_SOURCES = [
    path.join(ROOT, 'src', 'assets', 'profile', 'myPhoto.webp'),
    path.join(ROOT, 'src', 'assets', 'profile', 'myPhoto.jpg'),
]
const OG_SOURCES = [
    path.join(ROOT, 'src', 'assets', 'profile', 'Date3.webp'),
    path.join(ROOT, 'src', 'assets', 'profile', 'Date3.jpg'),
    path.join(ROOT, 'public', 'Date3.jpg'),
]
const PUBLIC_OG_PATH = path.join(ROOT, 'public', 'og-cover.jpg')

const IMAGE_EXT_RE = /\.(jpe?g|png|webp|avif|gif)$/i
const UPLOAD_CONCURRENCY = 6
const isForce = process.argv.includes('--force')

const formatMB = (bytes) => `${(bytes / (1024 * 1024)).toFixed(2)} MB`

async function exists(filePath) {
    try {
        await fsp.access(filePath)
        return true
    } catch {
        return false
    }
}

async function listImagesRecursive(dir) {
    const results = []
    const entries = await fsp.readdir(dir, { withFileTypes: true })
    for (const entry of entries) {
        if (entry.name.startsWith('.')) continue
        const fullPath = path.join(dir, entry.name)
        if (entry.isDirectory()) {
            if (entry.name.startsWith('_')) continue
            results.push(...(await listImagesRecursive(fullPath)))
        } else if (entry.isFile() && IMAGE_EXT_RE.test(entry.name)) {
            results.push(fullPath)
        }
    }
    return results
}

async function listExistingR2Keys(s3, bucket) {
    const keys = new Set()
    let continuationToken

    do {
        const res = await s3.send(
            new ListObjectsV2Command({
                Bucket: bucket,
                ContinuationToken: continuationToken,
            }),
        )
        for (const obj of res.Contents ?? []) {
            if (obj.Key) keys.add(obj.Key)
        }
        continuationToken = res.IsTruncated ? res.NextContinuationToken : undefined
    } while (continuationToken)

    return keys
}

async function runWithConcurrency(tasks, concurrency) {
    let cursor = 0
    let uploaded = 0
    let skipped = 0

    async function worker() {
        while (cursor < tasks.length) {
            const idx = cursor
            cursor += 1
            const didUpload = await tasks[idx]()
            if (didUpload) uploaded += 1
            else skipped += 1
        }
    }

    await Promise.all(
        Array.from({ length: Math.min(concurrency, tasks.length) }, () => worker()),
    )
    return { uploaded, skipped }
}

async function main() {
    const requiredEnv = [
        'R2_ACCOUNT_ID',
        'R2_ACCESS_KEY_ID',
        'R2_SECRET_ACCESS_KEY',
        'R2_BUCKET_NAME',
    ]
    const missingEnv = requiredEnv.filter((name) => !process.env[name]?.trim())
    if (missingEnv.length > 0) {
        console.error('\nMissing required Cloudflare R2 environment variables:')
        for (const name of missingEnv) {
            console.error(`  - ${name}`)
        }
        console.error('\nAdd them to `.env` or `.env.local` (see `.env.example`).\n')
        process.exit(1)
    }

    const bucket = process.env.R2_BUCKET_NAME.trim()
    const s3 = new S3Client({
        region: 'auto',
        endpoint: resolveR2Endpoint(process.env.R2_ACCOUNT_ID),
        credentials: {
            accessKeyId: process.env.R2_ACCESS_KEY_ID.trim(),
            secretAccessKey: process.env.R2_SECRET_ACCESS_KEY.trim(),
        },
    })

    console.log(`\nChecking existing objects in R2 bucket "${bucket}"...`)
    const existingKeys = isForce ? new Set() : await listExistingR2Keys(s3, bucket)
    console.log(
        isForce
            ? 'Force mode enabled: re-uploading all objects.'
            : `Found ${existingKeys.size} existing objects in bucket.`,
    )

    const stats = {
        folders: 0,
        photos: 0,
        albumJsons: 0,
        originalBytes: 0,
        uploadedBytes: 0,
    }

    const uploadItems = []

    if (await exists(PHOTOS_DIR)) {
        const dirEntries = await fsp.readdir(PHOTOS_DIR, { withFileTypes: true })
        for (const entry of dirEntries) {
            if (!entry.isDirectory()) continue
            const folderName = entry.name
            if (folderName.startsWith('_') || folderName.startsWith('.')) continue

            stats.folders += 1
            const folderPath = path.join(PHOTOS_DIR, folderName)

            const albumJsonPath = path.join(folderPath, 'album.json')
            if (await exists(albumJsonPath)) {
                stats.albumJsons += 1
                uploadItems.push({
                    kind: 'json',
                    key: `${folderName}/album.json`,
                    srcPath: albumJsonPath,
                })
            }

            const imagePaths = await listImagesRecursive(folderPath)
            for (const imagePath of imagePaths) {
                const filename = path.basename(imagePath)
                const baseWithoutExt = filename.replace(/\.[^.]+$/, '')
                stats.photos += 1
                uploadItems.push({
                    kind: 'photo',
                    key: `${folderName}/${baseWithoutExt}.webp`,
                    srcPath: imagePath,
                })
            }
        }
    }

    for (const candidate of PROFILE_SOURCES) {
        if (await exists(candidate)) {
            uploadItems.push({
                kind: 'profile',
                key: 'profile/myPhoto.webp',
                srcPath: candidate,
            })
            break
        }
    }

    for (const candidate of OG_SOURCES) {
        if (await exists(candidate)) {
            uploadItems.push({
                kind: 'og',
                key: 'og/cover.jpg',
                srcPath: candidate,
            })
            break
        }
    }

    const tasks = uploadItems.map((item) => async () => {
        const srcBuf = await fsp.readFile(item.srcPath)
        stats.originalBytes += srcBuf.length

        if (!isForce && existingKeys.has(item.key)) {
            return false
        }

        let body
        let contentType
        let cacheControl

        if (item.kind === 'json') {
            body = srcBuf
            contentType = 'application/json; charset=utf-8'
            cacheControl = 'public, max-age=60'
        } else if (item.kind === 'photo') {
            body = await sharp(srcBuf)
                .rotate()
                .resize({
                    width: 2000,
                    height: 2000,
                    fit: 'inside',
                    withoutEnlargement: true,
                })
                .webp({ quality: 84, effort: 4 })
                .toBuffer()
            contentType = 'image/webp'
            cacheControl = 'public, max-age=31536000, immutable'
        } else if (item.kind === 'profile') {
            body = await sharp(srcBuf)
                .rotate()
                .resize({
                    width: 1200,
                    height: 1200,
                    fit: 'inside',
                    withoutEnlargement: true,
                })
                .webp({ quality: 84, effort: 4 })
                .toBuffer()
            contentType = 'image/webp'
            cacheControl = 'public, max-age=31536000, immutable'
        } else {
            body = await sharp(srcBuf)
                .rotate()
                .resize({
                    width: 1200,
                    height: 1200,
                    fit: 'inside',
                    withoutEnlargement: true,
                })
                .jpeg({ quality: 82, mozjpeg: true })
                .toBuffer()
            contentType = 'image/jpeg'
            cacheControl = 'public, max-age=31536000, immutable'
            await fsp.mkdir(path.dirname(PUBLIC_OG_PATH), { recursive: true })
            await fsp.writeFile(PUBLIC_OG_PATH, body)
        }

        stats.uploadedBytes += body.length
        await s3.send(
            new PutObjectCommand({
                Bucket: bucket,
                Key: item.key,
                Body: body,
                ContentType: contentType,
                CacheControl: cacheControl,
            }),
        )
        return true
    })

    const { uploaded, skipped } = await runWithConcurrency(
        tasks,
        UPLOAD_CONCURRENCY,
    )

    const savingsPct =
        stats.originalBytes > 0 && uploaded > 0
            ? ((1 - stats.uploadedBytes / stats.originalBytes) * 100).toFixed(1)
            : '0.0'

    console.log('\n── R2 Seed Upload Summary ──────────────────────────────────')
    console.log(`Bucket            : ${bucket}`)
    console.log(`Folders scanned   : ${stats.folders}`)
    console.log(`Photos scanned    : ${stats.photos}`)
    console.log(`album.json files  : ${stats.albumJsons}`)
    console.log(`Uploaded          : ${uploaded}`)
    console.log(`Skipped           : ${skipped} (already in bucket)`)
    console.log(`Source total      : ${formatMB(stats.originalBytes)}`)
    console.log(`Uploaded total    : ${formatMB(stats.uploadedBytes)}${uploaded > 0 ? ` (-${savingsPct}%)` : ''}`)
    console.log('')
}

main().catch((err) => {
    console.error('\nupload:r2 failed:', err)
    process.exit(1)
})
