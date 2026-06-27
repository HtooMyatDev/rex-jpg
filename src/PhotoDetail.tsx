import { useParams, Link } from 'react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { galleryItems } from './assets/images/index.js'
import Footer from './components/Footer'
import BlackButton from './components/BlackButton'
import { useSEO } from './hooks/useSEO'

interface GalleryItem {
    id: number
    image: string
    category: string
    label: string
}

// Placeholder EXIF data for each photo (since Cloudinary URLs don't carry EXIF)
const EXIF_DATA: Record<number, { camera: string; lens: string; focal: string; aperture: string; iso: string; shutter: string; story: string }> = {
    1: {
        camera: 'Sony Zve-10', lens: 'Sony 16-50mm kitlens', focal: '50mm',
        aperture: 'f/1.8', iso: 'ISO 400', shutter: '1/125s',
        story: 'A portrait session exploring light and shadow. The subject\'s expression was captured during a quiet, contemplative moment between posed shots — often the most authentic frames come from these in-between moments.',
    },
    2: {
        camera: 'Sony Zve-10', lens: 'Sony 16-50mm kitlens', focal: '35mm',
        aperture: 'f/2.8', iso: 'ISO 800', shutter: '1/250s',
        story: 'Wandering through the old town streets, this frame caught my eye through the interplay of geometric shadows cast by the afternoon sun. Street photography rewards patience.',
    },
    3: {
        camera: 'Sony Zve-10', lens: 'Sony 16-50mm kitlens', focal: '35mm',
        aperture: 'f/4.0', iso: 'ISO 200', shutter: '1/500s',
        story: 'A study in urban texture and the way people move through spaces they pass every day without noticing. I stood on this corner for twenty minutes waiting for the right figure to walk through the frame.',
    },
    4: {
        camera: 'Sony Zve-10', lens: 'Sony 16-50mm kitlens', focal: '42mm',
        aperture: 'f/3.5', iso: 'ISO 640', shutter: '1/160s',
        story: 'Late afternoon light filtering through market stalls. The warm tones and organic chaos of street markets always draw me back.',
    },
    5: {
        camera: 'Sony Zve-10', lens: 'Sony 16-50mm kitlens', focal: '35mm',
        aperture: 'f/5.6', iso: 'ISO 100', shutter: '1/320s',
        story: 'The first in the "Painted Power" series. This mural in Mae Sai tells the story of the community\'s resilience after the 2024 floods. I returned three times to get the lighting right.',
    },
    6: {
        camera: 'Sony Zve-10', lens: 'Sony 16-50mm kitlens', focal: '35mm',
        aperture: 'f/5.6', iso: 'ISO 100', shutter: '1/250s',
        story: 'Part two of the Mae Sai mural series. The colors here are untouched — the artists used incredibly vibrant paints that pop even more under direct sunlight.',
    },
    7: {
        camera: 'Sony Zve-10', lens: 'Sony 16-50mm kitlens', focal: '24mm',
        aperture: 'f/4.0', iso: 'ISO 200', shutter: '1/400s',
        story: 'Stepping back to capture the full scale of this mural. Using a wider focal length helped convey the size of the artwork relative to the building.',
    },
    8: {
        camera: 'Sony Zve-10', lens: 'Sony 16-50mm kitlens', focal: '35mm',
        aperture: 'f/4.0', iso: 'ISO 160', shutter: '1/500s',
        story: 'The final piece in the "Painted Power" series. Shot during golden hour when the warm light added an extra dimension to the already colorful walls.',
    },
    9: {
        camera: 'Sony Zve-10', lens: 'Sony 16-50mm kitlens', focal: '50mm',
        aperture: 'f/2.0', iso: 'ISO 1600', shutter: '1/100s',
        story: 'A documentary moment — capturing everyday life as it unfolds naturally. The low light conditions pushed the ISO higher, but the grain adds character to the frame.',
    },
}

const DEFAULT_EXIF = {
    camera: 'Sony Zve-10', lens: 'Sony 16-50mm kitlens', focal: '35mm',
    aperture: 'f/2.8', iso: 'ISO 400', shutter: '1/200s',
    story: 'A captured moment in time, preserving the interplay of light, shadow, and emotion.',
}

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
}

const PhotoDetail = () => {
    const { id } = useParams<{ id: string }>()
    const photoId = Number(id)
    const items: GalleryItem[] = galleryItems
    const photo = items.find((p) => p.id === photoId)

    useSEO({
        title: photo?.label || 'Photo Detail',
        description: photo ? `${photo.label} — ${photo.category} photography by Htoo Myat Aung` : '',
        image: photo?.image,
    })

    if (!photo) {
        return (
            <div className="flex flex-col gap-16">
                <section className="flex-1 flex flex-col items-center justify-center min-h-[60vh] text-center px-6 gap-6">
                    <h1 className="text-4xl text-[var(--text)]">Photo not found</h1>
                    <p className="text-[var(--text-secondary)] font-sans">This photo doesn't exist in the gallery.</p>
                    <BlackButton text="Back to Gallery" to="/Gallery" />
                </section>
                <Footer />
            </div>
        )
    }

    const exif = EXIF_DATA[photo.id] || DEFAULT_EXIF
    const currentIndex = items.findIndex((p) => p.id === photoId)
    const prevPhoto = currentIndex > 0 ? items[currentIndex - 1] : null
    const nextPhoto = currentIndex < items.length - 1 ? items[currentIndex + 1] : null
    const relatedPhotos = items.filter((p) => p.category === photo.category && p.id !== photo.id).slice(0, 3)

    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Hero Image */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={photo.id}
                    className="w-full relative"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="w-full flex justify-center bg-[#0a0f1e] py-4 sm:py-8">
                        <img
                            src={photo.image}
                            alt={photo.label}
                            className="max-h-[70vh] w-auto max-w-full object-contain"
                        />
                    </div>

                    {/* Back button */}
                    <Link
                        to="/Gallery"
                        className="absolute top-6 left-6 sm:top-8 sm:left-8 text-white/70 hover:text-white text-xs uppercase tracking-widest font-sans transition-colors duration-200 flex items-center gap-2 z-10"
                    >
                        ← Gallery
                    </Link>
                </motion.div>
            </AnimatePresence>

            {/* Photo Info */}
            <section className="px-6 sm:px-12 md:px-20 lg:px-40 xl:px-60 grid md:grid-cols-[1fr,280px] gap-10 md:gap-16">
                {/* Left - Title & Story */}
                <motion.div
                    className="flex flex-col gap-5"
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className="flex flex-col gap-2">
                        <span className="text-xs uppercase tracking-widest text-[var(--accent)] font-sans">
                            {photo.category}
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl text-[var(--text)]">
                            {photo.label}
                        </h1>
                    </div>

                    <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] font-sans">
                        {exif.story}
                    </p>
                </motion.div>

                {/* Right - EXIF Data */}
                <motion.div
                    className="flex flex-col gap-4 border-t md:border-t-0 md:border-l border-[var(--border)] pt-6 md:pt-0 md:pl-8"
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.5, delay: 0.35 }}
                >
                    <h3 className="text-xs uppercase tracking-widest text-[var(--accent)] font-sans mb-2">
                        Technical Details
                    </h3>
                    {[
                        { label: 'Camera', value: exif.camera },
                        { label: 'Lens', value: exif.lens },
                        { label: 'Focal Length', value: exif.focal },
                        { label: 'Aperture', value: exif.aperture },
                        { label: 'ISO', value: exif.iso },
                        { label: 'Shutter Speed', value: exif.shutter },
                    ].map((detail) => (
                        <div key={detail.label} className="flex flex-col gap-0.5">
                            <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-sans">
                                {detail.label}
                            </span>
                            <span className="text-sm text-[var(--text)] font-sans">
                                {detail.value}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </section>

            {/* Photo Navigation */}
            <nav className="px-6 sm:px-12 md:px-20 lg:px-40 xl:px-60 border-t border-[var(--border)] pt-8 grid grid-cols-2 gap-8">
                {prevPhoto ? (
                    <Link to={`/Gallery/${prevPhoto.id}`} className="group flex flex-col gap-1">
                        <span className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-sans">← Previous</span>
                        <span className="text-sm sm:text-base text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-200">
                            {prevPhoto.label}
                        </span>
                    </Link>
                ) : <div />}

                {nextPhoto ? (
                    <Link to={`/Gallery/${nextPhoto.id}`} className="group flex flex-col gap-1 text-right ml-auto">
                        <span className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-sans">Next →</span>
                        <span className="text-sm sm:text-base text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-200">
                            {nextPhoto.label}
                        </span>
                    </Link>
                ) : <div />}
            </nav>

            {/* Related Photos */}
            {relatedPhotos.length > 0 && (
                <section className="px-6 sm:px-12 md:px-20 lg:px-40 xl:px-60">
                    <h2 className="text-2xl sm:text-3xl mb-6 text-[var(--text)]">More {photo.category}</h2>
                    <div className="grid grid-cols-3 gap-3 sm:gap-4">
                        {relatedPhotos.map((related) => (
                            <Link key={related.id} to={`/Gallery/${related.id}`} className="group">
                                <div className="relative overflow-hidden aspect-square">
                                    <img
                                        src={related.image}
                                        alt={related.label}
                                        loading="lazy"
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.03]"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            <Footer />
        </div>
    )
}

export default PhotoDetail
