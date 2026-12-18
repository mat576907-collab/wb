import { MotionConfig } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { DirectorySection } from './components/DirectorySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SpotlightModal } from './components/SpotlightModal';
import { SupportSection } from './components/SupportSection';
import { CATEGORIES } from './data/collections';
import rawSites from './data/sites.json';
import type { CategoryKey, SiteEntry } from './types/site';

const sites = rawSites as SiteEntry[];

const SAVED_STORAGE_KEY = 'website-hub:saved-ids';
const RECENT_STORAGE_KEY = 'website-hub:recent-ids';
const THEME_STORAGE_KEY = 'website-hub:theme';

function readStoredList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Ignore storage error
    }
    return true;
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => readStoredList(SAVED_STORAGE_KEY));
  const [recentIds, setRecentIds] = useState<string[]>(() => readStoredList(RECENT_STORAGE_KEY));
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [spotlightSite, setSpotlightSite] = useState<SiteEntry | null>(null);
  const [spotlightPool, setSpotlightPool] = useState<SiteEntry[]>(sites);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage error
    }
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage error
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage error
    }
  }, [recentIds]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const stats = useMemo(() => {
    let free = 0;
    let openSource = 0;
    for (const s of sites) {
      if (s.price === 'free') free++;
      if (s.price === 'open-source') openSource++;
    }
    return {
      total: sites.length,
      free,
      openSource,
      categories: CATEGORIES.length - 1,
    };
  }, []);

  const showcaseSites = useMemo(() => {
    const preferred = ['100,000 Stars', 'ZType'];
    const picked = preferred
      .map((name) => sites.find((s) => s.name === name))
      .filter((s): s is SiteEntry => Boolean(s));
    return picked.length >= 2 ? picked : sites.slice(0, 2);
  }, []);

  const siteById = useMemo(() => {
    const map = new Map<string, SiteEntry>();
    for (const s of sites) {
      map.set(s.id, s);
    }
    return map;
  }, []);

  const recentSites = useMemo(() => {
    return recentIds.map((id) => siteById.get(id)).filter((s): s is SiteEntry => Boolean(s));
  }, [recentIds, siteById]);

  const handleToggleSave = useCallback((id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  }, []);

  const handleVisitSite = useCallback((site: SiteEntry) => {
    setRecentIds((prev) => [site.id, ...prev.filter((id) => id !== site.id)].slice(0, 6));
  }, []);

  const handleClearRecent = useCallback(() => {
    setRecentIds([]);
  }, []);

  const pickRandomSite = useCallback(
    (pool: SiteEntry[]) => {
      if (pool.length === 0) return;
      setSpotlightPool(pool);
      if (pool.length === 1) {
        setSpotlightSite(pool[0]);
        return;
      }
      let next = pool[Math.floor(Math.random() * pool.length)];
      if (spotlightSite && next.id === spotlightSite.id) {
        next = pool[(pool.indexOf(next) + 1) % pool.length];
      }
      setSpotlightSite(next);
    },
    [spotlightSite]
  );

  const handleOpenRandomFromHeader = useCallback(() => {
    const pool =
      activeCategory === 'all'
        ? sites
        : sites.filter((s) => s.category === activeCategory);
    pickRandomSite(pool.length > 0 ? pool : sites);
  }, [activeCategory, pickRandomSite]);

  const activeCategoryLabel = useMemo(() => {
    const found = CATEGORIES.find((c) => c.key === activeCategory);
    return found ? found.label : 'All Sections';
  }, [activeCategory]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F7FB] text-slate-900 transition-colors duration-150 dark:bg-[#090A0F] dark:text-slate-100">
        <Header
          onOpenRandom={handleOpenRandomFromHeader}
          onSelectSaved={() => setShowSavedOnly(true)}
          savedCount={savedIds.length}
        />

        <main>
          <Hero
            totalSites={stats.total}
            freeSites={stats.free}
            openSourceSites={stats.openSource}
            categoryCount={stats.categories}
            showcaseSites={showcaseSites}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onOpenRandom={handleOpenRandomFromHeader}
            onVisitSite={handleVisitSite}
          />

          <DirectorySection
            sites={sites}
            savedIds={savedIds}
            recentSites={recentSites}
            activeCategory={activeCategory}
            activeTag={activeTag}
            showSavedOnly={showSavedOnly}
            onChangeCategory={setActiveCategory}
            onChangeTag={setActiveTag}
            onToggleSavedOnly={setShowSavedOnly}
            onToggleSave={handleToggleSave}
            onVisitSite={handleVisitSite}
            onClearRecent={handleClearRecent}
            onOpenRandomFromList={pickRandomSite}
          />

          <AboutSection />

          <SupportSection />
        </main>

        <Footer />

        <SpotlightModal
          site={spotlightSite}
          isSaved={spotlightSite ? savedIds.includes(spotlightSite.id) : false}
          activeCategoryLabel={activeCategoryLabel}
          onClose={() => setSpotlightSite(null)}
          onRollAnother={() => pickRandomSite(spotlightPool)}
          onToggleSave={handleToggleSave}
          onVisit={handleVisitSite}
          onSelectTag={(tag) => {
            setActiveCategory('all');
            setShowSavedOnly(false);
            setActiveTag(tag);
            document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="fixed right-5 bottom-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 shadow-lg transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-[#12141D] dark:text-white dark:hover:bg-white/[0.08]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </div>
    </MotionConfig>
  );
}
