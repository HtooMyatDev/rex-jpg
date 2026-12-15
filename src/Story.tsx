import { motion } from "framer-motion";
import Footer from "./components/Footer";

import { useSEO } from "./hooks/useSEO";
import myPhoto from "./assets/profile/myPhoto.jpg";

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
    year: "2025 - Present",
    description:
      "Documenting university life and student events through dynamic photography and videography. Collaborating with fellow creatives to conceptualize shoots, operate camera equipment, and deliver high-quality visual content that highlights campus culture; such as graduation, and events.",
  },
  {
    position: "Media Production Committee Member",
    organization: "Myanmar Students' Association - MFU",
    year: "2025 Oct - 2026 Oct",
    description:
      "Working collaboratively in media & production for the association's cultural events and student gatherings. Responsible for visual storytelling, coordinating event coverage, and producing engaging multimedia content to promote the community and preserve memorable moments.",
  },
];

const FREELANCE_DATA: ExperienceItem[] = [
  {
    organization: "International Students Club - MFU",
    position: "Event Photographer",
    year: "January 16, 2026",
    description:
      "Invited to document the students' orientation event, capturing candid moments of new students, group activities, and keynote presentations. Delivered a comprehensive photo collection that showcased the energy and spirit of the orientation program.",
  },
];

// ─── Reusable animation variants ─────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

// ─── Animated ExperienceCard ──────────────────────────────────────────────────

const ExperienceCard = ({
  position,
  organization,
  year,
  description,
}: ExperienceItem) => (
  <motion.article
    className="border-b-2 border-[var(--border)] p-4 sm:p-5 flex flex-col gap-4 sm:gap-5"
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  >
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-8 md:gap-10">
        <h3 className="text-xl sm:text-2xl text-[var(--text)]">{position}</h3>
        <p className="text-[var(--accent)] text-sm sm:text-base font-sans">
          {organization}
        </p>
      </div>
      <time className="text-[var(--accent)] text-xs sm:text-sm font-mono">
        {year}
      </time>
    </div>
    <p className="text-sm sm:text-base font-sans leading-relaxed text-[var(--text-secondary)]">
      {description}
    </p>
  </motion.article>
);

// ─── Page ─────────────────────────────────────────────────────────────────────

const Story = () => {
  useSEO({
    title: "My Story",
    description: "Learn about my journey as a photographer living in Thailand.",
  });

  return (
    <main className="flex flex-col gap-12 sm:gap-16 md:gap-20">
      <header className="px-6 sm:px-12 md:px-20 lg:px-24 lg:mx-35 pt-8 sm:pt-10 flex flex-col gap-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[var(--accent)] uppercase tracking-widest text-xs font-mono mb-3">
            Meet Htoo Myat Aung
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] text-[var(--text)]">
            <span className="text-[var(--accent)]">A Photographer.</span>
          </h1>
          <h1 className="leading-[1.08] text-[var(--text)]">
            living in Chiang Rai.
          </h1>
        </motion.div>

        {/* Hero image */}
        <div className="flex gap-5 ">
          <motion.figure
            className="w-full overflow-hidden relative group cursor-pointer"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
          >
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
            <motion.img
              src={myPhoto}
              className="w-full h-48 sm:h-72 md:h-[500px] lg:h-[750px] object-cover"
              alt="Photographer"
              loading="lazy"
              initial={{ scale: 1.06 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
            />
          </motion.figure>
        </div>
      </header>

      <section className="px-6 sm:px-12 md:px-20 lg:mx-35 flex flex-col gap-8 sm:gap-10">
        {/* Experience section */}
        <section>
          <motion.h2
            className="text-3xl sm:text-4xl mb-6 sm:mb-8 text-[var(--text)]"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            My Experience
          </motion.h2>
          <div className="flex flex-col gap-6 sm:gap-10">
            {EXPERIENCE_DATA.map((item) => (
              <ExperienceCard key={item.position} {...item} />
            ))}
          </div>
        </section>

        {/* Freelance section */}
        <section>
          <motion.h2
            className="text-3xl sm:text-4xl mb-6 sm:mb-8 text-[var(--text)]"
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

      <Footer />
    </main>
  );
};

export default Story;
