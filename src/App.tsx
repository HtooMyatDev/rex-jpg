
import NavBar from "./components/NavBar";
import ScrollToTop from "./components/ScrollToTop";
import Preloader from "./components/Preloader";
import { Outlet, useLocation } from 'react-router';
import { motion, AnimatePresence, useScroll } from "motion/react";
import CustomCursor from "./components/CustomCursor";
import { LightboxProvider } from './context/LightboxContext';
import LightboxModal from './components/LightboxModal';
import FloatingScrollToTop from './components/FloatingScrollToTop';

function App() {
    const location = useLocation();
    const { scrollYProgress } = useScroll();

    return (
        <LightboxProvider>
            <Preloader />
            <CustomCursor />
            <ScrollToTop />
            <FloatingScrollToTop />
            <LightboxModal />
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-[var(--accent)] origin-left z-50 pointer-events-none"
                style={{ scaleX: scrollYProgress }}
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
    )
}

export default App;
