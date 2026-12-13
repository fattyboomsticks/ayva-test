import { useEffect, useState } from "react";

export type PageId = "home" | "story" | "pricing";

export type Route = {
  page: PageId;
  anchor: string | null;
};

export function parseHash(hash: string): Route {
  const value = hash || "#/";
  if (value === "#/our-story" || value.startsWith("#/our-story")) return { page: "story", anchor: null };
  if (value === "#/pricing" || value.startsWith("#/pricing")) return { page: "pricing", anchor: null };
  if (value === "#/" || value === "#" || value === "") return { page: "home", anchor: null };
  const anchor = value.replace(/^#\/?/, "");
  return { page: "home", anchor: anchor || null };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    const apply = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  return route;
}
