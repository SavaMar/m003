export default function Venn() {
  return (
    <svg viewBox="0 0 460 430" role="img" aria-label="Business operations, software engineering and AI and automation overlap to create better business systems" className="w-full">
      {/* three rings, three colours: slate, accent (follows the picker), teal */}
      <g strokeWidth="1.6">
        <circle className="float-a" cx="161" cy="156" r="125" stroke="#7d8aa3" fill="#7d8aa3" fillOpacity=".1" />
        <circle className="float-b" cx="299" cy="156" r="125" stroke="var(--accent)" fill="var(--accent)" fillOpacity=".12" />
        <circle className="float-c" cx="230" cy="270" r="125" stroke="#3f9d92" fill="#3f9d92" fillOpacity=".12" />
      </g>
      <g fill="#ece8df" fontSize="13" textAnchor="middle" fontFamily="var(--f-mono)">
        <text x="118" y="112">BUSINESS</text><text x="118" y="130">OPERATIONS</text>
        <text x="342" y="112">SOFTWARE</text><text x="342" y="130">ENGINEERING</text>
        <text x="230" y="335">AI &amp; AUTOMATION</text>
      </g>
      <rect x="175" y="186" width="110" height="61" rx="8" fill="var(--accent)" />
      <g fill="var(--on-accent)" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="var(--f-mono)">
        <text x="230" y="211">BETTER</text><text x="230" y="228">SYSTEMS</text>
      </g>
      <text x="12" y="418" fill="#ece8df" fillOpacity=".5" fontSize="10" fontFamily="var(--f-mono)">FIG 01 / THE INTERSECTION</text>
    </svg>
  );
}
