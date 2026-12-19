export default function Marquee({ items }: { items: readonly string[] }) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y border-ink/15 py-3 font-mono text-xs uppercase tracking-widest">
      <div data-marquee className="flex w-max gap-10 whitespace-nowrap" style={{ animation: "marquee 40s linear infinite" }}>
        {loop.map((s, i) => (
          <span key={i}>{s} <span className="text-accent">✦</span></span>
        ))}
      </div>
    </div>
  );
}
