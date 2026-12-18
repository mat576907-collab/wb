import type { CategoryKey, CategoryMeta, CuratedCollection, PriceType } from '../types/site';

export const CATEGORIES: CategoryMeta[] = [
  { key: 'all', label: 'All Sections', description: 'Explore all 718 websites grouped across 10 sections.' },
  { key: 'games', label: 'Games', description: 'Browser games, puzzles, and interactive play.' },
  { key: 'design', label: 'Design', description: 'Palettes, typography, canvases, and UI inspiration.' },
  { key: 'tools', label: 'Tools', description: 'Everyday utilities, converters, and file helpers.' },
  { key: 'learn', label: 'Learn', description: 'Visual explainers, courses, and interactive guides.' },
  { key: 'fun', label: 'Fun & Weird', description: 'Strange, delightful, and playful corners of the web.' },
  { key: 'media', label: 'Music & Media', description: 'Synthesizers, ambient soundscapes, and radio.' },
  { key: 'dev', label: 'Developer', description: 'Docs, sandboxes, regex testers, and code utilities.' },
  { key: 'read', label: 'Read & Archive', description: 'Digital libraries, essays, and long-form archives.' },
  { key: 'maps', label: 'Maps & Earth', description: 'Interactive globes, transit views, and geography.' },
  { key: 'science', label: 'Science', description: 'Space, physics, biology, and data simulations.' },
];

export const PRICE_FILTERS: { key: PriceType; label: string }[] = [
  { key: 'all', label: 'Any Access' },
  { key: 'free', label: 'Free' },
  { key: 'open-source', label: 'Open Source' },
  { key: 'freemium', label: 'Freemium' },
  { key: 'donation', label: 'Donation' },
];

export const CURATED_COLLECTIONS: CuratedCollection[] = [
  {
    id: 'cure-boredom',
    title: 'Cure Boredom',
    subtitle: 'Interactive toys, oddities, and instant browser play',
    match: (s) =>
      s.category === 'fun' ||
      s.tags.some((t) => ['interactive', 'toy', 'weird', 'simulation', 'nostalgia'].includes(t)),
  },
  {
    id: 'dev-essentials',
    title: 'Developer Essentials',
    subtitle: 'Sandboxes, API helpers, and open-source tools',
    match: (s) => s.category === 'dev' || (s.price === 'open-source' && s.category === 'tools'),
  },
  {
    id: 'design-bookmarks',
    title: 'Designer Bookmarks',
    subtitle: 'Type foundries, palettes, SVG generators, and inspiration',
    match: (s) => s.category === 'design',
  },
  {
    id: 'browser-games',
    title: 'Free Browser Games',
    subtitle: 'Zero-install arcade, puzzle, and strategy hits',
    match: (s) => s.category === 'games' && s.price === 'free',
  },
  {
    id: 'music-makers',
    title: 'Music & Soundscapes',
    subtitle: 'Drum machines, synths, and ambient focus stations',
    match: (s) => s.category === 'media',
  },
  {
    id: 'explore-world',
    title: 'Explore Earth & Space',
    subtitle: '3D star maps, street walks, and living globes',
    match: (s) => s.category === 'maps' || s.category === 'science',
  },
  {
    id: 'student-study',
    title: 'Student & Learning',
    subtitle: 'Visual math, languages, history, and study companions',
    match: (s) => s.category === 'learn' || s.category === 'read',
  },
  {
    id: 'open-source-gems',
    title: 'Open Source Gems',
    subtitle: 'Transparent, community-built tools with open code',
    match: (s) => s.price === 'open-source',
  },
];

export interface CategoryTheme {
  gradient: string;
  accentText: string;
  activeBg: string;
  iconBg: string;
  borderTint: string;
}

export const CATEGORY_THEMES: Record<CategoryKey, CategoryTheme> = {
  all: {
    gradient: 'from-indigo-600/20 via-sky-500/10 to-slate-900/20',
    accentText: 'text-indigo-600 dark:text-indigo-400',
    activeBg: 'bg-indigo-600 text-white dark:bg-indigo-500',
    iconBg: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/60',
    borderTint: 'hover:border-indigo-300 dark:hover:border-indigo-700/70',
  },
  games: {
    gradient: 'from-amber-500/25 via-orange-500/15 to-rose-500/15',
    accentText: 'text-amber-600 dark:text-amber-400',
    activeBg: 'bg-amber-600 text-white dark:bg-amber-500 dark:text-slate-950',
    iconBg: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60',
    borderTint: 'hover:border-amber-300 dark:hover:border-amber-700/70',
  },
  design: {
    gradient: 'from-rose-500/25 via-fuchsia-500/15 to-indigo-500/15',
    accentText: 'text-rose-600 dark:text-rose-400',
    activeBg: 'bg-rose-600 text-white dark:bg-rose-500',
    iconBg: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60',
    borderTint: 'hover:border-rose-300 dark:hover:border-rose-700/70',
  },
  tools: {
    gradient: 'from-slate-500/25 via-zinc-500/15 to-sky-500/15',
    accentText: 'text-sky-600 dark:text-sky-400',
    activeBg: 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950',
    iconBg: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60',
    borderTint: 'hover:border-sky-300 dark:hover:border-sky-700/70',
  },
  learn: {
    gradient: 'from-emerald-500/25 via-teal-500/15 to-cyan-500/15',
    accentText: 'text-emerald-600 dark:text-emerald-400',
    activeBg: 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950',
    iconBg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60',
    borderTint: 'hover:border-emerald-300 dark:hover:border-emerald-700/70',
  },
  fun: {
    gradient: 'from-orange-500/25 via-amber-500/15 to-yellow-500/15',
    accentText: 'text-orange-600 dark:text-orange-400',
    activeBg: 'bg-orange-600 text-white dark:bg-orange-500 dark:text-slate-950',
    iconBg: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800/60',
    borderTint: 'hover:border-orange-300 dark:hover:border-orange-700/70',
  },
  media: {
    gradient: 'from-violet-500/25 via-indigo-500/15 to-blue-500/15',
    accentText: 'text-violet-600 dark:text-violet-400',
    activeBg: 'bg-violet-600 text-white dark:bg-violet-500',
    iconBg: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/60',
    borderTint: 'hover:border-violet-300 dark:hover:border-violet-700/70',
  },
  dev: {
    gradient: 'from-blue-600/25 via-indigo-500/15 to-cyan-500/15',
    accentText: 'text-blue-600 dark:text-blue-400',
    activeBg: 'bg-blue-600 text-white dark:bg-blue-500',
    iconBg: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/60',
    borderTint: 'hover:border-blue-300 dark:hover:border-blue-700/70',
  },
  read: {
    gradient: 'from-yellow-500/20 via-amber-500/15 to-stone-500/15',
    accentText: 'text-yellow-700 dark:text-yellow-400',
    activeBg: 'bg-yellow-600 text-white dark:bg-yellow-500 dark:text-slate-950',
    iconBg: 'bg-yellow-50 text-yellow-800 border-yellow-200 dark:bg-yellow-950/60 dark:text-yellow-300 dark:border-yellow-800/60',
    borderTint: 'hover:border-yellow-400 dark:hover:border-yellow-700/70',
  },
  maps: {
    gradient: 'from-teal-500/25 via-emerald-500/15 to-sky-500/15',
    accentText: 'text-teal-600 dark:text-teal-400',
    activeBg: 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950',
    iconBg: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/60',
    borderTint: 'hover:border-teal-300 dark:hover:border-teal-700/70',
  },
  science: {
    gradient: 'from-cyan-500/25 via-blue-500/15 to-indigo-500/15',
    accentText: 'text-cyan-600 dark:text-cyan-400',
    activeBg: 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950',
    iconBg: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800/60',
    borderTint: 'hover:border-cyan-300 dark:hover:border-cyan-700/70',
  },
};
