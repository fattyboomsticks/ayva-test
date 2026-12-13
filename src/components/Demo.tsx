import { useEffect, useState, type ReactNode } from "react";
import { asset } from "../lib/site";
import { useReducedMotion } from "../lib/motion";

const BEAT_MS = 7000;

const TABS = ["01 Control · Auto-sorting", "02 Position · Full net worth", "03 Direction · Forecast"];

function Chip({ tone, children }: { tone: "sage" | "sand" | "clay"; children: string }) {
  const tones = {
    sage: "bg-[#E3EDE4] text-[#234536]",
    sand: "bg-[#E9E0D2] text-[#5C4632]",
    clay: "bg-[#F0D4C4] text-[#8C3F1C]",
  };
  return <span className={`mx-0.5 inline-flex rounded-md px-1.5 py-0.5 ${tones[tone]}`}>{children}</span>;
}

function Pill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-full bg-white px-5 py-3 text-[15px] leading-snug text-ink shadow-[0_8px_24px_rgba(40,32,24,0.06)] ${className}`}>
      {children}
    </div>
  );
}

function Control() {
  const rows = [
    ["W", "Woolworths New Farm", "Groceries · Today, 8:14 am", "−$114.20"],
    ["A", "AGL Energy", "Utilities · Yesterday", "−$195.18"],
    ["T", "Telstra Mobile", "Mobile · Yesterday", "−$62.40"],
  ];
  return (
    <>
      <article className="rounded-[22px] bg-white p-5 shadow-[0_10px_30px_rgba(40,32,24,0.05)] md:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[13px] font-medium text-ink">
            <span className="h-2 w-2 rounded-full bg-orange" />
            New transactions · CommBank
          </p>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-mist">Today</p>
        </div>
        <ul className="mt-4 divide-y divide-line">
          {rows.map(([mark, name, detail, amount]) => (
            <li key={name} className="flex items-center gap-3 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EFE8DC] text-[13px] font-semibold">
                {mark}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-medium">{name}</span>
                <span className="block text-[12px] text-mist">{detail}</span>
              </span>
              <span className="text-[14px] font-medium tabular-nums">{amount}</span>
            </li>
          ))}
        </ul>
      </article>
      <div className="flex flex-col justify-center gap-3 md:pl-4">
        <Pill className="self-center">Sorted into your monthly budget</Pill>
        <Pill className="self-end md:mr-2">
          Filed <Chip tone="sage">Groceries</Chip>, <Chip tone="sand">Utilities</Chip> and <Chip tone="sage">Mobile</Chip> automatically
        </Pill>
        <Pill className="self-start md:ml-6">
          You still have <Chip tone="clay">$2,909 left</Chip> on track for <Chip tone="sand">December</Chip>
        </Pill>
      </div>
    </>
  );
}

function Position() {
  const rows = [
    { name: "CommBank Offset", amount: "$84,200", logo: "commbank.png" },
    { name: "AustralianSuper", amount: "$312,600", swatch: "#1F4D38" },
    { name: "Vanguard ETFs", amount: "$215,600", swatch: "#3E4A42" },
  ];
  return (
    <>
      <article className="rounded-[22px] bg-white p-5 shadow-[0_10px_30px_rgba(40,32,24,0.05)] md:p-6">
        <p className="text-[13px] font-medium text-mist">Accounts & assets</p>
        <ul className="mt-4 divide-y divide-line">
          {rows.map((row) => (
            <li key={row.name} className="flex items-center gap-3 py-3.5">
              {row.logo ? (
                <img src={asset(`bank-logos/${row.logo}`)} alt="" className="h-5 w-5 object-contain" />
              ) : (
                <span className="h-3 w-3 rounded-[3px]" style={{ background: row.swatch }} />
              )}
              <span className="flex-1 text-[15px] font-medium">{row.name}</span>
              <span className="text-[15px] font-medium tabular-nums">{row.amount}</span>
            </li>
          ))}
        </ul>
      </article>
      <div className="flex flex-col justify-center gap-3 md:pl-4">
        <Pill className="self-end">
          Adds up <Chip tone="sand">CommBank Offset</Chip> + <Chip tone="sage">AustralianSuper</Chip>
        </Pill>
        <Pill className="self-center">
          + <Chip tone="sage">Vanguard ETFs</Chip> across every account
        </Pill>
        <Pill className="self-start md:ml-8">
          Net worth <Chip tone="clay">$612,400</Chip>
        </Pill>
      </div>
    </>
  );
}

function Direction() {
  return (
    <>
      <article className="rounded-[22px] bg-white p-5 shadow-[0_10px_30px_rgba(40,32,24,0.05)] md:p-6">
        <p className="text-[13px] font-medium text-mist">Mortgage forecast</p>
        <p className="mt-4 text-[2rem] font-medium leading-none tracking-[-0.04em]">
          2041 <span className="text-orange">→</span> 2039
        </p>
        <p className="mt-2 text-[13px] text-mist">Payoff date moves earlier</p>
        <svg viewBox="0 0 280 88" className="mt-6 h-20 w-full" role="img" aria-label="Sample payoff path moving earlier">
          <path d="M8 18 C 70 22, 120 30, 180 48 S 250 78, 272 74" fill="none" stroke="#C45A28" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="8" cy="18" r="3.5" fill="#1F4D38" />
          <circle cx="272" cy="74" r="3.5" fill="#C45A28" />
        </svg>
      </article>
      <div className="flex flex-col justify-center gap-3 md:pl-4">
        <Pill className="self-end">
          Save an extra <Chip tone="clay">$400/mo</Chip>
        </Pill>
        <Pill className="self-center">Mortgage-free</Pill>
        <Pill className="self-start md:ml-8">
          <Chip tone="sage">2 yrs 4 mos earlier</Chip>
        </Pill>
      </div>
    </>
  );
}

const KICKERS = ["Live demo · Control", "Live demo · Position", "Live demo · Direction"];
const PANELS = [Control, Position, Direction];

export function Demo() {
  const reduced = useReducedMotion();
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setTimeout(() => setBeat((current) => (current + 1) % 3), BEAT_MS);
    return () => window.clearTimeout(id);
  }, [beat, reduced]);

  const Panel = PANELS[beat];

  return (
    <div className="mx-auto mt-10 max-w-[1080px] overflow-hidden rounded-[28px] bg-[#EFECE6]">
      <p className="px-6 pt-7 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-mist">{KICKERS[beat]}</p>
      <div key={beat} className="beat-rise grid items-center gap-6 px-4 py-6 md:grid-cols-2 md:px-8 md:py-8">
        <Panel />
      </div>
      <div className="grid grid-cols-3 gap-2 px-4 pb-4 md:px-8">
        {TABS.map((label, index) => {
          const active = index === beat;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setBeat(index)}
              className={`pb-3 text-left text-[11px] font-medium uppercase tracking-[0.08em] md:text-[12px] md:tracking-[0.12em] ${active ? "text-ink" : "text-mist"}`}
            >
              <span className={`mr-2 inline-block h-1.5 w-1.5 rounded-full ${active ? "bg-orange" : "bg-transparent"}`} />
              {label}
            </button>
          );
        })}
      </div>
      <div className="h-[3px] bg-[#E4DDD4]">
        <div key={reduced ? "still" : beat} className={`h-full bg-orange ${reduced ? "w-full" : "beat-bar w-full"}`} />
      </div>
    </div>
  );
}
