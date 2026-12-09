const GITHUB_URL = "https://github.com/JaneokChen/Calicopy";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
      <a
        className="group flex items-center gap-2.5 text-white no-underline sm:gap-3"
        href="#top"
        aria-label="Calicopy home"
      >
        <span
          className="select-none text-[25px] leading-none tracking-[-0.02em] sm:text-[30px]"
          aria-hidden="true"
        >
          ✳
        </span>
        <span className="font-[var(--font-heading)] text-[21px] font-medium tracking-[-0.045em] sm:text-[26px]">
          Calicopy
        </span>
      </a>
      <a
        className="rounded-full p-1 text-white opacity-90 transition-opacity hover:opacity-60"
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Calicopy on GitHub (opens in a new tab)"
      >
        <svg viewBox="0 0 24 24" className="h-[26px] w-[26px] fill-current sm:h-[30px] sm:w-[30px]" aria-hidden="true">
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.64-1.23-1.64-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.58 10.58 0 0 1 5.55 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.25-5.11 5.52.4.35.76 1.02.76 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      </a>
    </header>
  );
}
