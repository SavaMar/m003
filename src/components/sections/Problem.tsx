import { problems } from "@/content/site";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Venn from "@/components/visuals/Venn";

export default function Problem() {
  return (
    <section id="problem" className="mat">
      <div className="ruler-x absolute inset-x-0 top-0" />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <SectionHead eyebrow="01 / the problem" tone="dark">
            You&apos;re busy running a business. Why is running it <span className="text-grad">so hard?</span>
          </SectionHead>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg text-[#ece8df]/75">
              Your team is capable. Your customers need you. But somewhere between customer requests, spreadsheets, emails and everyday tasks, valuable time disappears.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-white/15 bg-white/15">
            {problems.map(([t, d], i) => (
              <Reveal key={t} delay={i * 90}>
                <article className="group hover-grad bg-dark/95 p-6">
                  <span className="font-mono text-xs text-accent group-hover:text-on-accent">[0{i + 1}]</span>
                  <h3 className="h3 mt-2 text-2xl">{t}</h3>
                  <p className="mt-2 text-[#ece8df]/70 group-hover:text-on-accent">{d}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={100}>
            <p className="mt-8 text-xl font-semibold">You shouldn&apos;t have to become a technology expert to run an efficient business.</p>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <div className="rounded-md border border-white/15 bg-black/30 p-4"><Venn /></div>
        </Reveal>
      </div>
    </section>
  );
}
