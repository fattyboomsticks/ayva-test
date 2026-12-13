import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Landscape } from "../data/landscapes";
import { Ink, type InkName } from "./Ink";
import { prefersReducedMotion } from "../lib/motion";

export function Plate({
  id,
  kicker,
  title,
  landscape,
  ink,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  landscape: Landscape;
  ink: InkName;
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    if (prefersReducedMotion()) {
      setSeen(true);
      return;
    }
    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setSeen(true);
      },
      { threshold: 0.28 },
    );
    view.observe(node);

    let frame = 0;
    const update = () => {
      const rect = node.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      setOffset((progress - 0.5) * 56);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      view.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id={id} ref={sectionRef} className="chapter relative">
      <div className="absolute inset-0">
        <img
          src={landscape.src}
          alt={landscape.alt}
          width={landscape.width}
          height={landscape.height}
          className="h-full w-full object-cover"
          style={{ transform: `translate3d(0, ${offset * 0.55}px, 0) scale(1.12)` }}
        />
      </div>
      <p
        className="pointer-events-none absolute bottom-10 right-5 top-10 z-10 hidden items-center lg:flex"
        style={{ transform: `translate3d(0, ${-offset}px, 0)` }}
      >
        <span
          className="bg-linen/90 px-2 py-4 text-[0.68rem] uppercase tracking-[0.28em] text-ink"
          style={{ writingMode: "vertical-rl" }}
        >
          {landscape.caption} · {landscape.coord}
        </span>
      </p>
      <div className="relative z-10 flex h-full items-end px-5 pb-12 pt-20 lg:items-center lg:pb-16 lg:pl-[10.75rem] lg:pr-20 lg:pt-16">
        <article
          className={`max-w-md border border-[#E4D9C8] bg-linen p-6 shadow-plate transition-all duration-700 sm:p-8 ${
            seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-[0.68rem] uppercase tracking-[0.22em] text-clay">{kicker}</p>
            <Ink name={ink} className="h-10 w-10" />
          </div>
          <p className="mt-3 text-[0.68rem] uppercase tracking-[0.18em] text-stone lg:hidden">
            {landscape.caption} · {landscape.coord}
          </p>
          <h2 className="mt-2 font-serif text-3xl leading-[0.95] tracking-[-0.03em] text-ink sm:text-5xl">{title}</h2>
          <div className="mt-4 text-[0.98rem] leading-relaxed text-[#3C352E]">{children}</div>
        </article>
      </div>
    </section>
  );
}
