import { Workspace } from "./Workspace";

const PRODUCT = "https://www.wealthra.io/";

const facts = ["Read-only access", "100+ Australian banks", "Built in Brisbane", "By a Chartered Accountant"];

export function Hero() {
  return (
    <section id="demo" className="chapter flex flex-col px-5 pb-5 pt-16 lg:pl-[10.75rem] lg:pr-8">
      <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] items-stretch gap-4 lg:grid-cols-[minmax(15rem,19rem)_minmax(0,1fr)] lg:grid-rows-1 lg:gap-10 lg:py-3">
        <div className="flex flex-col justify-center">
          <p className="text-[0.68rem] uppercase tracking-[0.22em] text-stone">Australian · Open Banking (CDR)</p>
          <h1 className="mt-2 font-serif text-[1.85rem] font-medium leading-[0.96] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.7rem]">
            Get your budget under control.
            <span className="mt-1 block font-normal italic text-clay">Then see everything you&apos;re worth.</span>
          </h1>
          <p className="mt-3 hidden max-w-sm text-sm leading-relaxed text-[#3C352E] lg:block">
            Transactions sort themselves. Super, shares, property, loans and buy now, pay later sit in one figure. Free to start, no card needed.
          </p>
          <ul className="mt-3 hidden gap-x-4 gap-y-1 lg:grid">
            {facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2 text-sm text-ink">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-moss" aria-hidden="true" />
                {fact}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[0.7rem] leading-relaxed text-stone lg:hidden">{facts.join(" · ")}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <a href={PRODUCT} rel="noreferrer" className="rounded-full bg-clay px-4 py-2 text-sm text-linen">
              Get started free
            </a>
            <a href="#plans" className="text-sm text-ink underline decoration-[#C4B6A2] underline-offset-4">
              Plans
            </a>
          </div>
        </div>
        <Workspace />
      </div>
    </section>
  );
}
