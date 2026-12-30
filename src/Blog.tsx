import { motion, type Variants } from "motion/react";
import { Link } from "react-router";
import Footer from "./components/Footer";

import { useSEO } from "./hooks/useSEO";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

import { usePhotos } from "./hooks/usePhotos";
import { BLOG_POSTS } from "./lib/blogPosts";

const Blog = () => {
  const { getPhotoById } = usePhotos();
  useSEO({
    title: "Blog",
    description:
      "Stories, gear reviews, and behind-the-scenes insights from Htoo Myat Aung's photography journey.",
  });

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
            className="text-[var(--accent)] uppercase tracking-widest text-xs sm:text-sm mb-3 font-mono"
            variants={itemVariants}
          >
            Journal
          </motion.p>
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] text-[var(--text)]"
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
              <div className="relative overflow-hidden aspect-[4/3] bg-[var(--card-bg)]">
                {getPhotoById(post.coverPhotoId)?.image && (
                  <img
                    src={getPhotoById(post.coverPhotoId)?.image}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.03]"
                  />
                )}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[var(--navy-dark)]/70 text-white text-[10px] uppercase tracking-widest font-mono backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] font-mono">
                <time>{post.date}</time>
                <span className="w-1 h-1 rounded-full bg-[var(--accent)]" />
                <span>{post.readTime}</span>
              </div>

              {/* Title & Excerpt */}
              <h2 className="text-xl sm:text-2xl leading-snug text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-200">
                {post.title}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] font-sans leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>

              {/* Read more */}
              <span className="text-xs uppercase tracking-widest text-[var(--accent)] font-mono group-hover:tracking-[0.2em] transition-all duration-300">
                Read more →
              </span>
            </Link>
          </motion.article>
        ))}
      </motion.section>

      <Footer />
    </div>
  );
};

export default Blog;
