import { dataFaq, faqs } from "@/content/site";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";

export default function Faq() {
  return (
    <section id="faq" className="dots">
      <div className="mx-auto max-w-4xl px-5 py-24">
        <SectionHead eyebrow="09 / common questions">Good to know.</SectionHead>
        <div className="mt-10 border-t border-ink/25">
          {[...faqs, ...(dataFaq.approved ? [[dataFaq.q, dataFaq.a] as const] : [])].map(([q, a], i) => (
            <Reveal key={q} delay={i * 50}>
              <details className="group border-b border-ink/25 py-5">
                <summary className="flex items-center justify-between gap-6 text-xl font-bold tracking-tight transition-colors hover:text-accent">
                  <span>{q}</span>
                  <span className="plus font-mono text-2xl text-accent">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-lg text-ink/75">{a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
