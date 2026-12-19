import Link from "next/link";
import { BLOG_URL, compliance, PERSONAL_SITE } from "@/content/site";
import { CookieSettings } from "@/components/features/CookieConsent";
import ShieldMark from "@/components/ui/ShieldMark";
import { hasWork } from "@/content/work";
import FooterLogo from "./FooterLogo";

const sitemap = [
  ["the problem", "/#problem"],
  ["the whole system", "/#system"],
  ["what we fix", "/#fixes"],
  ["work", "/work"],
  ["where to start", "/#solutions"],
  ["about AI", "/#ai"],
  ["process", "/#process"],
  ["faq", "/#faq"],
] as const;

export default function Footer() {
  return (
    <footer className="bg-black text-[#ece8df]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 font-mono text-sm md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <FooterLogo />
          <p className="mt-4 max-w-sm text-[#ece8df]/60">
            Independent systems &amp; software studio · Switzerland
          </p>
          <p className="mt-3">
            <a className="text-[#ece8df] underline decoration-accent underline-offset-4 hover:text-accent" href="mailto:info@m003studio.com">info@m003studio.com</a>
          </p>
        </div>
        <div>
          <h3 className="mb-3 uppercase tracking-widest text-accent">sitemap</h3>
          <ul className="space-y-1">
            {sitemap.map(([l, h]) => (
              <li key={h}><a className="hover:text-accent" href={h}>{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 uppercase tracking-widest text-accent">elsewhere</h3>
          <ul className="space-y-1">
            <li><Link className="hover:text-accent" href="/#contact">book a call ↗</Link></li>
            {hasWork && <li><Link className="hover:text-accent" href="/work">work ↗</Link></li>}
            {BLOG_URL && <li><a className="hover:text-accent" href={BLOG_URL}>blog ↗</a></li>}
            <li><a className="hover:text-accent" href={PERSONAL_SITE}>personal website ↗</a></li>
            <li><CookieSettings className="hover:text-accent" /></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 md:grid-cols-[2fr_2fr] md:items-center">
          <div>
            <h3 className="flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-accent">
              <ShieldMark />{compliance.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm text-[#ece8df]/65">{compliance.text}</p>
          </div>
          <ul className="flex flex-wrap gap-2 md:justify-end" aria-label="Standards">
            {compliance.standards.map((s) => (
              <li key={s} className="rounded-sm border border-white/20 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-[#ece8df]/80">{s}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center font-mono text-xs text-[#ece8df]/40">
        © 2026 Mariia Yemko Miavka · CHE-364.152.973 · m_003 studio — 13 years of software, pointed at your business
      </div>
    </footer>
  );
}
