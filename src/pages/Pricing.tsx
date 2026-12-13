import { WEALTHRA_URL } from "../lib/site";

const PLANS = [
  {
    name: "Budgeter",
    price: "Free",
    note: "No card needed",
    points: ["Monthly budgets and limits", "Transactions filed into categories", "One clear view of the month"],
    cta: "Start free",
  },
  {
    name: "Investor",
    price: "14-day free trial",
    note: "Then the price published on Wealthra",
    points: ["Everything in Budgeter", "My View and Household", "Net worth across super, shares, ETFs, offset, property, and loans"],
    cta: "Start trial",
  },
  {
    name: "Planner",
    price: "14-day free trial",
    note: "Then the price published on Wealthra",
    points: ["Everything in Investor", "A forecast for where the plan is heading", "A mortgage payoff view, as in the demo"],
    cta: "Start trial",
  },
];

export function Pricing() {
  return (
    <article className="bg-paper px-6 pb-24 pt-32 md:px-10">
      <div className="mx-auto max-w-[1080px]">
        <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-mist">Pricing</p>
        <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(2.5rem,5vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
          Three plans. No invented prices.
        </h1>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#3C3834]">
          Budgeter is free. Investor and Planner are 14-day free trials. This page does not guess a monthly fee — the price after a trial is on Wealthra.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PLANS.map((plan) => (
            <section key={plan.name} className="flex flex-col rounded-[28px] bg-white p-7">
              <h2 className="font-display text-[2rem] font-semibold tracking-[-0.03em]">{plan.name}</h2>
              <p className="mt-3 font-display text-[1.35rem] text-orange">{plan.price}</p>
              <p className="mt-1 text-[13px] text-mist">{plan.note}</p>
              <ul className="mt-6 flex-1 space-y-3 text-[15px] leading-snug">
                {plan.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-eucalyptus" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a href={WEALTHRA_URL} className="mt-8 inline-flex w-fit rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-white">
                {plan.cta}
              </a>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
