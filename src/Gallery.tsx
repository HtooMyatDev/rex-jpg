import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router'
import { galleryItems } from './assets/images/index.js'
import Footer from './components/Footer'
import { useSEO } from './hooks/useSEO'

interface GalleryItem {
    id: number
    image: string
    category: string
    label: string
}

// ── Lightbox ──────────────────────────────────────────────────────────────────
const Lightbox = ({
    item,
    items,
    onClose,
    onPrev,
    onNext,
}: {
    item: GalleryItem
    items: GalleryItem[]
    onClose: () => void
    onPrev: () => void
    onNext: () => void
}) => {
    const currentIndex = items.findIndex(i => i.id === item.id)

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
                onClick={e => e.stopPropagation()}
            >
                <div className="text-white/50 text-xs uppercase tracking-widest">
                    {item.category} — {currentIndex + 1} / {items.length}
                </div>
                <button
                    onClick={onClose}
                    className="text-white/60 hover:text-white transition-colors text-xs uppercase tracking-widest cursor-pointer"
                >
                    Close ✕
                </button>
            </div>

            {/* Image area */}
            <div
                className="flex-1 flex items-center justify-center relative px-4 sm:px-16 min-h-0"
                onClick={e => e.stopPropagation()}
            >
                {/* Prev */}
                <button
                    onClick={onPrev}
                    className="absolute left-4 sm:left-6 text-white/50 hover:text-white transition-colors text-2xl cursor-pointer select-none z-10"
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
                    className="absolute right-4 sm:right-6 text-white/50 hover:text-white transition-colors text-2xl cursor-pointer select-none z-10"
                    aria-label="Next"
                >
                    →
                </button>
            </div>

            {/* Caption */}
            <div
                className="shrink-0 px-6 py-4 text-center"
                onClick={e => e.stopPropagation()}
            >
                <p className="text-white/70 text-xs sm:text-sm">{item.label}</p>
            </div>
        </motion.div>
    )
}

// ── Editorial Grid ────────────────────────────────────────────────────────────
// Pattern: big | small+small | big (left) + small (right) | repeats
const GalleryGrid = ({
    items,
    onSelect,
}: {
    items: GalleryItem[]
    onSelect: (item: GalleryItem) => void
}) => {
    // Build layout chunks: each "block" is one of three patterns
    // Pattern A: 1 full-width image
    // Pattern B: 2 images side-by-side (equal)
    // Pattern C: 1 large left + 1 small right stacked (or reversed)
    const blocks: GalleryItem[][] = []
    let i = 0
    let pattern = 0 // cycles through layout types
    while (i < items.length) {
        const remaining = items.length - i
        if (pattern % 3 === 0 && remaining >= 1) {
            blocks.push([items[i]])       // full-width
            i += 1
        } else if (pattern % 3 === 1 && remaining >= 2) {
            blocks.push([items[i], items[i + 1]])  // two equal
            i += 2
        } else if (pattern % 3 === 2 && remaining >= 3) {
            blocks.push([items[i], items[i + 1], items[i + 2]])  // editorial trio
            i += 3
        } else {
            // flush remaining as two-column
            blocks.push(items.slice(i))
            break
        }
        pattern++
    }

    return (
        <div className="flex flex-col gap-3 sm:gap-4">
            {blocks.map((block, bi) => {
                if (block.length === 1) {
                    // Full width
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
                            <div className="absolute bottom-4 left-5 sm:bottom-6 sm:left-7 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-start gap-1">
                                <div>
                                    <span className="text-white/60 text-xs uppercase tracking-widest block">{block[0].category}</span>
                                    <span className="text-white text-sm sm:text-base">{block[0].label}</span>
                                </div>
                                <Link to={`/Gallery/${block[0].id}`} onClick={(e) => e.stopPropagation()} className="text-white text-[10px] uppercase tracking-[0.2em] hover:opacity-70 transition-opacity mt-1">View Details →</Link>
                            </div>
                        </motion.div>
                    )
                }

                if (block.length === 2) {
                    // Two equal columns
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
                                    <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-start gap-1">
                                        <div>
                                            <span className="text-white/60 text-xs uppercase tracking-widest block">{item.category}</span>
                                            <span className="text-white text-sm">{item.label}</span>
                                        </div>
                                        <Link to={`/Gallery/${item.id}`} onClick={(e) => e.stopPropagation()} className="text-white text-[10px] uppercase tracking-[0.2em] hover:opacity-70 transition-opacity mt-1">View Details →</Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )
                }

                // Editorial trio: large left + two stacked right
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
                            <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-start gap-1">
                                <div>
                                    <span className="text-white/60 text-xs uppercase tracking-widest block">{block[0].category}</span>
                                    <span className="text-white text-sm">{block[0].label}</span>
                                </div>
                                <Link to={`/Gallery/${block[0].id}`} onClick={(e) => e.stopPropagation()} className="text-white text-[10px] uppercase tracking-[0.2em] hover:opacity-70 transition-opacity mt-1">View Details →</Link>
                            </div>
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
                                    <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-start gap-0.5">
                                        <div>
                                            <span className="text-white/60 text-xs uppercase tracking-widest block">{item.category}</span>
                                            <span className="text-white text-xs sm:text-sm">{item.label}</span>
                                        </div>
                                        <Link to={`/Gallery/${item.id}`} onClick={(e) => e.stopPropagation()} className="text-white text-[10px] uppercase tracking-[0.2em] hover:opacity-70 transition-opacity mt-0.5">View Details →</Link>
                                    </div>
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
const CATEGORIES = ['All', ...Array.from(new Set((galleryItems as GalleryItem[]).map((i: GalleryItem) => i.category)))]

const Gallery = () => {
    useSEO({ title: "Selected Works", description: "Explore the selected photography works and projects by Htoo Myat Aung." });
    const [selected, setSelected] = useState<GalleryItem | null>(null)
    const [activeCategory, setActiveCategory] = useState('All')

    const filtered: GalleryItem[] = activeCategory === 'All'
        ? galleryItems
        : galleryItems.filter((i: GalleryItem) => i.category === activeCategory)

    const handlePrev = useCallback(() => {
        if (!selected) return
        const idx = filtered.findIndex(i => i.id === selected.id)
        setSelected(filtered[(idx - 1 + filtered.length) % filtered.length])
    }, [selected, filtered])

    const handleNext = useCallback(() => {
        if (!selected) return
        const idx = filtered.findIndex(i => i.id === selected.id)
        setSelected(filtered[(idx + 1) % filtered.length])
    }, [selected, filtered])

    // Lock body scroll when lightbox is open
    useEffect(() => {
        document.body.style.overflow = selected ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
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
                    <p className="text-[var(--accent)] uppercase tracking-widest text-xs mb-3">Portfolio</p>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-[var(--text)]">
                        <span className="text-[var(--accent)]">Selected</span> works.
                    </h1>
                </motion.div>

                {/* Category filter */}
                <motion.div
                    className="flex flex-wrap gap-3 sm:gap-4 border-b border-[var(--border)] pb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                >
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`text-xs uppercase tracking-widest pb-1 transition-colors duration-200 cursor-pointer
                                ${activeCategory === cat
                                    ? 'text-[var(--text)] border-b border-[var(--accent)]'
                                    : 'text-[var(--accent)] hover:text-[var(--text)]'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>
            </header>

            {/* Grid */}
            <main className="px-6 sm:px-10 md:px-16 lg:px-24">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <GalleryGrid items={filtered} onSelect={setSelected} />
                    </motion.div>
                </AnimatePresence>
            </main>

            <Footer />

            {/* Lightbox */}
            <AnimatePresence>
                {selected && (
                    <Lightbox
                        item={selected}
                        items={filtered}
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
