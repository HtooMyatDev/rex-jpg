import { useParams, Link } from 'react-router'
import { motion } from 'framer-motion'
import { BLOG_POSTS } from './Blog'
import Footer from './components/Footer'
import { useSEO } from './hooks/useSEO'
import BlackButton from './components/BlackButton'

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
}

const BlogPost = () => {
    const { slug } = useParams<{ slug: string }>()
    const post = BLOG_POSTS.find((p) => p.slug === slug)

    useSEO({
        title: post?.title || 'Blog Post',
        description: post?.excerpt || '',
        image: post?.coverImage,
    })

    if (!post) {
        return (
            <div className="flex flex-col gap-16">
                <section className="flex-1 flex flex-col items-center justify-center min-h-[60vh] text-center px-6 gap-6">
                    <h1 className="text-4xl text-[var(--text)]">Post not found</h1>
                    <p className="text-[var(--text-secondary)] font-sans">The blog post you're looking for doesn't exist.</p>
                    <BlackButton text="Back to Blog" to="/Blog" />
                </section>
                <Footer />
            </div>
        )
    }

    // Find adjacent posts for navigation
    const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === slug)
    const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null
    const nextPost = currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : null

    return (
        <div className="flex flex-col gap-16 sm:gap-20">
            {/* Hero Image */}
            <motion.div
                className="w-full h-[40vh] sm:h-[50vh] md:h-[60vh] overflow-hidden relative"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-dark)]/60 to-transparent" />

                {/* Back button */}
                <Link
                    to="/Blog"
                    className="absolute top-6 left-6 sm:top-8 sm:left-8 text-white/70 hover:text-white text-xs uppercase tracking-widest font-mono transition-colors duration-200 flex items-center gap-2"
                >
                    ← Back to Journal
                </Link>
            </motion.div>

            {/* Article Content */}
            <article className="px-6 sm:px-12 md:px-20 lg:px-40 xl:px-60 -mt-20 relative z-10">
                <motion.div
                    className="flex flex-col gap-6"
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                        <span className="px-3 py-1 bg-[var(--accent)] text-white uppercase tracking-widest">
                            {post.category}
                        </span>
                        <time className="text-[var(--text-muted)]">{post.date}</time>
                        <span className="w-1 h-1 rounded-full bg-[var(--accent)]" />
                        <span className="text-[var(--text-muted)]">{post.readTime}</span>
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-[var(--text)]">
                        {post.title}
                    </h1>

                    {/* Content paragraphs */}
                    <div className="flex flex-col gap-5 mt-4">
                        {post.content.map((paragraph, i) => (
                            <motion.p
                                key={i}
                                className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] font-sans"
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.05 }}
                            >
                                {paragraph}
                            </motion.p>
                        ))}
                    </div>
                </motion.div>
            </article>

            {/* Post Navigation */}
            <nav className="px-6 sm:px-12 md:px-20 lg:px-40 xl:px-60 border-t border-[var(--border)] pt-8 grid grid-cols-2 gap-8">
                {prevPost ? (
                    <Link to={`/Blog/${prevPost.slug}`} className="group flex flex-col gap-1">
                        <span className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-mono">← Previous</span>
                        <span className="font-display text-base sm:text-lg text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-200">
                            {prevPost.title}
                        </span>
                    </Link>
                ) : <div />}

                {nextPost ? (
                    <Link to={`/Blog/${nextPost.slug}`} className="group flex flex-col gap-1 text-right ml-auto">
                        <span className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-mono">Next →</span>
                        <span className="font-display text-base sm:text-lg text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-200">
                            {nextPost.title}
                        </span>
                    </Link>
                ) : <div />}
            </nav>

            <Footer />
        </div>
    )
}

export default BlogPost
