import { useScroll, useMotionValueEvent, motion } from "motion/react";
import { useState } from "react";
import { Link, useLocation } from "react-router";

const IS_MAC =
  typeof navigator !== "undefined" &&
  /Mac|iPod|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);

const NavBar = ({ onOpenSearch }: { onOpenSearch: () => void }) => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const location = useLocation();

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (current > previous && current > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const isActive = (path: string) => {
    const currentPath = location.pathname.toLowerCase();
    const targetPath = path.toLowerCase();

    if (targetPath === "/" || targetPath === "/home") {
      return currentPath === "/" || currentPath === "/home";
    }
    return (
      currentPath === targetPath || currentPath.startsWith(`${targetPath}/`)
    );
  };

  const navItems = [
    { path: "/Home", label: "Home" },
    { path: "/Gallery", label: "Gallery" },
    { path: "/Story", label: "Story" },
    { path: "/Blog", label: "Blog" },
    { path: "/Contact", label: "Contact" },
  ];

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
      <div className="flex border border-[var(--border)] rounded divide-x-2 divide-dotted divide-[var(--border)] overflow-x-auto overflow-y-hidden scrollbar-hide bg-[var(--nav-bg)] backdrop-blur-sm shadow-[0_4px_20px_-6px_rgba(10,15,30,0.08)] max-w-full sm:max-w-none font-mono">
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              to={item.path}
              key={item.path}
              className={`relative group px-2.5 sm:px-5 md:px-8 py-2.5 sm:py-4 flex justify-center items-center gap-1.5 sm:gap-3 text-[10px] sm:text-sm shrink-0 transition-colors duration-200 hover:bg-[var(--accent)]/[0.05] ${
                active
                  ? "text-[var(--text)]"
                  : "text-[var(--text)]/75 hover:text-[var(--text)]"
              }`}
            >
              {active && (
                <>
                  <motion.span
                    layoutId="nav-active-bg"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[var(--accent)]/[0.07] pointer-events-none"
                  />
                  <motion.span
                    layoutId="nav-active-bar"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent)] pointer-events-none"
                  />
                </>
              )}
              <div className="relative w-1.5 h-1.5 sm:w-2 sm:h-2 border border-[var(--accent)] shrink-0 z-10 group-hover:border-[var(--accent)]">
                {active && (
                  <motion.span
                    layoutId="nav-active-dot"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 bg-[var(--accent)]"
                  />
                )}
              </div>
              <div className="relative z-10 whitespace-nowrap">{item.label}</div>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Quick search"
          title={`Quick search (${IS_MAC ? "⌘K" : "Ctrl K"})`}
          className="px-2.5 sm:px-4 md:px-5 py-2.5 sm:py-4 flex justify-center items-center gap-2 text-[10px] sm:text-sm text-[var(--text)] hover:bg-[var(--accent)]/[0.05] hover:text-[var(--accent)] transition-colors duration-200 shrink-0 cursor-pointer"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className="hidden md:inline font-mono text-[11px] text-[var(--text-muted)]">
            {IS_MAC ? "⌘K" : "Ctrl K"}
          </span>
        </button>
      </div>
    </motion.nav>
  );
};

export default NavBar;
