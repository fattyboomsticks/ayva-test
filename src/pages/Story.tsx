import { asset } from "../lib/site";

export function Story() {
  return (
    <article className="bg-paper px-6 pb-20 pt-32 md:px-10">
      <div className="mx-auto max-w-[760px]">
        <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-mist">Our story</p>
        <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
          Built in Brisbane, for Australian money.
        </h1>
        <p className="mt-6 text-[18px] leading-relaxed text-[#3C3834]">
          Wealthra is an Australian-first tool for Control, Position, and Direction. It was built by a Chartered Accountant who was tired of spreadsheets, ads, and US-centric fintech that treats Australian super, offset accounts, and the Consumer Data Right as an afterthought.
        </p>
        <figure className="mt-10" data-surface="dark">
          <img
            src={asset("images/desert-uluru.jpg")}
            alt="Uluṟu at sunset, Northern Territory."
            className="aspect-[16/9] w-full rounded-[28px] object-cover object-[center_42%]"
          />
          <figcaption className="mt-3 text-[12px] leading-relaxed text-mist">
            Uluṟu, Northern Territory. Photograph by Dietmar Rabich,{" "}
            <a className="underline" href="https://commons.wikimedia.org/wiki/File:Petermann_Ranges_(AU),_Uluru-Kata_Tjuta_National_Park,_Uluru_--_2019_--_3688.jpg">
              CC BY-SA 4.0
            </a>
            .
          </figcaption>
        </figure>
        <div className="mt-10 space-y-6 text-[17px] leading-relaxed text-[#2C2926]">
          <p>
            Control is the month: transactions filed into a budget, with a clear sense of what is left. Position is everything you are worth — super, shares, ETFs, offset accounts, property, and loans — in one picture. Direction is the forecast, including whether a mortgage can be paid off sooner.
          </p>
          <p>
            Open Banking here means the Consumer Data Right. Wealthra reads the accounts you choose to share. It does not move your money. The households on the landing page are samples, not customers, and not advice.
          </p>
          <p>The product is built in Brisbane. Budgeter is free. Investor and Planner start with a 14-day trial.</p>
        </div>
      </div>
    </article>
  );
}
