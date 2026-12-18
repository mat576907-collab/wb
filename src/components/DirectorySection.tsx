import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Layers,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CATEGORIES,
  CATEGORY_THEMES,
  CURATED_COLLECTIONS,
  PRICE_FILTERS,
} from '../data/collections';
import type { CategoryKey, PriceType, SiteEntry, SortMode, ViewMode } from '../types/site';
import { CategoryIcon } from './CategoryIcon';
import { SectionSelector } from './SectionSelector';
import { SiteCard } from './SiteCard';

interface DirectorySectionProps {
  sites: SiteEntry[];
  savedIds: string[];
  recentSites: SiteEntry[];
  activeCategory: CategoryKey;
  activeTag: string | null;
  showSavedOnly: boolean;
  onChangeCategory: (category: CategoryKey) => void;
  onChangeTag: (tag: string | null) => void;
  onToggleSavedOnly: (val: boolean) => void;
  onToggleSave: (id: string) => void;
  onVisitSite: (site: SiteEntry) => void;
  onClearRecent: () => void;
  onOpenRandomFromList: (pool: SiteEntry[]) => void;
}

const PAGE_SIZE = 36;
const SECTION_PREVIEW_COUNT = 6;

export function DirectorySection({
  sites,
  savedIds,
  recentSites,
  activeCategory,
  activeTag,
  showSavedOnly,
  onChangeCategory,
  onChangeTag,
  onToggleSavedOnly,
  onToggleSave,
  onVisitSite,
  onClearRecent,
  onOpenRandomFromList,
}: DirectorySectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState<PriceType>('all');
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>('alpha');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [groupedBySection, setGroupedBySection] = useState(true);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchQuery, activeCategory, priceFilter, activeCollectionId, activeTag, showSavedOnly, sortMode]);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: sites.length };
    for (const s of sites) {
      counts[s.category] = (counts[s.category] || 0) + 1;
    }
    return counts;
  }, [sites]);

  const collectionCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const col of CURATED_COLLECTIONS) {
      map[col.id] = sites.filter(col.match).length;
    }
    return map;
  }, [sites]);

  const activeCollection = useMemo(
    () => CURATED_COLLECTIONS.find((c) => c.id === activeCollectionId) || null,
    [activeCollectionId]
  );

  const filteredSites = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = sites.filter((site) => {
      if (showSavedOnly && !savedSet.has(site.id)) return false;
      if (activeCategory !== 'all' && site.category !== activeCategory) return false;
      if (priceFilter !== 'all' && site.price !== priceFilter) return false;
      if (activeCollection && !activeCollection.match(site)) return false;
      if (activeTag && !site.tags.includes(activeTag)) return false;

      if (q) {
        const inName = site.name.toLowerCase().includes(q);
        const inDesc = site.description.toLowerCase().includes(q);
        const inDomain = site.domain.toLowerCase().includes(q);
        const inTags = site.tags.some((t) => t.toLowerCase().includes(q));
        if (!inName && !inDesc && !inDomain && !inTags) return false;
      }
      return true;
    });

    const sorted = [...matched];
    if (sortMode === 'alpha') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortMode === 'reverse') {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortMode === 'newest') {
      sorted.sort((a, b) => b.addedDate.localeCompare(a.addedDate));
    }
    return sorted;
  }, [
    sites,
    savedSet,
    showSavedOnly,
    activeCategory,
    priceFilter,
    activeCollection,
    activeTag,
    searchQuery,
    sortMode,
  ]);

  const showDistinctSections =
    groupedBySection &&
    activeCategory === 'all' &&
    !showSavedOnly &&
    !activeCollectionId &&
    !activeTag &&
    searchQuery.trim() === '';

  const sectionedSites = useMemo(() => {
    if (!showDistinctSections) return [];
    const categoryOrder = CATEGORIES.filter((c) => c.key !== 'all');
    return categoryOrder
      .map((cat) => ({
        category: cat,
        items: filteredSites.filter((s) => s.category === cat.key),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredSites, showDistinctSections]);

  const visibleSites = useMemo(
    () => filteredSites.slice(0, visibleCount),
    [filteredSites, visibleCount]
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    activeCategory !== 'all' ||
    priceFilter !== 'all' ||
    activeCollectionId !== null ||
    activeTag !== null ||
    showSavedOnly;

  const resetAllFilters = () => {
    setSearchQuery('');
    onChangeCategory('all');
    setPriceFilter('all');
    setActiveCollectionId(null);
    onChangeTag(null);
    onToggleSavedOnly(false);
  };

  const handleSelectCollection = (collectionId: string) => {
    if (activeCollectionId === collectionId) {
      setActiveCollectionId(null);
    } else {
      setActiveCollectionId(collectionId);
      onChangeCategory('all');
      onToggleSavedOnly(false);
      document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectTag = (tag: string) => {
    onChangeTag(tag);
    document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleExpandSection = (key: string) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      {/* Curated Collections Section */}
      <section
        id="collections"
        className="border-b border-slate-200/80 bg-white/60 py-12 dark:border-white/[0.08] dark:bg-[#0D0F16]"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Curated Collections
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Jump straight into themed shelves—from boredom cures and browser games to open-source dev tools.
              </p>
            </div>
            {activeCollectionId && (
              <button
                type="button"
                onClick={() => setActiveCollectionId(null)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                <X className="h-3.5 w-3.5" />
                <span>Clear active collection</span>
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CURATED_COLLECTIONS.map((col, i) => {
              const isActive = activeCollectionId === col.id;
              return (
                <motion.button
                  key={col.id}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.25, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -2 }}
                  onClick={() => handleSelectCollection(col.id)}
                  aria-pressed={isActive}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-colors duration-150 ${
                    isActive
                      ? 'border-indigo-600 bg-indigo-50/80 dark:border-indigo-400 dark:bg-indigo-950/40'
                      : 'border-slate-200/90 bg-white hover:border-indigo-300 dark:border-white/[0.08] dark:bg-[#12141D] dark:hover:border-indigo-500/40'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-950 dark:text-white">
                        {col.title}
                      </span>
                      <span className="font-mono-data text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        {collectionCounts[col.id]}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {col.subtitle}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Directory Explorer */}
      <section id="directory" className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          {/* Recently visited strip */}
          {recentSites.length > 0 && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/[0.08]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Recently Opened:
                </span>
                {recentSites.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-600 hover:text-indigo-600 hover:underline dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    <span>{s.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={onClearRecent}
                className="text-xs text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300"
              >
                Clear history
              </button>
            </div>
          )}

          {/* Animated Section Selector */}
          <SectionSelector
            activeCategory={activeCategory}
            categoryCounts={categoryCounts}
            onSelectCategory={(cat) => {
              onChangeCategory(cat);
              setActiveCollectionId(null);
            }}
            onPickRandomInCategory={() => onOpenRandomFromList(filteredSites)}
          />

          {/* Search & Secondary Controls */}
          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-xl">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 718 websites by name, topic, domain, or tag..."
                aria-label="Search websites"
                className="h-11 w-full rounded-xl border border-slate-300/90 bg-white pr-20 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/[0.12] dark:bg-[#12141D] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <kbd className="font-mono-data pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] text-slate-400 sm:inline-block dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-500">
                  /
                </kbd>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Filter by pricing"
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as PriceType)}
                className="h-11 rounded-xl border border-slate-300/90 bg-white px-3 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-white/[0.12] dark:bg-[#12141D] dark:text-slate-200"
              >
                {PRICE_FILTERS.map((pf) => (
                  <option key={pf.key} value={pf.key}>
                    {pf.label}
                  </option>
                ))}
              </select>

              <select
                aria-label="Sort websites"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="h-11 rounded-xl border border-slate-300/90 bg-white px-3 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-white/[0.12] dark:bg-[#12141D] dark:text-slate-200"
              >
                <option value="alpha">Sort: A to Z</option>
                <option value="reverse">Sort: Z to A</option>
                <option value="newest">Sort: Recently Added</option>
              </select>

              <button
                type="button"
                onClick={() => onToggleSavedOnly(!showSavedOnly)}
                aria-pressed={showSavedOnly}
                className={`inline-flex h-11 items-center gap-1.5 rounded-xl border px-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showSavedOnly
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/50 dark:text-indigo-300'
                    : 'border-slate-300/90 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/[0.12] dark:bg-[#12141D] dark:text-slate-200 dark:hover:bg-white/[0.05]'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${showSavedOnly ? 'fill-current' : ''}`} />
                <span>Saved ({savedIds.length})</span>
              </button>

              {activeCategory === 'all' &&
                !showSavedOnly &&
                !activeCollectionId &&
                !activeTag &&
                searchQuery.trim() === '' && (
                  <button
                    type="button"
                    onClick={() => setGroupedBySection((prev) => !prev)}
                    aria-pressed={groupedBySection}
                    className={`inline-flex h-11 items-center gap-1.5 rounded-xl border px-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      groupedBySection
                        ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500'
                        : 'border-slate-300/90 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/[0.12] dark:bg-[#12141D] dark:text-slate-200 dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    <Layers className="h-4 w-4" />
                    <span>{groupedBySection ? 'Sections View' : 'Flat View'}</span>
                  </button>
                )}

              <div
                role="group"
                aria-label="View layout"
                className="flex h-11 items-center rounded-xl border border-slate-300/90 bg-white p-1 dark:border-white/[0.12] dark:bg-[#12141D]"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="Compact list view"
                  aria-pressed={viewMode === 'list'}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                    viewMode === 'list'
                      ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters & Result Count Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              {showDistinctSections ? (
                <span>
                  Browsing{' '}
                  <strong className="font-mono-data font-semibold text-slate-950 dark:text-white">
                    {sectionedSites.length}
                  </strong>{' '}
                  website sections (
                  <strong className="font-mono-data font-semibold text-slate-950 dark:text-white">
                    {filteredSites.length}
                  </strong>{' '}
                  websites total)
                </span>
              ) : (
                <span>
                  Showing{' '}
                  <strong className="font-mono-data font-semibold text-slate-950 dark:text-white">
                    {visibleSites.length}
                  </strong>{' '}
                  of{' '}
                  <strong className="font-mono-data font-semibold text-slate-950 dark:text-white">
                    {filteredSites.length}
                  </strong>{' '}
                  websites
                </span>
              )}

              {activeCollection && (
                <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  Collection: {activeCollection.title}
                </span>
              )}

              {activeTag && (
                <button
                  type="button"
                  onClick={() => onChangeTag(null)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  <span>Tag: #{activeTag}</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-4">
              {filteredSites.length > 0 && (
                <button
                  type="button"
                  onClick={() => onOpenRandomFromList(filteredSites)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  <span>Pick random from results</span>
                </button>
              )}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset filters</span>
                </button>
              )}
            </div>
          </div>

          {/* Results Area */}
          <AnimatePresence mode="wait">
            {filteredSites.length === 0 ? (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-white/[0.08] dark:bg-[#12141D]"
              >
                <p className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  {showSavedOnly && savedIds.length === 0
                    ? 'No saved websites yet'
                    : 'No websites match those filters'}
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
                  {showSavedOnly && savedIds.length === 0
                    ? 'Click the bookmark button on any site card to save it to your personal shelf.'
                    : 'Try broadening your search keywords, switching sections, or clearing the active tag.'}
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Show all {sites.length} websites</span>
                </button>
              </motion.div>
            ) : showDistinctSections ? (
              <motion.div
                key="sections-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-8 space-y-16"
              >
                {/* Quick Jump-to-Section Anchor Strip */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Jump to section:
                  </span>
                  {sectionedSites.map(({ category, items }) => (
                    <a
                      key={category.key}
                      href={`#section-${category.key}`}
                      className="hover:text-indigo-600 hover:underline underline-offset-4 dark:hover:text-indigo-400"
                    >
                      {category.label} ({items.length})
                    </a>
                  ))}
                </div>

                {sectionedSites.map(({ category, items }, sectionIndex) => {
                  const isExpanded = Boolean(expandedSections[category.key]);
                  const displayedItems = isExpanded ? items : items.slice(0, SECTION_PREVIEW_COUNT);
                  const theme = CATEGORY_THEMES[category.key];

                  return (
                    <section
                      key={category.key}
                      id={`section-${category.key}`}
                      className="scroll-mt-24 border-t border-slate-200/80 pt-10 first:border-t-0 first:pt-0 dark:border-white/[0.08]"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${theme.iconBg}`}
                          >
                            <CategoryIcon category={category.key} className="h-5 w-5" />
                          </div>
                          <div>
                            <p className={`font-mono-data text-xs font-semibold ${theme.accentText}`}>
                              {String(sectionIndex + 1).padStart(2, '0')} · {items.length} websites
                            </p>
                            <h3 className="font-display mt-0.5 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                              {category.label}
                            </h3>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                              {category.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onOpenRandomFromList(items)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-300 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-white/15 dark:bg-[#12141D] dark:text-slate-200 dark:hover:border-indigo-500/40"
                          >
                            <Shuffle className={`h-3.5 w-3.5 ${theme.accentText}`} />
                            <span>Random {category.label}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              onChangeCategory(category.key);
                              document
                                .getElementById('directory')
                                ?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-600 whitespace-nowrap shrink-0 dark:bg-white dark:text-slate-950 dark:hover:bg-indigo-400 dark:hover:text-white"
                          >
                            <span>View all {items.length}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {viewMode === 'grid' ? (
                        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                          {displayedItems.map((site, idx) => (
                            <SiteCard
                              key={site.id}
                              site={site}
                              viewMode="grid"
                              index={idx}
                              isSaved={savedSet.has(site.id)}
                              onToggleSave={onToggleSave}
                              onSelectTag={handleSelectTag}
                              onVisit={onVisitSite}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="mt-4 divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-white/[0.07] dark:border-white/[0.07]">
                          {displayedItems.map((site, idx) => (
                            <SiteCard
                              key={site.id}
                              site={site}
                              viewMode="list"
                              index={idx}
                              isSaved={savedSet.has(site.id)}
                              onToggleSave={onToggleSave}
                              onSelectTag={handleSelectTag}
                              onVisit={onVisitSite}
                            />
                          ))}
                        </div>
                      )}

                      {items.length > SECTION_PREVIEW_COUNT && (
                        <div className="mt-5 flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => toggleExpandSection(category.key)}
                            className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                          >
                            {isExpanded
                              ? `Collapse ${category.label} back to ${SECTION_PREVIEW_COUNT}`
                              : `Expand all ${items.length} ${category.label} websites inline`}
                          </button>
                        </div>
                      )}
                    </section>
                  );
                })}
              </motion.div>
            ) : viewMode === 'grid' ? (
              <motion.div
                key={`flat-grid-${activeCategory}-${priceFilter}-${activeTag || ''}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
              >
                {visibleSites.map((site, idx) => (
                  <SiteCard
                    key={site.id}
                    site={site}
                    viewMode="grid"
                    index={idx}
                    isSaved={savedSet.has(site.id)}
                    onToggleSave={onToggleSave}
                    onSelectTag={handleSelectTag}
                    onVisit={onVisitSite}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={`flat-list-${activeCategory}-${priceFilter}-${activeTag || ''}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-4 divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-white/[0.07] dark:border-white/[0.07]"
              >
                {visibleSites.map((site, idx) => (
                  <SiteCard
                    key={site.id}
                    site={site}
                    viewMode="list"
                    index={idx}
                    isSaved={savedSet.has(site.id)}
                    onToggleSave={onToggleSave}
                    onSelectTag={handleSelectTag}
                    onVisit={onVisitSite}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pagination Controls (for flat/filtered view) */}
          {!showDistinctSections && visibleCount < filteredSites.length && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-[#12141D] dark:text-white dark:hover:bg-white/[0.06]"
              >
                Load {Math.min(PAGE_SIZE, filteredSites.length - visibleCount)} More Websites
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredSites.length)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 hover:underline dark:text-slate-400 dark:hover:text-white"
              >
                Show all {filteredSites.length}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
