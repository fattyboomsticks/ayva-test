import { useEffect } from "react";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { useRoute } from "./lib/route";
import { Landing } from "./pages/Landing";
import { Pricing } from "./pages/Pricing";
import { Story } from "./pages/Story";

const TITLES = {
  home: "Wealthra — Australian Open Banking budgets and net worth",
  story: "Our story — Wealthra",
  pricing: "Pricing — Wealthra",
};

export default function App() {
  const route = useRoute();

  useEffect(() => {
    document.title = TITLES[route.page];
    if (route.page !== "home") {
      window.scrollTo(0, 0);
      return;
    }
    if (!route.anchor) {
      window.scrollTo(0, 0);
      return;
    }
    const frame = requestAnimationFrame(() => {
      document.getElementById(route.anchor ?? "")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [route.page, route.anchor]);

  return (
    <div className="bg-paper font-sans text-ink">
      <Nav />
      {route.page === "story" ? <Story /> : route.page === "pricing" ? <Pricing /> : <Landing />}
      <Footer />
    </div>
  );
}
