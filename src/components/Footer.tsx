import { asset, WEALTHRA_URL } from "../lib/site";

const LINKS = [
  { href: "#what-we-do", label: "What We Do" },
  { href: "#who-we-serve", label: "Who We Serve" },
  { href: "#/our-story", label: "Our Story" },
  { href: "#/pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer data-surface="dark" className="bg-footer text-white">
      <div className="mx-auto flex max-w-[1080px] flex-col items-start justify-between gap-6 px-6 pb-10 pt-14 md:flex-row md:items-center md:px-10">
        <a href={WEALTHRA_URL} className="rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-ink">
          Sign up now
        </a>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-[14px] text-white/75">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="px-6 pb-4 text-center text-[11px] text-white/35">
        Cracked earth photograph:{" "}
        <a className="underline" href="https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_607_Effects_of_Drought_on_the_Soil.jpg">
          CSIRO, CC BY 3.0
        </a>
        .
      </p>
      <div className="clay-wrap">
        <p className="clay-word" style={{ backgroundImage: `url("${asset("images/cracked-clay.jpg")}")` }}>
          WEALTHRA
        </p>
      </div>
    </footer>
  );
}
