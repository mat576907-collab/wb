import { motion } from 'motion/react';
import { ArrowUpRight, Bookmark, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { CATEGORY_THEMES } from '../data/collections';
import type { SiteEntry, ViewMode } from '../types/site';
import { SiteCover } from './SiteCover';

interface SiteCardProps {
  site: SiteEntry;
  viewMode: ViewMode;
  isSaved: boolean;
  index?: number;
  onToggleSave: (id: string) => void;
  onSelectTag: (tag: string) => void;
  onVisit: (site: SiteEntry) => void;
}

export function SiteCard({
  site,
  viewMode,
  isSaved,
  index = 0,
  onToggleSave,
  onSelectTag,
  onVisit,
}: SiteCardProps) {
  const [copied, setCopied] = useState(false);
  const theme = CATEGORY_THEMES[site.category] || CATEGORY_THEMES.all;

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(site.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  if (viewMode === 'list') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-24px' }}
        transition={{
          duration: 0.24,
          delay: Math.min(index * 0.02, 0.16),
          ease: [0.16, 1, 0.3, 1],
        }}
        className="group flex flex-col gap-3 border-b border-slate-200/80 py-4 transition-colors duration-150 hover:bg-slate-100/70 sm:flex-row sm:items-center sm:justify-between sm:px-3 dark:border-white/[0.07] dark:hover:bg-white/[0.03]"
      >
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <SiteCover site={site} compact onVisit={onVisit} showLaunchOverlay={false} />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onVisit(site)}
                className="inline-flex items-center gap-1 text-base font-semibold text-slate-950 transition-colors hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:text-white dark:hover:text-indigo-400"
              >
                <span className="truncate">{site.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
              <span className="font-mono-data text-xs text-slate-400 dark:text-slate-500">
                {site.domain}
              </span>
            </div>
            <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
              {site.description}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span className={`font-medium capitalize ${theme.accentText}`}>{site.category}</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{site.price}</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? `Copied link for ${site.name}` : `Copy link for ${site.name}`}
              title={copied ? 'Copied URL' : 'Copy URL'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(site.id)}
              aria-label={isSaved ? `Remove ${site.name} from saved` : `Save ${site.name}`}
              aria-pressed={isSaved}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                isSaved
                  ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400'
                  : 'text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-32px' }}
      transition={{
        duration: 0.28,
        delay: Math.min((index % 6) * 0.04, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -3 }}
      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-colors duration-150 dark:border-white/[0.08] dark:bg-[#12141D] ${theme.borderTint}`}
    >
      <div>
        <SiteCover site={site} onVisit={onVisit} />

        <div className="p-5 pb-3">
          <div className="flex items-start justify-between gap-2">
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onVisit(site)}
              className="inline-flex min-w-0 items-center gap-1 text-base font-semibold text-slate-950 transition-colors hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:text-white dark:hover:text-indigo-400"
            >
              <span className="truncate">{site.name}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>

            <div className="flex shrink-0 items-center gap-0.5">
              <button
                type="button"
                onClick={handleCopy}
                aria-label={copied ? `Copied link for ${site.name}` : `Copy link for ${site.name}`}
                title={copied ? 'Copied URL' : 'Copy URL'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-500 dark:hover:bg-white/[0.08] dark:hover:text-white"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(site.id)}
                aria-label={isSaved ? `Remove ${site.name} from saved` : `Save ${site.name}`}
                aria-pressed={isSaved}
                title={isSaved ? 'Saved' : 'Save site'}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  isSaved
                    ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400'
                    : 'text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-500 dark:hover:bg-white/[0.08] dark:hover:text-white'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {site.description}
          </p>
        </div>
      </div>

      {/* Zero-pill unboxed metadata footer */}
      <div className="mx-5 mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 py-3.5 text-xs text-slate-500 dark:border-white/[0.06] dark:text-slate-400">
        <div className="flex items-center gap-1.5">
          <span className={`font-semibold capitalize ${theme.accentText}`}>{site.category}</span>
          <span aria-hidden="true">·</span>
          <span className="capitalize">{site.price}</span>
        </div>

        {site.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {site.tags.slice(0, 3).map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onSelectTag(tag)}
                className="text-xs text-slate-400 transition-colors hover:text-indigo-600 hover:underline underline-offset-2 dark:text-slate-500 dark:hover:text-indigo-400"
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
