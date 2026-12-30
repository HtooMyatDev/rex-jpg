import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import Footer from "./components/Footer";
import BlackButton from "./components/BlackButton";
import WhiteButton from "./components/WhiteButton";
import { useSEO } from "./hooks/useSEO";
import { usePhotos } from "./hooks/usePhotos";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 140,
      damping: 18,
    },
  },
};

interface ExperienceItem {
  position: string;
  organization: string;
  year: string;
  description: string;
}

const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    position: "Photographer & Videographer",
    organization: "MFU Photoclub",
    year: "2025 – Present",
    description:
      "Documenting university life and student events through dynamic photography and videography. Collaborating with fellow creatives to conceptualize shoots, operate camera equipment, and deliver visual content that highlights campus culture, graduations, and student events.",
  },
  {
    position: "Media Production Committee Member",
    organization: "Myanmar Students' Association - MFU",
    year: "Oct 2025 – Oct 2026",
    description:
      "Working collaboratively in media and production for the association's cultural events and student gatherings. Responsible for visual storytelling, coordinating event coverage, and producing engaging multimedia content to promote the community and preserve memorable moments.",
  },
];

const FREELANCE_DATA: ExperienceItem[] = [
  {
    organization: "International Students Club - MFU",
    position: "Event Photographer",
    year: "Jan 2026",
    description:
      "Invited to document the students' orientation event, capturing candid moments of new students, group activities, and keynote presentations. Delivered a comprehensive photo collection that showcased the energy and spirit of the orientation program.",
  },
];

const TOOLKIT_ITEMS = [
  { index: "01", label: "Camera", value: "Sony ZV-E10" },
  { index: "02", label: "Lenses", value: "Kitlens 16–50mm · Sigma 56mm f/1.4" },
  { index: "03", label: "Focus", value: "Portrait · Street · Doc" },
  { index: "04", label: "Based In", value: "Chiang Rai, Thailand" },
];

// ─── Animated ExperienceCard ──────────────────────────────────────────────────

const ExperienceCard = ({
  index,
  position,
  organization,
  year,
  description,
}: ExperienceItem & { index: number }) => (
  <motion.article
    className="border-b border-[var(--border)] py-6 sm:py-8 flex flex-col gap-4"
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      type: "spring",
      stiffness: 140,
      damping: 18,
      delay: index * 0.06,
    }}
  >
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-4">
        <span className="text-[var(--accent)] text-xs font-mono tracking-widest">
          {String(index + 1).padStart(2, "0")}
        </span>
        <time className="text-[var(--text-muted)] text-xs sm:text-sm font-mono">
          {year}
        </time>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
        <h3 className="text-2xl sm:text-3xl text-[var(--text)]">{position}</h3>
        <p className="text-[var(--accent)] text-sm sm:text-base font-sans">
          {organization}
        </p>
      </div>
    </div>
    <p className="text-sm sm:text-base font-sans leading-relaxed text-[var(--text-secondary)] max-w-3xl">
      {description}
    </p>
  </motion.article>
);

// ─── Page ─────────────────────────────────────────────────────────────────────

const Story = () => {
  const { profileImageUrl } = usePhotos();
  useSEO({
    title: "Story",
    description:
      "Learn about Htoo Myat Aung's photography journey in Chiang Rai, Thailand.",
  });

  const portraitRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.7,
  });
  const portraitY = useTransform(smoothScroll, [0, 0.5, 1], [28, 0, -24]);

  return (
    <main className="flex flex-col gap-16 sm:gap-20">
      {/* Header + 2-Column Bio & Portrait */}
      <header className="px-6 sm:px-12 md:px-20 lg:mx-35 pt-8 sm:pt-10 flex flex-col gap-10 sm:gap-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            className="text-[var(--accent)] uppercase tracking-widest text-xs sm:text-sm mb-3 font-mono"
            variants={itemVariants}
          >
            Meet Htoo Myat Aung
          </motion.p>
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] text-[var(--text)]"
            variants={itemVariants}
          >
            <span className="text-[var(--accent)]">A Photographer</span> living
            <br />
            in Chiang Rai.
          </motion.h1>
        </motion.div>

        <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-10 md:gap-14 items-start">
          {/* Left: Story / Narrative Bio */}
          <motion.div
            className="flex flex-col gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              className="text-base sm:text-lg leading-relaxed text-[var(--text)] font-sans"
              variants={itemVariants}
            >
              Capturing life&apos;s fleeting moments through my lens, I focus on
              visual storytelling that blends my Myanmar roots and
              Thailand&apos;s cultural tapestry into contemporary portrait,
              street, and documentary work.
            </motion.p>
            <motion.p
              className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] font-sans"
              variants={itemVariants}
            >
              Based around Chiang Rai and Mae Fah Luang University, I&apos;ve
              spent the past year documenting student life, cultural gatherings,
              and quiet street corners—chasing natural light, unguarded emotion,
              and frames that hold onto a moment long after it passes.
            </motion.p>
            <motion.div
              className="flex flex-wrap items-center gap-4 pt-2"
              variants={itemVariants}
            >
              <BlackButton text="Explore Selected Works" to="/Gallery" />
              <WhiteButton text="Behind the Lens" to="/Blog" />
            </motion.div>
          </motion.div>

          {/* Right: Framed Portrait */}
          <motion.figure
            ref={portraitRef}
            style={{ y: portraitY }}
            className="relative border border-[var(--border)] bg-[var(--card-bg)] overflow-hidden will-change-transform"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 20,
              delay: 0.2,
            }}
          >
            {profileImageUrl ? (
              <motion.img
                src={profileImageUrl}
                className="w-full aspect-[4/5] object-cover"
                alt="Htoo Myat Aung in Chiang Rai"
                loading="lazy"
                decoding="async"
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 90,
                  damping: 20,
                  delay: 0.2,
                }}
              />
            ) : (
              <div className="w-full aspect-[4/5] bg-[var(--card-bg)]" />
            )}
            <figcaption className="border-t border-[var(--border)] px-4 py-3 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
              <span>Chiang Rai, TH</span>
              <span>Portrait · Street</span>
            </figcaption>
          </motion.figure>
        </div>
      </header>

      {/* Gear & Focus Strip */}
      <section className="px-6 sm:px-12 md:px-20 lg:mx-35">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 py-8 border-y border-[var(--border)]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {TOOLKIT_ITEMS.map((item) => (
            <motion.div
              key={item.label}
              className="flex flex-col gap-1.5"
              variants={itemVariants}
            >
              <span className="text-[11px] uppercase tracking-widest text-[var(--accent)] font-mono">
                {item.index} · {item.label}
              </span>
              <span className="text-sm sm:text-base text-[var(--text)] font-sans font-medium">
                {item.value}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Experience & Freelance Sections */}
      <section className="px-6 sm:px-12 md:px-20 lg:mx-35 flex flex-col gap-12 sm:gap-16">
        <section>
          <motion.h2
            className="text-3xl sm:text-4xl mb-4 sm:mb-6 text-[var(--text)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
          >
            My Experience
          </motion.h2>
          <div className="border-t border-[var(--border)]">
            {EXPERIENCE_DATA.map((item, idx) => (
              <ExperienceCard key={item.position} index={idx} {...item} />
            ))}
          </div>
        </section>

        <section>
          <motion.h2
            className="text-3xl sm:text-4xl mb-4 sm:mb-6 text-[var(--text)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
          >
            Freelance Journey
          </motion.h2>
          <div className="border-t border-[var(--border)]">
            {FREELANCE_DATA.map((item, idx) => (
              <ExperienceCard key={item.position} index={idx} {...item} />
            ))}
          </div>
        </section>
      </section>

      <Footer />
    </main>
  );
};

export default Story;
