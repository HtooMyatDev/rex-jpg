import { AnimatePresence, motion } from 'framer-motion'

import GridBackground from './components/GridBackground'
import Greeting from './components/Greeting'
import WhiteButton from './components/WhiteButton'
import BlackButton from './components/BlackButton'
import Footer from './components/Footer'

import { useState, useEffect } from 'react'
import HorizontalScrollCarousel from './components/HorizontalScrollCarousel'
import LinkCard from './components/LinkCard'
import { useSEO } from './hooks/useSEO'
import { useLightbox } from './context/LightboxContext'

const CLOUD_NAME = import.meta.env.VITE_CLOUD_NAME
const cld = (publicId: string) =>
    `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/q_auto,f_auto/${publicId}`

// ─── Testimonials Data ─────────────────────────────────────────────────────────
interface Testimonial {
    name: string
    role: string
    quote: string
    avatar: string
}

const TESTIMONIALS: Testimonial[] = [
    {
        name: 'International Students Club',
        role: 'MFU Orientation Event',
        quote:
            'Htoo captured the energy and spirit of our orientation perfectly. The photos tell the story of that day better than words ever could. Highly recommended!',
        avatar: '🎓',
    },
    {
        name: 'MFU Photoclub',
        role: 'Event Documentation',
        quote:
            'An incredible eye for detail and composition. Every photo delivered was gallery-worthy. Working with Htoo is always a pleasure — professional and creative.',
        avatar: '📸',
    },
]

const Home = () => {
    useSEO({ title: "Photography Portfolio", description: "Portfolio of Htoo Myat Aung, specializing in portrait, street, and documentary photography." });
    const { openLightbox } = useLightbox();

    const greetings = [
        { text: "Hello", lang: "en" },
        { text: "Hola", lang: "es" },
        { text: "Bonjour", lang: "fr" },
        { text: "Hallo", lang: "de" },
        { text: "Ciao", lang: "it" },
        { text: "Olá", lang: "pt" },
        { text: "Merhaba", lang: "tr" },
        { text: "Zdravstvuyte", lang: "ru" },
        { text: "こんにちは", lang: "ja" },
        { text: "你好", lang: "zh" },
        { text: "नमस्ते", lang: "hi" },
        { text: "مرحبا", lang: "ar" },
        { text: "안녕하세요", lang: "ko" },
        { text: "Yassas", lang: "el" },
        { text: "Hej", lang: "da" }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % greetings.length)
        }, 3000);

        return () => {
            clearInterval(intervalId)
        }
    }, [greetings.length])

    return (
        <div>
            {/* Hero Section */}
            <div className="relative px-4 pt-32 pb-16 sm:pt-40 sm:pb-20 md:pt-48 md:pb-24 overflow-hidden min-h-[75vh] flex flex-col justify-center">
                <GridBackground />

                <div className="flex justify-center items-center flex-col gap-4 md:gap-5 lg:gap-10 z-10">
                    <div className="w-full h-40 sm:h-48 md:h-56 relative">
                        <AnimatePresence mode="wait">
                            <Greeting key={currentIndex} greeting={greetings[currentIndex]} />
                        </AnimatePresence>
                    </div>

                    <p className='text-[12px] sm:text-[16px] font-sans text-[var(--text-secondary)]'>Scroll down to explore</p>
                    <motion.div animate={{
                        y: [0, 10, 0],
                        transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }} className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </motion.div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16 py-12 border-y border-[var(--border)] bg-[var(--stats-bg)]">
                {[
                    { number: "01", label: "Year Experience" },
                    { number: "50+", label: "Photos Captured" },
                    { number: "2", label: "Happy Clients" }
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        className="flex flex-col items-center gap-2"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2 }}
                    >
                        <span className="text-3xl sm:text-4xl font-serif text-[var(--text)]">{stat.number}</span>
                        <span className="text-xs uppercase tracking-widest text-[var(--accent)] font-sans">{stat.label}</span>
                    </motion.div>
                ))}
            </div>

            {/* Horizontal Scroll Carousel */}
            <HorizontalScrollCarousel />

            {/* Testimonials Section */}
            <section className="px-6 sm:px-12 md:px-20 lg:mx-35 py-16 sm:py-20">
                <motion.h2
                    className="text-3xl sm:text-4xl mb-10 sm:mb-16 text-center text-[var(--text)]"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                >
                    What <span className="text-[var(--accent)]">clients</span> say
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                    {TESTIMONIALS.map((t, i) => (
                        <motion.blockquote
                            key={t.name}
                            className="flex flex-col gap-5 p-6 sm:p-8 border border-[var(--border)] bg-[var(--card-bg)] relative"
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                        >
                            {/* Quote Mark */}
                            <span className="text-5xl sm:text-6xl leading-none text-[var(--accent)]/15 absolute top-4 right-6 select-none">
                                "
                            </span>

                            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] font-sans italic relative z-10">
                                "{t.quote}"
                            </p>

                            <div className="flex items-center gap-3 mt-auto">
                                <span className="text-2xl">{t.avatar}</span>
                                <div>
                                    <p className="text-sm font-sans text-[var(--text)]">{t.name}</p>
                                    <p className="text-xs text-[var(--text-muted)] font-sans">{t.role}</p>
                                </div>
                            </div>
                        </motion.blockquote>
                    ))}
                </div>
            </section>

            {/* Meet Section */}
            <div className="px-6 sm:px-10 md:px-20 lg:px-40 flex flex-col md:flex-row justify-center items-center gap-10 md:gap-16 py-16 md:py-0">
                {/* Left Side */}
                <div className="flex flex-col justify-center gap-5 w-full md:w-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] w-fit">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-xs uppercase tracking-widest text-[var(--accent)] font-sans">Available for work</span>
                    </div>
                    <h1 className='text-4xl sm:text-5xl lg:text-6xl text-[var(--text)]'>Meet, <br />
                        Htoo Myat Aung.
                    </h1>
                    <p className='text-sm sm:text-base max-w-md text-[var(--text-secondary)]'>Capturing moments, telling stories through the lens. Specializing in portrait, street, and documentary photography.</p>
                    <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                        <BlackButton text="Check Gallery" to="/Gallery" />
                        <WhiteButton text="Get in Touch" to="/Contact" />
                    </div>
                </div>
                {/* Right Side */}
                <div className="w-full md:w-auto flex justify-center">
                    <img 
                        src={cld("myPhoto")} 
                        className='w-full max-w-sm md:w-80 lg:w-96 md:h-80 lg:h-96 object-cover cursor-pointer hover:opacity-90 transition-opacity' 
                        alt="Htoo Myat Aung" 
                        loading="lazy" 
                        onClick={() => openLightbox(cld("myPhoto"))}
                    />
                </div>
            </div>

            {/* Software Developer Portfolio Link */}
            <LinkCard />
            <Footer />
        </div>
    );
};

export default Home;
