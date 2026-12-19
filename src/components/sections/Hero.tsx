import { tags } from "@/content/site";
import Marquee from "@/components/ui/Marquee";
import SplitText from "@/components/ui/SplitText";
import AsciiField from "@/components/visuals/AsciiField";

export default function Hero() {
  return (
    <>
      <section className="relative flex min-h-[680px] w-full flex-col items-center overflow-hidden border-b border-ink/15 bg-bg pt-14 sm:min-h-[760px] sm:pt-20">
        <AsciiField className="fade-hero absolute inset-0 h-full w-full" from={0.1} />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-5 text-center">
          <p className="eyebrow mb-6 text-ink/60">[ business systems / software / automation ]</p>
          <SplitText as="h1" immediate className="h-display text-[clamp(2.6rem,7.6vw,6.6rem)]">
            Run your business<br />without the <span className="text-accent">busywork.</span>
          </SplitText>
          <p className="mx-auto mt-8 max-w-xl text-lg font-medium leading-snug sm:text-xl">
            Find where your business loses time and money. Simplify the way your team works. Build the systems that give you room to grow.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#contact" className="btn btn-accent">Find your bottlenecks</a>
            <a href="#system" className="btn btn-white">Explore solutions</a>
          </div>
        </div>
      </section>
      <Marquee items={tags} />
    </>
  );
}
