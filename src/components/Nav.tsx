import { useEffect, useState } from "react";
import { WEALTHRA_URL } from "../lib/site";

const LINKS = [
  { href: "#what-we-do", label: "What We Do" },
  { href: "#who-we-serve", label: "Who We Serve" },
  { href: "#/our-story", label: "Our Story" },
  { href: "#faq", label: "FAQ" },
] as const;

export function Nav() {
  const [overDark, setOverDark] = useState(false);

  useEffect(() => {
    const update = () => {
      const nodes = document.elementsFromPoint(window.innerWidth / 2, 36);
      const dark = nodes.some((node) => node instanceof HTMLElement && node.dataset.surface === "dark");
      setOverDark(dark);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-4">
      <div className={`glass pointer-events-auto w-full max-w-[1080px] rounded-[22px] px-3 py-2.5 md:px-5 lg:rounded-full ${overDark ? "is-dark" : ""}`}>
        <div className="flex items-center justify-between gap-3">
          <a href="#/" className="font-display text-[15px] font-bold tracking-[0.14em] text-ink">
            WEALTHRA
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-[14px] font-medium text-ink">
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={WEALTHRA_URL}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold ${overDark ? "bg-white text-ink shadow-[0_4px_16px_rgba(22,20,18,0.18)]" : "bg-ink text-white"}`}
          >
            Get started
          </a>
        </div>
        <nav className="mt-2 flex items-center justify-between gap-2 px-1 lg:hidden" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-[11px] font-medium text-ink">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
