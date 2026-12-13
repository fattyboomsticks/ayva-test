import { useState } from "react";
import { landscapes } from "../data/landscapes";

export function Landscapes() {
  const [selected, setSelected] = useState(landscapes.findIndex((item) => item.id === "salt"));
  const [hover, setHover] = useState<number | null>(null);
  const active = hover ?? selected;
  const current = landscapes[active] ?? landscapes[0];

  return (
    <section id="places" className="chapter relative bg-ink">
      <div data-testid="landscape-stage" className="absolute inset-0">
        {landscapes.map((landscape, index) => (
          <img
            key={landscape.id}
            src={landscape.src}
            alt={index === active ? landscape.alt : ""}
            width={landscape.width}
            height={landscape.height}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              index === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <p className="pointer-events-none absolute bottom-28 right-5 top-10 z-10 hidden items-center lg:flex">
        <span
          data-testid="landscape-caption"
          className="bg-linen/90 px-2 py-4 text-[0.68rem] uppercase tracking-[0.28em] text-ink"
          style={{ writingMode: "vertical-rl" }}
        >
          {current.caption} · {current.coord}
        </span>
      </p>
      <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-10 pt-20 lg:justify-center lg:py-16 lg:pl-[10.75rem] lg:pr-16">
        <div className="max-w-md border border-[#E4D9C8] bg-linen p-6 shadow-plate">
          <p className="text-[0.68rem] uppercase tracking-[0.22em] text-clay">05 · Places</p>
          <h2 className="mt-2 font-serif text-4xl leading-[0.95] tracking-[-0.03em] text-ink sm:text-5xl">{current.world}</h2>
          <p className="mt-2 font-serif text-lg text-clay">{current.place}</p>
          <p className="text-sm text-stone">{current.region}</p>
          <p data-testid="landscape-caption-inline" className="num mt-2 text-sm tracking-[0.14em] text-ink">
            {current.coord}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#3C352E]">Hover to preview. Click to keep.</p>
          <div className="mt-5 flex flex-wrap gap-2" role="listbox" aria-label="Australian landscapes">
            {landscapes.map((landscape, index) => {
              const on = index === selected;
              return (
                <button
                  key={landscape.id}
                  type="button"
                  role="option"
                  aria-selected={on}
                  data-testid={`landscape-${landscape.id}`}
                  onMouseEnter={() => setHover(index)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(index)}
                  onBlur={() => setHover(null)}
                  onClick={() => {
                    setSelected(index);
                    setHover(null);
                  }}
                  className={`rounded-full px-3 py-1.5 text-xs ${
                    on ? "bg-ink text-linen" : "bg-sand text-ink hover:bg-[#E4D9C8]"
                  }`}
                >
                  {landscape.world}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
