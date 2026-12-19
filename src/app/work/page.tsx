import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SplitText from "@/components/ui/SplitText";
import ScenarioCalc from "@/components/work/ScenarioCalc";
import SiteCompare from "@/components/work/SiteCompare";
import Win from "@/components/work/Win";
import { num } from "@/lib/format";
import { dashboards, scenarios, sites } from "@/content/work";

export const metadata: Metadata = {
  title: "Work — m_003 studio",
  description: "Websites that work like a salesperson, automations that run by themselves, and dashboards that show how the business is doing.",
};

function Block({ id, n, title, intro, dark = false, children }: { id?: string; n: string; title: string; intro?: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={dark ? "dots-dark" : "dots"}>
      <div className="mx-auto max-w-7xl px-5 py-20">
        <p className={`eyebrow ${dark ? "text-accent" : "text-ink/60"}`}>{n}</p>
        <SplitText as="h2" className="h2 mt-3 text-[clamp(2rem,4.5vw,4rem)]">{title}</SplitText>
        {intro && <p className={`mt-5 max-w-3xl text-lg ${dark ? "text-[#ece8df]/75" : "text-ink/80"}`}>{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-bg">
          <div className="mx-auto max-w-7xl px-5 pb-10 pt-16">
            <p className="eyebrow text-ink/60">work</p>
            <SplitText as="h1" immediate className="h-display mt-3 text-[clamp(2.8rem,8vw,7rem)]">A website is not a brochure. <span className="text-accent">It is a worker.</span></SplitText>
            <p className="mt-6 max-w-3xl text-lg">I do not just build the website you ask for. I build the one that talks to the visitor, asks the right questions, qualifies the lead and passes it on. Then the boring work behind it runs by itself, and a dashboard shows you how the company is doing.</p>
            <p className="mt-4 max-w-3xl text-lg">And it is yours. No agency holding your site hostage and charging you every month to touch it.</p>
          </div>
        </section>

        <Block id="websites" n="01 / websites" title="Sites that convert, not just look good.">
          <div className="space-y-20">
            {sites.map((s) => (
              <article key={s.slug} className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
                <div>
                  <p className="eyebrow text-accent">{s.tag}</p>
                  <h3 className="h-display mt-2 text-[clamp(2rem,4vw,3.4rem)]">{s.name}</h3>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-ink/55">the problem</p>
                  <p className="mt-1">{s.problem}</p>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-ink/55">what changed</p>
                  <ul className="mt-2 space-y-2">
                    {s.did.map((d) => <li key={d} className="flex gap-3"><span className="text-accent">→</span><span>{d}</span></li>)}
                  </ul>
                </div>
                <SiteCompare s={s} />
              </article>
            ))}
          </div>
        </Block>

        <Block id="automation" n="02 / automation" dark title="What happens after someone applies."
          intro="This is a real workflow canvas in n8n, built for me and for two companies. When a form comes in, an AI agent decides what to do. Here are five situations it handles. Picture yourself in each one.">
          <div className="overflow-hidden rounded-md border border-white/20 bg-black">
            <Image src="/work/tools/n8n-flow-crop.webp" alt="n8n workflow: a form submission goes to an AI agent with memory and tools, then branches to Slack actions" width={1600} height={640} className="h-auto w-full" />
          </div>
          <div className="mt-10 space-y-6">
            {scenarios.map((s) => {
              const now = s.hoursBefore * s.rate;
              const later = s.hoursAfter * s.rate;
              return (
                <article key={s.n} className="rounded-md border border-white/20 bg-black/30 p-6 md:p-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-widest">
                    <span className="text-accent">scenario {s.n}</span>
                    <span className="flex items-center gap-2 text-[#ece8df]/50">
                      <span className="rounded border border-accent/60 px-1.5 py-0.5 text-accent">{s.scope === "inside" ? "inside · your team" : "outside · your customers"}</span>
                      {s.who}
                    </span>
                  </div>
                  <h3 className="h2 mt-4 text-[clamp(1.8rem,3.6vw,3rem)]">{s.title}</h3>
                  <div className="mt-6 grid gap-8 lg:grid-cols-2">
                    <div className="space-y-4 text-lg text-[#ece8df]/85">
                      {s.imagine.map((t) => <p key={t}>{t}</p>)}
                    </div>
                    <div className="space-y-4 text-lg text-[#ece8df]/85 lg:border-l lg:border-white/15 lg:pl-8">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-accent">and now</p>
                      <p>{s.after}</p>
                      <p className="text-base text-[#ece8df]/60">{s.human}</p>
                    </div>
                  </div>
                  <ol className="mt-8 flex flex-wrap items-center gap-2 font-mono text-xs">
                    {s.steps.map((t, k) => (
                      <li key={t} className="flex items-center gap-2">
                        <span className="rounded border border-white/25 bg-white/5 px-2.5 py-1.5">{t}</span>
                        {k < s.steps.length - 1 && <span className="text-accent">→</span>}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 border-t border-white/15 pt-4 font-mono text-sm text-[#ece8df]/75">
                    {s.hoursBefore} h × CHF {s.rate} = CHF {num(now)} a month for {s.role} time. With this: {s.hoursAfter} h, CHF {num(later)}.{" "}
                    <span className="text-accent">You win CHF {num((now - later))} a month.</span>
                  </p>
                </article>
              );
            })}
          </div>
          <div className="mt-10"><ScenarioCalc items={scenarios} /></div>
          <p className="mt-6 font-mono text-xs text-[#ece8df]/55">Approval can run through n8n, Telegram or WhatsApp. You stay in control.</p>
        </Block>

        <Block n="03 / my own agent" title="I run my own business the same way."
          intro="I use Nod, an open-source personal agent, deployed by me with all data staying on a European server. It has tasks, it does the work, and it asks me for approval on Telegram. A good fit for a solopreneur or a team of three: manage requests from outside, or work on things together inside.">
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-md border border-ink/25">
              <Image src="/work/tools/nod.webp" alt="Nod, an open-source personal agent with its own computer, by n8n" width={1200} height={630} className="h-auto w-full" />
            </div>
            <div className="rounded-md border border-ink/20 bg-bg p-6">
              <p className="font-mono text-[11px] uppercase tracking-widest text-accent">a workflow I use: LinkedIn on autopilot</p>
              <ul className="mt-4 space-y-3">
                {[
                  "I feed the agent all articles of a company. It writes a LinkedIn post three times a week.",
                  "It asks me first: is this okay, or should we run a campaign, one topic per week?",
                  "It tracks how each post performs and brings me the numbers at the end of the week.",
                  "I only approve in between. If a visual is needed, it asks. For a company, it works from their topics plus research.",
                ].map((t) => <li key={t} className="flex gap-3"><span className="text-accent">→</span><span>{t}</span></li>)}
              </ul>
            </div>
          </div>
        </Block>

        <Block id="dashboards" n="04 / dashboards" dark title="Stop steering by feeling."
          intro="A company without a clear picture decides on gut feeling and learns about problems when they are expensive. A dashboard closes the loop: you decide, you see what happened, you adjust. And when everyone sees the same numbers, it is clear who is responsible for what.">
          <div className="space-y-20">
            {dashboards.map((d, i) => (
              <article key={d.file} className="grid gap-8 lg:grid-cols-[1fr_1.7fr]">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <p className="eyebrow text-accent">{d.kind}</p>
                  <h3 className="h-display mt-2 text-[clamp(1.8rem,3.4vw,3rem)]">{d.title}</h3>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-[#ece8df]/55">the situation</p>
                  <p className="mt-1 text-[#ece8df]/85">{d.problem}</p>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-[#ece8df]/55">what changes</p>
                  <ul className="mt-2 space-y-2 text-[#ece8df]/85">
                    {d.solves.map((t) => <li key={t} className="flex gap-3"><span className="text-accent">→</span><span>{t}</span></li>)}
                  </ul>
                </div>
                <div className={`text-ink ${i % 2 ? "lg:order-1" : ""}`}><Win src={`/work/demos/${d.file}`} url={`/work/demos/${d.file}`} title={d.title} height={640} /></div>
              </article>
            ))}
          </div>
        </Block>

        <section className="grad-retro">
          <div className="mx-auto max-w-7xl px-5 py-20">
            <SplitText as="h2" className="h-display text-[clamp(2.4rem,6vw,5.5rem)]">Own it. Stop renting it.</SplitText>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                ["Save money", "Your website, dashboard and workflows belong to you. No agency retainer just to keep your own site online."],
                ["Save time", "Qualifying leads, answering price questions, invoices and invoice-chasing run on their own. Your people do the work only they can do."],
                ["Decide better", "One clear picture of the company, with goals you can measure, instead of numbers scattered across tools."],
              ].map(([h, t]) => (
                <div key={h} className="rounded-md bg-dark p-6 text-[#ece8df] shadow-[8px_8px_0_0_rgba(0,0,0,.35)]">
                  <h3 className="h3 text-2xl text-accent">{h}</h3>
                  <p className="mt-3 text-[#ece8df]/80">{t}</p>
                </div>
              ))}
            </div>
            <a href="/#contact" className="btn btn-ghost mt-10 !bg-dark !text-[#ece8df]">Tell me what slows you down</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
