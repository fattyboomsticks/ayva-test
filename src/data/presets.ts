export type PresetId = "brisbane" | "family" | "preretire";
export type Scope = "mine" | "household";
export type Period = "week" | "fortnight" | "month";
export type Ledger = "regular" | "project";
export type BudgetFilter = "all" | "over" | "track";
export type TabId = "home" | "unallocated" | "transactions" | "budgets" | "assets" | "direction";
export type Who = "shared" | "mine" | "partner";
export type TxnStatus = "cleared" | "pending" | "recurring";
export type HoldingKind =
  | "Super"
  | "ASX shares"
  | "ETFs"
  | "Property"
  | "Home loan"
  | "Offset"
  | "Cash"
  | "BNPL";

export type Category = {
  id: string;
  name: string;
  ledger: Ledger;
  kind: "income" | "expense";
  spentMine: number;
  spentHousehold: number;
  budgetMine: number;
  budgetHousehold: number;
};

export type Transaction = {
  id: string;
  merchant: string;
  categoryId: string | null;
  date: string;
  amount: number;
  who: Who;
  status: TxnStatus;
  flagged?: boolean;
  allocated: boolean;
  account: string;
};

export type Holding = {
  id: string;
  name: string;
  kind: HoldingKind;
  mine: number;
  household: number;
  detail: string;
};

export type Preset = {
  id: PresetId;
  name: string;
  place: string;
  blurb: string;
  categories: Category[];
  transactions: Transaction[];
  holdings: Holding[];
  /** Twelve actual months, last value is 1 (today's sample net worth). */
  shape: number[];
  /** Six sample forecast multipliers of today's net worth. */
  forecast: number[];
  /** Eighteen months of sample household cashflow, actual then forecast. */
  cash: number[];
  cashMineScale: number;
};

const brisbaneShape = [0.84, 0.86, 0.875, 0.89, 0.905, 0.92, 0.935, 0.95, 0.962, 0.975, 0.988, 1];
const brisbaneForecast = [1.012, 1.024, 1.035, 1.046, 1.056, 1.066];
const brisbaneCash = [2100, 2400, 1800, 2600, 2900, 2300, 3100, 2700, 2500, 3000, 2800, 2910, 2700, 2800, 2900, 2850, 2950, 3000];

const familyShape = [0.955, 0.96, 0.964, 0.968, 0.972, 0.976, 0.98, 0.985, 0.989, 0.993, 0.997, 1];
const familyForecast = [1.006, 1.011, 1.016, 1.02, 1.024, 1.028];
const familyCash = [2800, 3600, 1900, 4100, 4500, 2200, 3900, 4300, 3100, 4700, 3800, 4204, 3600, 3800, 4000, 3900, 4100, 4200];

const laterShape = [0.9, 0.91, 0.92, 0.93, 0.942, 0.952, 0.962, 0.972, 0.98, 0.988, 0.995, 1];
const laterForecast = [1.003, 1.006, 1.008, 1.01, 1.012, 1.013];
const laterCash = [3400, 3600, 2900, 4100, 3800, 3300, 4500, 4200, 3900, 4600, 4100, 4384, 4000, 4100, 4200, 4150, 4300, 4400];

function pair(
  id: string,
  name: string,
  ledger: Ledger,
  kind: "income" | "expense",
  spent: number,
  budget: number,
): Category {
  return {
    id,
    name,
    ledger,
    kind,
    spentMine: spent,
    spentHousehold: spent,
    budgetMine: budget,
    budgetHousehold: budget,
  };
}

export const PRESETS: Preset[] = [
  {
    id: "brisbane",
    name: "Brisbane Single",
    place: "New Farm",
    blurb: "One salary, a rental, and a super balance that is doing the quiet work.",
    cashMineScale: 1,
    shape: brisbaneShape,
    forecast: brisbaneForecast,
    cash: brisbaneCash,
    categories: [
      pair("salary", "Salary/Wages", "regular", "income", 6400, 6400),
      pair("rent", "Rent", "regular", "expense", 2200, 2200),
      pair("groceries", "Groceries", "regular", "expense", 486, 520),
      pair("dining", "Dining – Takeaway", "regular", "expense", 268, 200),
      pair("utilities", "Utilities", "regular", "expense", 214, 180),
      pair("mobile", "Mobile", "regular", "expense", 62.4, 70),
      pair("transport", "Transport", "regular", "expense", 146, 180),
      pair("subscriptions", "Subscriptions & Software", "regular", "expense", 54, 45),
      pair("personal", "Personal Care", "regular", "expense", 38, 80),
      pair("tolls", "Tolls & Parking", "regular", "expense", 22, 40),
      pair("gifts", "Gifts & Celebrations", "regular", "expense", 0, 60),
      pair("japan", "Japan trip", "project", "expense", 248, 900),
      pair("desk", "Desk setup", "project", "expense", 0, 250),
    ],
    holdings: [
      { id: "super", name: "AustralianSuper — sample", kind: "Super", mine: 86400, household: 86400, detail: "Accumulation account" },
      { id: "vas", name: "VAS", kind: "ETFs", mine: 12400, household: 12400, detail: "Vanguard Australian Shares" },
      { id: "a200", name: "A200", kind: "ETFs", mine: 6000, household: 6000, detail: "BetaShares Australia 200" },
      { id: "cash", name: "Everyday", kind: "Cash", mine: 4200, household: 4200, detail: "Transaction account" },
      { id: "zip", name: "Zip", kind: "BNPL", mine: -186, household: -186, detail: "Buy now, pay later balance" },
    ],
    transactions: [
      { id: "b-pay", merchant: "Salary — sample employer", categoryId: "salary", date: "5 Dec", amount: 3200, who: "mine", status: "cleared", allocated: true, account: "Everyday" },
      { id: "b-agl", merchant: "AGL Energy", categoryId: null, date: "4 Dec", amount: -195.18, who: "mine", status: "cleared", flagged: true, allocated: false, account: "Everyday" },
      { id: "b-telstra", merchant: "Telstra Mobile", categoryId: "mobile", date: "4 Dec", amount: -62.4, who: "mine", status: "recurring", allocated: true, account: "Everyday" },
      { id: "b-wool", merchant: "Woolworths New Farm", categoryId: "groceries", date: "6 Dec", amount: -86.42, who: "mine", status: "cleared", allocated: true, account: "Everyday" },
      { id: "b-uber", merchant: "Uber Eats Sydney", categoryId: null, date: "6 Dec", amount: -26.59, who: "mine", status: "pending", flagged: true, allocated: false, account: "Everyday" },
      { id: "b-qantas", merchant: "Qantas Airways", categoryId: null, date: "2 Dec", amount: -248, who: "mine", status: "cleared", allocated: false, account: "Everyday" },
      { id: "b-coles", merchant: "Coles Ashgrove", categoryId: "groceries", date: "9 Dec", amount: -64.15, who: "mine", status: "cleared", allocated: true, account: "Everyday" },
      { id: "b-go", merchant: "Translink", categoryId: "transport", date: "10 Dec", amount: -40, who: "mine", status: "cleared", allocated: true, account: "Everyday" },
      { id: "b-netflix", merchant: "Netflix", categoryId: "subscriptions", date: "1 Dec", amount: -18.99, who: "mine", status: "recurring", allocated: true, account: "Everyday" },
      { id: "b-ampol", merchant: "Ampol Windsor", categoryId: "transport", date: "8 Dec", amount: -74.2, who: "mine", status: "cleared", allocated: true, account: "Everyday" },
      { id: "b-bunnings", merchant: "Bunnings Stafford", categoryId: null, date: "3 Dec", amount: -46.8, who: "mine", status: "cleared", allocated: false, account: "Everyday" },
      { id: "b-chem", merchant: "Chemist Warehouse", categoryId: "personal", date: "7 Dec", amount: -24.5, who: "mine", status: "cleared", allocated: true, account: "Everyday" },
    ],
  },
  {
    id: "family",
    name: "Family Mortgage",
    place: "Ashgrove",
    blurb: "Two incomes, a Brisbane house, an offset, and the school term in the same ledger.",
    cashMineScale: 0.55,
    shape: familyShape,
    forecast: familyForecast,
    cash: familyCash,
    categories: [
      { id: "salary", name: "Salary/Wages", ledger: "regular", kind: "income", spentMine: 6900, spentHousehold: 11800, budgetMine: 6900, budgetHousehold: 11800 },
      { id: "homeloan", name: "Home Loan", ledger: "regular", kind: "expense", spentMine: 1725, spentHousehold: 3450, budgetMine: 1725, budgetHousehold: 3450 },
      { id: "groceries", name: "Groceries", ledger: "regular", kind: "expense", spentMine: 540, spentHousehold: 1120, budgetMine: 500, budgetHousehold: 1000 },
      { id: "school", name: "School & activities", ledger: "regular", kind: "expense", spentMine: 180, spentHousehold: 640, budgetMine: 220, budgetHousehold: 700 },
      { id: "childcare", name: "Childcare", ledger: "regular", kind: "expense", spentMine: 440, spentHousehold: 880, budgetMine: 450, budgetHousehold: 900 },
      { id: "utilities", name: "Utilities", ledger: "regular", kind: "expense", spentMine: 168, spentHousehold: 318, budgetMine: 140, budgetHousehold: 280 },
      { id: "dining", name: "Dining – Takeaway", ledger: "regular", kind: "expense", spentMine: 96, spentHousehold: 214, budgetMine: 120, budgetHousehold: 250 },
      { id: "transport", name: "Transport", ledger: "regular", kind: "expense", spentMine: 188, spentHousehold: 472, budgetMine: 220, budgetHousehold: 500 },
      { id: "insurance", name: "Insurance", ledger: "regular", kind: "expense", spentMine: 143, spentHousehold: 286, budgetMine: 143, budgetHousehold: 286 },
      { id: "mobile", name: "Mobile", ledger: "regular", kind: "expense", spentMine: 62, spentHousehold: 131, budgetMine: 70, budgetHousehold: 140 },
      { id: "subscriptions", name: "Subscriptions & Software", ledger: "regular", kind: "expense", spentMine: 36, spentHousehold: 72, budgetMine: 40, budgetHousehold: 80 },
      { id: "kitchen", name: "Kitchen tap & tiles", ledger: "project", kind: "expense", spentMine: 730, spentHousehold: 1460, budgetMine: 1000, budgetHousehold: 2000 },
    ],
    holdings: [
      { id: "super", name: "Super — sample, combined", kind: "Super", mine: 128400, household: 246800, detail: "Two accumulation accounts" },
      { id: "shares", name: "CBA, BHP, WES", kind: "ASX shares", mine: 18420, household: 18420, detail: "Sample brokerage lots" },
      { id: "etf", name: "VAS & VGS", kind: "ETFs", mine: 0, household: 36240, detail: "Joint ETF holding" },
      { id: "house", name: "Primary residence", kind: "Property", mine: 0, household: 920000, detail: "Ashgrove house, sample value" },
      { id: "loan", name: "Home loan", kind: "Home loan", mine: 0, household: -612400, detail: "Principal remaining" },
      { id: "offset", name: "Offset", kind: "Offset", mine: 21000, household: 42000, detail: "Linked to the home loan" },
      { id: "cash", name: "Everyday", kind: "Cash", mine: 2860, household: 6400, detail: "Transaction accounts" },
      { id: "zip", name: "Zip", kind: "BNPL", mine: -80, household: -160, detail: "Buy now, pay later balance" },
    ],
    transactions: [
      { id: "f-pay", merchant: "Salary — sample employer", categoryId: "salary", date: "5 Dec", amount: 3450, who: "mine", status: "cleared", allocated: true, account: "Everyday" },
      { id: "f-pay2", merchant: "Salary — second earner", categoryId: "salary", date: "5 Dec", amount: 2450, who: "partner", status: "cleared", allocated: true, account: "Joint" },
      { id: "f-loan", merchant: "Home loan repayment", categoryId: "homeloan", date: "1 Dec", amount: -3450, who: "shared", status: "recurring", allocated: true, account: "Offset" },
      { id: "f-agl", merchant: "AGL Energy", categoryId: "utilities", date: "4 Dec", amount: -195.18, who: "shared", status: "cleared", flagged: true, allocated: true, account: "Offset" },
      { id: "f-origin", merchant: "Origin Energy", categoryId: null, date: "11 Dec", amount: -86.4, who: "shared", status: "pending", allocated: false, account: "Offset" },
      { id: "f-wool", merchant: "Woolworths Ashgrove", categoryId: "groceries", date: "6 Dec", amount: -214.33, who: "shared", status: "cleared", allocated: true, account: "Joint" },
      { id: "f-coles", merchant: "Coles Ashgrove", categoryId: "groceries", date: "9 Dec", amount: -96.2, who: "partner", status: "cleared", allocated: true, account: "Joint" },
      { id: "f-uber", merchant: "Uber Eats", categoryId: null, date: "7 Dec", amount: -42.8, who: "mine", status: "cleared", flagged: true, allocated: false, account: "Everyday" },
      { id: "f-telstra", merchant: "Telstra Mobile", categoryId: "mobile", date: "4 Dec", amount: -62.4, who: "mine", status: "recurring", allocated: true, account: "Everyday" },
      { id: "f-child", merchant: "Goodstart Early Learning", categoryId: "childcare", date: "2 Dec", amount: -440, who: "shared", status: "recurring", allocated: true, account: "Offset" },
      { id: "f-office", merchant: "Officeworks", categoryId: null, date: "8 Dec", amount: -37.95, who: "partner", status: "cleared", allocated: false, account: "Joint" },
      { id: "f-bunnings", merchant: "Bunnings Ashgrove", categoryId: "kitchen", date: "3 Dec", amount: -186.5, who: "shared", status: "cleared", allocated: true, account: "Offset" },
      { id: "f-zip", merchant: "Zip Pay", categoryId: null, date: "10 Dec", amount: -40, who: "mine", status: "recurring", allocated: false, account: "Everyday" },
    ],
  },
  {
    id: "preretire",
    name: "Pre-Retirement",
    place: "Wynnum",
    blurb: "Super is the larger asset now. The home loan is the smaller one.",
    cashMineScale: 0.6,
    shape: laterShape,
    forecast: laterForecast,
    cash: laterCash,
    categories: [
      { id: "salary", name: "Salary/Wages", ledger: "regular", kind: "income", spentMine: 5400, spentHousehold: 9200, budgetMine: 5400, budgetHousehold: 9200 },
      { id: "living", name: "Household running", ledger: "regular", kind: "expense", spentMine: 980, spentHousehold: 1860, budgetMine: 1100, budgetHousehold: 2100 },
      { id: "groceries", name: "Groceries", ledger: "regular", kind: "expense", spentMine: 340, spentHousehold: 690, budgetMine: 380, budgetHousehold: 760 },
      { id: "health", name: "Health", ledger: "regular", kind: "expense", spentMine: 164, spentHousehold: 328, budgetMine: 180, budgetHousehold: 360 },
      { id: "utilities", name: "Utilities", ledger: "regular", kind: "expense", spentMine: 92, spentHousehold: 188, budgetMine: 110, budgetHousehold: 210 },
      { id: "insurance", name: "Insurance & rates", ledger: "regular", kind: "expense", spentMine: 270, spentHousehold: 540, budgetMine: 270, budgetHousehold: 540 },
      { id: "dining", name: "Dining – Takeaway", ledger: "regular", kind: "expense", spentMine: 70, spentHousehold: 148, budgetMine: 110, budgetHousehold: 220 },
      { id: "transport", name: "Transport", ledger: "regular", kind: "expense", spentMine: 80, spentHousehold: 160, budgetMine: 120, budgetHousehold: 240 },
      { id: "giving", name: "Gifts & Celebrations", ledger: "regular", kind: "expense", spentMine: 200, spentHousehold: 400, budgetMine: 200, budgetHousehold: 400 },
      { id: "subscriptions", name: "Subscriptions & Software", ledger: "regular", kind: "expense", spentMine: 42, spentHousehold: 64, budgetMine: 28, budgetHousehold: 48 },
      { id: "caravan", name: "Caravan fit-out", ledger: "project", kind: "expense", spentMine: 420, spentHousehold: 840, budgetMine: 1200, budgetHousehold: 2400 },
    ],
    holdings: [
      { id: "super", name: "Super — sample, combined", kind: "Super", mine: 412000, household: 784000, detail: "Accumulation, approaching preservation" },
      { id: "shares", name: "ASX parcel", kind: "ASX shares", mine: 64000, household: 102000, detail: "Sample direct shares" },
      { id: "etf", name: "VAS, VGS & VAF", kind: "ETFs", mine: 90000, household: 214000, detail: "Sample ETF mix" },
      { id: "house", name: "Primary residence", kind: "Property", mine: 0, household: 1150000, detail: "Wynnum house, sample value" },
      { id: "loan", name: "Home loan", kind: "Home loan", mine: 0, household: -176000, detail: "Principal remaining" },
      { id: "offset", name: "Offset", kind: "Offset", mine: 47000, household: 95000, detail: "Linked to the home loan" },
      { id: "cash", name: "Cash", kind: "Cash", mine: 8400, household: 18400, detail: "Transaction and savings" },
    ],
    transactions: [
      { id: "p-pay", merchant: "Salary — sample employer", categoryId: "salary", date: "5 Dec", amount: 2700, who: "mine", status: "cleared", allocated: true, account: "Everyday" },
      { id: "p-pay2", merchant: "Part-time salary", categoryId: "salary", date: "6 Dec", amount: 1840, who: "partner", status: "cleared", allocated: true, account: "Joint" },
      { id: "p-rates", merchant: "Brisbane City Council", categoryId: "insurance", date: "1 Dec", amount: -412.7, who: "shared", status: "cleared", allocated: true, account: "Offset" },
      { id: "p-suncorp", merchant: "Suncorp Insurance", categoryId: "insurance", date: "3 Dec", amount: -127.3, who: "shared", status: "recurring", allocated: true, account: "Offset" },
      { id: "p-wool", merchant: "Woolworths Wynnum", categoryId: "groceries", date: "8 Dec", amount: -118.45, who: "shared", status: "cleared", allocated: true, account: "Joint" },
      { id: "p-agl", merchant: "AGL Energy", categoryId: "utilities", date: "4 Dec", amount: -142.2, who: "shared", status: "cleared", allocated: true, account: "Offset" },
      { id: "p-spec", merchant: "Specsavers", categoryId: null, date: "9 Dec", amount: -199, who: "mine", status: "cleared", flagged: true, allocated: false, account: "Everyday" },
      { id: "p-qf", merchant: "Qantas Airways", categoryId: null, date: "2 Dec", amount: -318, who: "shared", status: "cleared", allocated: false, account: "Offset" },
      { id: "p-chem", merchant: "Chemist Warehouse", categoryId: "health", date: "7 Dec", amount: -46.15, who: "partner", status: "cleared", allocated: true, account: "Joint" },
      { id: "p-ampol", merchant: "Ampol Wynnum", categoryId: "transport", date: "11 Dec", amount: -68.4, who: "mine", status: "cleared", allocated: true, account: "Everyday" },
      { id: "p-netflix", merchant: "Netflix", categoryId: "subscriptions", date: "1 Dec", amount: -18.99, who: "shared", status: "recurring", allocated: true, account: "Joint" },
    ],
  },
];

export const PERIOD_FACTOR: Record<Period, number> = {
  week: 7 / 30,
  fortnight: 14 / 30,
  month: 1,
};

export const PERIOD_RANGE: Record<Period, string> = {
  week: "7–13 Dec 2026",
  fortnight: "30 Nov–13 Dec 2026",
  month: "1–31 Dec 2026",
};

export const MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
];

const expected: Record<PresetId, { mine: number; household: number }> = {
  brisbane: { mine: 108814, household: 108814 },
  family: { mine: 170600, household: 657300 },
  preretire: { mine: 621400, household: 2187400 },
};

for (const preset of PRESETS) {
  if (preset.shape.length !== 12 || preset.forecast.length !== 6 || preset.cash.length !== 18) {
    throw new Error(`Series length mismatch on ${preset.id}`);
  }
  for (const scope of ["mine", "household"] as const) {
    const total = preset.holdings.reduce((sum, holding) => sum + holding[scope], 0);
    if (total !== expected[preset.id][scope]) {
      throw new Error(`${preset.id} ${scope} net worth ${total} !== ${expected[preset.id][scope]}`);
    }
  }
}

export function getPreset(id: PresetId): Preset {
  const preset = PRESETS.find((item) => item.id === id);
  if (!preset) throw new Error(`Missing preset ${id}`);
  return preset;
}

export function netWorth(preset: Preset, scope: Scope): number {
  return preset.holdings.reduce((sum, holding) => sum + holding[scope], 0);
}

export type SeriesPoint = {
  label: string;
  worth: number;
  cash: number;
  forecast: boolean;
  year: string;
};

export function buildSeries(preset: Preset, scope: Scope): SeriesPoint[] {
  const now = netWorth(preset, scope);
  const worth = [...preset.shape.map((value) => value * now), ...preset.forecast.map((value) => value * now)];
  const scale = scope === "mine" ? preset.cashMineScale : 1;
  return worth.map((value, index) => ({
    label: MONTH_LABELS[index] ?? "",
    worth: value,
    cash: (preset.cash[index] ?? 0) * scale,
    forecast: index >= preset.shape.length,
    year: index === 0 ? "2026" : index === 12 ? "2027" : "",
  }));
}
