import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import SystemMap from "@/components/visuals/SystemMap";

export default function System() {
  return (
    <section id="system" className="dots">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHead eyebrow="02 / see the whole system">
            Fix the cause.<br />Not just the <span className="text-accent">symptom.</span>
          </SectionHead>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg">We look at how information, work and decisions move through your business. Then we identify what is slowing you down and choose the simplest useful improvement.</p>
            <a href="#process" className="btn btn-dark mt-8">See how we work</a>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <div className="rounded-xl bg-dark p-4 shadow-[10px_10px_0_0_var(--accent)] sm:p-6"><SystemMap /></div>
        </Reveal>
      </div>
    </section>
  );
}
