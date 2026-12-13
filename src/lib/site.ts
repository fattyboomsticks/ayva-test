export const WEALTHRA_URL = "https://www.wealthra.io/";
export const CDR_URL = "https://www.cdr.gov.au/";

export function asset(path: string): string {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\//, "")}`;
}
