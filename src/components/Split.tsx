import { useDemo } from "../context/Demo";
import { asset } from "../lib/site";

const TILES = [
  {
    id: "control",
    title: "Control",
    image: "images/country-trawool.jpg",
    alt: "Sheep paddock at Trawool, Victoria. Photograph by LBM1948.",
    tab: "budgets" as const,
  },
  {
    id: "position",
    title: "Position",
    image: "images/wa-dales-gorge.jpg",
    alt: "Dales Gorge, Karijini National Park, Western Australia. Photograph by Gypsy Denise.",
    tab: "assets" as const,
  },
];

export function Split() {
  const { setTab } = useDemo();

  return (
    <section id="control" className="scroll-mt-4 grid grid-cols-1 gap-3 px-3 md:grid-cols-2 md:gap-4 md:px-4">
      {TILES.map((tile) => (
        <a
          key={tile.id}
          href="#demo"
          onClick={() => setTab(tile.tab)}
          className="group relative block aspect-[16/11] overflow-hidden rounded-2xl"
        >
          <img src={asset(tile.image)} alt={tile.alt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_46%,rgba(10,12,14,0.62)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
            <h2 className="text-[clamp(2rem,3.4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] text-white">
              {tile.title}
            </h2>
            <span className="mb-1 shrink-0 rounded-full border border-white/80 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white">
              Discover →
            </span>
          </div>
        </a>
      ))}
    </section>
  );
}
