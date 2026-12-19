import { partnerFast, partnerText, principles } from "@/content/site";
import { hasWork } from "@/content/work";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import PixelFace from "@/components/visuals/PixelFace";

export default function Partner() {
  return (
    <section id="partner" className="mat">
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="09 / your technical partner" tone="dark">
              You know your business.<br />We know <span className="text-grad">systems.</span>
            </SectionHead>
            <Reveal delay={140}>
              <p className="mt-6 text-lg text-[#ece8df]/80">{partnerText}</p>
              <p className="mt-4 text-lg text-[#ece8df]/80">{partnerFast}</p>
              {hasWork && <a href="/work" className="btn btn-accent mt-8">See our work</a>}
            </Reveal>
          </div>
          <div className="space-y-4">
            <Reveal>
              <div className="rounded-md border border-accent/50 bg-black/40 p-4 backdrop-blur-sm">
                <div className="mb-2 flex justify-between font-mono text-[10px] uppercase tracking-widest text-accent"><span>fig 02 / m_0</span><span>13 yrs · online</span></div>
                <PixelFace />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="rounded-md border border-white/15 bg-black/30 p-6">
                <p className="eyebrow text-accent">[ engineering principles ]</p>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {principles.map(([t, d]) => (
                    <div key={t}>
                      <h3 className="h3 text-xl">{t}</h3>
                      <p className="mt-1 text-sm text-[#ece8df]/65">{d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
