import { useEffect, useState } from "react";
import { landscapes } from "../data/landscapes";
import { renderClayTexture } from "../lib/clay";
import { useInView } from "../lib/motion";

type Mark = "monument" | "pill" | "orange" | "stamp";

const marks: { id: Mark; label: string }[] = [
  { id: "monument", label: "Cracked Clay Monument" },
  { id: "pill", label: "Cracked Clay Pill" },
  { id: "orange", label: "Burnt-Orange Pill" },
  { id: "stamp", label: "Brisbane Station Stamp" },
];

export function Wordmark() {
  const [url, setUrl] = useState("");
  const [mark, setMark] = useState<Mark>("monument");
  const [ref, seen] = useInView<HTMLDivElement>(0.25);

  useEffect(() => {
    let cancel = false;
    const run = async () => {
      if (document.fonts?.ready) await document.fonts.ready;
      const texture = renderClayTexture();
      if (!cancel) setUrl(texture);
    };
    void run();
    return () => {
      cancel = true;
    };
  }, []);

  return (
    <footer id="mark" className="chapter relative flex flex-col justify-center bg-linen">
      <div
        ref={ref}
        className={`transition-all duration-1000 ease-out ${seen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
      >
        {mark === "monument" && <Monument url={url} />}
        {mark === "pill" && <ClayPill url={url} />}
        {mark === "orange" && (
          <div className="mx-auto flex w-[min(100%-2rem,68rem)] items-center justify-center rounded-full bg-ochre px-6 py-5 sm:px-12 sm:py-7">
            <span className="font-display text-[11vw] leading-none text-linen sm:text-[7.2rem]">WEALTHRA</span>
          </div>
        )}
        {mark === "stamp" && <Stamp />}
      </div>

      <div className="mx-auto mb-14 mt-5 flex max-w-4xl flex-wrap justify-center gap-2 px-4" role="radiogroup" aria-label="Wordmark treatment">
        {marks.map((item) => {
          const on = mark === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={on}
              data-testid={`mark-${item.id}`}
              onClick={() => setMark(item.id)}
              className={`rounded-full px-3 py-1.5 text-xs ${on ? "bg-ink text-linen" : "bg-sand text-ink hover:bg-[#E4D9C8]"}`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="absolute inset-x-0 bottom-3 px-4 text-center text-[0.65rem] leading-relaxed text-stone sm:bottom-5">
        <p>Sample households and curves — not customers, statistics, or advice. Photos stored locally, CC BY-SA 4.0.</p>
        <p className="mt-1">
          {landscapes.map((landscape, index) => (
            <span key={landscape.id}>
              {index > 0 && " · "}
              <a className="underline decoration-[#C4B6A2] underline-offset-2" href={landscape.sourceUrl}>
                {landscape.place}
              </a>{" "}
              {landscape.photographer}
              {landscape.id === "country" ? " (locality, no GPS)" : ""}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}

function Monument({ url }: { url: string }) {
  return (
    <svg data-testid="wordmark" viewBox="0 0 1200 230" className="block h-auto w-full" role="img" aria-label="Wealthra">
      <title>Wealthra</title>
      {url && (
        <defs>
          <pattern id="clayfill" patternUnits="userSpaceOnUse" width="1200" height="230">
            <image href={url} width="1200" height="230" preserveAspectRatio="none" />
          </pattern>
          <filter id="letterpress" x="-2%" y="-8%" width="104%" height="120%">
            <feDropShadow dx="0" dy="5" stdDeviation="0.4" floodColor="#3a2416" floodOpacity="0.38" />
          </filter>
        </defs>
      )}
      <text
        x="10"
        y="188"
        fill={url ? "url(#clayfill)" : "#C45A28"}
        filter={url ? "url(#letterpress)" : undefined}
        fontFamily="Anton, Impact, sans-serif"
        fontSize="176"
        textLength="1180"
        lengthAdjust="spacingAndGlyphs"
      >
        WEALTHRA
      </text>
    </svg>
  );
}

function ClayPill({ url }: { url: string }) {
  return (
    <div
      data-testid="wordmark"
      className="mx-auto flex w-[min(100%-2rem,68rem)] items-center justify-center rounded-full px-6 py-5 sm:px-12 sm:py-7"
      style={
        url
          ? { backgroundImage: `url(${url})`, backgroundSize: "cover", backgroundPosition: "center" }
          : { background: "#C45A28" }
      }
    >
      <span className="font-display text-[11vw] leading-none text-linen sm:text-[7.2rem]">WEALTHRA</span>
    </div>
  );
}

function Stamp() {
  return (
    <div data-testid="wordmark" className="flex justify-center px-4">
      <div className="w-fit max-w-full -rotate-1 border-[3px] border-double border-[#6B3A28] px-6 py-5 text-center text-[#6B3A28] sm:px-14 sm:py-6">
        <p className="text-[0.68rem] uppercase tracking-[0.32em]">Brisbane · Queensland</p>
        <p className="mt-2 font-display text-5xl leading-none sm:text-7xl">WEALTHRA</p>
        <p className="mt-2 text-[0.68rem] uppercase tracking-[0.28em]">Open Banking · CDR</p>
      </div>
    </div>
  );
}
