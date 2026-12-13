const PEOPLE = [
  {
    title: "Everyday Budgeters",
    body: "Automatic transaction sorting and calm monthly limits, without a spreadsheet.",
  },
  {
    title: "Couples & Households",
    body: "Switch cleanly between My View and Household so shared expenses and personal accounts stay clear.",
  },
  {
    title: "Australian Investors & Planners",
    body: "See super, shares, ETFs, offset accounts, property, and loans in one live net-worth picture and forecast.",
  },
];

export function Who() {
  return (
    <section id="who-we-serve" className="scroll-mt-28 bg-canvas px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1080px]">
        <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-mist">Who we serve</p>
        <h2 className="mt-4 max-w-[12ch] font-display text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
          For Australian money, not a global template.
        </h2>
        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {PEOPLE.map((person) => (
            <article key={person.title}>
              <h3 className="font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.03em]">{person.title}</h3>
              <p className="mt-4 text-[16px] leading-relaxed text-[#3C3834]">{person.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
