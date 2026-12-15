import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

import GridBackground from "./components/GridBackground";
import Greeting from "./components/Greeting";
import Footer from "./components/Footer";

import { useState, useEffect, useRef } from "react";
import HorizontalScrollCarousel from "./components/HorizontalScrollCarousel";
import { useSEO } from "./hooks/useSEO";

const Home = () => {
  useSEO({
    title: "Photography Portfolio",
    description:
      "Portfolio of Htoo Myat Aung, specializing in portrait, street, and documentary photography.",
  });

  const greetings = [
    { text: "Hello", lang: "en" },
    { text: "Mingalabar", lang: "mm" },
    { text: "สวัสดีครับ", lang: "th" },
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
    { text: "Hej", lang: "da" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHero = useSpring(heroScroll, {
    stiffness: 120,
    damping: 22,
    mass: 0.5,
  });
  const heroY = useTransform(smoothHero, [0, 1], [0, -90]);
  const heroScale = useTransform(smoothHero, [0, 1], [1, 0.92]);
  const heroOpacity = useTransform(smoothHero, [0, 0.85, 1], [1, 0.4, 0]);
  const gridY = useTransform(smoothHero, [0, 1], [0, 80]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % greetings.length);
    }, 3000);

    return () => {
      clearInterval(intervalId);
    };
  }, [greetings.length]);

  return (
    <div>
      {/* Hero Section */}
      <div
        ref={heroRef}
        className="relative px-4 h-screen overflow-hidden flex flex-col justify-center"
      >
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ y: gridY }}
        >
          <GridBackground />
        </motion.div>

        <motion.div
          className="flex justify-center items-center flex-col gap-4 md:gap-5 lg:gap-10 z-10 will-change-transform"
          style={{ y: heroY, scale: heroScale, opacity: heroOpacity }}
        >
          <div className="w-full h-40 sm:h-48 md:h-56 relative">
            <AnimatePresence mode="wait">
              <Greeting key={currentIndex} greeting={greetings[currentIndex]} />
            </AnimatePresence>
          </div>

          <motion.div
            animate={{
              y: [0, 10, 0],
              transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="flex items-center gap-2"
          >
            <svg
              className="w-4 h-4 text-[var(--accent)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              ></path>
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Section */}
      {/* <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16 py-12 border-y border-[var(--border)] bg-[var(--stats-bg)]">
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
                        <span className="text-3xl sm:text-4xl font-display text-[var(--text)]">{stat.number}</span>
                        <span className="text-xs uppercase tracking-widest text-[var(--accent)] font-sans">{stat.label}</span>
                    </motion.div>
                ))}
            </div> */}

      {/* Horizontal Scroll Carousel */}
      <HorizontalScrollCarousel />

      {/* Testimonials Section */}
      {/* <section className="px-6 sm:px-12 md:px-20 lg:mx-35 py-16 sm:py-20">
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

              <span className="text-5xl sm:text-6xl leading-none text-[var(--accent)]/15 absolute top-4 right-6 select-none">
                "
              </span>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] font-sans italic relative z-10">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3 mt-auto">
                <span className="text-2xl">{t.avatar}</span>
                <div>
                  <p className="text-sm font-sans text-[var(--text)]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] font-sans">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </section> */}

      {/* Software Developer Portfolio Link */}

      <Footer />
    </div>
  );
};

export default Home;
