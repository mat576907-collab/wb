import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CATEGORY_THEMES } from '../data/collections';
import type { SiteEntry } from '../types/site';
import { CategoryIcon } from './CategoryIcon';

interface SiteCoverProps {
  site: SiteEntry;
  compact?: boolean;
  onVisit?: (site: SiteEntry) => void;
  showLaunchOverlay?: boolean;
}

function getMonogram(name: string): string {
  const words = name.trim().split(/[\s-]+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function SiteCover({
  site,
  compact = false,
  onVisit,
  showLaunchOverlay = true,
}: SiteCoverProps) {
  const initialSrc = site.coverUrl || site.fallbackOg || '';
  const [imgSrc, setImgSrc] = useState(initialSrc);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(!initialSrc);

  useEffect(() => {
    const next = site.coverUrl || site.fallbackOg || '';
    setImgSrc(next);
    setLoaded(false);
    setFailed(!next);
  }, [site.id, site.coverUrl, site.fallbackOg]);

  const theme = CATEGORY_THEMES[site.category] || CATEGORY_THEMES.all;

  const handleError = () => {
    if (imgSrc === site.coverUrl && site.fallbackOg && site.fallbackOg !== site.coverUrl) {
      setImgSrc(site.fallbackOg);
      setLoaded(false);
    } else {
      setFailed(true);
    }
  };

  if (compact) {
    return (
      <div className="relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 sm:w-36 dark:border-white/10 dark:bg-slate-900">
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br ${theme.gradient} p-2 text-center`}
        >
          <span className="font-mono-data text-xs font-semibold text-slate-700 dark:text-slate-200">
            {getMonogram(site.name)}
          </span>
        </div>

        {!failed && imgSrc && (
          <img
            src={imgSrc}
            alt={`${site.name} cover preview`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={handleError}
            className={`relative h-full w-full object-cover object-top transition-all duration-300 group-hover:scale-105 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-t-2xl border-b border-slate-200/80 bg-slate-100 dark:border-white/[0.07] dark:bg-[#0D0F16]">
      {/* Sleek minimalist browser bar */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 bg-white/80 px-3.5 py-2 dark:border-white/[0.06] dark:bg-[#141722]/90">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border ${theme.iconBg}`}>
            <CategoryIcon category={site.category} className="h-3 w-3" />
          </span>
          <span className="font-mono-data truncate text-[11px] text-slate-500 dark:text-slate-400">
            {site.domain}
          </span>
        </div>
        <span className="font-mono-data shrink-0 text-[10px] font-medium capitalize text-slate-400 dark:text-slate-500">
          {site.price}
        </span>
      </div>

      {/* 16:10 Website Cover Page viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {/* Styled fallback cover art (visible while loading or if image blocked) */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br ${theme.gradient} p-5 text-center`}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-900/10 bg-white/75 shadow-xs backdrop-blur-xs dark:border-white/15 dark:bg-slate-950/60">
            <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {getMonogram(site.name)}
            </span>
          </div>
          <p className="mt-2.5 line-clamp-1 max-w-[85%] text-xs font-semibold text-slate-800 dark:text-slate-200">
            {site.name}
          </p>
        </div>

        {/* Real website screenshot cover */}
        {!failed && imgSrc && (
          <img
            src={imgSrc}
            alt={`Cover page preview of ${site.name}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={handleError}
            className={`relative h-full w-full object-cover object-top transition-[transform,opacity] duration-300 ease-out group-hover:scale-[1.04] ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Measured hover scrim + quick launch action */}
        {showLaunchOverlay && (
          <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/70 via-black/15 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onVisit?.(site)}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-sm backdrop-blur-xs transition-transform duration-150 hover:scale-[1.02] dark:bg-slate-950/90 dark:text-white"
            >
              <span>Visit Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
