import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, MessageSquare, Share2, Youtube } from 'lucide-react';
import { useState } from 'react';

const DISCORD_URL = 'https://discord.gg/3RNPXQetXN';
const YOUTUBE_URL = 'https://discord.gg/3RNPXQetXN';

export function SupportSection() {
  const [copiedKey, setCopiedKey] = useState<'discord' | 'youtube' | 'hub' | null>(null);

  const handleCopy = async (text: string, key: 'discord' | 'youtube' | 'hub') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <section
      id="support"
      className="border-t border-slate-200/80 py-14 lg:py-20 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
            Support the Developer
          </p>
          <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            Connect with epicmat and help Website Hub grow.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Enjoying Website Hub? Join Krishan Kumar&apos;s community on Discord, check out his
            YouTube channel link, suggest cool new websites, or share the hub with friends.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Discord Server Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.3, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-colors hover:border-indigo-300 dark:border-white/[0.08] dark:bg-[#12141D] dark:hover:border-indigo-500/40"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-950/60 dark:text-indigo-300">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-950 dark:text-white">
                Discord Server
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Chat with epicmat, submit awesome websites to add to the hub, and hang out with
                other builders and explorers.
              </p>
              <p className="font-mono-data mt-3 truncate text-xs text-slate-400 dark:text-slate-500">
                {DISCORD_URL}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                <span>Join Discord</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => handleCopy(DISCORD_URL, 'discord')}
                aria-label="Copy Discord invite link"
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-slate-300 px-3 text-slate-600 transition-colors hover:bg-slate-100 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/[0.06]"
              >
                {copiedKey === 'discord' ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </motion.div>

          {/* YouTube Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.3, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-colors hover:border-rose-300 dark:border-white/[0.08] dark:bg-[#12141D] dark:hover:border-rose-500/40"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-950/60 dark:text-rose-300">
                <Youtube className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-950 dark:text-white">
                YouTube &amp; Creator Hub
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Follow Krishan Kumar&apos;s projects, website showcases, and developer updates
                through his official community link.
              </p>
              <p className="font-mono-data mt-3 truncate text-xs text-slate-400 dark:text-slate-500">
                {YOUTUBE_URL}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-500 dark:bg-rose-500 dark:hover:bg-rose-400"
              >
                <span>Open YouTube Link</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => handleCopy(YOUTUBE_URL, 'youtube')}
                aria-label="Copy YouTube link"
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-slate-300 px-3 text-slate-600 transition-colors hover:bg-slate-100 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/[0.06]"
              >
                {copiedKey === 'youtube' ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </motion.div>

          {/* Share Website Hub Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.3, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-colors hover:border-amber-300 dark:border-white/[0.08] dark:bg-[#12141D] dark:hover:border-amber-500/40"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-950/60 dark:text-amber-300">
                <Share2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-950 dark:text-white">
                Share Website Hub
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Bookmark Website Hub as your new-tab companion and share it with classmates,
                teammates, or anyone who loves cool websites.
              </p>
              <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
                Free · 718 websites · No sign-up needed
              </p>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => handleCopy(window.location.href, 'hub')}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.1]"
              >
                {copiedKey === 'hub' ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span>Website Hub Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Hub Link to Share</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
