import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const Preloader = () => {
    const [isLoading, setIsLoading] = useState(true)
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        // Simulate loading progress
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval)
                    return 100
                }
                // Accelerating progress curve
                const increment = prev < 60 ? 3 : prev < 85 ? 2 : 1
                return Math.min(prev + increment, 100)
            })
        }, 30)

        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        if (progress >= 100) {
            const timeout = setTimeout(() => setIsLoading(false), 400)
            return () => clearTimeout(timeout)
        }
    }, [progress])

    // Lock body scroll during preloader
    useEffect(() => {
        document.body.style.overflow = isLoading ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [isLoading])

    const name = "HTOO MYAT AUNG"

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0a0f1e]"
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                >
                    {/* Name letters */}
                    <div className="flex gap-[2px] sm:gap-1 mb-8 overflow-hidden">
                        {name.split('').map((char, i) => (
                            <motion.span
                                key={i}
                                className={`text-[clamp(18px,5vw,42px)] tracking-[0.15em] ${char === ' ' ? 'w-3 sm:w-5' : 'text-white/90'
                                    }`}
                                initial={{ y: 60, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{
                                    duration: 0.5,
                                    delay: i * 0.04,
                                    ease: [0.33, 1, 0.68, 1],
                                }}
                            >
                                {char === ' ' ? '\u00A0' : char}
                            </motion.span>
                        ))}
                    </div>

                    {/* Subtitle */}
                    <motion.p
                        className="text-white/30 text-xs uppercase tracking-[0.3em] mb-10 font-sans"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                    >
                        Photography
                    </motion.p>

                    {/* Progress bar */}
                    <div className="w-48 sm:w-64 h-[1px] bg-white/10 relative overflow-hidden">
                        <motion.div
                            className="absolute inset-y-0 left-0 bg-white/60"
                            initial={{ width: '0%' }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.1, ease: 'linear' }}
                        />
                    </div>

                    {/* Percentage */}
                    <motion.span
                        className="text-white/20 text-xs mt-4 font-mono tabular-nums"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        {progress}%
                    </motion.span>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default Preloader
