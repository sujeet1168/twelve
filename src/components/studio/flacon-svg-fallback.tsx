"use client";

import type { Perfume } from "@/data/perfumes";
import { normalizeMonogram, type BottleVolume } from "@/lib/format";

interface FlaconSvgPreviewProps {
  perfume: Perfume;
  size: BottleVolume;
  monogram?: string;
  uncapped?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Lightweight architectural SVG crystal flacon used both in the perfume
 * collection cards and as the instant pre-WebGL placeholder in the 3D studio.
 */
export function FlaconSvgPreview({
  perfume,
  size,
  monogram = "twel:ve",
  uncapped = false,
  compact = true,
  className = "",
}: FlaconSvgPreviewProps) {
  const gradId = `liq-${perfume.id}-${compact ? "card" : "studio"}`;
  const displayMonogram = normalizeMonogram(monogram);

  return (
    <svg
      width={compact ? 96 : 196}
      height={compact ? 132 : 270}
      viewBox="0 0 96 132"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={perfume.liquidTop} />
          <stop offset="100%" stopColor={perfume.liquidBot} />
        </linearGradient>
      </defs>

      {/* Atomizer stem */}
      <rect x="43" y="25" width="10" height="7" rx="1" fill="#c8cfd6" />

      {/* Brushed black cuboid cap */}
      <g
        transform={uncapped ? "translate(-18, -8) rotate(-14 48 21)" : undefined}
      >
        <rect x="14" y="10" width="68" height="22" rx="3" fill="#16191c" />
      </g>

      {/* Collar & glass shell */}
      <rect x="39" y="32" width="18" height="6" rx="1" fill="#bfc6ce" />
      <rect
        x="10"
        y="38"
        width="76"
        height="86"
        rx="7"
        fill="rgba(255,255,255,0.58)"
        stroke="rgba(22,25,28,0.24)"
        strokeWidth="1.4"
      />

      {/* Tinted extrait liquid */}
      <rect
        x="16"
        y="56"
        width="64"
        height="52"
        rx="4"
        fill={`url(#${gradId})`}
      />
      <line
        x1="16"
        y1="56"
        x2="80"
        y2="56"
        stroke={perfume.meniscus}
        strokeWidth="1.6"
      />
      <line
        x1="15"
        y1="109"
        x2="81"
        y2="109"
        stroke="rgba(255,255,255,0.8)"
        strokeWidth="1.4"
      />

      {/* Silk-screened glass plaque */}
      <rect
        x="24"
        y="67"
        width="48"
        height="28"
        rx="3"
        fill="rgba(16,20,26,0.55)"
      />
      <text
        x="48"
        y="78"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="6.4"
        fontWeight="700"
        fontFamily="Georgia, serif"
      >
        {displayMonogram}
      </text>
      <text
        x="48"
        y="86"
        textAnchor="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="4.6"
        fontFamily="Inter, sans-serif"
      >
        {perfume.name.toUpperCase()}
      </text>
      <text
        x="48"
        y="92"
        textAnchor="middle"
        fill="rgba(255,255,255,0.75)"
        fontSize="4.2"
        fontFamily="Inter, sans-serif"
      >
        {perfume.no} • {size} ML
      </text>
    </svg>
  );
}
