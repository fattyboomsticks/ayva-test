import { getPreset, PRESETS, type BudgetFilter, type Ledger, type Period, type Scope, type TabId } from "../data/presets";
import { useDemo } from "../context/Demo";
import { aud } from "../lib/money";
import { TrajectoryChart } from "./Chart";

const TABS: { id: TabId; label: string }[] = [
  { id: "budgets", label: "Budgets" },
  { id: "transactions", label: "Transactions" },
  { id: "assets", label: "Assets" },
  { id: "direction", label: "Direction" },
];

export function Workspace() {
  const demo = useDemo();

  return (
    <section id="demo" className="scroll-mt-4 px-3 md:px-4">
      <div className="rounded-2xl bg-white px-4 py-5 text-ink md:px-8 md:py-7">
        <div className="flex flex-col gap-4 border-b border-line pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-2" role="tablist" aria-label="Demo">
            {TABS.map((tab) => {
              const active = demo.tab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => demo.setTab(tab.id)}
                  className={`pb-1 text-[15px] font-semibold tracking-[-0.02em] ${
                    active ? "border-b-2 border-ink text-ink" : "border-b-2 border-transparent text-mist"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1" aria-label="Sample household">
            {PRESETS.map((preset) => {
              const active = demo.presetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => demo.setPresetId(preset.id)}
                  className={`text-[13px] tracking-[-0.01em] ${active ? "font-semibold text-ink" : "font-medium text-mist"}`}
                >
                  {preset.name}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.16em] text-mist">Sample household · {demo.place}</p>

        {demo.tab === "budgets" && <Budgets />}
        {demo.tab === "transactions" && <Transactions />}
        {demo.tab === "assets" && <Assets />}
        {demo.tab === "direction" && <Direction />}
      </div>
    </section>
  );
}

function Seg<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { id: T; label: string }[];
}) {
  return (
    <div className="inline-flex overflow-hidden rounded-full border border-line" role="group" aria-label={label}>
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={`px-3 py-1.5 text-[12px] font-medium tracking-[-0.01em] ${
              active ? "bg-ink text-white" : "bg-white text-ink"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function Budgets() {
  const demo = useDemo();
  return (
    <div className="pt-5">
      <div className="flex flex-wrap items-center gap-2">
        <Seg<Scope>
          label="Whose money"
          value={demo.scope}
          onChange={demo.setScope}
          options={[
            { id: "mine", label: "My view" },
            { id: "household", label: "Household" },
          ]}
        />
        <Seg<Period>
          label="Period"
          value={demo.period}
          onChange={demo.setPeriod}
          options={[
            { id: "week", label: "Week" },
            { id: "fortnight", label: "Fortnight" },
            { id: "month", label: "This month" },
          ]}
        />
        <Seg<BudgetFilter>
          label="Budget filter"
          value={demo.filter}
          onChange={demo.setFilter}
          options={[
            { id: "all", label: "All" },
            { id: "over", label: "Over budget" },
            { id: "track", label: "On track" },
          ]}
        />
        <Seg<Ledger>
          label="Ledger"
          value={demo.ledger}
          onChange={demo.setLedger}
          options={[
            { id: "regular", label: "Regular" },
            { id: "project", label: "Project" },
          ]}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 border-y border-line py-5 sm:grid-cols-3">
        <Figure label="Income" value={demo.income} />
        <Figure label="Expenses" value={demo.expenses} />
        <Figure label="Net position" value={demo.net} />
      </div>

      <ul className="mt-2 max-h-[340px] divide-y divide-line overflow-y-auto pr-1">
        {demo.visibleCategories.map((category) => {
          const ratio = category.budget > 0 ? category.spent / category.budget : category.spent > 0 ? 1 : 0;
          const width = Math.max(0, Math.min(ratio, 1)) * 100;
          const color = category.kind === "income" ? "#141311" : category.over ? "#C45A28" : "#1F6B4A";
          return (
            <li key={category.id} className="py-3.5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[15px] font-medium tracking-[-0.02em]">{category.name}</span>
                <span className="shrink-0 text-[13px] tabular-nums text-mist">
                  {aud(category.spent)}
                  <span className="text-ink"> / {aud(category.budget)}</span>
                  {category.over && <span className="ml-2 font-semibold uppercase tracking-[0.08em] text-orange">Over</span>}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#EEECE7]">
                <div className="h-full rounded-full" style={{ width: `${width}%`, background: color }} />
              </div>
            </li>
          );
        })}
      </ul>
      {demo.visibleCategories.length === 0 && (
        <p className="py-8 text-[14px] text-mist">Nothing in this filter for the sample.</p>
      )}
    </div>
  );
}

function Figure({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-mist">{label}</p>
      <p className="mt-1 text-[1.65rem] font-semibold leading-none tracking-[-0.04em] tabular-nums">{aud(value)}</p>
    </div>
  );
}

function Transactions() {
  const demo = useDemo();
  return (
    <div className="max-h-[420px] overflow-y-auto pt-2">
      <table className="w-full text-left">
        <thead>
          <tr className="text-[11px] font-medium uppercase tracking-[0.14em] text-mist">
            <th className="py-3 font-medium">Date</th>
            <th className="py-3 font-medium">Merchant</th>
            <th className="hidden py-3 font-medium sm:table-cell">Category</th>
            <th className="py-3 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {demo.transactions.map((txn) => (
            <tr key={txn.id} className="border-t border-line text-[14px]">
              <td className="py-3 pr-3 tabular-nums text-mist">{txn.date}</td>
              <td className="py-3 pr-3">
                <span className="font-medium tracking-[-0.02em]">{txn.merchant}</span>
                <span className="mt-0.5 block text-[12px] text-mist sm:hidden">{demo.categoryName(txn.categoryId)}</span>
              </td>
              <td className="hidden py-3 pr-3 text-mist sm:table-cell">{demo.categoryName(txn.categoryId)}</td>
              <td className={`py-3 text-right font-medium tabular-nums ${txn.amount < 0 ? "text-ink" : "text-eucalyptus"}`}>
                {aud(txn.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Assets() {
  const demo = useDemo();
  const holdings = getPreset(demo.presetId).holdings;
  return (
    <div className="pt-6">
      <Figure label="Sample net worth" value={demo.worth} />
      <ul className="mt-6 divide-y divide-line">
        {holdings.map((holding) => {
          const value = demo.scope === "mine" ? holding.mine : holding.household;
          return (
            <li key={holding.id} className="flex items-baseline justify-between gap-4 py-3.5">
              <div>
                <p className="text-[15px] font-medium tracking-[-0.02em]">{holding.name}</p>
                <p className="mt-0.5 text-[12px] text-mist">
                  {holding.kind} · {holding.detail}
                </p>
              </div>
              <p className={`shrink-0 text-[15px] font-semibold tabular-nums ${value < 0 ? "text-orange" : "text-ink"}`}>
                {aud(value)}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Direction() {
  const demo = useDemo();
  return (
    <div className="pt-6">
      <Figure label="Sample net worth" value={demo.worth} />
      <div className="mt-6">
        <TrajectoryChart points={demo.series} />
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-mist">
        A sample path for this household. The dashed stretch is a sample forecast, not advice and not a promise.
      </p>
    </div>
  );
}
