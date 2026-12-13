import { useInView } from "../lib/motion";

const marks = {
  padlock:
    "M22 30 V21.5 a10 10 0 0 1 20 0 V30 M16 30.5 H48 V52 H16 Z M32 39 v8 M29 47 h6",
  bank:
    "M8 28 L32 12 L56 28 M14 28.5 V48 H50 V28.5 M14 50 H50 M22 28.5 V48 M32 28.5 V48 M42 28.5 V48 M10 54 H54",
  ledger:
    "M14 16 H42 a6 6 0 0 1 6 6 V52 H22 a8 8 0 0 1 -8 -8 Z M22 16.5 V51 M28 28 H42 M28 36 H40 M28 44 H36",
  gum:
    "M33 58 C31 44 34 32 28 12 M31 44 C18 38 12 28 20 16 C27 26 31 36 31 44 M33 36 C46 30 54 20 46 10 C38 20 34 30 33 36 M36 50 C46 52 50 60 42 62 C36 58 35 52 36 50",
} as const;

export type InkName = keyof typeof marks;

export function Ink({ name, className = "" }: { name: InkName; className?: string }) {
  const [ref, seen] = useInView<SVGSVGElement>(0.6);
  return (
    <svg
      ref={ref}
      viewBox="0 0 64 64"
      className={`h-12 w-12 text-ink ${className}`}
      aria-hidden="true"
      fill="none"
    >
      <path
        d={marks[name]}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={seen ? 0 : 1}
        style={{ transition: "stroke-dashoffset 1.35s ease" }}
      />
    </svg>
  );
}
