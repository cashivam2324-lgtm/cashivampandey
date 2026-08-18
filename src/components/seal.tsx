import { firm } from "@/lib/site-config";

/**
 * The firm seal — a stamped-medallion mark built around the firm's actual
 * logo: a dark charcoal disc, a copper ring lettered with the firm name and
 * tagline, and the real monogram set into a circular plate at the center.
 * Reused (at different scales) in the hero, About page and footer as the
 * site's one recurring signature element.
 */
export function Seal({ className }: { className?: string }) {
  const ring = "#d98a52";

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={`${firm.name} seal, established ${firm.founded}`}
    >
      <defs>
        <clipPath id="sealPlateClip">
          <circle cx="100" cy="100" r="64" />
        </clipPath>
      </defs>

      <circle cx="100" cy="100" r="97" fill="#1c1d1f" />
      <circle
        cx="100"
        cy="100"
        r="94"
        fill="none"
        stroke={ring}
        strokeWidth="1.5"
        strokeDasharray="2 5"
      />
      <circle cx="100" cy="100" r="84" fill="none" stroke={ring} strokeWidth="1" />

      <path id="sealTopArc" d="M 26 100 A 74 74 0 0 1 174 100" fill="none" />
      <path id="sealBottomArc" d="M 26 100 A 74 74 0 0 0 174 100" fill="none" />
      <text
        fill={ring}
        fontSize="11.5"
        letterSpacing="2.5"
        fontFamily="var(--font-utility)"
        fontWeight={600}
      >
        <textPath href="#sealTopArc" startOffset="50%" textAnchor="middle">
          SHIVAM PANDEY &amp; CO
        </textPath>
      </text>
      <text
        fill={ring}
        fontSize="9.5"
        letterSpacing="2.5"
        fontFamily="var(--font-utility)"
        fontWeight={500}
      >
        <textPath href="#sealBottomArc" startOffset="50%" textAnchor="middle">
          TRUST · GROWTH · VALUE
        </textPath>
      </text>

      <g clipPath="url(#sealPlateClip)">
        <circle cx="100" cy="100" r="64" fill="#ffffff" />
        <foreignObject x="36" y="36" width="128" height="128">
          {/* next/image can't render inside an SVG foreignObject — plain img is the right tool here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/monogram.png"
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </foreignObject>
      </g>
    </svg>
  );
}
