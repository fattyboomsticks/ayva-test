import { Banks } from "./components/Banks";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Split } from "./components/Split";
import { Workspace } from "./components/Workspace";
import { DemoProvider } from "./context/Demo";

export default function App() {
  return (
    <DemoProvider>
      <div id="top" className="bg-canvas text-ink">
        <Hero />
        <div id="product" className="mt-3 flex flex-col gap-3 md:mt-4 md:gap-4">
          <Workspace />
          <Split />
        </div>
        <div className="mt-3 md:mt-4">
          <Banks />
        </div>
        <Footer />
      </div>
    </DemoProvider>
  );
}
