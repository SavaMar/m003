import Link from "next/link";
import FlowLines from "./FlowLines";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";

/** Three short use cases (one website, one automation, one dashboard). Full versions live on /work. */
const cases = [
  {
    type: "Website + automation",
    name: "Creaholic",
    logo: "/work/creaholic/logo.webp",
    situation: "A strong innovation company whose website only presented. Visitors read and left, and nobody knew who was serious.",
    change: "The site now asks the right questions. Each enquiry is qualified, researched and lands in HubSpot, ready for the first call.",
    href: "/work#websites",
  },
  {
    type: "Automation",
    name: "Invoices, in the customer's language",
    situation: "The manager types invoices by hand for hours every week, in German for one customer and French for the next.",
    change: "The invoice is filled from your template in the right language. She looks, taps approve, and gets on with real work.",
    href: "/work#automation",
  },
  {
    type: "Dashboard",
    name: "Everything you pay for has an owner",
    situation: "Everyone has a subscription and nobody owns it. Each month the manager chases invoices and asks whose tool it is.",
    change: "People upload their own invoices, the system remembers who is responsible, and unused tools become visible.",
    href: "/work#dashboards",
  },
] as const;

export default function WorkPreview() {
  return (
    <section id="work-preview" className="dots">
      <div className="relative mx-auto max-w-7xl px-5 py-24">
        <FlowLines />
        <SectionHead eyebrow="04 / real examples">Not an idea.<br />Something that <span className="text-accent">already works.<i data-flow-origin className="inline-block" /></span></SectionHead>
        <div className="mt-12 grid gap-5 md:mt-32 md:grid-cols-3">
          {cases.map((c, i) => (
            <Reveal key={c.name} delay={i * 90}>
              <Link href={c.href} data-flow-target className="group flex h-full flex-col rounded-md border border-ink/20 bg-bg p-6 transition-colors hover:border-accent">
                <span className="font-mono text-[11px] uppercase tracking-widest text-accent">{c.type}</span>
                <h3 className="h3 mt-3 flex min-h-10 items-center text-2xl">
                  {"logo" in c ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.logo} alt={c.name} width={900} height={312} className="h-10 w-auto" />
                  ) : c.name}
                </h3>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-ink/50">the situation</p>
                <p className="mt-1 text-ink/80">{c.situation}</p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-ink/50">what changed</p>
                <p className="mt-1 text-ink/80">{c.change}</p>
                <span className="mt-6 pt-2 font-mono text-xs uppercase tracking-widest text-accent group-hover:underline">See this one →</span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/work" className="btn btn-accent">Show all work</Link>
            <p className="max-w-xl text-ink/70">Three situations you may recognise. Each one is a project I built, and you can open the real thing.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
