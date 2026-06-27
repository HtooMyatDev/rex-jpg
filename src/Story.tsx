import { motion } from 'framer-motion'
import Footer from './components/Footer'
import LinkCard from './components/LinkCard'
import { useSEO } from './hooks/useSEO'
import { useLightbox } from './context/LightboxContext'

const CLOUD_NAME = import.meta.env.VITE_CLOUD_NAME
const cld = (publicId: string) =>
    `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/q_auto,f_auto/${publicId}`

interface ExperienceItem {
    position: string
    organization: string
    year: string
    description: string
}

const EXPERIENCE_DATA: ExperienceItem[] = [
    {
        position: "Photographer & Videographer",
        organization: "MFU Photoclub",
        year: "2025 - Present",
        description: "Documenting university life and student events through dynamic photography and videography. Collaborating with fellow creatives to conceptualize shoots, operate camera equipment, and deliver high-quality visual content that highlights campus culture; such as graduation, and events."
    },
    {
        position: "Media Production Committee Member",
        organization: "Myanmar Students' Association - MFU",
        year: "2026 - Present",
        description: "Working collaboratively in media & production for the association's cultural events and student gatherings. Responsible for visual storytelling, coordinating event coverage, and producing engaging multimedia content to promote the community and preserve memorable moments."
    },
]

const FREELANCE_DATA: ExperienceItem[] = [
    {
        organization: "International Students Club - MFU",
        position: "Event Photographer",
        year: "January 16, 2026",
        description: "Invited to document the students' orientation event, capturing candid moments of new students, group activities, and keynote presentations. Delivered a comprehensive photo collection that showcased the energy and spirit of the orientation program."
    },
]

// ─── Reusable animation variants ─────────────────────────────────────────────

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
}

const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
}

// ─── Animated ExperienceCard ──────────────────────────────────────────────────

const ExperienceCard = ({ position, organization, year, description }: ExperienceItem) => (
    <motion.article
        className='border-b-2 border-[var(--border)] p-4 sm:p-5 flex flex-col gap-4 sm:gap-5'
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
    >
        <div>
            <div className='flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-8 md:gap-10'>
                <h3 className='text-xl sm:text-2xl text-[var(--text)]'>{position}</h3>
                <p className='text-[var(--accent)] text-sm sm:text-base font-sans'>{organization}</p>
            </div>
            <time className='text-[var(--accent)] text-xs sm:text-sm font-sans'>{year}</time>
        </div>
        <p className='text-sm sm:text-base font-sans leading-relaxed text-[var(--text-secondary)]'>
            {description}
        </p>
    </motion.article>
)

// ─── Page ─────────────────────────────────────────────────────────────────────

const Story = () => {
    useSEO({ title: "My Story", description: "Learn about my journey as a photographer living in Thailand." });
    const { openLightbox } = useLightbox()

    return (
        <main className='flex flex-col gap-12 sm:gap-16 md:gap-20'>
            <header className='px-6 sm:px-12 md:px-20 lg:mx-35 flex flex-col justify-center items-center gap-10 sm:gap-12 md:gap-15 pt-6 sm:pt-10'>

                {/* Heading */}
                <motion.h1
                    className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-center leading-tight text-[var(--text)]'
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.7, ease: "easeOut" }}
                >
                    <span className='text-[var(--accent)]'>About me,</span> a
                    <br />
                    Photographer living
                    <br />
                    in Chiang Rai, Thailand.
                </motion.h1>

                {/* Bio paragraph */}
                <motion.p
                    className='text-center text-sm sm:text-base md:text-lg max-w-2xl font-sans text-[var(--text-secondary)]'
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
                >
                    Capturing life's fleeting moments through my lens, I specialize in creating vivid narratives that blend Thailand's rich cultural tapestry with contemporary visual storytelling. With over (1) year of experience, I've had the privilege of working with diverse clients, from local businesses to school organizations, always striving to capture the essence of every moment.
                </motion.p>

                {/* Hero image */}
                <motion.figure
                    className='w-full overflow-hidden relative group cursor-pointer'
                    variants={fadeIn}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                    onClick={() => openLightbox(cld("myPhoto"))}
                >
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
                    <motion.img
                        src={cld("myPhoto")}
                        className='w-full h-48 sm:h-72 md:h-[500px] lg:h-[750px] object-cover'
                        alt="Photographer"
                        loading="lazy"
                        initial={{ scale: 1.06 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
                    />
                </motion.figure>
            </header>

            <section className='px-6 sm:px-12 md:px-20 lg:mx-35 flex flex-col gap-8 sm:gap-10'>

                {/* Experience section */}
                <section>
                    <motion.h2
                        className='text-3xl sm:text-4xl mb-6 sm:mb-8 text-[var(--text)]'
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                        My Experience
                    </motion.h2>
                    <div className='flex flex-col gap-6 sm:gap-10'>
                        {EXPERIENCE_DATA.map((item) => (
                            <ExperienceCard key={item.position} {...item} />
                        ))}
                    </div>
                </section>

                {/* Freelance section */}
                <section>
                    <motion.h2
                        className='text-3xl sm:text-4xl mb-6 sm:mb-8 text-[var(--text)]'
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                        Freelance Journey
                    </motion.h2>
                    {FREELANCE_DATA.map((item) => (
                        <ExperienceCard key={item.position} {...item} />
                    ))}
                </section>
            </section>

            <LinkCard />
            <Footer />
        </main>
    )
}

export default Story
