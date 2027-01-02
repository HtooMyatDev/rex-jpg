import { Suspense, useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import QuickSearch from "./components/QuickSearch";
import ScrollToTop from "./components/ScrollToTop";
import { Outlet, useLocation } from "react-router";
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring } from "motion/react";
import { PhotosProvider } from "./context/PhotosContext";

function App() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }

      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const active = document.activeElement as HTMLElement | null;
        const tag = active?.tagName;
        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          active?.isContentEditable
        ) {
          return;
        }
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <PhotosProvider>
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-[var(--accent)] origin-left z-50 pointer-events-none"
          style={{ scaleX }}
        />
        <NavBar onOpenSearch={() => setSearchOpen(true)} />
        <QuickSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        <AnimatePresence
          mode="wait"
          onExitComplete={() => window.scrollTo({ top: 0, behavior: "instant" })}
        >
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <ScrollToTop />
            <Suspense fallback={null}>
              <Outlet />
            </Suspense>
          </motion.main>
        </AnimatePresence>
      </PhotosProvider>
    </MotionConfig>
  );
}

export default App;
