import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Bookmark, Check, Copy, Shuffle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CATEGORY_THEMES } from '../data/collections';
import type { SiteEntry } from '../types/site';
import { SiteCover } from './SiteCover';

interface SpotlightModalProps {
  site: SiteEntry | null;
  isSaved: boolean;
  activeCategoryLabel: string;
  onClose: () => void;
  onRollAnother: () => void;
  onToggleSave: (id: string) => void;
  onVisit: (site: SiteEntry) => void;
  onSelectTag: (tag: string) => void;
}

export function SpotlightModal({
  site,
  isSaved,
  activeCategoryLabel,
  onClose,
  onRollAnother,
  onToggleSave,
  onVisit,
  onSelectTag,
}: SpotlightModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!site) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [site, onClose]);

  useEffect(() => {
    setCopied(false);
  }, [site?.id]);

  const handleCopy = async () => {
    if (!site) return;
    try {
      await navigator.clipboard.writeText(site.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <AnimatePresence>
      {site && (
        <motion.div
          key="spotlight-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="spotlight-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key={site.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#12141D]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cover Page Preview at top of modal */}
            <div className="relative">
              <SiteCover site={site} showLaunchOverlay={false} />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close random site dialog"
                className="absolute top-11 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950/75 text-white backdrop-blur-xs transition-colors hover:bg-slate-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>Random Discovery</span>
                  <span aria-hidden="true"> · </span>
                  <span className="capitalize">{activeCategoryLabel}</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className={`font-semibold capitalize ${CATEGORY_THEMES[site.category]?.accentText || ''}`}>
                    {site.category}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span className="capitalize text-slate-500 dark:text-slate-400">{site.price}</span>
                </div>
              </div>

              <h2
                id="spotlight-title"
                className="font-display mt-2.5 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
              >
                {site.name}
              </h2>

              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {site.description}
              </p>

              {site.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  {site.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        onSelectTag(tag);
                        onClose();
                      }}
                      className="hover:text-indigo-600 hover:underline underline-offset-2 dark:hover:text-indigo-400"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-white/[0.08]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onVisit(site)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                  >
                    <span>Open Website</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onToggleSave(site.id)}
                    className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors ${
                      isSaved
                        ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-500/40 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]'
                    }`}
                  >
                    <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={onRollAnother}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  <Shuffle className="h-4 w-4" />
                  <span>Roll Another</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
