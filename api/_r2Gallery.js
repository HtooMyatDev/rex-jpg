import {
    GetObjectCommand,
    ListObjectsV2Command,
    S3Client,
} from '@aws-sdk/client-s3'

const IMAGE_EXT_RE = /\.(jpe?g|png|webp|avif|gif)$/i
const TARGET_CAROUSEL_COUNT = 10

const DEFAULT_EXIF = {
    camera: 'Sony Zve-10',
    lens: 'Sony 16-50mm kitlens',
    focal: '35mm',
    aperture: 'Unknown',
    iso: 'Unknown',
    shutter: 'Unknown',
}

const DEFAULT_STORY =
    'A captured moment in time, preserving the interplay of light, shadow, and emotion.'

const DEFAULT_CAROUSEL_COLORS = ['#ff0088', '#dd00ee', '#9911ff', '#0d63f8']

export function resolveR2Endpoint(rawAccountId) {
    const trimmed = String(rawAccountId ?? '').trim()
    if (/^https?:\/\//i.test(trimmed)) {
        return new URL(trimmed).origin
    }
    return `https://${trimmed}.r2.cloudflarestorage.com`
}

const slugify = (value) =>
    value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'untitled'

const stripExtension = (filename) => filename.replace(/\.[^.]+$/, '')

const parseFilename = (filename) => {
    const base = stripExtension(filename)
    const match = base.match(/^(\d+)[-_.\s]+(.+)$/)
    if (match) {
        return { order: Number(match[1]), cleanBase: match[2] }
    }
    return { order: null, cleanBase: base }
}

const formatLabel = (raw) => {
    const spaced = raw.replace(/[-_]+/g, ' ').trim()
    if (!spaced) return 'Untitled'
    if (spaced === spaced.toLowerCase()) {
        return spaced.replace(/\b\w/g, (char) => char.toUpperCase())
    }
    return spaced
}

const findPhotoMeta = (albumMeta, filename, cleanBase) => {
    const photosMeta = albumMeta?.photos
    if (!photosMeta || typeof photosMeta !== 'object') return undefined

    const baseWithoutExt = stripExtension(filename)
    const direct =
        photosMeta[filename] ??
        photosMeta[baseWithoutExt] ??
        photosMeta[cleanBase]
    if (direct) return direct

    const targetLower = baseWithoutExt.toLowerCase()
    for (const [key, value] of Object.entries(photosMeta)) {
        if (stripExtension(key).toLowerCase() === targetLower) {
            return value
        }
    }
    return undefined
}

const buildExif = (partial) => ({
    camera: partial?.camera ?? DEFAULT_EXIF.camera,
    lens: partial?.lens ?? DEFAULT_EXIF.lens,
    focal: partial?.focal ?? DEFAULT_EXIF.focal,
    aperture: partial?.aperture ?? DEFAULT_EXIF.aperture,
    iso: partial?.iso ?? DEFAULT_EXIF.iso,
    shutter: partial?.shutter ?? DEFAULT_EXIF.shutter,
})

const encodeR2Key = (key) => key.split('/').map(encodeURIComponent).join('/')

async function listAllKeys(s3, bucket) {
    const keys = []
    let continuationToken

    do {
        const res = await s3.send(
            new ListObjectsV2Command({
                Bucket: bucket,
                ContinuationToken: continuationToken,
            }),
        )
        for (const obj of res.Contents ?? []) {
            if (obj.Key) keys.push(obj.Key)
        }
        continuationToken = res.IsTruncated ? res.NextContinuationToken : undefined
    } while (continuationToken)

    return keys
}

async function fetchAlbumMetaMap(s3, bucket, albumJsonKeys) {
    const metaMap = new Map()
    await Promise.all(
        albumJsonKeys.map(async (key) => {
            const parts = key.split('/')
            if (parts.length !== 2 || parts[1].toLowerCase() !== 'album.json') {
                return
            }
            const folderDir = parts[0]
            try {
                const res = await s3.send(
                    new GetObjectCommand({ Bucket: bucket, Key: key }),
                )
                const raw = await res.Body?.transformToString()
                if (!raw) return
                const parsed = JSON.parse(raw)
                if (parsed && typeof parsed === 'object') {
                    metaMap.set(folderDir, parsed)
                }
            } catch {
                // Skip invalid or unreadable album.json without breaking the gallery
            }
        }),
    )
    return metaMap
}

export async function getGalleryPayload(env = process.env) {
    const missing = []
    if (!env.R2_ACCOUNT_ID?.trim()) missing.push('R2_ACCOUNT_ID')
    if (!env.R2_ACCESS_KEY_ID?.trim()) missing.push('R2_ACCESS_KEY_ID')
    if (!env.R2_SECRET_ACCESS_KEY?.trim()) missing.push('R2_SECRET_ACCESS_KEY')
    if (!env.R2_BUCKET_NAME?.trim()) missing.push('R2_BUCKET_NAME')

    const rawPublicUrl = (env.R2_PUBLIC_URL || env.VITE_R2_PUBLIC_URL || '')
        .trim()
        .replace(/\/+$/, '')
    if (!rawPublicUrl) missing.push('VITE_R2_PUBLIC_URL')

    if (missing.length > 0) {
        throw new Error(
            `Missing required Cloudflare R2 environment variables: ${missing.join(', ')}`,
        )
    }

    const bucket = env.R2_BUCKET_NAME.trim()
    const s3 = new S3Client({
        region: 'auto',
        endpoint: resolveR2Endpoint(env.R2_ACCOUNT_ID),
        credentials: {
            accessKeyId: env.R2_ACCESS_KEY_ID.trim(),
            secretAccessKey: env.R2_SECRET_ACCESS_KEY.trim(),
        },
    })

    const allKeys = await listAllKeys(s3, bucket)
    const albumJsonKeys = []
    const profileKeys = []
    const ogKeys = []
    const galleryKeys = []

    for (const key of allKeys) {
        if (!key || key.endsWith('/')) continue
        const parts = key.split('/')
        if (parts.some((segment) => segment.startsWith('_') || segment.startsWith('.'))) {
            continue
        }

        const top = parts[0].toLowerCase()
        const filename = parts[parts.length - 1]

        if (parts.length === 2 && filename.toLowerCase() === 'album.json') {
            if (top !== 'profile' && top !== 'og') {
                albumJsonKeys.push(key)
            }
            continue
        }

        if (!IMAGE_EXT_RE.test(filename)) continue

        if (top === 'profile') {
            profileKeys.push(key)
        } else if (top === 'og') {
            ogKeys.push(key)
        } else {
            galleryKeys.push(key)
        }
    }

    profileKeys.sort((a, b) => a.localeCompare(b))
    ogKeys.sort((a, b) => a.localeCompare(b))
    galleryKeys.sort((a, b) => a.localeCompare(b))

    const toUrl = (key) => `${rawPublicUrl}/${encodeR2Key(key)}`
    const profileImageUrl = profileKeys.length > 0 ? toUrl(profileKeys[0]) : ''
    const ogImageUrl = ogKeys.length > 0 ? toUrl(ogKeys[0]) : '/og-cover.jpg'

    const metaMap = await fetchAlbumMetaMap(s3, bucket, albumJsonKeys)
    const buckets = new Map()
    const seenIds = new Set()

    const getOrCreateBucket = (rawFolderDir) => {
        const meta = metaMap.get(rawFolderDir)
        const folderName = meta?.title ?? formatLabel(rawFolderDir)
        const slug = slugify(folderName)
        const existing = buckets.get(slug)
        if (existing) return existing

        const bucketRecord = {
            name: folderName,
            slug,
            order: meta?.order ?? Number.MAX_SAFE_INTEGER,
            description: meta?.description,
            coverTarget: meta?.cover,
            entries: [],
        }
        buckets.set(slug, bucketRecord)
        return bucketRecord
    }

    for (const key of galleryKeys) {
        const parts = key.split('/')
        const rawFolderDir = parts.length >= 2 ? parts[0] : 'General'
        const filename = parts[parts.length - 1]
        const baseWithoutExt = stripExtension(filename)
        const { order, cleanBase } = parseFilename(filename)
        const folderBucket = getOrCreateBucket(rawFolderDir)
        const albumMeta = metaMap.get(rawFolderDir)
        const photoMeta = findPhotoMeta(albumMeta, filename, cleanBase)

        const baseId = `${folderBucket.slug}--${slugify(baseWithoutExt)}`
        let uniqueId = baseId
        let suffix = 2
        while (seenIds.has(uniqueId)) {
            uniqueId = `${baseId}-${suffix}`
            suffix += 1
        }
        seenIds.add(uniqueId)

        const imageUrl = toUrl(key)
        folderBucket.entries.push({
            sortOrder: photoMeta?.order ?? order ?? Number.MAX_SAFE_INTEGER,
            carousel: photoMeta?.carousel,
            item: {
                id: uniqueId,
                image: imageUrl,
                thumbnail: imageUrl,
                folder: folderBucket.name,
                folderSlug: folderBucket.slug,
                label: photoMeta?.label ?? formatLabel(cleanBase),
                story: photoMeta?.story ?? DEFAULT_STORY,
                exif: buildExif(photoMeta),
                filename,
            },
        })
    }

    const sortedBuckets = Array.from(buckets.values()).sort((a, b) => {
        if (a.order !== b.order) return a.order - b.order
        return a.name.localeCompare(b.name)
    })

    const folders = []
    const allItems = []
    const featuredEntries = []

    for (const folderBucket of sortedBuckets) {
        folderBucket.entries.sort((a, b) => {
            if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder
            return a.item.filename.localeCompare(b.item.filename)
        })

        const photos = folderBucket.entries.map((entry) => entry.item)
        if (photos.length === 0) continue

        for (const entry of folderBucket.entries) {
            if (entry.carousel) {
                featuredEntries.push({
                    item: entry.item,
                    order: entry.carousel.order ?? Number.MAX_SAFE_INTEGER,
                    meta: entry.carousel,
                })
            }
        }

        let coverImage = photos[0].image
        if (folderBucket.coverTarget) {
            const target = folderBucket.coverTarget.toLowerCase()
            const targetBase = stripExtension(target)
            const matched = photos.find((p) => {
                const lowerName = p.filename.toLowerCase()
                return (
                    lowerName === target ||
                    stripExtension(lowerName) === targetBase
                )
            })
            if (matched) coverImage = matched.image
        }

        const folderObj = {
            name: folderBucket.name,
            slug: folderBucket.slug,
            coverImage,
            photos,
        }
        if (folderBucket.description) {
            folderObj.description = folderBucket.description
        }

        folders.push(folderObj)
        allItems.push(...photos)
    }

    featuredEntries.sort((a, b) => a.order - b.order)

    const seenCarouselIds = new Set()
    const carousel = []

    for (const [idx, entry] of featuredEntries.entries()) {
        seenCarouselIds.add(entry.item.id)
        carousel.push({
            id: entry.item.id,
            number: String(idx + 1).padStart(2, '0'),
            color:
                entry.meta.color ??
                DEFAULT_CAROUSEL_COLORS[idx % DEFAULT_CAROUSEL_COLORS.length],
            image: entry.item.image,
            category: entry.item.folder,
            label: entry.item.label,
        })
    }

    // Round-robin fill across folders so the curved WebGL arc spans diverse albums
    let round = 0
    while (carousel.length < TARGET_CAROUSEL_COUNT && folders.length > 0) {
        let addedInRound = false
        for (const folder of folders) {
            const candidate = folder.photos[round]
            if (!candidate || seenCarouselIds.has(candidate.id)) continue
            seenCarouselIds.add(candidate.id)
            const idx = carousel.length
            carousel.push({
                id: candidate.id,
                number: String(idx + 1).padStart(2, '0'),
                color: DEFAULT_CAROUSEL_COLORS[idx % DEFAULT_CAROUSEL_COLORS.length],
                image: candidate.image,
                category: candidate.folder,
                label: candidate.label,
            })
            addedInRound = true
            if (carousel.length >= TARGET_CAROUSEL_COUNT) break
        }
        if (!addedInRound) break
        round += 1
    }

    return {
        folders,
        allItems,
        carousel,
        profileImageUrl,
        ogImageUrl,
        updatedAt: new Date().toISOString(),
    }
}
