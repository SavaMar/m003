import Reveal from "./Reveal";
import SplitText from "./SplitText";

/** eyebrow + big heading (mask-reveal on scroll). tone: "light" → muted eyebrow, "dark"/"accent" → accent/inherit */
export default function SectionHead({
  eyebrow,
  tone = "light",
  children,
}: {
  eyebrow: string;
  tone?: "light" | "dark" | "accent";
  children: React.ReactNode;
}) {
  const eye = tone === "dark" ? "text-accent" : tone === "accent" ? "opacity-80" : "text-ink/60";
  return (
    <>
      <Reveal><p className={`eyebrow ${eye}`}>{eyebrow}</p></Reveal>
      <SplitText as="h2" className="h2 mt-4 text-[clamp(2.4rem,5.5vw,5rem)]">{children}</SplitText>
    </>
  );
}
