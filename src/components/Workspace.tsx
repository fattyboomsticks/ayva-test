import { useEffect, useMemo, useState } from "react";
import { PRESETS, PERIOD_RANGE, type BudgetFilter, type Ledger, type Period, type Scope, type TabId } from "../data/presets";
import { useDemo, type DisplayCategory } from "../context/Demo";
import { aud } from "../lib/money";
import { useTween } from "../lib/motion";
import { TrajectoryChart } from "./Chart";

const tabs: { id: TabId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "unallocated", label: "Unallocated" },
  { id: "transactions", label: "Transactions" },
  { id: "budgets", label: "Budgets" },
  { id: "assets", label: "Assets" },
  { id: "direction", label: "Direction" },
];

function TweenMoney({ value, className = "" }: { value: number; className?: string }) {
  const shown = useTween(value);
  return <span className={`num ${className}`}>{aud(shown)}</span>;
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap rounded-full bg-sand p-1">
      {options.map((option) => {
        const on = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(option.id)}
            className={`rounded-full px-3 py-1.5 text-[0.75rem] tracking-wide ${
              on ? "bg-ink text-linen" : "text-ink hover:bg-linen"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function NavIcon({ id }: { id: TabId }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      {id === "home" && <path {...common} d="M4 11.5 12 4l8 7.5V20H4Z" />}
      {id === "unallocated" && <path {...common} d="M5 7h14v12H5Z M9 7V5h6v2 M12 11v5" />}
      {id === "transactions" && <path {...common} d="M5 7h14M5 12h14M5 17h10" />}
      {id === "budgets" && <path {...common} d="M5 19V9 M10 19V5 M15 19v-7 M20 19V8" />}
      {id === "assets" && <path {...common} d="M4 16 12 5l8 11H4Z M8 16v3h8v-3" />}
      {id === "direction" && <path {...common} d="M4 16c3-1 4-6 8-6s4 5 8 3 M16 8l4 5-5 1" />}
    </svg>
  );
}

function Summary({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-[#DDD2C2] bg-linen px-3 py-2.5">
      <p className="text-[0.65rem] uppercase tracking-[0.16em] text-stone">{label}</p>
      <p className={`mt-1 truncate text-[clamp(0.85rem,1.6vw,1.2rem)] leading-none ${tone}`}>
        <TweenMoney value={value} />
      </p>
    </div>
  );
}

function CategoryRow({ category, selected, onSelect }: { category: DisplayCategory; selected: boolean; onSelect: () => void }) {
  const ratio = category.budget <= 0 ? (category.spent > 0 ? 1 : 0) : Math.min(category.spent / category.budget, 1);
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`w-full rounded-xl px-3 py-2 text-left ${selected ? "bg-paper" : "hover:bg-linen"}`}
    >
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-sm text-ink">{category.name}</span>
        <span className="num shrink-0 text-xs text-stone">
          <span className={category.over ? "text-terracotta" : "text-ink"}>{aud(category.spent)}</span>
          {" / "}
          {aud(category.budget)}
        </span>
      </span>
      <span className="mt-1.5 flex items-center gap-2">
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E4D9C8]">
          <span
            className="block h-full rounded-full"
            style={{
              width: `${ratio * 100}%`,
              background: category.over ? "#8E4630" : category.kind === "income" ? "#4A5D4E" : "#C45A28",
              transition: "width 280ms ease",
            }}
          />
        </span>
        {category.over && <span className="text-[0.62rem] uppercase tracking-[0.14em] text-terracotta">Over</span>}
        {!category.over && category.kind === "expense" && (
          <span className="text-[0.62rem] uppercase tracking-[0.14em] text-moss">On track</span>
        )}
      </span>
    </button>
  );
}

function BudgetsMain() {
  const demo = useDemo();
  return (
    <div className="space-y-4">
      <header>
        <h3 className="font-serif text-2xl text-ink">Budgets</h3>
        <p className="text-sm text-stone">Track spending against the sample goals.</p>
      </header>
      <div className="flex flex-wrap gap-2">
        <Segmented<Scope>
          label="Whose view"
          value={demo.scope}
          onChange={demo.setScope}
          options={[
            { id: "mine", label: "My View" },
            { id: "household", label: "Household" },
          ]}
        />
        <Segmented<Ledger>
          label="Ledger"
          value={demo.ledger}
          onChange={demo.setLedger}
          options={[
            { id: "regular", label: "Regular" },
            { id: "project", label: "Project" },
          ]}
        />
      </div>
      <div>
        <Segmented<Period>
          label="Period"
          value={demo.period}
          onChange={demo.setPeriod}
          options={[
            { id: "week", label: "This Week" },
            { id: "fortnight", label: "This Fortnight" },
            { id: "month", label: "This Month" },
          ]}
        />
        <p className="mt-1.5 text-xs text-stone">{PERIOD_RANGE[demo.period]}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Segmented<BudgetFilter>
          label="Budget filter"
          value={demo.filter}
          onChange={demo.setFilter}
          options={[
            { id: "all", label: "All" },
            { id: "over", label: "Over Budget" },
            { id: "track", label: "On Track" },
          ]}
        />
      </div>
      {demo.sameHousehold && demo.scope === "household" && (
        <p className="text-xs text-stone">One adult — Household matches My View.</p>
      )}
      <div className="grid grid-cols-3 gap-2">
        <Summary label="Income" value={demo.income} tone="text-moss" />
        <Summary label="Expenses" value={demo.expenses} tone="text-terracotta" />
        <Summary label="Net Position" value={demo.net} tone={demo.net < 0 ? "text-terracotta" : "text-ink"} />
      </div>
      <div className="space-y-1">
        {demo.visibleCategories.length === 0 && (
          <p className="px-3 py-6 text-sm text-stone">Nothing in this filter for the sample period.</p>
        )}
        {demo.visibleCategories.map((category) => (
          <CategoryRow
            key={category.id}
            category={category}
            selected={demo.selected?.id === category.id}
            onSelect={() => demo.setSelectedId(category.id)}
          />
        ))}
      </div>
    </div>
  );
}

function BudgetsSide() {
  const demo = useDemo();
  const category = demo.selected;
  if (!category) {
    return <p className="text-sm text-stone">Choose a category to move its sample budget.</p>;
  }
  const max = Math.max(category.originalBudget * 1.8, category.spent * 1.15, 40);
  return (
    <div>
      <p className="text-[0.65rem] uppercase tracking-[0.16em] text-stone">Sample budget</p>
      <h4 className="mt-1 font-serif text-xl leading-tight text-ink">{category.name}</h4>
      <p className="num mt-3 text-lg text-ink">{aud(category.budget)}</p>
      <label className="mt-3 block text-xs text-stone" htmlFor="budget-slider">
        Drag to raise or lower this sample budget. Spent amounts stay put.
      </label>
      <input
        id="budget-slider"
        data-testid="budget-slider"
        className="mt-2"
        type="range"
        min={0}
        max={Math.round(max)}
        step={1}
        value={Math.min(Math.round(category.budget), Math.round(max))}
        onChange={(event) => demo.setBudgetDisplay(category.id, Number(event.target.value))}
      />
      <p className="mt-2 text-xs text-stone">
        Starting sample for this period: <span className="num">{aud(category.originalBudget)}</span>
      </p>
      <p className="mt-3 text-xs leading-relaxed text-stone">
        {category.over
          ? "Spent is past the sample budget. Raise the budget, or leave it over — the bar and the Over filter follow at once."
          : "Inside the sample budget. Lower it to watch the row tip over."}
      </p>
    </div>
  );
}

function TransactionsPanel() {
  const demo = useDemo();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    setQuery("");
    setCategory("all");
  }, [demo.presetId, demo.scope]);

  const options = useMemo(() => {
    const names = new Map<string, string>();
    for (const txn of demo.transactions) {
      names.set(txn.categoryId ?? "unsorted", demo.categoryName(txn.categoryId));
    }
    return [...names.entries()];
  }, [demo]);

  const rows = demo.transactions.filter((txn) => {
    const name = demo.categoryName(txn.categoryId).toLowerCase();
    const haystack = `${txn.merchant} ${name}`.toLowerCase();
    if (query && !haystack.includes(query.trim().toLowerCase())) return false;
    if (category === "all") return true;
    return (txn.categoryId ?? "unsorted") === category;
  });

  return (
    <div className="space-y-3">
      <header>
        <h3 className="font-serif text-2xl text-ink">Transactions</h3>
        <p className="text-sm text-stone">A sample of recent merchants. Not a complete statement.</p>
      </header>
      <input
        data-testid="txn-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        type="search"
        placeholder="Search merchants"
        aria-label="Search merchants"
        className="w-full rounded-full border border-[#DDD2C2] bg-linen px-4 py-2 text-sm text-ink placeholder:text-stone"
      />
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`rounded-full px-2.5 py-1 text-xs ${category === "all" ? "bg-ink text-linen" : "bg-sand text-ink"}`}
        >
          All
        </button>
        {options.map(([id, name]) => (
          <button
            key={id}
            type="button"
            onClick={() => setCategory(id)}
            className={`rounded-full px-2.5 py-1 text-xs ${category === id ? "bg-ink text-linen" : "bg-sand text-ink"}`}
          >
            {name}
          </button>
        ))}
      </div>
      <ul className="divide-y divide-[#E4D9C8]">
        {rows.length === 0 && <li className="py-6 text-sm text-stone">No merchants match.</li>}
        {rows.map((txn) => (
          <li key={txn.id} className="flex items-start gap-3 py-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sand font-serif text-sm text-ink">
              {txn.merchant.slice(0, 1)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-3">
                <span className="truncate text-sm text-ink">{txn.merchant}</span>
                <span className={`num shrink-0 text-sm ${txn.amount < 0 ? "text-terracotta" : "text-moss"}`}>{aud(txn.amount)}</span>
              </span>
              <span className="mt-0.5 block text-xs text-stone">
                {demo.categoryName(txn.categoryId)} · {txn.date} · {txn.account}
              </span>
              <span className="mt-1.5 flex flex-wrap gap-1">
                {txn.flagged && <Status tone="clay">Flagged</Status>}
                {txn.status === "pending" && <Status tone="ink">Pending</Status>}
                {txn.status === "recurring" && <Status tone="moss">Recurring</Status>}
                {!txn.allocated && <Status tone="clay">Unallocated</Status>}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Status({ children, tone }: { children: string; tone: "clay" | "ink" | "moss" }) {
  const color = tone === "clay" ? "border-[#E0C2B2] text-terracotta" : tone === "moss" ? "border-[#C9D2C8] text-moss" : "border-[#DDD2C2] text-stone";
  return <span className={`rounded-full border px-1.5 py-0.5 text-[0.62rem] uppercase tracking-[0.14em] ${color}`}>{children}</span>;
}

function UnallocatedPanel() {
  const demo = useDemo();
  const queue = demo.transactions.filter((txn) => !txn.allocated);
  const pills = demo.categories.filter((category) => category.kind === "expense" && category.ledger === "regular");
  return (
    <div className="space-y-3">
      <header>
        <h3 className="font-serif text-2xl text-ink">Unallocated</h3>
        <p className="text-sm text-stone">Choose a category. The queue and the badge drop together.</p>
      </header>
      {queue.length === 0 && (
        <p className="rounded-xl bg-paper px-4 py-6 text-sm text-stone">Queue clear. New sample transactions would wait here.</p>
      )}
      <ul className="space-y-3">
        {queue.map((txn) => (
          <li key={txn.id} className="rounded-2xl border border-[#DDD2C2] bg-linen p-3">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm text-ink">{txn.merchant}</p>
              <p className="num text-sm text-terracotta">{aud(txn.amount)}</p>
            </div>
            <p className="text-xs text-stone">{txn.date} · {txn.account}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {pills.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  data-testid={`allocate-${txn.id}-${category.id}`}
                  onClick={() => demo.allocate(txn.id, category.id)}
                  className="rounded-full border border-[#DDD2C2] bg-paper px-2.5 py-1 text-xs text-ink hover:border-clay hover:text-clay"
                >
                  {category.name}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const holdingOrder = ["Super", "ASX shares", "ETFs", "Property", "Home loan", "Offset", "Cash", "BNPL"] as const;

function AssetsPanel() {
  const demo = useDemo();
  const preset = PRESETS.find((item) => item.id === demo.presetId);
  const rows = (preset?.holdings ?? []).filter((holding) => (demo.scope === "mine" ? holding.mine !== 0 : holding.household !== 0));
  return (
    <div className="space-y-3">
      <header>
        <h3 className="font-serif text-2xl text-ink">Assets</h3>
        <p className="text-sm text-terracotta">Illustrative sample data. Not your accounts, and not a quote.</p>
      </header>
      {holdingOrder.map((kind) => {
        const group = rows.filter((holding) => holding.kind === kind);
        if (group.length === 0) return null;
        return (
          <section key={kind}>
            <h4 className="text-[0.65rem] uppercase tracking-[0.16em] text-stone">{kind}</h4>
            <ul className="mt-1">
              {group.map((holding) => {
                const amount = demo.scope === "mine" ? holding.mine : holding.household;
                return (
                  <li key={holding.id} className="flex items-baseline justify-between gap-3 border-b border-[#E4D9C8] py-2">
                    <span>
                      <span className="block text-sm text-ink">{holding.name}</span>
                      <span className="block text-xs text-stone">{holding.detail}</span>
                    </span>
                    <span className={`num shrink-0 text-sm ${amount < 0 ? "text-terracotta" : "text-ink"}`}>{aud(amount)}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      <p className="flex items-baseline justify-between pt-2 text-sm">
        <span className="text-stone">Sample net worth</span>
        <span className="num text-base text-ink" data-testid="net-worth">
          <TweenMoney value={demo.worth} />
        </span>
      </p>
    </div>
  );
}

function HomePanel() {
  const demo = useDemo();
  const onTrack = demo.categories.filter((category) => category.ledger === "regular" && category.kind === "expense" && !category.over).length;
  const expenses = demo.categories.filter((category) => category.ledger === "regular" && category.kind === "expense").length;
  return (
    <div className="space-y-4">
      <header>
        <p className="text-[0.65rem] uppercase tracking-[0.16em] text-stone">{demo.place}</p>
        <h3 className="font-serif text-3xl leading-none text-ink">{demo.presetName}</h3>
        <p className="mt-2 max-w-prose text-sm text-stone">{demo.blurb}</p>
      </header>
      <div>
        <p className="text-[0.65rem] uppercase tracking-[0.16em] text-stone">Sample net worth</p>
        <p className="font-serif text-4xl leading-none text-ink">
          <TweenMoney value={demo.worth} />
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Summary label="This period" value={demo.net} tone={demo.net < 0 ? "text-terracotta" : "text-moss"} />
        <div className="rounded-xl border border-[#DDD2C2] bg-linen px-3 py-2.5">
          <p className="text-[0.65rem] uppercase tracking-[0.16em] text-stone">Unallocated</p>
          <p className="num mt-1 text-lg text-ink">{demo.unallocatedCount}</p>
        </div>
        <div className="rounded-xl border border-[#DDD2C2] bg-linen px-3 py-2.5">
          <p className="text-[0.65rem] uppercase tracking-[0.16em] text-stone">On track</p>
          <p className="num mt-1 text-lg text-ink">
            {onTrack}/{expenses}
          </p>
        </div>
      </div>
      <TrajectoryChart points={demo.series} compact />
      <div className="flex flex-wrap gap-2">
        {(["budgets", "transactions", "assets", "direction"] as const).map((id) => (
          <button key={id} type="button" onClick={() => demo.setTab(id)} className="rounded-full bg-sand px-3 py-1.5 text-xs capitalize text-ink hover:bg-ink hover:text-linen">
            {id}
          </button>
        ))}
      </div>
    </div>
  );
}

function DirectionPanel() {
  const demo = useDemo();
  return (
    <div className="space-y-3">
      <header>
        <h3 className="font-serif text-2xl text-ink">Direction</h3>
        <p className="text-sm text-stone">
          Sample trajectory for {demo.presetName}, {demo.scope === "mine" ? "My View" : "Household"}. The dashed months are drawn for this preview. They are not a forecast Wealthra has made, and they are not advice.
        </p>
      </header>
      <TrajectoryChart points={demo.series} />
    </div>
  );
}

export function Workspace() {
  const demo = useDemo();
  const [pulse, setPulse] = useState(false);
  useEffect(() => {
    setPulse(true);
    const timer = window.setTimeout(() => setPulse(false), 320);
    return () => window.clearTimeout(timer);
  }, [demo.unallocatedCount]);

  const main = (() => {
    if (demo.tab === "home") return <HomePanel />;
    if (demo.tab === "unallocated") return <UnallocatedPanel />;
    if (demo.tab === "transactions") return <TransactionsPanel />;
    if (demo.tab === "assets") return <AssetsPanel />;
    if (demo.tab === "direction") return <DirectionPanel />;
    return <BudgetsMain />;
  })();

  const side = (() => {
    if (demo.tab === "budgets") return <BudgetsSide />;
    if (demo.tab === "unallocated") {
      return (
        <p className="text-sm leading-relaxed text-stone">
          <span className="num text-ink">{demo.unallocatedCount}</span> still unsorted in this view. A category pill files the merchant and lowers the badge.
        </p>
      );
    }
    if (demo.tab === "transactions") {
      return <p className="text-sm leading-relaxed text-stone">Search and the category pills filter this sample feed. Flags mark rows worth a second look.</p>;
    }
    if (demo.tab === "assets") {
      return <p className="text-sm leading-relaxed text-stone">Super, ASX shares, ETFs, property, the home loan, offset, cash, and buy now, pay later — labelled as sample holdings.</p>;
    }
    if (demo.tab === "direction") {
      return <p className="text-sm leading-relaxed text-stone">The area is sample net worth. The bars underneath are sample monthly cashflow. Both follow the household you picked.</p>;
    }
    return <p className="text-sm leading-relaxed text-stone">{demo.blurb} Switch household to redraw every figure in this workspace.</p>;
  })();

  return (
    <div
      data-testid="workspace"
      className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[#DDD2C2] bg-[#F7F1E6] shadow-plate"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4D9C8] px-3 py-2.5 sm:px-4">
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Sample household">
          {PRESETS.map((preset) => {
            const on = preset.id === demo.presetId;
            return (
              <button
                key={preset.id}
                type="button"
                role="radio"
                aria-checked={on}
                data-testid={`preset-${preset.id}`}
                onClick={() => demo.setPresetId(preset.id)}
                className={`rounded-full px-3 py-1.5 text-xs sm:text-[0.8rem] ${on ? "bg-ink text-linen" : "bg-sand text-ink hover:bg-[#E4D9C8]"}`}
              >
                {preset.name}
              </button>
            );
          })}
        </div>
        <p className="text-[0.65rem] uppercase tracking-[0.16em] text-stone">
          Sample · <span className="num normal-case tracking-normal">{aud(demo.worth)}</span>
        </p>
      </div>
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <nav aria-label="Wealthra sections" className="flex shrink-0 gap-1 overflow-x-auto border-b border-[#E4D9C8] p-2 lg:w-[9.4rem] lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r">
          {tabs.map((tab) => {
            const on = demo.tab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`tab-${tab.id}`}
                aria-current={on ? "page" : undefined}
                onClick={() => demo.setTab(tab.id)}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs lg:w-full ${
                  on ? "bg-linen text-ink" : "text-stone hover:bg-linen/70 hover:text-ink"
                }`}
              >
                <NavIcon id={tab.id} />
                <span className="whitespace-nowrap">{tab.label}</span>
                {tab.id === "unallocated" && (
                  <span
                    data-testid="unallocated-count"
                    className={`num ml-auto rounded-full bg-clay px-1.5 py-0.5 text-[0.65rem] text-linen ${pulse ? "scale-110" : ""}`}
                  >
                    {demo.unallocatedCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col xl:flex-row">
          <div className="min-h-0 min-w-0 flex-1 overflow-y-auto px-3 py-3 sm:px-4">
            {main}
            <div className="mt-4 border-t border-[#E4D9C8] pt-4 xl:hidden">{side}</div>
          </div>
          <aside className="hidden shrink-0 border-[#E4D9C8] px-4 py-3 xl:block xl:w-64 xl:overflow-y-auto xl:border-l">
            {side}
          </aside>
        </div>
      </div>
    </div>
  );
}
