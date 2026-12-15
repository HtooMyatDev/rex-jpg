import { motion } from 'framer-motion'
import { useSEO } from './hooks/useSEO'
import BlackButton from './components/BlackButton'
import Footer from './components/Footer'
import LinkCard from './components/LinkCard'

const NotFound = () => {
    useSEO({ title: "Page Not Found", description: "The page you are looking for does not exist." })

    return (
        <div className="flex flex-col gap-16 sm:gap-20">
            <section className="flex-1 flex flex-col items-center justify-center min-h-[60vh] text-center px-6 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                >
                    <h1 className="text-[clamp(60px,15vw,150px)] leading-none text-[var(--accent)] font-display font-semibold opacity-20">
                        404
                    </h1>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl mt-4 mb-6 text-[var(--text)]">
                        Lost in the <span className="text-[var(--accent)]">darkroom.</span>
                    </h2>
                    <p className="text-[var(--text-secondary)] font-sans max-w-md mx-auto mb-8">
                        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                    </p>
                    <BlackButton text="Back to Home" to="/" />
                </motion.div>
            </section>
            
            <LinkCard />
            <Footer />
        </div>
    )
}

export default NotFound
