import { motion, type Variants } from 'framer-motion'
import { Link } from 'react-router'
import Footer from './components/Footer'
import LinkCard from './components/LinkCard'
import { useSEO } from './hooks/useSEO'

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
}

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
}

export interface BlogPostData {
    id: number
    slug: string
    title: string
    excerpt: string
    date: string
    readTime: string
    coverImage: string
    category: string
    content: string[]
}

const CLOUD_NAME = import.meta.env.VITE_CLOUD_NAME
const cld = (publicId: string) =>
    `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/q_auto,f_auto/${publicId}`

export const BLOG_POSTS: BlogPostData[] = [
    {
        id: 1,
        slug: 'behind-the-lens-mae-sai-murals',
        title: 'Behind the Lens: Mae Sai Street Murals',
        excerpt:
            'Exploring the vibrant street art of Mae Sai and the stories painted on walls that survived the floods.',
        date: 'June 15, 2026',
        readTime: '5 min read',
        coverImage: cld('ArtWork00002'),
        category: 'Behind the Scenes',
        content: [
            'Mae Sai, Thailand\'s northernmost town, holds a special place in my heart. After the devastating floods of 2024, the community came together to rebuild — and part of that rebuilding was through art.',
            'Walking through the streets with my camera, I found murals that told stories of resilience, hope, and cultural identity. Each wall became a canvas for local and visiting artists to express what the town means to them.',
            'I spent three days documenting these murals, returning at different times of day to capture how the changing light transformed each piece. The golden hour light hitting the "Painted Power" mural series became some of my most shared work.',
            'What I learned from this project is that photography isn\'t just about the subject — it\'s about timing, patience, and being present enough to see the story unfolding in front of you.',
            'If you\'re ever in Chiang Rai province, I highly recommend making the trip to Mae Sai. The murals are constantly evolving, and there\'s always something new to discover.',
        ],
    },
    {
        id: 2,
        slug: 'gear-essentials-2026',
        title: 'My Gear Essentials for 2026',
        excerpt:
            'A look at the camera body, lenses, and accessories that make it into my everyday carry bag.',
        date: 'May 28, 2026',
        readTime: '4 min read',
        coverImage: cld('ArtWork00012'),
        category: 'Gear',
        content: [
            'One of the most common questions I get is "what camera do you use?" So here\'s a breakdown of my current kit and why I chose each piece.',
            'My main body is versatile enough for both street and portrait work. I prioritize low-light performance and fast autofocus — two things that matter enormously when you\'re shooting events or candid street scenes.',
            'For lenses, I keep it simple: a 35mm prime for street work (it forces you to move and compose with your feet), a 50mm f/1.4 for portraits and low-light situations, and a 24-70mm zoom for events where I need flexibility.',
            'Accessories-wise, I always carry a few extra batteries, a small LED panel for fill light during golden hour portraits, and a rain cover — Chiang Rai\'s weather can change in minutes.',
            'My philosophy with gear is this: the best camera is the one you have with you. Don\'t let equipment anxiety stop you from shooting. Master what you have, then upgrade when your skills outgrow your tools.',
        ],
    },
    {
        id: 3,
        slug: 'first-year-of-photography',
        title: 'What I Learned from My First Year of Photography',
        excerpt:
            'Reflections on growth, mistakes, and the moments that shaped my creative eye during year one.',
        date: 'April 10, 2026',
        readTime: '6 min read',
        coverImage: cld('ArtWork00001'),
        category: 'Personal',
        content: [
            'One year ago, I picked up a camera with serious intent for the first time. Looking back at my earliest photos, I can see how far I\'ve come — and how much further I have to go.',
            'The biggest lesson? Shoot more, think less. In the beginning, I\'d spend so much time worrying about settings and composition rules that I\'d miss the moment entirely. Now, I trust my instincts more and let the camera be an extension of my eye.',
            'I also learned the importance of having a community. Joining MFU Photoclub was a turning point. Being surrounded by other creatives who push you, critique your work honestly, and celebrate your wins is invaluable.',
            'Mistakes I made: shooting everything in auto mode for too long, not backing up my photos (I lost a month of work to a corrupt SD card), and comparing my day-one work to someone else\'s year-ten work.',
            'If you\'re starting out, here\'s my advice: shoot every day, even if it\'s just with your phone. Study light — it\'s the single most important element in photography. And most importantly, shoot what you love. The passion shows in the work.',
            'Year two is about pushing boundaries: more documentary projects, experimenting with film photography, and building a body of work that tells a cohesive story about life in Northern Thailand.',
        ],
    },
]

const Blog = () => {
    useSEO({
        title: 'Blog',
        description:
            'Stories, gear reviews, and behind-the-scenes insights from Htoo Myat Aung\'s photography journey.',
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
                        Journal
                    </motion.p>
                    <motion.h1
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-[var(--text)]"
                        variants={itemVariants}
                    >
                        <span className="text-[var(--accent)]">Behind</span> the lens.
                    </motion.h1>
                </motion.div>
            </header>

            {/* Blog Posts Grid */}
            <motion.section
                className="px-6 sm:px-12 md:px-20 lg:mx-35 grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                {BLOG_POSTS.map((post) => (
                    <motion.article key={post.id} variants={itemVariants}>
                        <Link
                            to={`/Blog/${post.slug}`}
                            className="group flex flex-col gap-4 no-underline"
                        >
                            {/* Cover Image */}
                            <div className="relative overflow-hidden aspect-[4/3]">
                                <img
                                    src={post.coverImage}
                                    alt={post.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.03]"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-[var(--navy-dark)]/70 text-white text-[10px] uppercase tracking-widest font-sans backdrop-blur-sm">
                                        {post.category}
                                    </span>
                                </div>
                            </div>

                            {/* Meta */}
                            <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] font-sans">
                                <time>{post.date}</time>
                                <span className="w-1 h-1 rounded-full bg-[var(--accent)]" />
                                <span>{post.readTime}</span>
                            </div>

                            {/* Title & Excerpt */}
                            <h2 className="text-xl sm:text-2xl text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-200">
                                {post.title}
                            </h2>
                            <p className="text-sm text-[var(--text-secondary)] font-sans leading-relaxed line-clamp-3">
                                {post.excerpt}
                            </p>

                            {/* Read more */}
                            <span className="text-xs uppercase tracking-widest text-[var(--accent)] font-sans group-hover:tracking-[0.2em] transition-all duration-300">
                                Read more →
                            </span>
                        </Link>
                    </motion.article>
                ))}
            </motion.section>

            <LinkCard />
            <Footer />
        </div>
    )
}

export default Blog
