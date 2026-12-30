import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { lazy, Suspense, useRef } from "react";
import { usePhotos } from "../hooks/usePhotos";
import { Link } from "react-router";

const WebGLCurvedCarousel = lazy(() => import("./WebGLCurvedCarousel"));

const HorizontalScrollCarousel = () => {
  const { carouselItems, loading } = usePhotos();
  const introRef = useRef<HTMLElement>(null);
  const endingRef = useRef<HTMLElement>(null);

  const { scrollYProgress: introScroll } = useScroll({
    target: introRef,
    offset: ["start end", "end start"],
  });
  const smoothIntro = useSpring(introScroll, {
    stiffness: 120,
    damping: 20,
    mass: 0.7,
  });
  const introY = useTransform(smoothIntro, [0, 0.45, 1], [48, 0, -24]);
  const introScale = useTransform(smoothIntro, [0, 0.45, 1], [0.92, 1, 0.97]);
  const introOpacity = useTransform(
    smoothIntro,
    [0, 0.25, 0.85, 1],
    [0.2, 1, 1, 0.4],
  );

  const { scrollYProgress: endingScroll } = useScroll({
    target: endingRef,
    offset: ["start end", "end start"],
  });
  const smoothEnding = useSpring(endingScroll, {
    stiffness: 115,
    damping: 19,
    mass: 0.75,
  });
  const endingY = useTransform(smoothEnding, [0, 0.5, 1], [36, 0, -20]);

  return (
    <div className="overflow-hidden">
      {/* Intro Section */}
      <section
        ref={introRef}
        className="relative flex flex-col items-center justify-center gap-3 pt-12 pb-4 sm:pt-16 sm:pb-6"
      >
        <motion.div
          style={{ y: introY, scale: introScale, opacity: introOpacity }}
          className="flex flex-col items-center gap-2 text-center px-4 will-change-transform"
        >
          <h1 className="font-display font-medium text-[clamp(26px,5.5vw,68px)] leading-[1.05] tracking-tight capitalize text-[var(--text)]">
            Captured in frames
          </h1>
          <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Drag, scroll, or click a frame
          </p>
        </motion.div>
      </section>

      {/* Three.js / WebGL Concave Cylinder Gallery */}
      {loading || carouselItems.length === 0 ? (
        <div className="w-full h-[340px] sm:h-[430px] md:h-[520px] flex items-center justify-center font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          {loading ? "Loading gallery..." : "No photos uploaded yet"}
        </div>
      ) : (
        <Suspense
          fallback={
            <div className="w-full h-[340px] sm:h-[430px] md:h-[520px] flex items-center justify-center font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              Loading gallery...
            </div>
          }
        >
          <WebGLCurvedCarousel items={carouselItems} />
        </Suspense>
      )}

      {/* Ending Section */}
      <section
        ref={endingRef}
        className="relative py-24 sm:py-36 flex items-center justify-center overflow-hidden"
      >
        <motion.div
          style={{ y: endingY }}
          className="flex items-baseline gap-2 whitespace-nowrap will-change-transform"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
        >
          <motion.h1
            className="font-display font-medium text-[clamp(24px,5.5vw,68px)] leading-[1.05] tracking-tight capitalize text-[var(--text)]"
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
            <Link
              to="/Gallery"
              className="hover:underline hover:text-[var(--accent)]"
            >
              Gallery
            </Link>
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
