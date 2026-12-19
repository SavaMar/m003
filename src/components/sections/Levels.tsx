import { levels } from "@/content/site";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";

export default function Levels() {
  return (
    <section id="solutions" className="dots-dark">
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-24">
        <SectionHead eyebrow="05 / where to start" tone="dark">
          Start small. Go as far as <span className="text-grad">you need.</span>
        </SectionHead>
        <Reveal delay={140}>
          <p className="mt-5 max-w-2xl text-lg text-[#ece8df]/75">You don&apos;t have to commit to a big project. Pick the level that fits where you are today.</p>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {levels.map((l, i) => (
            <Reveal key={l.id} delay={i * 90}>
              <article id={l.id} className="flex h-full scroll-mt-24 flex-col rounded-md border border-white/15 bg-dark/90 p-6 hover:border-accent">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">{l.tag}</span>
                <h3 className="h3 mt-8 text-3xl">{l.title}</h3>
                <dl className="mt-5 space-y-4 text-sm">
                  {[["For you if", l.forYou], ["What happens", l.happens], ["You leave with", l.leave]].map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-mono text-[11px] uppercase tracking-widest text-[#ece8df]/50">{k}</dt>
                      <dd className="mt-1 text-[#ece8df]/85">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={100}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn btn-accent">Book a call</a>
            <p className="font-mono text-xs text-[#ece8df]/60">Not sure which one? We&apos;ll work it out on the call.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
