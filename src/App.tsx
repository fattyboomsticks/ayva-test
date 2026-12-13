import { ChapterRail } from "./components/ChapterRail";
import { Hero } from "./components/Hero";
import { Landscapes } from "./components/Landscapes";
import { Plans } from "./components/Plans";
import { Plate } from "./components/Plate";
import { Wordmark } from "./components/Wordmark";
import { DemoProvider, useDemo } from "./context/Demo";
import { landscapeById } from "./data/landscapes";

const chapters = [
  ["demo", "Demo"],
  ["control", "Control"],
  ["position", "Position"],
  ["direction", "Direction"],
  ["places", "Places"],
  ["plans", "Plans"],
] as const;

function DirectionPlate() {
  const demo = useDemo();
  return (
    <Plate
      id="direction"
      kicker="04 · Direction"
      title="Where the year is headed."
      landscape={landscapeById("beach")}
      ink="ledger"
    >
      <p>
        Trajectory and a forecast, for {demo.presetName}. The curve in the demo is a sample drawing — not a projection about you, and not advice.
      </p>
    </Plate>
  );
}

function Shell() {
  return (
    <div className="relative bg-linen text-ink">
      <div className="grain pointer-events-none fixed inset-0 z-[60] opacity-[0.14] mix-blend-multiply" aria-hidden="true" />
      <a
        href="#demo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-linen focus:px-3 focus:py-2"
      >
        Skip to the demo
      </a>
      <ChapterRail />
      <header className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between gap-4 bg-linen/80 px-5 backdrop-blur-md lg:pl-[10.75rem] lg:pr-10">
        <a href="#demo" className="font-serif text-xl italic tracking-[-0.03em] text-ink">
          Wealthra
        </a>
        <nav aria-label="Page" className="hidden gap-x-4 text-[0.68rem] uppercase tracking-[0.16em] text-stone sm:flex">
          {chapters.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main>
        <Hero />
        <Plate
          id="control"
          kicker="02 · Control"
          title="Sorted before you sit down."
          landscape={landscapeById("country")}
          ink="padlock"
        >
          <p>
            Open Banking files each transaction into the budget. Read-only — the money stays put. Built in Brisbane, by a Chartered Accountant, across 100+ Australian banks.
          </p>
        </Plate>
        <Plate
          id="position"
          kicker="03 · Position"
          title="One figure for the lot."
          landscape={landscapeById("desert")}
          ink="bank"
        >
          <p>
            Super, shares, ETFs, property, the loan, the offset, and buy now, pay later. One net worth figure. The demo numbers are samples, not anyone’s balances.
          </p>
        </Plate>
        <DirectionPlate />
        <Landscapes />
        <Plans />
      </main>
      <Wordmark />
    </div>
  );
}

export default function App() {
  return (
    <DemoProvider>
      <Shell />
    </DemoProvider>
  );
}
