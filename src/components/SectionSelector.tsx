import { AnimatePresence, motion } from 'motion/react';
import { Shuffle } from 'lucide-react';
import { CATEGORIES, CATEGORY_THEMES } from '../data/collections';
import type { CategoryKey } from '../types/site';
import { CategoryIcon } from './CategoryIcon';

interface SectionSelectorProps {
  activeCategory: CategoryKey;
  categoryCounts: Record<string, number>;
  onSelectCategory: (category: CategoryKey) => void;
  onPickRandomInCategory: () => void;
}

export function SectionSelector({
  activeCategory,
  categoryCounts,
  onSelectCategory,
  onPickRandomInCategory,
}: SectionSelectorProps) {
  const activeMeta = CATEGORIES.find((c) => c.key === activeCategory) || CATEGORIES[0];
  const activeTheme = CATEGORY_THEMES[activeCategory] || CATEGORY_THEMES.all;

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-3 shadow-xs backdrop-blur-md sm:p-4 dark:border-white/[0.08] dark:bg-[#12141D]/90">
      {/* Interactive Spring-Animated Section Dock */}
      <div
        role="tablist"
        aria-label="Website sections"
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap"
      >
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.key;
          const theme = CATEGORY_THEMES[cat.key];
          return (
            <button
              key={cat.key}
              role="tab"
              aria-selected={isSelected}
              type="button"
              onClick={() => onSelectCategory(cat.key)}
              className={`relative inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
                isSelected
                  ? 'text-white dark:text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="active-section-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className={`absolute inset-0 rounded-xl shadow-sm ${theme.activeBg}`}
                />
              )}

              <span className="relative z-10 inline-flex items-center gap-2">
                <CategoryIcon category={cat.key} className="h-3.5 w-3.5 shrink-0" />
                <span>{cat.label}</span>
                <span
                  className={`font-mono-data text-[11px] ${
                    isSelected
                      ? 'text-white/85'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {categoryCounts[cat.key] || 0}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Active Section Context Strip */}
      <div className="mt-3 flex flex-col justify-between gap-3 border-t border-slate-200/80 pt-3 sm:flex-row sm:items-center dark:border-white/[0.07]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMeta.key}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3"
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${activeTheme.iconBg}`}
            >
              <CategoryIcon category={activeMeta.key} className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-semibold text-slate-950 dark:text-white">
                  {activeMeta.label}
                </span>
                <span className={`font-mono-data text-xs font-medium ${activeTheme.accentText}`}>
                  {categoryCounts[activeMeta.key] || 0} sites
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {activeMeta.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={onPickRandomInCategory}
          className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 whitespace-nowrap shrink-0 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-indigo-500/50 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-300"
        >
          <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Random from {activeMeta.label}</span>
        </button>
      </div>
    </div>
  );
}
