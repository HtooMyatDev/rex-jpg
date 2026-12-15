import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useSearchParams } from 'react-router'
import {
    galleryItems,
    photoFolders,
    getFolderBySlug,
    type PhotoItem,
    type PhotoFolder,
} from './lib/photos'
import Footer from './components/Footer'
import { useSEO } from './hooks/useSEO'

// ── Lightbox ──────────────────────────────────────────────────────────────────
const Lightbox = ({
    item,
    items,
    onClose,
    onPrev,
    onNext,
}: {
    item: PhotoItem
    items: PhotoItem[]
    onClose: () => void
    onPrev: () => void
    onNext: () => void
}) => {
    const currentIndex = items.findIndex((i) => i.id === item.id)

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
            if (e.key === 'ArrowRight') onNext()
            if (e.key === 'ArrowLeft') onPrev()
        }
        window.addEventListener('keydown', handler)
        return () => window.removeEventListener('keydown', handler)
    }, [onClose, onNext, onPrev])

    return (
        <motion.div
            className="fixed inset-0 z-50 bg-black/95 flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
        >
            {/* Top bar */}
            <div
                className="flex items-center justify-between px-6 py-4 shrink-0"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="text-white/60 text-xs uppercase tracking-widest font-mono">
                    {item.folder} — {currentIndex + 1} / {items.length}
                </div>
                <button
                    onClick={onClose}
                    className="text-white/70 hover:text-white transition-colors text-xs uppercase tracking-widest font-mono cursor-pointer"
                >
                    Close ✕
                </button>
            </div>

            {/* Image area */}
            <div
                className="flex-1 flex items-center justify-center relative px-4 sm:px-16 min-h-0"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Prev */}
                <button
                    onClick={onPrev}
                    className="absolute left-4 sm:left-6 text-white/60 hover:text-white transition-colors text-2xl font-mono cursor-pointer select-none z-10"
                    aria-label="Previous"
                >
                    ←
                </button>

                <AnimatePresence mode="wait">
                    <motion.img
                        key={item.id}
                        src={item.image}
                        alt={item.label}
                        className="max-h-full max-w-full object-contain"
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        style={{ maxHeight: 'calc(100vh - 130px)' }}
                    />
                </AnimatePresence>

                {/* Next */}
                <button
                    onClick={onNext}
                    className="absolute right-4 sm:right-6 text-white/60 hover:text-white transition-colors text-2xl font-mono cursor-pointer select-none z-10"
                    aria-label="Next"
                >
                    →
                </button>
            </div>

            {/* Caption */}
            <div
                className="shrink-0 px-6 py-4 text-center"
                onClick={(e) => e.stopPropagation()}
            >
                <p className="text-white/80 text-xs sm:text-sm font-sans">{item.label}</p>
            </div>
        </motion.div>
    )
}

// ── Photo Hover Overlay ───────────────────────────────────────────────────────
const PhotoOverlay = ({
    item,
    fromAllPhotos,
    compact = false,
}: {
    item: PhotoItem
    fromAllPhotos: boolean
    compact?: boolean
}) => (
    <>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <div
            className={`absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-start ${
                compact
                    ? 'bottom-3 left-3 sm:bottom-4 sm:left-4 gap-0.5'
                    : 'bottom-4 left-4 sm:bottom-6 sm:left-6 gap-1'
            }`}
        >
            <div>
                <span className="text-white/70 text-[10px] sm:text-xs uppercase tracking-widest font-mono block">
                    {item.folder}
                </span>
                <span
                    className={`text-white font-display tracking-tight ${
                        compact ? 'text-sm sm:text-base' : 'text-base sm:text-xl'
                    }`}
                >
                    {item.label}
                </span>
            </div>
            <Link
                to={`/Gallery/${item.id}`}
                state={{ fromAllPhotos }}
                onClick={(e) => e.stopPropagation()}
                className={`text-white/90 font-mono text-[10px] uppercase tracking-[0.2em] hover:text-white hover:opacity-75 transition-opacity ${
                    compact ? 'mt-0.5' : 'mt-1'
                }`}
            >
                View Details →
            </Link>
        </div>
    </>
)

// ── Folder Card Grid ──────────────────────────────────────────────────────────
const FolderGrid = ({
    folders,
    onOpenFolder,
}: {
    folders: PhotoFolder[]
    onOpenFolder: (slug: string) => void
}) => (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {folders.map((folder, idx) => {
            const countLabel = `${String(folder.photos.length).padStart(2, '0')} ${
                folder.photos.length === 1 ? 'photo' : 'photos'
            }`

            return (
                <motion.button
                    key={folder.slug}
                    type="button"
                    onClick={() => onOpenFolder(folder.slug)}
                    className="group text-left flex flex-col gap-4 cursor-pointer focus:outline-none"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.3) }}
                >
                    {/* Stacked print / folder visual container */}
                    <div className="relative pt-2 pr-2 w-full">
                        {/* Back folder sheet layer */}
                        <div
                            aria-hidden="true"
                            className="absolute top-0 right-0 bottom-2 left-2 border border-[var(--border)] bg-[var(--bg-tint)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                        {/* Cover frame */}
                        <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--border)] bg-[var(--card-bg)]">
                            <img
                                src={folder.coverImage}
                                alt={folder.name}
                                loading="lazy"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.03]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />
                            <div className="absolute top-3 left-3 px-2.5 py-1 bg-[var(--navy-dark)]/75 text-white text-[10px] uppercase tracking-widest font-mono backdrop-blur-sm">
                                {String(idx + 1).padStart(2, '0')} · {countLabel}
                            </div>
                        </div>
                    </div>

                    {/* Folder info */}
                    <div className="flex flex-col gap-1.5">
                        <h2 className="text-xl sm:text-2xl text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-200">
                            {folder.name}
                        </h2>
                        {folder.description && (
                            <p className="text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
                                {folder.description}
                            </p>
                        )}
                        <span className="text-xs uppercase tracking-widest text-[var(--accent)] font-mono mt-1 group-hover:tracking-[0.2em] transition-all duration-300">
                            Open folder →
                        </span>
                    </div>
                </motion.button>
            )
        })}
    </div>
)

// ── Editorial Grid ────────────────────────────────────────────────────────────
// Pattern: big | small+small | big (left) + two small (right) | repeats
const GalleryGrid = ({
    items,
    fromAllPhotos,
    onSelect,
}: {
    items: PhotoItem[]
    fromAllPhotos: boolean
    onSelect: (item: PhotoItem) => void
}) => {
    const blocks: PhotoItem[][] = []
    let i = 0
    let pattern = 0
    while (i < items.length) {
        const remaining = items.length - i
        if (pattern % 3 === 0 && remaining >= 1) {
            blocks.push([items[i]])
            i += 1
        } else if (pattern % 3 === 1 && remaining >= 2) {
            blocks.push([items[i], items[i + 1]])
            i += 2
        } else if (pattern % 3 === 2 && remaining >= 3) {
            blocks.push([items[i], items[i + 1], items[i + 2]])
            i += 3
        } else {
            blocks.push(items.slice(i))
            break
        }
        pattern++
    }

    return (
        <div className="flex flex-col gap-3 sm:gap-4">
            {blocks.map((block, bi) => {
                if (block.length === 1) {
                    return (
                        <motion.div
                            key={block[0].id}
                            className="relative w-full h-[55vw] sm:h-[50vw] md:h-[45vw] lg:h-[600px] overflow-hidden cursor-pointer group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.5 }}
                            onClick={() => onSelect(block[0])}
                        >
                            <img
                                src={block[0].image}
                                alt={block[0].label}
                                loading="lazy"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.02]"
                            />
                            <PhotoOverlay item={block[0]} fromAllPhotos={fromAllPhotos} />
                        </motion.div>
                    )
                }

                if (block.length === 2) {
                    return (
                        <div key={`block-${bi}`} className="grid grid-cols-2 gap-3 sm:gap-4">
                            {block.map((item, idx) => (
                                <motion.div
                                    key={item.id}
                                    className="relative h-[40vw] sm:h-[35vw] md:h-[30vw] lg:h-[420px] overflow-hidden cursor-pointer group"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                                    onClick={() => onSelect(item)}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.label}
                                        loading="lazy"
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.02]"
                                    />
                                    <PhotoOverlay item={item} fromAllPhotos={fromAllPhotos} />
                                </motion.div>
                            ))}
                        </div>
                    )
                }

                return (
                    <div key={`block-${bi}`} className="grid grid-cols-2 gap-3 sm:gap-4">
                        <motion.div
                            className="relative h-[60vw] sm:h-[50vw] md:h-[45vw] lg:h-[580px] overflow-hidden cursor-pointer group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.5 }}
                            onClick={() => onSelect(block[0])}
                        >
                            <img
                                src={block[0].image}
                                alt={block[0].label}
                                loading="lazy"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.02]"
                            />
                            <PhotoOverlay item={block[0]} fromAllPhotos={fromAllPhotos} />
                        </motion.div>

                        <div className="flex flex-col gap-3 sm:gap-4">
                            {block.slice(1).map((item, idx) => (
                                <motion.div
                                    key={item.id}
                                    className="relative flex-1 min-h-0 overflow-hidden cursor-pointer group"
                                    style={{ height: 'calc(50% - 6px)' }}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ duration: 0.5, delay: (idx + 1) * 0.08 }}
                                    onClick={() => onSelect(item)}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.label}
                                        loading="lazy"
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.02]"
                                    />
                                    <PhotoOverlay
                                        item={item}
                                        fromAllPhotos={fromAllPhotos}
                                        compact
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

// ── Gallery Page ──────────────────────────────────────────────────────────────
const Gallery = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const folderSlug = searchParams.get('folder')
    const showAll = searchParams.get('view') === 'all'
    const activeFolder = folderSlug ? getFolderBySlug(folderSlug) : undefined
    const isFoldersView = !activeFolder && !showAll

    useSEO({
        title: activeFolder ? `${activeFolder.name} — Selected Works` : 'Selected Works',
        description:
            activeFolder?.description ??
            'Explore the selected photography folders and works by Htoo Myat Aung.',
    })

    const [selected, setSelected] = useState<PhotoItem | null>(null)

    const displayedPhotos: PhotoItem[] = useMemo(
        () =>
            activeFolder
                ? activeFolder.photos
                : showAll
                  ? galleryItems
                  : [],
        [activeFolder, showAll]
    )

    const handleOpenFolders = () => {
        setSelected(null)
        setSearchParams({})
    }

    const handleOpenAll = () => {
        setSelected(null)
        setSearchParams({ view: 'all' })
    }

    const handleOpenFolder = (slug: string) => {
        setSelected(null)
        setSearchParams({ folder: slug })
    }

    const handlePrev = useCallback(() => {
        if (!selected || displayedPhotos.length === 0) return
        const idx = displayedPhotos.findIndex((i) => i.id === selected.id)
        setSelected(displayedPhotos[(idx - 1 + displayedPhotos.length) % displayedPhotos.length])
    }, [selected, displayedPhotos])

    const handleNext = useCallback(() => {
        if (!selected || displayedPhotos.length === 0) return
        const idx = displayedPhotos.findIndex((i) => i.id === selected.id)
        setSelected(displayedPhotos[(idx + 1) % displayedPhotos.length])
    }, [selected, displayedPhotos])

    // Lock body scroll when lightbox is open
    useEffect(() => {
        document.body.style.overflow = selected ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [selected])

    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Header */}
            <header className="px-6 sm:px-10 md:px-16 lg:px-24 pt-8 sm:pt-10 flex flex-col gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="text-[var(--accent)] uppercase tracking-widest text-xs font-mono mb-3">
                        Portfolio
                    </p>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] text-[var(--text)]">
                        <span className="text-[var(--accent)]">Selected</span> works.
                    </h1>
                </motion.div>

                {/* View switcher / Folder breadcrumb */}
                <motion.div
                    className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                >
                    <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                        <button
                            onClick={handleOpenFolders}
                            className={`text-xs uppercase tracking-widest font-mono pb-1 transition-colors duration-200 cursor-pointer
                                ${
                                    isFoldersView
                                        ? 'text-[var(--text)] border-b border-[var(--accent)]'
                                        : 'text-[var(--accent)] hover:text-[var(--text)]'
                                }`}
                        >
                            {activeFolder
                                ? '← All Folders'
                                : `Folders (${photoFolders.length})`}
                        </button>

                        <button
                            onClick={handleOpenAll}
                            className={`text-xs uppercase tracking-widest font-mono pb-1 transition-colors duration-200 cursor-pointer
                                ${
                                    showAll && !activeFolder
                                        ? 'text-[var(--text)] border-b border-[var(--accent)]'
                                        : 'text-[var(--accent)] hover:text-[var(--text)]'
                                }`}
                        >
                            All Photos ({galleryItems.length})
                        </button>

                        {!isFoldersView && (
                            <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full md:w-auto pt-2 md:pt-0 md:pl-4 border-t md:border-t-0 md:border-l border-[var(--border)]">
                                {photoFolders.map((folder) => (
                                    <button
                                        key={folder.slug}
                                        onClick={() => handleOpenFolder(folder.slug)}
                                        className={`text-xs uppercase tracking-widest font-mono pb-1 transition-colors duration-200 cursor-pointer
                                            ${
                                                activeFolder?.slug === folder.slug
                                                    ? 'text-[var(--text)] border-b border-[var(--accent)]'
                                                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                                            }`}
                                    >
                                        {folder.name}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Active Folder Heading */}
                {activeFolder && (
                    <motion.div
                        key={activeFolder.slug}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-1"
                    >
                        <div className="flex flex-col gap-1.5">
                            <h2 className="text-3xl sm:text-4xl text-[var(--text)]">
                                {activeFolder.name}
                            </h2>
                            {activeFolder.description && (
                                <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans max-w-2xl">
                                    {activeFolder.description}
                                </p>
                            )}
                        </div>
                        <span className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-mono shrink-0">
                            {String(activeFolder.photos.length).padStart(2, '0')}{' '}
                            {activeFolder.photos.length === 1 ? 'photo' : 'photos'}
                        </span>
                    </motion.div>
                )}
            </header>

            {/* Content */}
            <main className="px-6 sm:px-10 md:px-16 lg:px-24">
                <AnimatePresence mode="wait">
                    {isFoldersView ? (
                        <motion.div
                            key="folders"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                        >
                            {photoFolders.length > 0 ? (
                                <FolderGrid
                                    folders={photoFolders}
                                    onOpenFolder={handleOpenFolder}
                                />
                            ) : (
                                <div className="py-16 text-center border border-dashed border-[var(--border)]">
                                    <p className="font-display text-2xl text-[var(--text)] mb-2">
                                        No photo folders found
                                    </p>
                                    <p className="font-sans text-sm text-[var(--text-secondary)]">
                                        Add images inside subfolders under{' '}
                                        <code className="font-mono text-xs">
                                            src/assets/photos/&lt;folder&gt;/
                                        </code>
                                        .
                                    </p>
                                </div>
                            )}
                        </motion.div>
                    ) : (
                        <motion.div
                            key={activeFolder?.slug ?? 'all'}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <GalleryGrid
                                items={displayedPhotos}
                                fromAllPhotos={showAll && !activeFolder}
                                onSelect={setSelected}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            <Footer />

            {/* Lightbox */}
            <AnimatePresence>
                {selected && (
                    <Lightbox
                        item={selected}
                        items={displayedPhotos}
                        onClose={() => setSelected(null)}
                        onPrev={handlePrev}
                        onNext={handleNext}
                    />
                )}
            </AnimatePresence>
        </div>
    )
}

export default Gallery
