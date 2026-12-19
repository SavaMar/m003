import { steps } from "@/content/site";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";

export default function Process() {
  return (
    <section id="process" className="dots">
      <div className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead eyebrow="08 / your plan">From chaos to clarity.<br />Three steps.</SectionHead>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 100}>
              <article className="relative h-full overflow-hidden rounded-md border border-ink/20 bg-bg p-7">
                <span className="h-display block text-[7rem] leading-none text-accent">0{i + 1}</span>
                <h3 className="h3 mt-4 text-3xl">{t}</h3>
                <p className="mt-3 opacity-80">{d}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={100}><a href="#contact" className="btn btn-accent mt-10">Book a call</a></Reveal>
      </div>
    </section>
  );
}
