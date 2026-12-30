import {
    useCallback,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react'
import { fetchPhotos, type PhotosPayload } from '../lib/photos'
import { PhotosContext, type PhotosContextValue } from '../hooks/usePhotos'

const EMPTY_PAYLOAD: PhotosPayload = {
    folders: [],
    allItems: [],
    carousel: [],
    profileImageUrl: '',
    ogImageUrl: '/og-cover.jpg',
    updatedAt: '',
}

export const PhotosProvider = ({ children }: { children: ReactNode }) => {
    const [data, setData] = useState<PhotosPayload>(EMPTY_PAYLOAD)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const load = useCallback(async (forceRefresh = false) => {
        setLoading(true)
        setError(null)
        try {
            const payload = await fetchPhotos(forceRefresh)
            setData(payload)
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Failed to load gallery photos',
            )
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        let active = true
        fetchPhotos()
            .then((payload) => {
                if (!active) return
                setData(payload)
                setError(null)
            })
            .catch((err) => {
                if (!active) return
                setError(
                    err instanceof Error
                        ? err.message
                        : 'Failed to load gallery photos',
                )
            })
            .finally(() => {
                if (active) setLoading(false)
            })

        return () => {
            active = false
        }
    }, [])

    const getFolderBySlug = useCallback(
        (slug: string) => data.folders.find((folder) => folder.slug === slug),
        [data.folders],
    )

    const getPhotoById = useCallback(
        (id: string) => data.allItems.find((photo) => photo.id === id),
        [data.allItems],
    )

    const refresh = useCallback(() => load(true), [load])

    const value = useMemo<PhotosContextValue>(
        () => ({
            photoFolders: data.folders,
            galleryItems: data.allItems,
            carouselItems: data.carousel,
            profileImageUrl: data.profileImageUrl,
            ogImageUrl: data.ogImageUrl,
            loading,
            error,
            getFolderBySlug,
            getPhotoById,
            refresh,
        }),
        [data, loading, error, getFolderBySlug, getPhotoById, refresh],
    )

    return (
        <PhotosContext.Provider value={value}>
            {children}
        </PhotosContext.Provider>
    )
}
