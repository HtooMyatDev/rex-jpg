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
    thumbnail: string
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

export interface PhotosPayload {
    folders: PhotoFolder[]
    allItems: PhotoItem[]
    carousel: CarouselItem[]
    profileImageUrl: string
    ogImageUrl: string
    updatedAt: string
}

let cachedPromise: Promise<PhotosPayload> | null = null

export function fetchPhotos(forceRefresh = false): Promise<PhotosPayload> {
    if (!forceRefresh && cachedPromise) {
        return cachedPromise
    }

    const url = forceRefresh ? '/api/photos?refresh=1' : '/api/photos'
    const promise = fetch(url)
        .then(async (res) => {
            if (!res.ok) {
                let message = `Failed to load photos (${res.status})`
                try {
                    const body = (await res.json()) as { error?: string }
                    if (body?.error) message = body.error
                } catch {
                    // ignore non-JSON error body
                }
                throw new Error(message)
            }
            return (await res.json()) as PhotosPayload
        })
        .catch((err) => {
            if (cachedPromise === promise) {
                cachedPromise = null
            }
            throw err
        })

    cachedPromise = promise
    return promise
}
