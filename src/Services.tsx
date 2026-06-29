import { motion, type Variants } from 'framer-motion'
import Footer from './components/Footer'
import LinkCard from './components/LinkCard'
import BlackButton from './components/BlackButton'
import { useSEO } from './hooks/useSEO'

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
    },
}

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
}

interface ServicePackage {
    title: string
    subtitle: string
    price: string
    description: string
    includes: string[]
    highlight?: boolean
}

const SERVICES: ServicePackage[] = [
    {
        title: 'Portrait & Graduation',
        subtitle: 'MFU Campus · Couples · Personal Branding',
        price: '฿1,800',
        description:
            'Perfect for university graduates, student couples, or fresh portraits for your portfolio. We\'ll walk around the scenic spots of Chiang Rai or the MFU campus to capture natural, authentic moments.',
        includes: [
            '1.5-hour outdoor session',
            'Location guidance (Campus/Cafe)',
            '25+ professionally color-graded photos',
            'All unedited JPEG files included',
            'Digital delivery via Google Drive within 7 days',
        ],
    },
    {
        title: 'Event & Campus Coverage',
        subtitle: 'Graduation Days · Club Events · Festivals',
        price: '฿3,500',
        description:
            'Documenting the energy of your special day. From full-day graduation celebrations with family to university club events and local ceremonies around Chiang Rai.',
        includes: [
            'Half-day coverage (Up to 4 hours)',
            'Candid interactions + group portraits',
            '80+ color-corrected photos',
            '3-day "Sneak Peek" highlights (5 photos)',
            'High-resolution download link',
        ],
        highlight: true,
    },
    {
        title: 'Cafe & Small Brand Content',
        subtitle: 'Menu Items · Product Shoots · Cafe Vibe',
        price: '฿2,500',
        description:
            'Designed for Chiang Rai’s thriving cafe culture and local independent brands. High-quality visual content to make your social media feed stand out.',
        includes: [
            '2-hour on-location shoot',
            'Product close-ups + interior lifestyle shots',
            '30+ edited marketing images',
            'Standard commercial rights for social media',
            'Ready-to-post 4:5 vertical crops included',
        ],
    },
]

const ServiceCard = ({ service, index }: { service: ServicePackage; index: number }) => (
    <motion.article
        className={`relative flex flex-col gap-6 p-6 sm:p-8 border transition-colors duration-300
            ${service.highlight
                ? 'border-[var(--accent)] bg-[var(--navy-dark)]/[0.03] dark:bg-white/[0.03]'
                : 'border-[var(--border)]'
            }`}
        variants={itemVariants}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
    >
        {service.highlight && (
            <span className="absolute -top-3 right-6 px-3 py-1 bg-[var(--accent)] text-white text-[10px] uppercase tracking-widest font-sans">
                Popular
            </span>
        )}

        <div className="flex flex-col gap-2">
            <span className="text-[var(--accent)] text-xs uppercase tracking-widest font-sans">
                0{index + 1}
            </span>
            <h3 className="text-2xl sm:text-3xl text-[var(--text)]">{service.title}</h3>
            <p className="text-sm text-[var(--text-muted)] font-sans">{service.subtitle}</p>
            <p className="text-xl font-semibold text-[var(--text)] mt-1">{service.price}</p>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] font-sans">
            {service.description}
        </p>

        <div className="flex flex-col gap-2 mt-2">
            <p className="text-xs uppercase tracking-widest text-[var(--accent)] font-sans">
                What's included
            </p>
            <ul className="flex flex-col gap-1.5">
                {service.includes.map((item) => (
                    <li
                        key={item}
                        className="text-sm text-[var(--text-secondary)] font-sans flex items-start gap-2"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                        {item}
                    </li>
                ))}
            </ul>
        </div>

        <div className="mt-auto pt-4">
            <BlackButton text="Book This Session" to="/Contact" />
        </div>
    </motion.article>
)

const Services = () => {
    useSEO({
        title: 'Services',
        description:
            'Photography services by Htoo Myat Aung — portrait sessions, event coverage, and commercial photography in Chiang Rai, Thailand.',
    })

    return (
        <div className="flex flex-col gap-16 sm:gap-20">
            {/* Header */}
            <header className="px-6 sm:px-12 md:px-20 lg:mx-35 flex flex-col gap-6 pt-8 sm:pt-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.p
                        className="text-[var(--accent)] uppercase tracking-widest text-xs sm:text-sm mb-3 font-sans"
                        variants={itemVariants}
                    >
                        Services
                    </motion.p>
                    <motion.h1
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-[var(--text)]"
                        variants={itemVariants}
                    >
                        <span className="text-[var(--accent)]">What I</span> offer.
                    </motion.h1>
                    <motion.p
                        className="text-sm sm:text-base max-w-xl mt-4 text-[var(--text-secondary)] font-sans leading-relaxed"
                        variants={itemVariants}
                    >
                        Every project is unique. I work closely with each client to understand their
                        vision and deliver images that exceed expectations.
                    </motion.p>
                </motion.div>
            </header>

            {/* Service Cards */}
            <motion.section
                className="px-6 sm:px-12 md:px-20 lg:mx-35 grid md:grid-cols-3 gap-6 sm:gap-8"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                {SERVICES.map((service, i) => (
                    <ServiceCard key={service.title} service={service} index={i} />
                ))}
            </motion.section>

            {/* Process Section */}
            <section className="px-6 sm:px-12 md:px-20 lg:mx-35">
                <motion.h2
                    className="text-3xl sm:text-4xl mb-8 sm:mb-12 text-[var(--text)]"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    How it works
                </motion.h2>

                <motion.div
                    className="grid sm:grid-cols-2 md:grid-cols-4 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {[
                        { step: '01', title: 'Inquiry', desc: 'Reach out via the contact form or email. Tell me about your project.' },
                        { step: '02', title: 'Plan', desc: 'We discuss concepts, location, timing, and creative direction.' },
                        { step: '03', title: 'Shoot', desc: 'The fun part — we bring the vision to life together.' },
                        { step: '04', title: 'Deliver', desc: 'Receive your edited gallery within 5–7 business days.' },
                    ].map((item) => (
                        <motion.div key={item.step} className="flex flex-col gap-3" variants={itemVariants}>
                            <span className="text-4xl text-[var(--accent)]/20">{item.step}</span>
                            <h3 className="text-lg text-[var(--text)]">{item.title}</h3>
                            <p className="text-sm text-[var(--text-secondary)] font-sans leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            <LinkCard />
            <Footer />
        </div>
    )
}

export default Services
