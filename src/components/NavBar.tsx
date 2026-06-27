import { useScroll, useMotionValueEvent, motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import ThemeToggle from './ThemeToggle'

const NavBar = () => {
    const { scrollY } = useScroll()
    const [hidden, setHidden] = useState(false)
    const location = useLocation()

    useMotionValueEvent(scrollY, "change", (current) => {
        const previous = scrollY.getPrevious() ?? 0
        if (current > previous && current > 150) {
            setHidden(true)
        }
        else {
            setHidden(false)
        }
    })

    const isActive = (path: string) => {
        if (path === '/') {
            return location.pathname === '/' || location.pathname === '/Home'
        }
        return location.pathname === path || location.pathname.startsWith(path + '/')
    }

    const navItems = [
        { path: '/Home', label: 'Home' },
        { path: '/Gallery', label: 'Gallery' },
        { path: '/Story', label: 'Story' },
        { path: '/Blog', label: 'Blog' },
        { path: '/Contact', label: 'Contact' },
    ]

    return (
        <motion.nav
            className="w-full flex justify-center items-center gap-3 p-3 sm:p-5 sticky top-3 sm:top-5 z-50"
            animate={hidden ? "hidden" : "visible"}
            variants={{
                hidden: { y: "-200%", opacity: 0 },
                visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
        >
            <div className="flex border border-[var(--border)] rounded divide-x-2 divide-dotted divide-[var(--border)] overflow-x-auto scrollbar-hide bg-[var(--nav-bg)] backdrop-blur-sm max-w-[calc(100vw-80px)] sm:max-w-none">
                {navItems.map((item) => (
                    <Link to={item.path} key={item.path}
                        className='px-2.5 sm:px-5 md:px-8 py-2.5 sm:py-4 flex justify-center items-center gap-1.5 sm:gap-3 text-[10px] sm:text-sm text-[var(--text)] shrink-0'>
                        <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 border border-[var(--accent)] shrink-0 ${isActive(item.path) ? 'bg-[var(--accent)]' : 'bg-transparent'}`}></div>
                        <div className="whitespace-nowrap">{item.label}</div>
                    </Link>
                ))}
            </div>
            <ThemeToggle />
        </motion.nav>
    )
}

export default NavBar
