import { Demo } from "../components/Demo";
import { Faq } from "../components/Faq";
import { OpenBanking } from "../components/OpenBanking";
import { Who } from "../components/Who";

export function Landing() {
  return (
    <main>
      <section id="what-we-do" className="scroll-mt-28 bg-paper px-4 pb-6 pt-28 md:px-6 md:pt-32">
        <div className="mx-auto max-w-[820px] text-center">
          <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-mist">What we do</p>
          <h1 className="mt-4 font-display text-[clamp(2.3rem,4.8vw,4.15rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            Get your budget under control. Then see everything you're worth.
          </h1>
        </div>
        <Demo />
      </section>
      <OpenBanking />
      <Who />
      <Faq />
    </main>
  );
}
