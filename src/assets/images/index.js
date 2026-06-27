

const CLOUD_NAME = import.meta.env.VITE_CLOUD_NAME


const cld = (publicId) =>
    `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/q_auto,f_auto/${publicId}`

export const galleryItems = [
    { id: 1, image: cld("ArtWork00001"), category: "Portrait", label: "Untitled I" },
    { id: 2, image: cld("ArtWork00002"), category: "Street", label: "Untitled II" },
    { id: 3, image: cld("ArtWork00003"), category: "Street", label: "Untitled III" },
    { id: 4, image: cld("ArtWork00004"), category: "Street", label: "Untitled IV" },
    { id: 5, image: cld("ArtWork00005"), category: "Street", label: "Untitled V" },
    { id: 6, image: cld("ArtWork00006"), category: "Street", label: "Untitled VI" },
    { id: 7, image: cld("ArtWork00007"), category: "Street", label: "Untitled VII" },
    { id: 8, image: cld("ArtWork00008"), category: "Street", label: "Untitled VIII" },
    { id: 9, image: cld("ArtWork00009"), category: "Documentary", label: "Untitled IX" },
    { id: 10, image: cld("ArtWork00010"), category: "Documentary", label: "Untitled X" },
    { id: 11, image: cld("ArtWork00011"), category: "Photography", label: "ArtWork 11" },
    { id: 12, image: cld("ArtWork00012"), category: "Monochrome", label: "Monochrome" },
    { id: 13, image: cld("ArtWork00013"), category: "Monochrome", label: "Monochrome" },
    { id: 14, image: cld("ArtWork00014"), category: "Monochrome", label: "Monochrome" },
    { id: 15, image: cld("ArtWork00015"), category: "Monochrome", label: "Monochrome" },
    { id: 16, image: cld("ArtWork00016"), category: "Monochrome", label: "Monochrome" },
    { id: 17, image: cld("ArtWork00017"), category: "Monochrome", label: "Monochrome" },
    { id: 18, image: cld("ArtWork00018"), category: "Monochrome", label: "Monochrome" },
    { id: 19, image: cld("ArtWork00019"), category: "Monochrome", label: "Monochrome" },
    { id: 20, image: cld("ArtWork00020"), category: "Street", label: "ArtWork 20" },
    { id: 21, image: cld("ArtWork00021"), category: "Photography", label: "ArtWork 21" },
    { id: 22, image: cld("ArtWork00022"), category: "Street", label: "ArtWork 22" },
    { id: 23, image: cld("ArtWork00023"), category: "Portrait", label: "ArtWork 23" },
    { id: 24, image: cld("ArtWork00024"), category: "Photography", label: "ArtWork 24" },
    { id: 25, image: cld("ArtWork00025"), category: "Photography", label: "ArtWork 25" },
    { id: 26, image: cld("ArtWork00026"), category: "Photography", label: "ArtWork 26" },
    { id: 27, image: cld("ArtWork00027"), category: "Photography", label: "ArtWork 27" },
    { id: 28, image: cld("ArtWork00028"), category: "Photography", label: "ArtWork 28" },
    { id: 29, image: cld("ArtWork00029"), category: "Photography", label: "ArtWork 29" },
    { id: 30, image: cld("ArtWork00030"), category: "Street", label: "Painted Power in Mae Sai" },
    { id: 31, image: cld("ArtWork00031"), category: "Street", label: "Painted Power in Mae Sai II" },
]

const profile = [
    { id: 1, image: cld("myPhoto"), category: "Portrait", label: "My Photo" },
]

// ─── Carousel items ───────────────────────────────────────────────────────────

const items = [
    { id: 1, color: "#ff0088", image: cld("ArtWork00005"), category: "Street", label: "Painted Power in Mae Sai" },
    { id: 2, color: "#dd00ee", image: cld("ArtWork00006"), category: "Street", label: "Painted Power in Mae Sai" },
    { id: 3, color: "#9911ff", image: cld("ArtWork00007"), category: "Street", label: "Painted Power in Mae Sai" },
    { id: 4, color: "#0d63f8", image: cld("ArtWork00008"), category: "Street", label: "Painted Power in Mae Sai" },
]

export default items
