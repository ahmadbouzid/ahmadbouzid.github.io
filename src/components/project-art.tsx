import type { Project } from "@/content/profile";

/**
 * Illustrated thumbnails drawn in SVG so they stay crisp, weigh a few hundred bytes,
 * and follow the light/dark theme. They depict each project's workflow rather than
 * pretending to be real screenshots.
 */
export function ProjectArt({ kind }: { kind: Project["art"] }) {
  if (kind === "tender") return <TenderArt />;
  if (kind === "forecast") return <ForecastArt />;
  return <CommerceArt />;
}

const frame = "h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]";

function TenderArt() {
  const rows = [
    { w: 120, type: "numeric_range", ok: true },
    { w: 90, type: "boolean", ok: true },
    { w: 140, type: "categorical", ok: false },
    { w: 105, type: "numeric_min", ok: true },
    { w: 125, type: "numeric_exact", ok: true },
  ];
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" className={frame} role="img" aria-label="Illustration: a tender PDF turned into validated requirement rows and a coverage score">
      <rect width="640" height="400" fill="var(--surface)" />
      <g opacity="0.5" stroke="var(--line-strong)">
        {Array.from({ length: 16 }, (_, i) => (
          <line key={i} x1={i * 40} y1="0" x2={i * 40} y2="400" />
        ))}
      </g>
      {/* Tender document */}
      <g transform="translate(48 56) rotate(-4)">
        <rect width="170" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--line-strong)" />
        <rect x="18" y="20" width="70" height="10" rx="5" fill="var(--accent)" />
        {[48, 66, 84, 102, 120, 138, 156, 174, 192].map((y, i) => (
          <rect key={y} x="18" y={y} width={i % 3 === 2 ? 90 : 134} height="6" rx="3" fill="var(--line-strong)" />
        ))}
        <text x="18" y="218" fontFamily="var(--font-mono)" fontSize="10" fill="var(--muted)">tender.pdf</text>
      </g>
      {/* Flow arrow */}
      <path d="M236 170 C 270 170, 270 170, 300 170" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 6" fill="none" />
      <circle cx="304" cy="170" r="5" fill="var(--accent)" />
      {/* Extracted requirements */}
      <g transform="translate(318 60)">
        <rect width="276" height="232" rx="14" fill="var(--bg-elevated)" stroke="var(--line-strong)" />
        <text x="18" y="30" fontFamily="var(--font-mono)" fontSize="11" fill="var(--muted)">requirements · validated</text>
        {rows.map((row, i) => (
          <g key={row.type} transform={`translate(18 ${48 + i * 34})`}>
            <rect width="240" height="26" rx="8" fill="var(--bg)" stroke="var(--line)" />
            <circle cx="14" cy="13" r="6" fill={row.ok ? "var(--accent)" : "none"} stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="28" y="10" width={row.w * 0.6} height="6" rx="3" fill="var(--fg)" opacity="0.7" />
            <text x="232" y="17" textAnchor="end" fontFamily="var(--font-mono)" fontSize="9" fill="var(--muted)">{row.type}</text>
          </g>
        ))}
      </g>
      {/* Bid decision chip */}
      <g transform="translate(410 312)">
        <rect width="184" height="44" rx="22" fill="var(--fg)" />
        <text x="22" y="27" fontFamily="var(--font-mono)" fontSize="12" fill="var(--bg)">decision →</text>
        <text x="112" y="27" fontFamily="var(--font-sans)" fontWeight="600" fontSize="13" fill="var(--accent)">bid</text>
      </g>
    </svg>
  );
}

function ForecastArt() {
  const actual = "M40 280 L110 256 L180 262 L250 214 L320 196";
  const forecast = "M320 196 L390 166 L460 150 L530 118 L600 100";
  const band = "M320 196 L390 146 L460 120 L530 80 L600 56 L600 144 L530 156 L460 180 L390 186 Z";
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" className={frame} role="img" aria-label="Illustration: project progress with a machine-learning forecast of the completion date">
      <rect width="640" height="400" fill="var(--surface)" />
      <g stroke="var(--line-strong)" opacity="0.6">
        {[100, 160, 220, 280].map((y) => (
          <line key={y} x1="40" y1={y} x2="600" y2={y} />
        ))}
      </g>
      <path d={band} fill="var(--accent)" opacity="0.12" />
      <path d={actual} stroke="var(--fg)" strokeWidth="3" fill="none" strokeLinejoin="round" />
      <path d={forecast} stroke="var(--accent)" strokeWidth="3" strokeDasharray="8 8" fill="none" />
      <circle cx="320" cy="196" r="7" fill="var(--bg-elevated)" stroke="var(--fg)" strokeWidth="3" />
      <line x1="600" y1="40" x2="600" y2="300" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 5" />
      <g transform="translate(478 26)">
        <rect width="116" height="28" rx="14" fill="var(--accent)" />
        <text x="58" y="18" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="var(--accent-fg)">predicted end</text>
      </g>
      {/* Task bars */}
      {[
        { x: 40, w: 150, label: "XGBoost" },
        { x: 170, w: 170, label: "LightGBM" },
        { x: 300, w: 140, label: "Random Forest" },
      ].map((bar, i) => (
        <g key={bar.label} transform={`translate(${bar.x} ${318 + i * 24})`}>
          <rect width={bar.w} height="16" rx="8" fill={i === 0 ? "var(--fg)" : "var(--bg-elevated)"} stroke="var(--line-strong)" />
          <text x="10" y="12" fontFamily="var(--font-mono)" fontSize="9" fill={i === 0 ? "var(--bg)" : "var(--muted)"}>{bar.label}</text>
        </g>
      ))}
    </svg>
  );
}

function CommerceArt() {
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" className={frame} role="img" aria-label="Illustration: an online store with product cards, a cart and a secure sign-in">
      <rect width="640" height="400" fill="var(--surface)" />
      <g transform="translate(48 40)">
        <rect width="544" height="320" rx="16" fill="var(--bg-elevated)" stroke="var(--line-strong)" />
        <rect width="544" height="44" rx="16" fill="var(--bg)" />
        <rect y="28" width="544" height="16" fill="var(--bg)" />
        {[22, 40, 58].map((x) => (
          <circle key={x} cx={x} cy="22" r="5" fill="var(--line-strong)" />
        ))}
        <rect x="200" y="14" width="144" height="16" rx="8" fill="var(--surface)" />
        {/* Cart */}
        <g transform="translate(486 10)">
          <rect width="40" height="24" rx="12" fill="var(--fg)" />
          <circle cx="34" cy="4" r="8" fill="var(--accent)" />
          <text x="34" y="8" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-fg)">3</text>
        </g>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${24 + i * 172} 68)`}>
            <rect width="152" height="200" rx="12" fill="var(--bg)" stroke="var(--line)" />
            <rect x="12" y="12" width="128" height="104" rx="8" fill={i === 1 ? "var(--accent)" : "var(--surface)"} opacity={i === 1 ? 0.85 : 1} />
            <rect x="12" y="130" width="90" height="8" rx="4" fill="var(--fg)" opacity="0.75" />
            <rect x="12" y="146" width="60" height="6" rx="3" fill="var(--line-strong)" />
            <rect x="12" y="168" width="128" height="22" rx="11" fill={i === 1 ? "var(--fg)" : "var(--surface)"} />
          </g>
        ))}
        <g transform="translate(24 284)">
          <rect width="180" height="22" rx="11" fill="var(--bg)" stroke="var(--line-strong)" />
          <text x="14" y="15" fontFamily="var(--font-mono)" fontSize="10" fill="var(--muted)">auth · jwt session ✓</text>
        </g>
      </g>
    </svg>
  );
}
