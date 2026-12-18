import { motion } from 'motion/react';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-slate-200/80 bg-white/60 py-14 lg:py-20 dark:border-white/[0.08] dark:bg-[#0D0F16]"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Story */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
              About Us
            </p>
            <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Built by epicmat — Krishan Kumar, a 17-year-old developer.
            </h2>

            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                Website Hub was created by{' '}
                <strong className="font-semibold text-slate-950 dark:text-white">epicmat</strong>,
                whose real name is{' '}
                <strong className="font-semibold text-slate-950 dark:text-white">Krishan Kumar</strong>
                —a 17-year-old independent developer who loves exploring the web and building tools
                that people genuinely enjoy using every day.
              </p>
              <p>
                Most of the best websites on the internet are buried beneath search ads, clickbait
                lists, and endless feeds. Krishan built Website Hub to bring together 718
                hand-picked, useful, creative, and fun websites into one fast, visually clean
                directory with live website cover previews, instant search, curated collections,
                personal bookmarks, and a one-click Random Site explorer.
              </p>
              <p>
                Whether you are a student looking for study helpers, a designer hunting for color
                and typography tools, a developer testing new utilities, or someone simply trying
                to cure boredom with a browser game, Website Hub makes discovering the open web
                effortless.
              </p>
            </div>
          </motion.div>

          {/* Right column: Clean typographic builder profile card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs dark:border-white/[0.08] dark:bg-[#12141D]">
              <div>
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="font-display flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-sky-50 text-xl font-bold text-indigo-700 dark:border-indigo-500/30 dark:from-indigo-950/80 dark:to-sky-950/60 dark:text-indigo-300"
                  >
                    KK
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                      Krishan Kumar
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      epicmat · 17-year-old developer
                    </p>
                  </div>
                </div>

                <dl className="mt-8 divide-y divide-slate-200/80 border-t border-b border-slate-200/80 text-sm dark:divide-white/[0.07] dark:border-white/[0.07]">
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-slate-500 dark:text-slate-400">Handle</dt>
                    <dd className="font-mono-data font-medium text-indigo-600 dark:text-indigo-400">
                      epicmat
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-slate-500 dark:text-slate-400">Creator Name</dt>
                    <dd className="font-medium text-slate-950 dark:text-white">
                      Krishan Kumar
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-slate-500 dark:text-slate-400">Age</dt>
                    <dd className="font-mono-data font-medium text-slate-950 dark:text-white">
                      17 years old
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-slate-500 dark:text-slate-400">Indexed Websites</dt>
                    <dd className="font-mono-data font-medium text-slate-950 dark:text-white">
                      718 active sites
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Crafted for speed, clarity, and curiosity—no accounts required, your bookmarks stay
                saved locally in your browser.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
