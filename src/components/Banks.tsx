import { CDR_URL } from "../lib/site";

const BANKS = [
  "CommBank",
  "ANZ",
  "Westpac",
  "NAB",
  "Macquarie",
  "ING",
  "Up",
  "Bendigo Bank",
  "Suncorp",
  "Bankwest",
  "ubank",
  "Great Southern Bank",
];

export function Banks() {
  return (
    <section id="open-banking" className="scroll-mt-4 px-3 md:px-4">
      <div className="overflow-hidden rounded-2xl bg-pine px-5 py-16 text-center text-white md:px-10 md:py-24">
        <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-white/70">Open Banking · CDR certified</p>
        <h2 className="mx-auto mt-5 max-w-[16ch] text-[clamp(2.15rem,4.6vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
          Read-only access to 100+ Australian banks. We never move your money.
        </h2>

        <div className="relative mt-12" aria-label="Australian banks on the Open Banking network">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-pine to-transparent md:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-pine to-transparent md:w-24" />
          <div className="overflow-hidden">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                  {BANKS.map((bank) => (
                    <li key={`${copy}-${bank}`} className="px-2">
                      <span className="flex h-[68px] items-center justify-center rounded-xl border border-white/20 px-7 text-[15px] font-semibold tracking-[-0.03em] text-white/90">
                        {bank}
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <a
            href={CDR_URL}
            className="rounded-full border border-white/75 px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-white"
          >
            How CDR works →
          </a>
          <a
            href="#plans"
            className="rounded-full border border-white/75 px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-white"
          >
            Built in Brisbane →
          </a>
        </div>
      </div>
    </section>
  );
}
