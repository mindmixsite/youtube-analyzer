const BRAIN =
  "M29 13c-4-3-10-2-12 2-5 0-8 4-7 9-4 2-4 9 0 11-2 5 1 10 6 11 1 4 7 6 13 3zM35 13c4-3 10-2 12 2 5 0 8 4 7 9 4 2 4 9 0 11 2 5-1 10-6 11-1 4-7 6-13 3zM29 30c-4 0-7 2-7 5M35 30c4 0 7 2 7 5";

/** Подпись разработчика. Тёмная палитра включается вместе с темой системы. */
export function Footer() {
  return (
    <footer className="flex justify-center px-4 py-6">
      <a
        href="https://mindmix.site/ru/"
        target="_blank"
        rel="noopener"
        className="inline-flex max-w-full items-center gap-[0.6em] rounded-full border border-slate-900/15 bg-slate-900/[0.02] px-[1em] py-[0.55em] text-[clamp(12px,3.4vw,14px)] leading-tight font-medium whitespace-nowrap text-slate-700 transition-colors hover:border-indigo-700 hover:bg-indigo-700/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 dark:border-white/20 dark:bg-white/5 dark:text-gray-300 dark:hover:border-indigo-300 dark:hover:bg-indigo-300/10 dark:focus-visible:outline-indigo-300"
      >
        <svg className="size-[1.5em] flex-none" viewBox="0 0 64 64" aria-hidden="true">
          <linearGradient id="mm-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563eb" />
            <stop offset="1" stopColor="#7c3aed" />
          </linearGradient>
          <rect width="64" height="64" rx="15" fill="url(#mm-g)" />
          <path
            d={BRAIN}
            fill="none"
            stroke="#fff"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>
          Разработано в{" "}
          <b className="font-bold text-indigo-700 dark:text-indigo-300">MindMix.site</b>
        </span>
      </a>
    </footer>
  );
}
