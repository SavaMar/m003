import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SplitText from "@/components/ui/SplitText";
import CaseView from "@/components/work/CaseView";
import { caseTemplate, cases } from "@/content/work";

export const metadata: Metadata = {
  title: "Work — m_003 studio",
  description: "What we changed for real businesses, in hours and francs saved.",
  robots: cases.length === 0 ? { index: false, follow: false } : undefined,
};

export default function WorkPage() {
  const preview = cases.length === 0;
  // No real case studies yet → the page does not exist in production.
  if (preview && process.env.NODE_ENV === "production") notFound();

  return (
    <>
      <Navbar />
      <main>
        {preview && (
          <div className="border-b border-ink/15 bg-ink px-5 py-3 text-center font-mono text-xs text-bg">
            TEMPLATE PREVIEW · development only · hidden in production until a real case is added to <code>src/content/work.ts</code>
          </div>
        )}
        <section className="bg-bg">
          <div className="mx-auto max-w-7xl px-5 pb-6 pt-16">
            <p className="eyebrow text-ink/60">work</p>
            <SplitText as="h1" immediate className="h-display mt-3 text-[clamp(2.8rem,8vw,7rem)]">Results, <span className="text-accent">in hours and francs.</span></SplitText>
            <p className="mt-6 max-w-2xl text-lg">Every project starts with questions, not tools. Here is what we decided, what we built and what changed for the business.</p>
          </div>
        </section>
        {(preview ? [caseTemplate] : cases).map((c) => <CaseView key={c.slug} c={c} />)}
      </main>
      <Footer />
    </>
  );
}
