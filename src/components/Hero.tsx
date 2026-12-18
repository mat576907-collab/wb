import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Moon, Shuffle, Sun } from 'lucide-react';
import type { SiteEntry } from '../types/site';
import { SiteCover } from './SiteCover';

interface HeroProps {
  totalSites: number;
  freeSites: number;
  openSourceSites: number;
  categoryCount: number;
  showcaseSites: SiteEntry[];
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenRandom: () => void;
  onVisitSite: (site: SiteEntry) => void;
}

export function Hero({
  totalSites,
  freeSites,
  openSourceSites,
  categoryCount,
  showcaseSites,
  isDark,
  onToggleTheme,
  onOpenRandom,
  onVisitSite,
}: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-white/[0.08]"
    >
      {/* Subtle atmospheric radial mesh (compositor-friendly static backdrop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[960px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/15 via-sky-500/10 to-amber-500/10 blur-3xl dark:from-indigo-600/20 dark:via-violet-600/10 dark:to-sky-500/10"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                Curated Web Directory · {totalSites} Active Websites
              </p>

              <h1 className="font-display mt-4 max-w-2xl text-balance text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06] dark:text-white">
                Websites worth{' '}
                <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-sky-400 dark:to-violet-400">
                  opening a new tab
                </span>{' '}
                for.
              </h1>

              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                Explore {totalSites} hand-checked websites across 10 sections—every listing features
                its live cover page preview, instant keyboard search, curated collections, and
                zero ads.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="#directory"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 whitespace-nowrap shrink-0 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                <span>Explore {totalSites} Websites</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onOpenRandom}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-xs transition-colors duration-150 hover:border-indigo-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 whitespace-nowrap shrink-0 dark:border-white/15 dark:bg-[#141722] dark:text-white dark:hover:border-indigo-400/50 dark:hover:bg-[#1A1E2E]"
              >
                <Shuffle className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                <span>Surprise Me</span>
              </motion.button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-200/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 whitespace-nowrap shrink-0 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/[0.06]"
              >
                {isDark ? (
                  <>
                    <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right column: Animated Live Cover Page Showcase */}
          <div className="lg:col-span-6">
            <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-2">
              {showcaseSites.slice(0, 2).map((site, idx) => (
                <motion.div
                  key={site.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1 + idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-colors hover:border-indigo-300 dark:border-white/[0.09] dark:bg-[#12141D] dark:hover:border-indigo-500/40 ${
                    idx === 1 ? 'sm:translate-y-4' : ''
                  }`}
                >
                  <SiteCover site={site} onVisit={onVisitSite} />
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onVisitSite(site)}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-slate-950 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                      >
                        <span className="truncate">{site.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                      </a>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {site.description}
                      </p>
                    </div>
                    <div className="mt-3 text-[11px] font-medium capitalize text-slate-400 dark:text-slate-500">
                      <span>{site.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{site.price}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Full-width 4-column index summary strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 border-t border-slate-200/80 pt-8 sm:grid-cols-4 dark:border-white/[0.08]"
        >
          <div className="pr-4">
            <div className="font-mono-data text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
              {totalSites}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              Cover-Indexed Sites
            </div>
          </div>

          <div className="border-l border-slate-200/80 pl-4 sm:px-6 dark:border-white/[0.08]">
            <div className="font-mono-data text-2xl font-bold text-indigo-600 sm:text-3xl dark:text-indigo-400">
              {freeSites}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              Completely Free
            </div>
          </div>

          <div className="mt-6 border-slate-200/80 pr-4 sm:mt-0 sm:border-l sm:px-6 dark:border-white/[0.08]">
            <div className="font-mono-data text-2xl font-bold text-emerald-600 sm:text-3xl dark:text-emerald-400">
              {openSourceSites}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              Open Source Projects
            </div>
          </div>

          <div className="mt-6 border-l border-slate-200/80 pl-4 sm:mt-0 sm:pl-6 dark:border-white/[0.08]">
            <div className="font-mono-data text-2xl font-bold text-amber-600 sm:text-3xl dark:text-amber-400">
              {categoryCount}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              Dedicated Sections
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
