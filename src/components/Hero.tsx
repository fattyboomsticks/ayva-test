import { asset, WEALTHRA_URL } from "../lib/site";

const LINKS = [
  ["#demo", "Demo"],
  ["#control", "Control"],
  ["#open-banking", "Open Banking"],
  ["#plans", "Plans"],
] as const;

export function Hero() {
  return (
    <section className="px-3 pt-3 md:px-4 md:pt-4">
      <div className="relative h-[calc(100svh-1.5rem)] overflow-hidden rounded-2xl md:h-[calc(100svh-2rem)]">
        <img
          src={asset("images/desert-uluru.jpg")}
          alt="Uluṟu at sunset, Northern Territory. Photograph by Dietmar Rabich."
          className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,12,14,0.58)_0%,rgba(10,12,14,0.32)_46%,rgba(10,12,14,0.52)_100%)]" />

        <header className="relative z-10 flex items-center justify-between gap-4 px-4 py-4 md:px-7 md:py-5">
          <a href="#top" className="text-[15px] font-semibold tracking-[0.16em] text-white">
            WEALTHRA
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {LINKS.map(([href, label]) => (
              <a key={href} href={href} className="text-[12px] font-medium uppercase tracking-[0.16em] text-white">
                {label}
              </a>
            ))}
          </nav>
          <a
            href={WEALTHRA_URL}
            className="rounded-full border border-white/80 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white"
          >
            Get started
          </a>
        </header>

        <nav className="relative z-10 flex flex-wrap justify-center gap-x-4 gap-y-2 px-4 lg:hidden" aria-label="Primary">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="text-[11px] font-medium uppercase tracking-[0.14em] text-white">
              {label}
            </a>
          ))}
        </nav>

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
          <h1 className="max-w-[16ch] text-[clamp(2.35rem,5.5vw,5.15rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
            Get your budget under control. Then see everything you're worth.
          </h1>
          <a
            href={WEALTHRA_URL}
            className="mt-8 rounded-full bg-white px-6 py-3 text-[14px] font-semibold tracking-[-0.01em] text-ink"
          >
            Get started free
          </a>
        </div>

        <a
          href="#demo"
          className="absolute bottom-8 right-8 z-10 hidden flex-col items-end gap-3 text-white md:flex"
        >
          <span className="text-right text-[11px] font-medium uppercase leading-[1.35] tracking-[0.18em]">
            Scroll
            <br />
            to discover
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/75">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 2.5v8M3.5 7.2 7 11l3.5-3.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
