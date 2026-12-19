const nodes = [
  { x: 180, y: 25, cx: 250, t: "Operations", s: "Who does what, when", line: "M250 250L250 85" },
  { x: 344, y: 75, cx: 414, t: "Finance", s: "Where money goes", line: "M250 250L370 135" },
  { x: 356, y: 220, cx: 426, t: "Sales", s: "Requests and quotes", line: "M250 250L356 250" },
  { x: 344, y: 365, cx: 414, t: "Customer care", s: "Response times", line: "M250 250L370 365" },
  { x: 180, y: 415, cx: 250, t: "Automation", s: "Repetitive work", line: "M250 250L250 415" },
  { x: 16, y: 365, cx: 86, t: "Software", s: "Tools your team uses", line: "M250 250L130 365" },
  { x: 4, y: 220, cx: 74, t: "Data", s: "Safe, in one place", line: "M250 250L144 250" },
  { x: 16, y: 75, cx: 86, t: "Knowledge", s: "Shared with the team", line: "M250 250L130 135" },
];

export default function SystemMap() {
  return (
    <svg viewBox="0 0 500 500" role="img" aria-label="Business systems map connecting eight business areas" className="w-full">
      <g stroke="#ece8df" strokeOpacity=".28" strokeWidth="1.3">
        {nodes.map((n) => <path key={n.t} d={n.line} />)}
      </g>
      {/* data packets travelling the spokes */}
      {nodes.map((n, i) => (
        <circle key={n.t} r="3" fill="var(--accent)">
          <animateMotion dur="3.2s" begin={`${i * 0.4}s`} repeatCount="indefinite" path={n.line} />
        </circle>
      ))}
      <circle cx="250" cy="250" r="74" fill="color-mix(in oklab, var(--accent) 12%, #141414)" stroke="var(--accent)" />
      <circle cx="250" cy="250" r="74" fill="none" stroke="var(--accent)" strokeOpacity=".5">
        <animate attributeName="r" values="74;96" dur="2.6s" repeatCount="indefinite" />
        <animate attributeName="stroke-opacity" values=".5;0" dur="2.6s" repeatCount="indefinite" />
      </circle>
      <g fill="var(--accent)" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="var(--f-mono)">
        <text x="250" y="244">YOUR</text><text x="250" y="265">BUSINESS</text>
      </g>
      {nodes.map((n) => (
        <g key={n.t} className="node">
          <rect x={n.x} y={n.y} width="140" height="60" fill="#191b1b" stroke="#ece8df" strokeOpacity=".35" />
          <text x={n.cx} y={n.y + 26} fill="#ece8df" textAnchor="middle" fontSize="13" fontFamily="var(--f-mono)">{n.t}</text>
          <text x={n.cx} y={n.y + 44} fill="#ece8df" fillOpacity=".85" textAnchor="middle" fontSize="10.5" fontFamily="var(--f-mono)">{n.s}</text>
        </g>
      ))}
    </svg>
  );
}
