import { AnimatePresence, motion } from 'motion/react';
import { Menu, Shuffle, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onOpenRandom: () => void;
  onSelectSaved: () => void;
  savedCount: number;
}

export function Header({ onOpenRandom, onSelectSaved, savedCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F6F7FB]/85 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#090A0F]/85">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 dark:text-white"
        >
          Website Hub
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <a
            href="#directory"
            className="hover:text-indigo-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 dark:hover:text-indigo-400"
          >
            Directory
          </a>
          <a
            href="#collections"
            className="hover:text-indigo-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 dark:hover:text-indigo-400"
          >
            Collections
          </a>
          <a
            href="#directory"
            onClick={() => onSelectSaved()}
            className="hover:text-indigo-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 dark:hover:text-indigo-400"
          >
            Saved ({savedCount})
          </a>
          <a
            href="#about"
            className="hover:text-indigo-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 dark:hover:text-indigo-400"
          >
            About
          </a>
          <a
            href="#support"
            className="hover:text-indigo-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 dark:hover:text-indigo-400"
          >
            Support
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenRandom}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 whitespace-nowrap shrink-0 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:text-white"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Random Site</span>
          </motion.button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden dark:border-white/10 dark:text-slate-300"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-[#F6F7FB] px-6 py-4 md:hidden dark:border-white/[0.08] dark:bg-[#090A0F]"
          >
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
              <a
                href="#directory"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                Directory
              </a>
              <a
                href="#collections"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                Collections
              </a>
              <a
                href="#directory"
                onClick={() => {
                  onSelectSaved();
                  setMobileMenuOpen(false);
                }}
                className="py-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                Saved ({savedCount})
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                About
              </a>
              <a
                href="#support"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                Support
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
