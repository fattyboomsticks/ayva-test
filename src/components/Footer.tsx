import { asset, WEALTHRA_URL } from "../lib/site";

const LINKS = ["Budgeter (Free)", "Investor", "Planner", "Security", "Privacy", "Contact"];

export function Footer() {
  return (
    <footer id="plans" className="mt-3 scroll-mt-4 bg-footer text-white md:mt-4">
      <div className="flex flex-col items-center px-5 pb-8 pt-16 md:pb-10 md:pt-20">
        <a
          href={WEALTHRA_URL}
          className="rounded-full border border-white/75 px-6 py-3 text-center text-[12px] font-medium uppercase tracking-[0.14em] text-white"
        >
          Get started free — no card needed
        </a>
        <nav className="mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2" aria-label="Plans and policies">
          {LINKS.map((label) => (
            <a key={label} href={WEALTHRA_URL} className="text-[14px] font-medium text-white/75">
              {label}
            </a>
          ))}
        </nav>
        <p className="mt-8 max-w-xl text-center text-[13px] leading-relaxed text-white/50">
          Budgeter is free and needs no card. Investor and Planner are 14-day free trials. Built in Brisbane by a Chartered
          Accountant. Read-only Open Banking access. The households in the demo are samples, not customers and not advice.
        </p>
        <p className="mt-6 max-w-3xl text-center text-[11px] leading-relaxed text-white/35">
          Uluṟu: Dietmar Rabich,{" "}
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:Petermann_Ranges_(AU),_Uluru-Kata_Tjuta_National_Park,_Uluru_--_2019_--_3688.jpg">
            CC BY-SA 4.0
          </a>
          . Trawool: LBM1948,{" "}
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:Victoria_State_4.jpg">
            CC BY-SA 4.0
          </a>
          . Dales Gorge: Gypsy Denise,{" "}
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:Karijini_National_Park,_Pilbara_Region,_Western_Australia,_Dales_Gorge_02.jpg">
            CC BY-SA 4.0
          </a>
          . Cracked earth: CSIRO,{" "}
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_607_Effects_of_Drought_on_the_Soil.jpg">
            CC BY 3.0
          </a>
          .
        </p>
      </div>
      <h2 className="clay-wrap" aria-label="Wealthra">
        <span className="clay-word" style={{ backgroundImage: `url("${asset("images/cracked-clay.jpg")}")` }}>
          WEALTHRA
        </span>
      </h2>
    </footer>
  );
}
