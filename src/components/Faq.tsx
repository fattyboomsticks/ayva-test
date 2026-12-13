import { useState } from "react";

const ITEMS = [
  {
    q: "How does read-only Open Banking (CDR) work? Is my money safe?",
    a: "Wealthra connects through Australia’s Consumer Data Right. You choose which accounts to share. Access is read-only: Wealthra can see those accounts and cannot move money, make payments, or change anything at your bank. You can disconnect the share from your bank.",
  },
  {
    q: "Which Australian banks and accounts are supported?",
    a: "Open Banking covers 100+ Australian banks, including CommBank, ANZ, Westpac, NAB, Macquarie, ING, Up, Bendigo Bank, Suncorp, Bankwest, and ubank. The accounts you can share depend on what each bank makes available through the Consumer Data Right.",
  },
  {
    q: "What does Wealthra cost?",
    a: "Budgeter is free and needs no card. Investor and Planner are 14-day free trials. Ongoing prices are published on Wealthra — this preview does not invent them.",
    link: { href: "#/pricing", label: "See the plans" },
  },
  {
    q: "Can my partner and I track both personal and household budgets?",
    a: "Yes. My View and Household keep personal accounts and shared expenses apart, and you can switch between them.",
  },
  {
    q: "Who built Wealthra?",
    a: "Wealthra is built in Brisbane by a Chartered Accountant.",
    link: { href: "#/our-story", label: "Read the story" },
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="scroll-mt-28 bg-paper px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[760px]">
        <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-mist">FAQ</p>
        <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold tracking-[-0.04em]">Questions, answered.</h2>
        <div className="mt-10 border-t border-line">
          {ITEMS.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? -1 : index)}
                  className="flex w-full items-start justify-between gap-6 py-5 text-left"
                >
                  <span className="text-[17px] font-medium leading-snug">{item.q}</span>
                  <span className="mt-1 text-xl leading-none text-mist" aria-hidden="true">
                    {expanded ? "–" : "+"}
                  </span>
                </button>
                {expanded && (
                  <div className="pb-5 pr-8 text-[15px] leading-relaxed text-[#3C3834]">
                    <p>{item.a}</p>
                    {item.link && (
                      <a href={item.link.href} className="mt-3 inline-block font-medium text-orange">
                        {item.link.label} →
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
