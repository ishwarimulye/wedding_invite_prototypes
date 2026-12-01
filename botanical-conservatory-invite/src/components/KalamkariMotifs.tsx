"use client";

import React from "react";

/**
 * Multi-petal Folk Lotus corner medallion inspired by Kalamkari & Madhubani cards.
 */
export function FolkLotusRosette({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="#B8252A" stroke="#DDA027" strokeWidth="1.5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="20"
          cy="9"
          rx="3"
          ry="6"
          fill="#DDA027"
          stroke="#222266"
          strokeWidth="0.7"
          transform={`rotate(${deg} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="6" fill="#1A695E" stroke="#F7EEDB" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="2.2" fill="#DDA027" />
    </svg>
  );
}

/**
 * Geometric Kalamkari Folk Diamond & Rosette Frame wrapping Deep Indigo panels.
 */
export function KalamkariPanel({
  children,
  darkIndigo = true,
  className = "",
}: {
  children: React.ReactNode;
  darkIndigo?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-xl p-3 sm:p-4 shadow-[0_22px_55px_rgba(34,34,102,0.2)] ${className}`}
      style={{
        backgroundColor: "#B8252A",
        backgroundImage:
          "repeating-linear-gradient(45deg, rgba(221,160,39,0.28) 0px, rgba(221,160,39,0.28) 6px, rgba(34,34,102,0.35) 6px, rgba(34,34,102,0.35) 12px, transparent 12px, transparent 18px)",
        border: "2px solid #DDA027",
      }}
    >
      <div
        className={`relative rounded-lg border-2 border-ochre p-6 sm:p-9 ${
          darkIndigo ? "bg-cobalt text-khadi" : "bg-khadi text-ink"
        }`}
      >
        <FolkLotusRosette className="absolute top-3 left-3 w-7 h-7" />
        <FolkLotusRosette className="absolute top-3 right-3 w-7 h-7" />
        <FolkLotusRosette className="absolute bottom-3 left-3 w-7 h-7" />
        <FolkLotusRosette className="absolute bottom-3 right-3 w-7 h-7" />
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}

/**
 * Stylized Kalamkari Bride & Groom Exchanging Lotus Varmala Garland.
 */
export function FolkVarmalaIllustration() {
  return (
    <svg
      viewBox="0 0 360 440"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Contemporary Kalamkari folk illustration of bride and groom holding a lotus varmala garland"
    >
      <rect width="360" height="440" rx="10" fill="#F7EEDB" />
      <rect
        x="12"
        y="12"
        width="336"
        height="416"
        rx="6"
        fill="none"
        stroke="#B8252A"
        strokeWidth="3"
      />
      <rect
        x="20"
        y="20"
        width="320"
        height="400"
        rx="4"
        fill="none"
        stroke="#DDA027"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Arch Canopy */}
      <path
        d="M36 92 C90 36 270 36 324 92 L324 34 H36 Z"
        fill="#B8252A"
      />
      <path
        d="M44 86 C96 42 264 42 316 86"
        fill="none"
        stroke="#DDA027"
        strokeWidth="3"
      />

      {/* Groom Figure (Left - Deep Royal Cobalt Palette) */}
      <g transform="translate(88 125)">
        {/* Peacock Feather Mukut */}
        <path d="M28 -36 Q38 -62 56 -48 Q46 -32 34 -26 Z" fill="#1A695E" stroke="#DDA027" strokeWidth="1.5" />
        <circle cx="44" cy="-44" r="4" fill="#222266" />
        {/* Crown */}
        <path d="M8 -8 L16 -28 L34 -28 L42 -8 Z" fill="#DDA027" stroke="#221614" strokeWidth="1.2" />
        {/* Stylized Face Profile */}
        <circle cx="26" cy="14" r="24" fill="#222266" stroke="#DDA027" strokeWidth="1.5" />
        <path d="M36 10 Q42 10 43 13" stroke="#F7EEDB" strokeWidth="2" strokeLinecap="round" />
        <circle cx="38" cy="12" r="2" fill="#F7EEDB" />
        {/* Robe & Dhoti */}
        <path d="M4 42 L48 42 L62 240 L-10 240 Z" fill="#1A695E" stroke="#DDA027" strokeWidth="1.5" />
        <path d="M8 145 L46 145 L58 245 L-6 245 Z" fill="#DDA027" stroke="#B8252A" strokeWidth="1.5" />
        {/* Crimson Sash Scarf */}
        <path d="M2 40 C26 75 40 130 34 195 L16 195 C20 135 8 85 -8 48 Z" fill="#B8252A" />
      </g>

      {/* Bride Figure (Right - Vermilion, Turquoise & Gold Palette) */}
      <g transform="translate(216 130)">
        {/* Crest Tiara */}
        <path d="M12 -14 L26 -36 L44 -14 Z" fill="#DDA027" stroke="#B8252A" strokeWidth="1.5" />
        {/* Hair & Veil */}
        <path d="M10 0 C38 -10 56 20 56 120 L34 120 L14 30 Z" fill="#222266" stroke="#DDA027" strokeWidth="1.5" />
        {/* Stylized Face Profile */}
        <circle cx="24" cy="14" r="22" fill="#E88974" stroke="#221614" strokeWidth="1.2" />
        <circle cx="13" cy="12" r="2" fill="#221614" />
        <circle cx="8" cy="22" r="7" fill="none" stroke="#DDA027" strokeWidth="1.5" />
        {/* Blouse & Flowing Lehenga Skirt */}
        <path d="M6 40 H44 L50 112 H0 Z" fill="#B8252A" stroke="#DDA027" strokeWidth="1.2" />
        <path d="M0 112 H50 L72 242 H-22 Z" fill="#C92A56" stroke="#DDA027" strokeWidth="2" />
        <circle cx="16" cy="150" r="3" fill="#DDA027" />
        <circle cx="34" cy="172" r="3" fill="#DDA027" />
        <circle cx="10" cy="200" r="3" fill="#DDA027" />
        <circle cx="40" cy="212" r="3" fill="#DDA027" />
      </g>

      {/* Braided Marigold & Pink Lotus Varmala Garland Between Them */}
      <path
        d="M148 182 Q180 288 212 182"
        fill="none"
        stroke="#DDA027"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M148 182 Q180 288 212 182"
        fill="none"
        stroke="#B8252A"
        strokeWidth="4"
        strokeDasharray="5 8"
      />
      {/* Central Lotus Flower */}
      <path
        d="M180 156 C192 174 190 192 180 198 C170 192 168 174 180 156 Z"
        fill="#E0577A"
        stroke="#DDA027"
        strokeWidth="1.5"
      />
      <circle cx="180" cy="196" r="5" fill="#1A695E" />
    </svg>
  );
}

/**
 * Folk Dholak Player & Dancing Bride SVG Pair (Inspired by Contemporary Folk Art Card).
 */
export function FolkDholPlayerSVG({ className = "w-28 h-36" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 150" fill="none" className={className} aria-hidden="true">
      {/* Plume & Turban */}
      <path d="M56 12 L72 2 L68 20 Z" fill="#1A695E" />
      <circle cx="52" cy="28" r="14" fill="#DDA027" stroke="#222266" strokeWidth="2" />
      {/* Body Coat */}
      <path d="M26 48 H78 L92 108 H12 Z" fill="#1A695E" stroke="#222266" strokeWidth="2" />
      {/* Striped Pajama Legs */}
      <rect x="34" y="108" width="14" height="30" fill="#B8252A" stroke="#222266" strokeWidth="1.5" />
      <rect x="56" y="108" width="14" height="30" fill="#222266" stroke="#DDA027" strokeWidth="1.5" />
      {/* Dholak Drum */}
      <ellipse cx="52" cy="76" rx="28" ry="14" fill="#B8252A" stroke="#DDA027" strokeWidth="2.5" />
      <line x1="36" y1="64" x2="36" y2="88" stroke="#F7EEDB" strokeWidth="2" />
      <line x1="68" y1="64" x2="68" y2="88" stroke="#F7EEDB" strokeWidth="2" />
    </svg>
  );
}

export function FolkDancerBrideSVG({ className = "w-28 h-36" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 150" fill="none" className={className} aria-hidden="true">
      {/* Crown Veil */}
      <path d="M40 24 C65 10 92 30 96 98 L68 98 Z" fill="#1A695E" stroke="#222266" strokeWidth="2" />
      <circle cx="52" cy="30" r="13" fill="#DDA027" stroke="#B8252A" strokeWidth="2" />
      {/* Choli Blouse */}
      <path d="M36 46 H66 L70 76 H32 Z" fill="#B8252A" stroke="#DDA027" strokeWidth="1.5" />
      {/* Swinging Cobalt Skirt */}
      <path d="M30 76 H72 L96 138 H12 Z" fill="#222266" stroke="#DDA027" strokeWidth="2" />
      <circle cx="44" cy="108" r="3" fill="#F7EEDB" />
      <circle cx="62" cy="118" r="3" fill="#F7EEDB" />
      <circle cx="30" cy="124" r="3" fill="#F7EEDB" />
    </svg>
  );
}
