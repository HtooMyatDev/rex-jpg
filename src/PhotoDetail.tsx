import { useParams, Link, useLocation } from 'react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { galleryItems, getFolderBySlug, getPhotoById } from './lib/photos'
import Footer from './components/Footer'
import BlackButton from './components/BlackButton'
import { useSEO } from './hooks/useSEO'

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
}

const PhotoDetail = () => {
    const { id } = useParams<{ id: string }>()
    const location = useLocation()
    const fromAllPhotos = Boolean(
        (location.state as { fromAllPhotos?: boolean } | null)?.fromAllPhotos
    )

    const photo = id ? getPhotoById(id) : undefined

    useSEO({
        title: photo?.label || 'Photo Detail',
        description: photo
            ? `${photo.label} — ${photo.folder} photography by Htoo Myat Aung`
            : '',
        image: photo?.image,
    })

    if (!photo) {
        return (
            <div className="flex flex-col gap-16">
                <section className="flex-1 flex flex-col items-center justify-center min-h-[60vh] text-center px-6 gap-6">
                    <h1 className="text-4xl text-[var(--text)]">Photo not found</h1>
                    <p className="text-[var(--text-secondary)] font-sans">
                        This photo doesn't exist in the gallery.
                    </p>
                    <BlackButton text="Back to Gallery" to="/Gallery" />
                </section>
                <Footer />
            </div>
        )
    }

    const activeFolder = getFolderBySlug(photo.folderSlug)
    const navList = fromAllPhotos
        ? galleryItems
        : (activeFolder?.photos ?? galleryItems)

    const currentIndex = navList.findIndex((p) => p.id === photo.id)
    const prevPhoto = currentIndex > 0 ? navList[currentIndex - 1] : null
    const nextPhoto =
        currentIndex >= 0 && currentIndex < navList.length - 1
            ? navList[currentIndex + 1]
            : null

    const relatedPhotos = (activeFolder?.photos ?? galleryItems)
        .filter((p) => p.id !== photo.id)
        .slice(0, 3)

    const backUrl = fromAllPhotos
        ? '/Gallery?view=all'
        : `/Gallery?folder=${photo.folderSlug}`
    const backLabel = fromAllPhotos ? '← All Photos' : `← ${photo.folder}`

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
                        to={backUrl}
                        className="absolute top-6 left-6 sm:top-8 sm:left-8 text-white/70 hover:text-white text-xs uppercase tracking-widest font-mono transition-colors duration-200 flex items-center gap-2 z-10"
                    >
                        {backLabel}
                    </Link>
                </motion.div>
            </AnimatePresence>

            {/* Photo Info */}
            <section className="px-6 sm:px-12 md:px-20 lg:px-40 xl:px-60 grid md:grid-cols-[1fr_280px] gap-10 md:gap-16">
                {/* Left - Title & Story */}
                <motion.div
                    className="flex flex-col gap-5"
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className="flex flex-col gap-2">
                        <Link
                            to={`/Gallery?folder=${photo.folderSlug}`}
                            className="text-xs uppercase tracking-widest text-[var(--accent)] hover:text-[var(--text)] transition-colors font-mono w-fit"
                        >
                            {photo.folder}
                        </Link>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl leading-[1.08] text-[var(--text)]">
                            {photo.label}
                        </h1>
                    </div>

                    <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] font-sans">
                        {photo.story}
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
                    <h3 className="text-xs uppercase tracking-widest text-[var(--accent)] font-mono mb-2">
                        Technical Details
                    </h3>
                    {[
                        { label: 'Camera', value: photo.exif.camera },
                        { label: 'Lens', value: photo.exif.lens },
                        { label: 'Focal Length', value: photo.exif.focal },
                        { label: 'Aperture', value: photo.exif.aperture },
                        { label: 'ISO', value: photo.exif.iso },
                        { label: 'Shutter Speed', value: photo.exif.shutter },
                    ].map((detail) => (
                        <div key={detail.label} className="flex flex-col gap-0.5">
                            <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-mono">
                                {detail.label}
                            </span>
                            <span className="text-sm text-[var(--text)] font-mono">
                                {detail.value}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </section>

            {/* Photo Navigation */}
            <nav className="px-6 sm:px-12 md:px-20 lg:px-40 xl:px-60 border-t border-[var(--border)] pt-8 grid grid-cols-2 gap-8">
                {prevPhoto ? (
                    <Link
                        to={`/Gallery/${prevPhoto.id}`}
                        state={{ fromAllPhotos }}
                        className="group flex flex-col gap-1"
                    >
                        <span className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-mono">
                            ← Previous
                        </span>
                        <span className="font-display text-base sm:text-lg text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-200">
                            {prevPhoto.label}
                        </span>
                    </Link>
                ) : (
                    <div />
                )}

                {nextPhoto ? (
                    <Link
                        to={`/Gallery/${nextPhoto.id}`}
                        state={{ fromAllPhotos }}
                        className="group flex flex-col gap-1 text-right ml-auto"
                    >
                        <span className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-mono">
                            Next →
                        </span>
                        <span className="font-display text-base sm:text-lg text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-200">
                            {nextPhoto.label}
                        </span>
                    </Link>
                ) : (
                    <div />
                )}
            </nav>

            {/* Related Photos */}
            {relatedPhotos.length > 0 && (
                <section className="px-6 sm:px-12 md:px-20 lg:px-40 xl:px-60">
                    <h2 className="text-2xl sm:text-3xl mb-6 text-[var(--text)]">
                        More in {photo.folder}
                    </h2>
                    <div className="grid grid-cols-3 gap-3 sm:gap-4">
                        {relatedPhotos.map((related) => (
                            <Link
                                key={related.id}
                                to={`/Gallery/${related.id}`}
                                state={{ fromAllPhotos }}
                                className="group"
                            >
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
