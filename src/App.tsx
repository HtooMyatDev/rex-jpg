import NavBar from "./components/NavBar";
import { Outlet, useLocation } from "react-router";
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring } from "motion/react";

import { LightboxProvider } from "./context/LightboxContext";

function App() {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <LightboxProvider>
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-[var(--accent)] origin-left z-50 pointer-events-none"
          style={{ scaleX }}
        />
        <NavBar />
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </LightboxProvider>
    </MotionConfig>
  );
}

export default App;
