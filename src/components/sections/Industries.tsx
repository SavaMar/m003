import { fixes } from "@/content/site";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";

type Fix = { readonly title: string; readonly today: string; readonly fix: string };

function Column({ label, sub, items, offset }: { label: string; sub: string; items: readonly Fix[]; offset: number }) {
  return (
    <div>
      <Reveal>
        <div className="flex items-baseline justify-between border-b border-white/20 pb-4">
          <p className="font-mono text-sm uppercase tracking-widest text-accent">{label}</p>
          <p className="font-mono text-xs text-[#ece8df]/55">{sub}</p>
        </div>
      </Reveal>
      <div className="mt-5 space-y-4">
        {items.map((x, i) => (
          <Reveal key={x.title} delay={i * 90}>
            <article className="rounded-md border border-white/15 bg-dark/90 p-6 hover:border-accent">
              <span className="font-mono text-xs text-accent">0{offset + i + 1}</span>
              <h3 className="h3 mt-2 text-2xl md:text-[1.7rem]">{x.title}</h3>
              <dl className="mt-4 grid gap-3 text-[15px] sm:grid-cols-[5.5rem_1fr]">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-[#ece8df]/45 sm:pt-0.5">Today</dt>
                <dd className="text-[#ece8df]/55">{x.today}</dd>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-accent sm:pt-0.5">With us</dt>
                <dd className="text-[#ece8df]">{x.fix}</dd>
              </dl>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/** 03 — what we fix: outside (customers) and inside (team). */
export default function Industries() {
  return (
    <section id="fixes" className="dots-dark">
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-24">
        <SectionHead eyebrow="03 / what we fix" tone="dark">
          More customers.<br /><span className="text-grad">Less admin.</span>
        </SectionHead>
        <Reveal delay={140}>
          <p className="mt-5 max-w-2xl text-lg text-[#ece8df]/75">
            Every business has two sides. Outside are your customers. Inside is your team. We fix the small leaks on both sides.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-8">
          <Column label="Outside" sub="win and keep customers" items={fixes.outside} offset={0} />
          <Column label="Inside" sub="free your team" items={fixes.inside} offset={fixes.outside.length} />
        </div>

        <Reveal delay={80}>
          <div className="mt-12 flex flex-col gap-6 border-t border-white/20 pt-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-lg text-[#ece8df]">Which leak costs you the most?</p>
              <p className="mt-1 font-mono text-xs text-[#ece8df]/55">For {fixes.industries.charAt(0).toLowerCase() + fixes.industries.slice(1)}</p>
              <p className="mt-1 font-mono text-xs text-[#ece8df]/40">Examples of what we build, not client projects.</p>
            </div>
            <a href="#contact" className="btn btn-accent self-start md:self-auto">Book a call</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
