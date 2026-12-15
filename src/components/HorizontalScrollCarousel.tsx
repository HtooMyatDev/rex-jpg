import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";
import Card from "./Card";

import { carouselItems, type CarouselItem } from "../lib/photos";

const HorizontalScrollCarousel = () => {
  const introRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const endingRef = useRef<HTMLElement>(null);

  // Intro section: spring-damped scale + lift as it scrolls through view
  const { scrollYProgress: introScroll } = useScroll({
    target: introRef,
    offset: ["start end", "end start"],
  });
  const smoothIntro = useSpring(introScroll, {
    stiffness: 120,
    damping: 20,
    mass: 0.7,
  });
  const introY = useTransform(smoothIntro, [0, 0.45, 1], [56, 0, -32]);
  const introScale = useTransform(smoothIntro, [0, 0.45, 1], [0.9, 1, 0.96]);
  const introOpacity = useTransform(
    smoothIntro,
    [0, 0.25, 0.85, 1],
    [0.2, 1, 1, 0.4],
  );

  // Desktop horizontal carousel: spring inertia + velocity tilt
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.6,
  });
  const x = useTransform(smoothProgress, [0, 1], ["0%", "-75%"]);

  const scrollVelocity = useVelocity(smoothProgress);
  const rawSkew = useTransform(scrollVelocity, [-1.5, 0, 1.5], [3.5, 0, -3.5]);
  const skewX = useSpring(rawSkew, { stiffness: 220, damping: 26 });

  // Ending section: gentle vertical spring drift
  const { scrollYProgress: endingScroll } = useScroll({
    target: endingRef,
    offset: ["start end", "end start"],
  });
  const smoothEnding = useSpring(endingScroll, {
    stiffness: 115,
    damping: 19,
    mass: 0.75,
  });
  const endingY = useTransform(smoothEnding, [0, 0.5, 1], [44, 0, -28]);

  return (
    <div>
      {/* Intro Section */}
      <section
        ref={introRef}
        className="relative flex items-center justify-center py-12 sm:py-16"
      >
        <motion.h1
          style={{ y: introY, scale: introScale, opacity: introOpacity }}
          className="font-display font-medium text-[clamp(26px,5.5vw,68px)] leading-[1.05] tracking-tight  text-center px-4 text-[var(--text)] will-change-transform"
        >
          Capture in Mae Sai
        </motion.h1>
      </section>

      {/* Desktop: sticky horizontal parallax scroll with spring inertia */}
      <div className="hidden md:block">
        <div ref={containerRef} className="relative h-[300vh]">
          <div className="sticky top-0 h-screen mx-auto flex items-center overflow-hidden">
            <motion.div
              className="flex gap-8 px-10 will-change-transform pl-[calc(50vw-200px)]"
              style={{ x, skewX }}
            >
              {carouselItems.map((item: CarouselItem) => (
                <Card item={item} key={item.id} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile: horizontal snap scroll row with spring card entrance */}
      <div className="md:hidden w-full overflow-x-auto snap-x snap-mandatory flex gap-4 px-6 py-8 scrollbar-hide">
        {carouselItems.map((item: CarouselItem, idx: number) => (
          <motion.div
            key={item.id}
            className="snap-center shrink-0"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              type: "spring",
              stiffness: 160,
              damping: 18,
              delay: idx * 0.08,
            }}
          >
            <Card item={item} mobile />
          </motion.div>
        ))}
      </div>

      {/* Ending Section */}
      <section
        ref={endingRef}
        className="relative h-48 sm:h-screen flex items-center justify-center overflow-hidden"
      >
        <motion.div
          style={{ y: endingY }}
          className="flex items-baseline gap-2 whitespace-nowrap will-change-transform"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
        >
          <motion.h1
            className="font-display font-medium text-[clamp(24px,5.5vw,68px)] leading-[1.05] tracking-tight text-[var(--text)]"
            variants={{
              hidden: { opacity: 0, x: -40, scale: 0.96 },
              visible: {
                opacity: 1,
                x: 0,
                scale: 1,
                transition: {
                  type: "spring",
                  stiffness: 170,
                  damping: 18,
                  mass: 0.8,
                },
              },
            }}
          >
            More on{" "}
            <a
              href="/Gallery"
              className="hover:underline hover:text-(--accent) "
            >
              Gallery
            </a>
          </motion.h1>
          <motion.div
            className="bg-[var(--accent)] shrink-0 mb-[0.15em]"
            style={{
              width: "clamp(5px, 1.2vw, 14px)",
              height: "clamp(5px, 1.2vw, 14px)",
            }}
            variants={{
              hidden: { opacity: 0, scale: 0, y: -16 },
              visible: {
                opacity: 1,
                scale: 1,
                y: 0,
                transition: {
                  type: "spring",
                  stiffness: 360,
                  damping: 14,
                  delay: 0.25,
                },
              },
            }}
          />
        </motion.div>
      </section>
    </div>
  );
};

export default HorizontalScrollCarousel;
