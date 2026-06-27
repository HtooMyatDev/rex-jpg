import { motion, AnimatePresence } from 'framer-motion'
import { useLightbox } from '../context/LightboxContext'

const LightboxModal = () => {
    const { isOpen, imageSrc, closeLightbox } = useLightbox()

    return (
        <AnimatePresence>
            {isOpen && imageSrc && (
                <motion.div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={closeLightbox}
                >
                    {/* Close Button */}
                    <button
                        className="absolute top-6 right-6 sm:top-10 sm:right-10 text-white/70 hover:text-white transition-colors p-2 cursor-pointer z-10"
                        onClick={closeLightbox}
                        aria-label="Close lightbox"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>

                    {/* Image */}
                    <motion.img
                        src={imageSrc}
                        alt="Fullscreen view"
                        className="max-w-full max-h-[90vh] object-contain rounded shadow-2xl"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
                    />
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default LightboxModal
