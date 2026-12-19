import { aiPoints } from "@/content/site";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";

/* small 3×3 pixel marks instead of arrows; the last one ("…yes, AI") blinks */
const MARKS = ["101010101", "110110000", "010111010", "111101111", "111111111"];

function PixelMark({ bits, live }: { bits: string; live: boolean }) {
  return (
    <svg viewBox="0 0 3 3" width="12" height="12" shapeRendering="crispEdges" className={`mt-[0.4em] shrink-0 ${live ? "px-pulse" : ""}`} aria-hidden>
      {[...bits].map((b, i) => (b === "1" ? <rect key={i} x={i % 3} y={Math.floor(i / 3)} width="1" height="1" fill="var(--accent)" /> : null))}
    </svg>
  );
}

export default function AboutAi() {
  return (
    <section id="ai" className="grad-ai">
      <div className="mx-auto grid max-w-7xl gap-x-14 gap-y-10 px-5 py-24 lg:grid-cols-[minmax(0,40rem)_minmax(0,1fr)]">
        <div className="lg:col-span-2">
          <SectionHead eyebrow="07 / about AI" tone="accent"><span className="ai-magic">AI</span> is one tool.<br />Not the whole answer.</SectionHead>
        </div>
        <Reveal delay={140}>
          <p className="max-w-xl text-lg">Many people think AI is magic that will solve all their problems. It is not.</p>
          <p className="mt-4 max-w-xl text-lg">If you don&apos;t understand the problem or the tool, AI just creates new problems: more costs, more time, more things to fix.</p>
          <p className="mt-4 max-w-xl text-lg">Very often a small piece of code or a smart, lightweight tool solves it. No magic needed.</p>
          <p className="mt-4 max-w-xl text-lg font-bold">But if you understand the tool, AI can make the real difference and pay back. That is where we help.</p>
          <a href="#contact" className="btn btn-dark mt-8">Ask about a workshop</a>
        </Reveal>
        {/* starts level with the text, right under the headline */}
        <Reveal delay={100}>
          <div className="max-w-[34rem] rounded-md bg-dark p-7 text-[#ece8df] shadow-[8px_8px_0_0_rgba(0,0,0,.35)]">
            <h3 className="h3 text-3xl text-accent">Sometimes the fix is…</h3>
            <ul className="mt-6 space-y-3">
              {aiPoints.map((l, i) => (
                <li key={l} className="flex gap-3"><PixelMark bits={MARKS[i % MARKS.length]} live={i === aiPoints.length - 1} />{l}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
