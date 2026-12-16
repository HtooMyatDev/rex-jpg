export interface ExifInfo {
    camera: string
    lens: string
    focal: string
    aperture: string
    iso: string
    shutter: string
}

export interface AlbumCarouselMeta {
    order?: number
    color?: string
    label?: string
}

export interface AlbumPhotoMeta {
    label?: string
    story?: string
    camera?: string
    lens?: string
    focal?: string
    aperture?: string
    iso?: string
    shutter?: string
    order?: number
    carousel?: AlbumCarouselMeta
}

export interface AlbumMeta {
    title?: string
    description?: string
    cover?: string
    order?: number
    photos?: Record<string, AlbumPhotoMeta>
}

export interface PhotoItem {
    id: string
    image: string
    folder: string
    folderSlug: string
    label: string
    story: string
    exif: ExifInfo
    filename: string
}

export interface PhotoFolder {
    name: string
    slug: string
    description?: string
    coverImage: string
    photos: PhotoItem[]
}

export interface CarouselItem {
    id: string
    number: string
    color: string
    image: string
    category: string
    label: string
}

const DEFAULT_EXIF: ExifInfo = {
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

const localPhotoModules = import.meta.glob<string>(
    '../assets/photos/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}',
    { eager: true, import: 'default' }
)

const albumMetaModules = import.meta.glob<AlbumMeta>(
    '../assets/photos/**/album.json',
    { eager: true, import: 'default' }
)

const slugify = (value: string): string =>
    value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'untitled'

const parseFilename = (filename: string): { order: number | null; cleanBase: string } => {
    const base = filename.replace(/\.[^.]+$/, '')
    const match = base.match(/^(\d+)[-_.\s]+(.+)$/)
    if (match) {
        return { order: Number(match[1]), cleanBase: match[2] }
    }
    return { order: null, cleanBase: base }
}

const formatLabel = (raw: string): string => {
    const spaced = raw.replace(/[-_]+/g, ' ').trim()
    if (!spaced) return 'Untitled'
    if (spaced === spaced.toLowerCase()) {
        return spaced.replace(/\b\w/g, (char) => char.toUpperCase())
    }
    return spaced
}

const getMetaByFolderDir = (): Map<string, AlbumMeta> => {
    const map = new Map<string, AlbumMeta>()
    for (const [path, meta] of Object.entries(albumMetaModules)) {
        const rel = path.replace('../assets/photos/', '')
        const parts = rel.split('/')
        if (parts.length === 2 && parts[1] === 'album.json') {
            map.set(parts[0], meta)
        }
    }
    return map
}

const findPhotoMeta = (
    albumMeta: AlbumMeta | undefined,
    filename: string,
    cleanBase: string
): AlbumPhotoMeta | undefined => {
    if (!albumMeta?.photos) return undefined
    const baseWithoutExt = filename.replace(/\.[^.]+$/, '')
    return (
        albumMeta.photos[filename] ??
        albumMeta.photos[baseWithoutExt] ??
        albumMeta.photos[cleanBase]
    )
}

const buildExif = (partial?: Partial<ExifInfo>): ExifInfo => ({
    camera: partial?.camera ?? DEFAULT_EXIF.camera,
    lens: partial?.lens ?? DEFAULT_EXIF.lens,
    focal: partial?.focal ?? DEFAULT_EXIF.focal,
    aperture: partial?.aperture ?? DEFAULT_EXIF.aperture,
    iso: partial?.iso ?? DEFAULT_EXIF.iso,
    shutter: partial?.shutter ?? DEFAULT_EXIF.shutter,
})

interface FolderBucket {
    dirName: string
    name: string
    slug: string
    order: number
    description?: string
    coverTarget?: string
    entries: Array<{
        item: PhotoItem
        sortOrder: number
        carousel?: AlbumCarouselMeta
    }>
}

const buildGallery = (): {
    folders: PhotoFolder[]
    allItems: PhotoItem[]
    carousel: CarouselItem[]
} => {
    const metaMap = getMetaByFolderDir()
    const buckets = new Map<string, FolderBucket>()
    const seenIds = new Set<string>()

    const getOrCreateBucket = (rawFolderDir: string): FolderBucket => {
        const meta = metaMap.get(rawFolderDir)
        const folderName = meta?.title ?? formatLabel(rawFolderDir)
        const slug = slugify(folderName)
        const existing = buckets.get(slug)
        if (existing) return existing

        const bucket: FolderBucket = {
            dirName: rawFolderDir,
            name: folderName,
            slug,
            order: meta?.order ?? Number.MAX_SAFE_INTEGER,
            description: meta?.description,
            coverTarget: meta?.cover,
            entries: [],
        }
        buckets.set(slug, bucket)
        return bucket
    }

    for (const [path, imageUrl] of Object.entries(localPhotoModules)) {
        const rel = path.replace('../assets/photos/', '')
        const parts = rel.split('/')
        const rawFolderDir = parts.length >= 2 ? parts[0] : 'General'

        // Skip hidden or helper directories (e.g. _unused, .git)
        if (rawFolderDir.startsWith('_') || rawFolderDir.startsWith('.')) {
            continue
        }

        const filename = parts[parts.length - 1]
        const baseWithoutExt = filename.replace(/\.[^.]+$/, '')
        const { order, cleanBase } = parseFilename(filename)
        const bucket = getOrCreateBucket(rawFolderDir)
        const albumMeta = metaMap.get(rawFolderDir)
        const photoMeta = findPhotoMeta(albumMeta, filename, cleanBase)

        const baseId = `${bucket.slug}--${slugify(baseWithoutExt)}`
        let uniqueId = baseId
        let suffix = 2
        while (seenIds.has(uniqueId)) {
            uniqueId = `${baseId}-${suffix}`
            suffix += 1
        }
        seenIds.add(uniqueId)

        bucket.entries.push({
            sortOrder: photoMeta?.order ?? order ?? Number.MAX_SAFE_INTEGER,
            carousel: photoMeta?.carousel,
            item: {
                id: uniqueId,
                image: imageUrl,
                folder: bucket.name,
                folderSlug: bucket.slug,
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

    const folders: PhotoFolder[] = []
    const allItems: PhotoItem[] = []
    const featuredEntries: Array<{ item: PhotoItem; order: number; meta: AlbumCarouselMeta }> = []

    for (const bucket of sortedBuckets) {
        bucket.entries.sort((a, b) => {
            if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder
            return a.item.filename.localeCompare(b.item.filename)
        })

        const photos = bucket.entries.map((entry) => entry.item)
        if (photos.length === 0) continue

        for (const entry of bucket.entries) {
            if (entry.carousel) {
                featuredEntries.push({
                    item: entry.item,
                    order: entry.carousel.order ?? Number.MAX_SAFE_INTEGER,
                    meta: entry.carousel,
                })
            }
        }

        let coverImage = photos[0].image
        if (bucket.coverTarget) {
            const target = bucket.coverTarget.toLowerCase()
            const matched = photos.find(
                (p) =>
                    p.filename.toLowerCase() === target ||
                    p.filename.replace(/\.[^.]+$/, '').toLowerCase() === target
            )
            if (matched) coverImage = matched.image
        }

        folders.push({
            name: bucket.name,
            slug: bucket.slug,
            description: bucket.description,
            coverImage,
            photos,
        })

        allItems.push(...photos)
    }

    featuredEntries.sort((a, b) => a.order - b.order)

    const TARGET_CAROUSEL_COUNT = 10
    const seenCarouselIds = new Set<string>()
    const carouselSource: CarouselItem[] = []

    for (const [idx, entry] of featuredEntries.entries()) {
        seenCarouselIds.add(entry.item.id)
        carouselSource.push({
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
    while (carouselSource.length < TARGET_CAROUSEL_COUNT && folders.length > 0) {
        let addedInRound = false
        for (const folder of folders) {
            const candidate = folder.photos[round]
            if (!candidate || seenCarouselIds.has(candidate.id)) continue
            seenCarouselIds.add(candidate.id)
            const idx = carouselSource.length
            carouselSource.push({
                id: candidate.id,
                number: String(idx + 1).padStart(2, '0'),
                color: DEFAULT_CAROUSEL_COLORS[idx % DEFAULT_CAROUSEL_COLORS.length],
                image: candidate.image,
                category: candidate.folder,
                label: candidate.label,
            })
            addedInRound = true
            if (carouselSource.length >= TARGET_CAROUSEL_COUNT) break
        }
        if (!addedInRound) break
        round += 1
    }

    return { folders, allItems, carousel: carouselSource }
}

const { folders, allItems, carousel } = buildGallery()

export const photoFolders: PhotoFolder[] = folders
export const galleryItems: PhotoItem[] = allItems
export const carouselItems: CarouselItem[] = carousel

export const getFolderBySlug = (slug: string): PhotoFolder | undefined =>
    photoFolders.find((folder) => folder.slug === slug)

export const getPhotoById = (id: string): PhotoItem | undefined =>
    galleryItems.find((photo) => photo.id === id)
