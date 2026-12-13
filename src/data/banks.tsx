export type Bank = {
  name: string;
  color: string;
  logo?: string;
};

export const BANKS: Bank[] = [
  { name: "CommBank", color: "#1A1A1A", logo: "commbank.png" },
  { name: "ANZ", color: "#0572E6", logo: "anz.png" },
  { name: "Westpac", color: "#E10600", logo: "westpac.png" },
  { name: "NAB", color: "#DE1F26", logo: "nab.png" },
  { name: "Macquarie", color: "#1A1A1A", logo: "macquarie.png" },
  { name: "ING", color: "#F7631C", logo: "ing.webp" },
  { name: "Up", color: "#E06A2C", logo: "up.png" },
  { name: "Bendigo Bank", color: "#7A1E45", logo: "bendigo.png" },
  { name: "Suncorp", color: "#C48A12", logo: "suncorp.png" },
  { name: "Bankwest", color: "#1A1A1A", logo: "bankwest.png" },
  { name: "ubank", color: "#0C9C90", logo: "ubank.png" },
  { name: "All banks", color: "#1A1A1A" },
];

export function AllBanksIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#1B4332" />
      <path fill="#F3F0E8" d="M3.4 10.15 12 5.1l8.6 5.05v1.15H3.4v-1.15Z" />
      <path fill="#F3F0E8" d="M6 12.1h1.7v5.1H6zm5.15 0h1.7v5.1h-1.7zM16.3 12.1H18v5.1h-1.7zM4.3 18.15h15.4V19.8H4.3z" />
    </svg>
  );
}
