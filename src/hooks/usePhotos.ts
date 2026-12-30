import { createContext, useContext } from 'react'
import type { CarouselItem, PhotoFolder, PhotoItem } from '../lib/photos'

export interface PhotosContextValue {
    photoFolders: PhotoFolder[]
    galleryItems: PhotoItem[]
    carouselItems: CarouselItem[]
    profileImageUrl: string
    ogImageUrl: string
    loading: boolean
    error: string | null
    getFolderBySlug: (slug: string) => PhotoFolder | undefined
    getPhotoById: (id: string) => PhotoItem | undefined
    refresh: () => Promise<void>
}

export const PhotosContext = createContext<PhotosContextValue | null>(null)

export const usePhotos = (): PhotosContextValue => {
    const ctx = useContext(PhotosContext)
    if (!ctx) {
        throw new Error('usePhotos must be used within a PhotosProvider')
    }
    return ctx
}
