import Calculator from "@/components/features/Calculator";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";

export default function Cost() {
  return (
    <section id="cost" className="dots">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHead eyebrow="05 / what it costs you">
            Small time losses cost you <span className="text-accent">real money.</span>
          </SectionHead>
          <Reveal delay={140}>
            <p className="mt-6 max-w-xl text-lg">Ten minutes here. A missed message there. A weekly report that takes half a day. See what these small things cost you every year.</p>
            <p className="mt-4 max-w-xl text-lg">This is a simple estimate to start our talk. We do not want to replace people. We want to give them time for better work.</p>
          </Reveal>
        </div>
        <Reveal delay={100}><Calculator /></Reveal>
      </div>
    </section>
  );
}
