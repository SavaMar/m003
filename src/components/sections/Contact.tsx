import { BLOG_URL } from "@/content/site";
import ContactForm from "@/components/features/ContactForm";
import Reveal from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";
import AsciiField from "@/components/visuals/AsciiField";

export default function Contact() {
  return (
    <section id="contact" className="relative w-full overflow-hidden border-y border-ink/15 bg-bg">
      <AsciiField className="fade-contact absolute inset-0 h-full w-full" from={0.42} />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 pb-28 pt-20 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div>
          <p className="eyebrow mb-5 text-ink/60">10 / your next step</p>
          <SplitText as="h2" className="h-display text-[clamp(2.8rem,7vw,6.5rem)]">
            Less firefighting.<br />More time for <span className="text-accent">your business.</span>
          </SplitText>
          <p className="mt-6 max-w-md text-lg font-medium">
            Tell us what&apos;s taking too much time or where things keep getting stuck. You don&apos;t need to know the technical solution yet.
          </p>
          {BLOG_URL && (
            <a href={BLOG_URL} className="mt-6 inline-block font-mono text-xs underline decoration-accent underline-offset-4 hover:text-accent">
              Not ready for a call? Read how we use technology on the blog →
            </a>
          )}
        </div>
        <Reveal delay={100}><ContactForm /></Reveal>
      </div>
    </section>
  );
}
