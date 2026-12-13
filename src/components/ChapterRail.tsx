import { useEffect, useState } from "react";

const chapters = [
  { id: "demo", n: "01", label: "Demo" },
  { id: "control", n: "02", label: "Control" },
  { id: "position", n: "03", label: "Position" },
  { id: "direction", n: "04", label: "Direction" },
  { id: "places", n: "05", label: "Places" },
  { id: "plans", n: "06", label: "Plans" },
];

export function ChapterRail() {
  const [active, setActive] = useState("demo");
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const nodes = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.2, 0.45, 0.7, 1] },
    );
    nodes.forEach((node) => observer.observe(node));

    const mark = document.getElementById("mark");
    const markObserver = new IntersectionObserver(
      ([entry]) => setHide((entry?.intersectionRatio ?? 0) > 0.28),
      { threshold: [0, 0.28, 0.5] },
    );
    if (mark) markObserver.observe(mark);

    return () => {
      observer.disconnect();
      markObserver.disconnect();
    };
  }, []);

  return (
    <nav
      data-testid="chapter-rail"
      aria-label="Chapters"
      className={`fixed left-3 top-1/2 z-40 w-[8.1rem] -translate-y-1/2 flex-col gap-1 rounded-2xl bg-linen/95 px-2.5 py-3 shadow-plate backdrop-blur-sm ${
        hide ? "hidden" : "hidden lg:flex"
      }`}
    >
      {chapters.map((chapter) => {
        const on = chapter.id === active;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            aria-current={on ? "true" : undefined}
            className={`flex items-baseline gap-1.5 border-l-2 py-1 pl-2 text-[0.62rem] uppercase tracking-[0.12em] ${
              on ? "border-ochre text-ink" : "border-transparent text-stone hover:text-ink"
            }`}
          >
            <span className="num text-[0.62rem] text-clay">{chapter.n}</span>
            {chapter.label}
          </a>
        );
      })}
    </nav>
  );
}
