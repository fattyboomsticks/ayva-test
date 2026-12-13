import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  buildSeries,
  getPreset,
  netWorth,
  PERIOD_FACTOR,
  type BudgetFilter,
  type Ledger,
  type Period,
  type PresetId,
  type Scope,
  type SeriesPoint,
  type TabId,
  type Transaction,
} from "../data/presets";
import { round2 } from "../lib/money";

export type DisplayCategory = {
  id: string;
  name: string;
  ledger: Ledger;
  kind: "income" | "expense";
  spent: number;
  budget: number;
  originalBudget: number;
  over: boolean;
};

type DemoValue = {
  presetId: PresetId;
  setPresetId: (id: PresetId) => void;
  presetName: string;
  place: string;
  blurb: string;
  sameHousehold: boolean;
  tab: TabId;
  setTab: (tab: TabId) => void;
  scope: Scope;
  setScope: (scope: Scope) => void;
  period: Period;
  setPeriod: (period: Period) => void;
  ledger: Ledger;
  setLedger: (ledger: Ledger) => void;
  filter: BudgetFilter;
  setFilter: (filter: BudgetFilter) => void;
  categories: DisplayCategory[];
  visibleCategories: DisplayCategory[];
  income: number;
  expenses: number;
  net: number;
  worth: number;
  series: SeriesPoint[];
  transactions: Transaction[];
  unallocatedCount: number;
  selectedId: string;
  setSelectedId: (id: string) => void;
  selected: DisplayCategory | undefined;
  setBudgetDisplay: (id: string, displayValue: number) => void;
  allocate: (txnId: string, categoryId: string) => void;
  categoryName: (id: string | null) => string;
};

const DemoContext = createContext<DemoValue | null>(null);

function defaultCategory(presetId: PresetId): string {
  const preset = getPreset(presetId);
  const over = preset.categories.find(
    (category) => category.ledger === "regular" && category.kind === "expense" && category.spentHousehold > category.budgetHousehold,
  );
  return over?.id ?? preset.categories.find((category) => category.kind === "expense")?.id ?? preset.categories[0].id;
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [presetId, setPresetId] = useState<PresetId>("brisbane");
  const [tab, setTab] = useState<TabId>("budgets");
  const [scope, setScope] = useState<Scope>("mine");
  const [period, setPeriod] = useState<Period>("month");
  const [ledger, setLedger] = useState<Ledger>("regular");
  const [filter, setFilter] = useState<BudgetFilter>("all");
  const [overrides, setOverrides] = useState<Record<string, number>>({});
  const [txns, setTxns] = useState<Transaction[]>(() => getPreset("brisbane").transactions.map((txn) => ({ ...txn })));
  const [selectedId, setSelectedId] = useState(() => defaultCategory("brisbane"));

  useEffect(() => {
    const preset = getPreset(presetId);
    setTxns(preset.transactions.map((txn) => ({ ...txn })));
    setOverrides({});
    setSelectedId(defaultCategory(presetId));
    setFilter("all");
    setLedger("regular");
  }, [presetId]);

  const value = useMemo<DemoValue>(() => {
    const preset = getPreset(presetId);
    const factor = PERIOD_FACTOR[period];
    const categories: DisplayCategory[] = preset.categories.map((category) => {
      const spentRaw = scope === "mine" ? category.spentMine : category.spentHousehold;
      const budgetRaw = scope === "mine" ? category.budgetMine : category.budgetHousehold;
      const override = overrides[`${scope}:${category.id}`];
      const monthlyBudget = override ?? budgetRaw;
      const spent = round2(spentRaw * factor);
      const budget = round2(monthlyBudget * factor);
      return {
        id: category.id,
        name: category.name,
        ledger: category.ledger,
        kind: category.kind,
        spent,
        budget,
        originalBudget: round2(budgetRaw * factor),
        over: category.kind === "expense" && spent > budget + 0.004,
      };
    });
    const inLedger = categories.filter((category) => category.ledger === ledger);
    const visibleCategories = inLedger.filter((category) => {
      if (filter === "over") return category.over;
      if (filter === "track") return !category.over;
      return true;
    });
    const income = round2(inLedger.filter((category) => category.kind === "income").reduce((sum, category) => sum + category.spent, 0));
    const expenses = round2(inLedger.filter((category) => category.kind === "expense").reduce((sum, category) => sum + category.spent, 0));
    const transactions = txns.filter((txn) => (scope === "household" ? true : txn.who !== "partner"));
    const names = new Map(preset.categories.map((category) => [category.id, category.name]));

    return {
      presetId,
      setPresetId,
      presetName: preset.name,
      place: preset.place,
      blurb: preset.blurb,
      sameHousehold: preset.holdings.every((holding) => holding.mine === holding.household),
      tab,
      setTab,
      scope,
      setScope,
      period,
      setPeriod,
      ledger,
      setLedger,
      filter,
      setFilter,
      categories,
      visibleCategories,
      income,
      expenses,
      net: round2(income - expenses),
      worth: netWorth(preset, scope),
      series: buildSeries(preset, scope),
      transactions,
      unallocatedCount: transactions.filter((txn) => !txn.allocated).length,
      selectedId,
      setSelectedId,
      selected: categories.find((category) => category.id === selectedId && category.ledger === ledger) ?? visibleCategories[0],
      setBudgetDisplay: (id, displayValue) => {
        setOverrides((current) => ({ ...current, [`${scope}:${id}`]: displayValue / factor }));
      },
      allocate: (txnId, categoryId) => {
        setTxns((current) => current.map((txn) => (txn.id === txnId ? { ...txn, categoryId, allocated: true } : txn)));
      },
      categoryName: (id) => (id ? names.get(id) ?? "Unallocated" : "Unallocated"),
    };
  }, [presetId, tab, scope, period, ledger, filter, overrides, txns, selectedId]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoValue {
  const value = useContext(DemoContext);
  if (!value) throw new Error("useDemo must be used within DemoProvider");
  return value;
}
