export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/60 py-10 dark:border-white/[0.08] dark:bg-[#0D0F16]">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
        <div>
          <a
            href="#top"
            className="font-display text-lg font-bold text-slate-950 dark:text-white"
          >
            Website Hub
          </a>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Made by epicmat (Krishan Kumar) · 718 curated websites across the open web.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-400">
          <a href="#directory" className="hover:text-indigo-600 hover:underline dark:hover:text-indigo-400">
            Directory
          </a>
          <a href="#collections" className="hover:text-indigo-600 hover:underline dark:hover:text-indigo-400">
            Collections
          </a>
          <a href="#about" className="hover:text-indigo-600 hover:underline dark:hover:text-indigo-400">
            About Us
          </a>
          <a
            href="https://discord.gg/3RNPXQetXN"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-600 hover:underline dark:hover:text-indigo-400"
          >
            Discord
          </a>
          <a
            href="https://discord.gg/3RNPXQetXN"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-600 hover:underline dark:hover:text-indigo-400"
          >
            YouTube
          </a>
        </div>
      </div>
    </footer>
  );
}
