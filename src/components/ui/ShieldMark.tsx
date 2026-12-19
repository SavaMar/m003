/** small pixel shield for the data-protection badges */
export default function ShieldMark({ className = "" }: { className?: string }) {
  const rows = ["0111110", "1111111", "1110111", "1101011", "1110111", "0111110", "0011100"];
  return (
    <svg viewBox="0 0 7 7" width="14" height="14" shapeRendering="crispEdges" className={`shrink-0 ${className}`} aria-hidden>
      {rows.flatMap((r, y) => [...r].map((c, x) => (c === "1" ? <rect key={`${x}${y}`} x={x} y={y} width="1" height="1" fill="currentColor" /> : null)))}
    </svg>
  );
}
