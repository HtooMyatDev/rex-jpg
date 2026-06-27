export interface GalleryItem {
    id: number
    image: string
    category: string
    label: string
}

export interface CarouselItem {
    id: number
    color: string
    image: string
    category: string
    label: string
}

export declare const galleryItems: GalleryItem[]

declare const items: CarouselItem[]
export default items
