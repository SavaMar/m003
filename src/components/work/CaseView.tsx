import type { CaseStudy } from "@/content/work";
import SplitText from "@/components/ui/SplitText";
import BeforeAfter from "./BeforeAfter";
import Slot from "./Slot";

const fmt = (n?: number) => (n === undefined ? "—" : new Intl.NumberFormat("en-US").format(n));

function Block({ n, title, children, dark = false }: { n: string; title: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <section className={dark ? "dots-dark" : "dots"}>
      <div className="mx-auto max-w-7xl px-5 py-20">
        <p className={`eyebrow ${dark ? "text-accent" : "text-ink/60"}`}>{n}</p>
        <SplitText as="h2" className="h2 mt-3 text-[clamp(2rem,4.5vw,4rem)]">{title}</SplitText>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export default function CaseView({ c }: { c: CaseStudy }) {
  return (
    <article>
      {/* headline: the customer's situation + the money/time result */}
      <section className="grad-retro">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow opacity-80">{c.industry}</p>
            <h2 className="h-display mt-3 text-[clamp(2.4rem,6vw,5.5rem)]">{c.client}</h2>
            <p className="mt-6 max-w-xl text-lg">{c.situation}</p>
          </div>
          <div className="self-end rounded-md bg-dark p-6 text-[#ece8df] shadow-[8px_8px_0_0_rgba(0,0,0,.35)]">
            <p className="eyebrow text-accent">[ what changed ]</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="h-display text-5xl text-grad">{fmt(c.result.hoursSavedPerMonth)}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-[#ece8df]/60">hours saved / month</p>
              </div>
              <div>
                <p className="h-display text-5xl text-grad">{fmt(c.result.moneySavedPerYear)}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-[#ece8df]/60">{c.result.currency} saved / year</p>
              </div>
            </div>
            <p className="mt-5 border-t border-white/15 pt-3 font-mono text-[11px] text-[#ece8df]/60">How we measured it: {c.result.howMeasured}</p>
          </div>
        </div>
      </section>

      <Block n="01 / thinking first" title="We decided before we built." dark>
        <p className="max-w-2xl text-lg text-[#ece8df]/75">A partner asks questions first. These are the decisions we made together, and why.</p>
        <div className="mt-8 border-t border-white/20">
          {c.brainstorm.map((b, i) => (
            <div key={i} className="grid gap-2 border-b border-white/20 py-6 md:grid-cols-[1fr_1.2fr]">
              <p className="h3 text-xl"><span className="mr-3 font-mono text-xs text-accent">0{i + 1}</span>{b.question}</p>
              <p className="text-[#ece8df]/75">{b.decision}</p>
            </div>
          ))}
        </div>
      </Block>

      {c.website && (
        <Block n="02 / the website" title="Before and after.">
          <p className="max-w-2xl text-lg">{c.website.summary}</p>
          <div className="mt-8"><BeforeAfter before={c.website.before} after={c.website.after} /></div>
          <h3 className="h3 mt-12 text-2xl">What we changed, and the rule behind it</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {c.website.rules.map((r) => (
              <div key={r.rule} className="rounded-md border border-ink/20 bg-bg p-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-accent">rule</p>
                <p className="mt-1 font-bold">{r.rule}</p>
                <p className="mt-2 text-sm text-ink/75">{r.change}</p>
              </div>
            ))}
          </div>
        </Block>
      )}

      {c.dashboard && (
        <Block n="03 / the dashboard" title="The numbers, at a glance." dark>
          <p className="max-w-2xl text-lg text-[#ece8df]/75">{c.dashboard.summary}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.dashboard.kpis.map((k, i) => (
              <div key={i} className="rounded-md border border-white/20 bg-black/30 p-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#ece8df]/60">{k.label}</p>
                <p className="h-display mt-4 text-4xl text-grad">{k.after}</p>
                {k.before && <p className="mt-1 font-mono text-[11px] text-[#ece8df]/50">before: {k.before}</p>}
                {k.note && <p className="mt-2 font-mono text-[11px] text-[#ece8df]/50">{k.note}</p>}
              </div>
            ))}
          </div>
          <Slot dark src={c.dashboard.image} alt="Dashboard" label="dashboard screenshot" className="mt-6 aspect-[16/8]" />
        </Block>
      )}

      {c.workflows && c.workflows.length > 0 && (
        <Block n="04 / the automations" title="What runs by itself now.">
          <div className="grid gap-6 lg:grid-cols-2">
            {c.workflows.map((w, i) => (
              <div key={i} className="flex flex-col rounded-md border border-ink/20 bg-bg p-6">
                <div className="flex flex-wrap items-center gap-2">
                  {w.tools.map((t) => <span key={t} className="rounded border border-ink/25 px-2 py-0.5 font-mono text-[11px]">{t}</span>)}
                </div>
                <h3 className="h3 mt-4 text-2xl">{w.name}</h3>
                <p className="mt-2 text-ink/75">{w.summary}</p>
                <ol className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs">
                  {w.steps.map((s, k) => (
                    <li key={k} className="flex items-center gap-2">
                      <span className="rounded border border-ink/30 bg-bg2 px-2.5 py-1.5">{s}</span>
                      {k < w.steps.length - 1 && <span className="text-accent">→</span>}
                    </li>
                  ))}
                </ol>
                <Slot src={w.image} alt={`${w.name} workflow`} label="n8n canvas screenshot" className="mt-5 aspect-[16/7]" />
                {w.saves && <p className="mt-4 border-t border-ink/15 pt-3 font-mono text-xs"><span className="text-accent">saves:</span> {w.saves}</p>}
              </div>
            ))}
          </div>
        </Block>
      )}

      {c.videos && c.videos.length > 0 && (
        <Block n="05 / walkthroughs" title="Watch how it works." dark>
          <div className="grid gap-6 md:grid-cols-2">
            {c.videos.map((v, i) => (
              <div key={i}>
                <div className="relative aspect-video overflow-hidden rounded-md border border-white/20 bg-black/40">
                  {v.embedUrl ? (
                    <iframe src={v.embedUrl} title={v.title} loading="lazy" allowFullScreen className="absolute inset-0 h-full w-full" />
                  ) : (
                    <div className="grid h-full place-items-center text-center font-mono text-xs uppercase tracking-widest text-[#ece8df]/60">
                      <span><span className="mb-3 block text-3xl text-accent">▶</span>[ video ]</span>
                    </div>
                  )}
                </div>
                <h3 className="h3 mt-4 text-xl">{v.title}</h3>
                <p className="mt-1 text-sm text-[#ece8df]/70">{v.description}</p>
              </div>
            ))}
          </div>
        </Block>
      )}
    </article>
  );
}
