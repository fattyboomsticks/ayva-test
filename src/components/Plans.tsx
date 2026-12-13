const PRODUCT = "https://www.wealthra.io/";

const plans = [
  {
    name: "Budgeter",
    term: "Free",
    detail: "No card needed",
    step: "Control",
    body: "Sorting and budgets.",
    cta: "Get started free",
  },
  {
    name: "Investor",
    term: "14-day free trial",
    detail: "Position",
    step: "Position",
    body: "One net worth figure.",
    cta: "Try Investor",
  },
  {
    name: "Planner",
    term: "14-day free trial",
    detail: "Direction",
    step: "Direction",
    body: "Trajectory and forecasting.",
    cta: "Try Planner",
  },
];

export function Plans() {
  return (
    <section id="plans" className="chapter flex items-center bg-linen px-5 pt-16 lg:pl-[10.75rem] lg:pr-12 lg:pt-0">
      <div className="w-full max-w-5xl">
        <p className="text-[0.68rem] uppercase tracking-[0.22em] text-clay">06 · Plans</p>
        <h2 className="mt-2 max-w-lg font-serif text-4xl leading-[0.95] tracking-[-0.03em] text-ink sm:text-5xl">
          Start free.
        </h2>
        <div className="mt-5 grid gap-2.5 sm:mt-8 sm:grid-cols-3 sm:gap-5">
          {plans.map((plan) => (
            <article key={plan.name} className="border border-[#DDD2C2] bg-paper px-4 py-3 sm:px-5 sm:py-5">
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-clay">{plan.step}</p>
              <h3 className="mt-1 font-serif text-2xl text-ink">{plan.name}</h3>
              <p className="mt-2 text-sm text-ink">{plan.term}</p>
              <p className="text-sm text-stone">{plan.detail}</p>
              <p className="mt-3 text-sm text-[#3C352E]">{plan.body}</p>
              <a href={PRODUCT} rel="noreferrer" className="mt-4 inline-flex rounded-full bg-clay px-3.5 py-2 text-sm text-linen">
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
        <p className="mt-5 max-w-xl text-xs leading-relaxed text-stone">
          Investor and Planner are 14-day trials. No prices invented here. Signup is on Wealthra. Read-only access.
        </p>
      </div>
    </section>
  );
}
