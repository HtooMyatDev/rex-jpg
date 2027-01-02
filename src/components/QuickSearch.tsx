import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router";
import { usePhotos } from "../hooks/usePhotos";
import { BLOG_POSTS } from "../lib/blogPosts";

interface QuickSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

type ResultGroup = "Albums" | "Photos" | "Journal" | "Pages";

interface SearchResultItem {
  id: string;
  group: ResultGroup;
  title: string;
  subtitle: string;
  to: string;
  thumbnail?: string;
  searchText: string;
  titleLower: string;
  subtitleLower: string;
  badge?: string;
}

interface ResultSection {
  group: ResultGroup;
  heading: string;
  items: SearchResultItem[];
}

const STATIC_PAGES: SearchResultItem[] = [
  {
    id: "page--home",
    group: "Pages",
    title: "Home",
    subtitle: "Landing page & featured 3D gallery",
    to: "/Home",
    searchText: "home landing main index start portfolio featured carousel",
    titleLower: "home",
    subtitleLower: "landing page & featured 3d gallery",
    badge: "Page",
  },
  {
    id: "page--gallery",
    group: "Pages",
    title: "Gallery",
    subtitle: "Browse photography albums",
    to: "/Gallery",
    searchText: "gallery albums folders collections work portfolio photos",
    titleLower: "gallery",
    subtitleLower: "browse photography albums",
    badge: "Page",
  },
  {
    id: "page--all-photos",
    group: "Pages",
    title: "All Photos",
    subtitle: "Every photo in one grid",
    to: "/Gallery?view=all",
    searchText: "all photos grid every image archive complete gallery",
    titleLower: "all photos",
    subtitleLower: "every photo in one grid",
    badge: "View",
  },
  {
    id: "page--story",
    group: "Pages",
    title: "Story",
    subtitle: "About Htoo Myat Aung & experience",
    to: "/Story",
    searchText: "story about bio experience profile photographer chiang rai myanmar mfu",
    titleLower: "story",
    subtitleLower: "about htoo myat aung & experience",
    badge: "Page",
  },
  {
    id: "page--blog",
    group: "Pages",
    title: "Blog",
    subtitle: "Journal, gear notes & stories",
    to: "/Blog",
    searchText: "blog journal articles posts writing gear behind the lens",
    titleLower: "blog",
    subtitleLower: "journal, gear notes & stories",
    badge: "Page",
  },
  {
    id: "page--services",
    group: "Pages",
    title: "Services",
    subtitle: "Photography packages & availability",
    to: "/Services",
    searchText: "services pricing rates booking packages portrait event shoot hire",
    titleLower: "services",
    subtitleLower: "photography packages & availability",
    badge: "Page",
  },
  {
    id: "page--contact",
    group: "Pages",
    title: "Contact",
    subtitle: "Get in touch or send a message",
    to: "/Contact",
    searchText: "contact email hire message inquiry instagram linkedin reach out",
    titleLower: "contact",
    subtitleLower: "get in touch or send a message",
    badge: "Page",
  },
];

const MAX_PHOTO_RESULTS = 12;

const scoreItem = (item: SearchResultItem, tokens: string[], rawQuery: string): number => {
  let score = 0;
  if (item.titleLower.startsWith(rawQuery)) score += 100;
  else if (item.titleLower.includes(rawQuery)) score += 60;
  else if (item.subtitleLower.includes(rawQuery)) score += 30;

  for (const token of tokens) {
    if (item.titleLower.startsWith(token)) score += 20;
    else if (item.titleLower.includes(token)) score += 12;
    else if (item.subtitleLower.includes(token)) score += 6;
    else score += 2;
  }
  return score;
};

const matchesAllTokens = (searchText: string, tokens: string[]): boolean => {
  for (const token of tokens) {
    if (!searchText.includes(token)) return false;
  }
  return true;
};

const QuickSearchDialog = ({ onClose }: { onClose: () => void }) => {
  const { photoFolders, galleryItems, getPhotoById, loading } = usePhotos();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    inputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const catalog = useMemo(() => {
    const albums: SearchResultItem[] = photoFolders.map((folder) => {
      const countText = `${folder.photos.length} ${
        folder.photos.length === 1 ? "photo" : "photos"
      }`;
      const subtitle = folder.description
        ? `${countText} · ${folder.description}`
        : countText;
      const searchText = [folder.name, folder.slug, folder.description ?? "", "album folder"]
        .join(" ")
        .toLowerCase();

      return {
        id: `album--${folder.slug}`,
        group: "Albums",
        title: folder.name,
        subtitle,
        to: `/Gallery?folder=${folder.slug}`,
        thumbnail: folder.coverImage,
        searchText,
        titleLower: folder.name.toLowerCase(),
        subtitleLower: subtitle.toLowerCase(),
      };
    });

    const photos: SearchResultItem[] = galleryItems.map((photo) => {
      const exifDetail =
        photo.exif.focal && photo.exif.focal !== "Unknown"
          ? photo.exif.focal
          : photo.exif.lens && photo.exif.lens !== "Unknown"
            ? photo.exif.lens
            : photo.exif.camera;
      const subtitle = exifDetail ? `${photo.folder} · ${exifDetail}` : photo.folder;
      const searchText = [
        photo.label,
        photo.folder,
        photo.story,
        photo.filename,
        photo.exif.camera,
        photo.exif.lens,
        photo.exif.focal,
        photo.exif.aperture,
        photo.exif.iso,
        photo.exif.shutter,
      ]
        .join(" ")
        .toLowerCase();

      return {
        id: `photo--${photo.id}`,
        group: "Photos",
        title: photo.label,
        subtitle,
        to: `/Gallery/${photo.id}`,
        thumbnail: photo.thumbnail,
        searchText,
        titleLower: photo.label.toLowerCase(),
        subtitleLower: subtitle.toLowerCase(),
      };
    });

    const journal: SearchResultItem[] = BLOG_POSTS.map((post) => {
      const subtitle = `${post.category} · ${post.readTime}`;
      const searchText = [
        post.title,
        post.category,
        post.excerpt,
        post.date,
        ...post.content,
      ]
        .join(" ")
        .toLowerCase();

      return {
        id: `journal--${post.slug}`,
        group: "Journal",
        title: post.title,
        subtitle,
        to: `/Blog/${post.slug}`,
        thumbnail: getPhotoById(post.coverPhotoId)?.image,
        searchText,
        titleLower: post.title.toLowerCase(),
        subtitleLower: subtitle.toLowerCase(),
      };
    });

    return { albums, photos, journal, pages: STATIC_PAGES };
  }, [photoFolders, galleryItems, getPhotoById]);

  const sections = useMemo<ResultSection[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      const initial: ResultSection[] = [];
      if (catalog.albums.length > 0) {
        initial.push({
          group: "Albums",
          heading: `Albums (${catalog.albums.length})`,
          items: catalog.albums,
        });
      }
      if (catalog.journal.length > 0) {
        initial.push({
          group: "Journal",
          heading: "Journal",
          items: catalog.journal,
        });
      }
      initial.push({
        group: "Pages",
        heading: "Pages",
        items: catalog.pages,
      });
      return initial;
    }

    const tokens = trimmed.split(/\s+/).filter(Boolean);
    const filterAndSort = (list: SearchResultItem[]) =>
      list
        .filter((item) => matchesAllTokens(item.searchText, tokens))
        .map((item) => ({ item, score: scoreItem(item, tokens, trimmed) }))
        .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
        .map((entry) => entry.item);

    const matchedAlbums = filterAndSort(catalog.albums);
    const matchedPhotos = filterAndSort(catalog.photos);
    const matchedJournal = filterAndSort(catalog.journal);
    const matchedPages = filterAndSort(catalog.pages);

    const result: ResultSection[] = [];
    if (matchedAlbums.length > 0) {
      result.push({
        group: "Albums",
        heading: `Albums (${matchedAlbums.length})`,
        items: matchedAlbums,
      });
    }
    if (matchedPhotos.length > 0) {
      const shownPhotos = matchedPhotos.slice(0, MAX_PHOTO_RESULTS);
      result.push({
        group: "Photos",
        heading:
          matchedPhotos.length > MAX_PHOTO_RESULTS
            ? `Photos (${shownPhotos.length} of ${matchedPhotos.length})`
            : `Photos (${matchedPhotos.length})`,
        items: shownPhotos,
      });
    }
    if (matchedJournal.length > 0) {
      result.push({
        group: "Journal",
        heading: `Journal (${matchedJournal.length})`,
        items: matchedJournal,
      });
    }
    if (matchedPages.length > 0) {
      result.push({
        group: "Pages",
        heading: `Pages (${matchedPages.length})`,
        items: matchedPages,
      });
    }

    return result;
  }, [catalog, query]);

  const flatItems = useMemo(
    () => sections.flatMap((section) => section.items),
    [sections],
  );

  const clampedActiveIndex = Math.min(activeIndex, Math.max(0, flatItems.length - 1));

  useEffect(() => {
    if (flatItems.length === 0) return;
    itemRefs.current[clampedActiveIndex]?.scrollIntoView({ block: "nearest" });
  }, [clampedActiveIndex, flatItems.length]);

  const handleSelect = useCallback(
    (item: SearchResultItem) => {
      onClose();
      navigate(item.to);
    },
    [navigate, onClose],
  );

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }

    if (flatItems.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = flatItems[clampedActiveIndex];
      if (target) handleSelect(target);
    }
  };

  let runningIndex = 0;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
      className="fixed inset-0 z-[100] bg-[#0a0f1e]/45 backdrop-blur-[2px] flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <motion.div
        className="w-full max-w-xl bg-[var(--bg)] border border-[var(--border)] rounded shadow-2xl overflow-hidden flex flex-col max-h-[76vh]"
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-dotted border-[var(--border)] shrink-0">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 text-[var(--accent)] shrink-0"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search albums, photos, gear, blog, pages..."
            className="flex-1 min-w-0 bg-transparent text-sm sm:text-base text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none font-sans"
          />

          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="px-1.5 py-0.5 text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
            >
              ×
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text)] border border-[var(--border)] rounded transition-colors cursor-pointer shrink-0"
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto py-2">
          {sections.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="font-display text-lg text-[var(--text)] mb-1">
                No matches found
              </p>
              <p className="text-xs font-mono text-[var(--text-muted)]">
                Try searching for an album, camera, lens, or page name.
              </p>
            </div>
          ) : (
            sections.map((section) => (
              <div key={section.group} className="mb-2 last:mb-0">
                <div className="px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  {section.heading}
                </div>
                <div className="flex flex-col">
                  {section.items.map((item) => {
                    const idx = runningIndex;
                    runningIndex += 1;
                    const isActive = idx === clampedActiveIndex;

                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => handleSelect(item)}
                        className={`w-full text-left px-4 py-2.5 flex items-center gap-3 border-l-2 transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[var(--card-bg)] border-[var(--accent)]"
                            : "border-transparent hover:bg-[var(--card-bg)]/60"
                        }`}
                      >
                        {item.thumbnail ? (
                          <img
                            src={item.thumbnail}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="w-9 h-9 object-cover border border-[var(--border)] shrink-0 bg-[var(--card-bg)]"
                          />
                        ) : (
                          <div className="w-9 h-9 border border-[var(--border)] shrink-0 flex items-center justify-center font-mono text-[10px] uppercase text-[var(--accent)] bg-[var(--card-bg)]">
                            {item.group === "Pages" ? "/" : "·"}
                          </div>
                        )}

                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-[var(--text)] truncate font-display">
                            {item.title}
                          </div>
                          <div className="text-xs text-[var(--text-muted)] truncate font-mono">
                            {item.subtitle}
                          </div>
                        </div>

                        {item.badge && !isActive && (
                          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] shrink-0">
                            {item.badge}
                          </span>
                        )}

                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-[var(--accent)] shrink-0"
                          >
                            →
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Hint Bar */}
        <div className="px-4 py-2.5 border-t border-dotted border-[var(--border)] flex items-center justify-between gap-3 text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] bg-[var(--card-bg)]/50 shrink-0">
          <span>↑↓ navigate · ↵ open · esc close</span>
          {loading && <span className="text-[var(--accent)]">Loading R2 albums...</span>}
        </div>
      </motion.div>
    </motion.div>
  );
};

const QuickSearch = ({ isOpen, onClose }: QuickSearchProps) => (
  <AnimatePresence>
    {isOpen && <QuickSearchDialog onClose={onClose} />}
  </AnimatePresence>
);

export default QuickSearch;
