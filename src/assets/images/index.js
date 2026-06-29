

const CLOUD_NAME = import.meta.env.VITE_CLOUD_NAME


const cld = (publicId) =>
    `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/q_auto,f_auto/${publicId}`

export const galleryItems = [
    { id: 1, image: cld("ArtWork00001"), category: "Portrait", label: "Blurry Nights" },
    { id: 2, image: cld("ArtWork00002"), category: "Street", label: "Orange Leaves" },
    { id: 3, image: cld("ArtWork00003"), category: "Street", label: "Lamppost" },
    { id: 4, image: cld("ArtWork00004"), category: "Street", label: "Chilling Cat" },
    { id: 5, image: cld("ArtWork00005"), category: "Street", label: "Flower Meter Box I" },
    { id: 6, image: cld("ArtWork00006"), category: "Street", label: "Flower Meter Box II" },
    { id: 7, image: cld("ArtWork00007"), category: "Street", label: "Flower Meter Box III" },
    { id: 8, image: cld("ArtWork00008"), category: "Street", label: "Flower Meter Box IV" },
    { id: 9, image: cld("ArtWork00009"), category: "Documentary", label: "Colours of Mae Sai" },
    { id: 10, image: cld("ArtWork00010"), category: "Documentary", label: "Neon Lights" },
    { id: 11, image: cld("ArtWork00011"), category: "Photography", label: "Bridge to Nowhere" },
    { id: 12, image: cld("ArtWork00012"), category: "Monochrome", label: "Better in B&W I" },
    { id: 13, image: cld("ArtWork00013"), category: "Monochrome", label: "Better in B&W II" },
    { id: 14, image: cld("ArtWork00014"), category: "Monochrome", label: "Better in B&W III" },
    { id: 15, image: cld("ArtWork00015"), category: "Monochrome", label: "Better in B&W IV" },
    { id: 16, image: cld("ArtWork00016"), category: "Monochrome", label: "Better in B&W V" },
    { id: 17, image: cld("ArtWork00017"), category: "Monochrome", label: "Better in B&W VI" },
    { id: 18, image: cld("ArtWork00018"), category: "Monochrome", label: "Better in B&W VII" },
    { id: 19, image: cld("ArtWork00019"), category: "Monochrome", label: "Look Into My Eyes" },
    { id: 20, image: cld("ArtWork00020"), category: "Street", label: "Walking Away" },
    { id: 21, image: cld("ArtWork00021"), category: "Photography", label: "Urban Canvas" },
    { id: 22, image: cld("ArtWork00022"), category: "Street", label: "A Quiet Corner" },
    { id: 23, image: cld("ArtWork00023"), category: "Portrait", label: "Melody" },
    { id: 24, image: cld("ArtWork00024"), category: "Photography", label: "Pathein Htee" },
    { id: 25, image: cld("ArtWork00025"), category: "Photography", label: "The Art of Noticing V1 (I)" },
    { id: 26, image: cld("ArtWork00026"), category: "Photography", label: "The Art of Noticing V1 (II)" },
    { id: 27, image: cld("ArtWork00027"), category: "Photography", label: "The Art of Noticing V1 (III)" },
    { id: 28, image: cld("ArtWork00028"), category: "Photography", label: "The Art of Noticing V1 (IV)" },
    { id: 29, image: cld("ArtWork00029"), category: "Photography", label: "The Art of Noticing V1 (V)" },
    { id: 30, image: cld("ArtWork00030"), category: "Photography", label: "The Art of Noticing V1 (VI)" },
    { id: 31, image: cld("ArtWork00031"), category: "Photography", label: "The Gate of Dragons" },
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
