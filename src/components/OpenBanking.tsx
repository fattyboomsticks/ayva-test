import { useEffect, useRef, useState, type RefObject } from "react";
import { AllBanksIcon, BANKS } from "../data/banks";
import { useReducedMotion } from "../lib/motion";
import { asset } from "../lib/site";

function usePop(ref: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const update = () => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const view = window.innerHeight;
      const raw = (view * 0.92 - rect.top) / (view * 0.7);
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);

  return progress;
}

export function OpenBanking() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const progress = usePop(ref);
  const [index, setIndex] = useState(0);
  const scale = 0.94 + progress * 0.06;

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % BANKS.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [reduced]);

  const previous = (index + BANKS.length - 1) % BANKS.length;

  return (
    <section id="open-banking" ref={ref} className="scroll-mt-28 overflow-hidden px-3 py-3 md:px-4 md:py-4">
      <div
        data-surface="dark"
        className="origin-center rounded-[28px] bg-footer px-5 py-16 text-center text-white will-change-transform md:px-10 md:py-24"
        style={{ transform: `scale(${scale})` }}
      >
        <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-white/65">Open Banking · CDR certified</p>
        <h2 className="mx-auto mt-5 max-w-[11em] font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          Read-only access to 100+ Australian banks. We never move your money.
        </h2>

        <div className="mx-auto mt-10 inline-flex h-14 items-center gap-3 rounded-full bg-white pl-5 pr-3 text-ink shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
          <span className="text-[15px] text-[#4A4641]">Connect to</span>
          <div className="relative h-8 w-[11.25rem] overflow-hidden">
            {BANKS.map((bank, bankIndex) => {
              const state = bankIndex === index ? "in" : bankIndex === previous ? "out" : "wait";
              return (
                <span
                  key={bank.name}
                  className={`absolute inset-0 flex items-center gap-2 transition-all duration-500 ease-out ${
                    state === "in" ? "translate-y-0 opacity-100" : state === "out" ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"
                  }`}
                >
                  {bank.logo ? (
                    <img src={asset(`bank-logos/${bank.logo}`)} alt="" className="h-6 w-6 shrink-0 object-contain" />
                  ) : (
                    <AllBanksIcon className="h-6 w-6 shrink-0" />
                  )}
                  <span className="truncate text-[15px] font-semibold" style={{ color: bank.color }}>
                    {bank.name}
                  </span>
                </span>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href="#faq" className="rounded-full border border-white/35 px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-white/90">
            How CDR works →
          </a>
          <a href="#/our-story" className="rounded-full border border-white/35 px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-white/90">
            Built in Brisbane →
          </a>
        </div>
      </div>
    </section>
  );
}
