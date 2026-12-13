import { useEffect, useState } from "react";
import type { SeriesPoint } from "../data/presets";
import { aud } from "../lib/money";
import { useReducedMotion } from "../lib/motion";

const W = 640;
const H = 250;
const PAD = { l: 18, r: 12, t: 16, b: 32 };

export function TrajectoryChart({ points, compact = false }: { points: SeriesPoint[]; compact?: boolean }) {
  const reduced = useReducedMotion();
  const [drawn, setDrawn] = useState(reduced);
  const signature = points.map((point) => Math.round(point.worth)).join("-");

  useEffect(() => {
    if (reduced) {
      setDrawn(true);
      return;
    }
    setDrawn(false);
    const frame = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(frame);
  }, [signature, reduced]);

  const worths = points.map((point) => point.worth);
  const min = Math.min(...worths);
  const max = Math.max(...worths);
  const span = Math.max(max - min, 1);
  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;
  const x = (index: number) => PAD.l + (index / Math.max(points.length - 1, 1)) * innerW;
  const y = (value: number) => PAD.t + (1 - (value - min) / span) * innerH;

  const line = points.map((point, index) => `${index === 0 ? "M" : "L"} ${x(index).toFixed(1)} ${y(point.worth).toFixed(1)}`).join(" ");
  const split = points.findIndex((point) => point.forecast);
  const actual = points.slice(0, split + 1);
  const future = points.slice(split);
  const actualLine = actual.map((point, index) => `${index === 0 ? "M" : "L"} ${x(index).toFixed(1)} ${y(point.worth).toFixed(1)}`).join(" ");
  const futureLine = future
    .map((point, index) => `${index === 0 ? "M" : "L"} ${x(split + index).toFixed(1)} ${y(point.worth).toFixed(1)}`)
    .join(" ");
  const area = `${line} L ${x(points.length - 1).toFixed(1)} ${(PAD.t + innerH).toFixed(1)} L ${x(0).toFixed(1)} ${(PAD.t + innerH).toFixed(1)} Z`;
  const cashMax = Math.max(...points.map((point) => point.cash), 1);
  const label = `Sample net worth from ${aud(points[0]?.worth ?? 0)} to ${aud(points[points.length - 1]?.worth ?? 0)}. Dashed portion is a sample forecast.`;

  return (
    <figure className={compact ? "" : "space-y-2"}>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={label}>
        <path d={area} fill="#C45A28" opacity="0.16" />
        {split > 0 && (
          <rect
            x={x(split)}
            y={PAD.t}
            width={x(points.length - 1) - x(split)}
            height={innerH}
            fill="#E7DCC8"
            opacity="0.45"
          />
        )}
        <path
          d={actualLine}
          fill="none"
          stroke="#7A3418"
          strokeWidth="2.4"
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={drawn ? 0 : 1}
          style={{ transition: "stroke-dashoffset 1.15s ease" }}
        />
        <path
          d={futureLine}
          fill="none"
          stroke="#7A3418"
          strokeWidth="2.2"
          strokeDasharray="5 4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.map((point, index) => {
          if (index % 2 !== 0 && index !== points.length - 1) return null;
          return (
            <text key={`${point.label}-${index}`} x={x(index)} y={H - 8} textAnchor="middle" fill="#6B6258" fontSize="11" fontFamily="Outfit Variable, sans-serif">
              {point.year ? `${point.label} ${point.year.slice(2)}` : point.label}
            </text>
          );
        })}
      </svg>
      <div className="flex h-10 items-end gap-[3px]" aria-hidden="true">
        {points.map((point, index) => (
          <span
            key={`${point.label}-cash-${index}`}
            className="flex-1 rounded-sm"
            style={{
              height: `${Math.max(8, (point.cash / cashMax) * 100)}%`,
              background: point.forecast ? "#4A5D4E" : "#314036",
              opacity: point.forecast ? 0.45 : 0.85,
            }}
          />
        ))}
      </div>
      <figcaption className="flex flex-wrap gap-x-4 gap-y-1 text-[0.7rem] uppercase tracking-[0.16em] text-stone">
        <span className="inline-flex items-center gap-2">
          <i className="inline-block h-[2px] w-5 bg-clay" /> Net worth
        </span>
        <span className="inline-flex items-center gap-2">
          <i className="inline-block h-2 w-2 bg-moss" /> Cashflow
        </span>
        <span>Dashed · sample forecast</span>
      </figcaption>
    </figure>
  );
}
