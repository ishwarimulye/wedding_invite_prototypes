"use client";

import React from "react";

/**
 * Flowing Paithani Zari & Mango-Leaf corner ornament tuned to soft rounded cards.
 */
export function PaithaniZariCorner({
  position = "top-left",
  light = false,
  className = "",
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  light?: boolean;
  className?: string;
}) {
  const zari = light ? "#F0BE5E" : "#C68D28";
  const accent = light ? "#FBF4E4" : "#17543E";
  const kunkum = "#A6241C";

  const flips: Record<string, string> = {
    "top-left": "",
    "top-right": "scale-x-[-1]",
    "bottom-left": "scale-y-[-1]",
    "bottom-right": "scale-x-[-1] scale-y-[-1]",
  };

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${flips[position]} ${className}`}
    >
      <path
        d="M8 86 V32 C8 16 16 8 32 8 H86"
        stroke={zari}
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />
      <path
        d="M16 74 V36 C16 22 22 16 36 16 H74"
        stroke={zari}
        strokeWidth="0.75"
        strokeOpacity="0.55"
      />
      {/* Traditional Paithani Mor/Lotus Paisley */}
      <path
        d="M24 24 C38 24 44 31 36 39 C29 45 22 38 24 24 Z"
        fill={accent}
        fillOpacity="0.16"
        stroke={zari}
        strokeWidth="1"
      />
      <circle cx="30" cy="30" r="2.2" fill={kunkum} fillOpacity="0.85" />
      <circle cx="52" cy="16" r="1.7" fill={zari} />
      <circle cx="66" cy="16" r="1.2" fill={zari} fillOpacity="0.6" />
      <circle cx="16" cy="52" r="1.7" fill={zari} />
      <circle cx="16" cy="66" r="1.2" fill={zari} fillOpacity="0.6" />
    </svg>
  );
}

/**
 * Maharashtrian Mundavalya & Amba-Pan Toran festoon across the Patrika top edge.
 */
export function MundavalyaToran({ light = false }: { light?: boolean }) {
  const gold = light ? "#F0BE5E" : "#C68D28";
  const emerald = light ? "#7CC4A5" : "#17543E";
  const saffron = "#D97118";
  const kunkum = "#A6241C";
  const arcs = [0, 1, 2, 3, 4, 5, 6];

  return (
    <div className="w-full overflow-hidden select-none" aria-hidden="true">
      <svg
        viewBox="0 0 840 58"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-12"
      >
        <line
          x1="0"
          y1="5"
          x2="840"
          y2="5"
          stroke={gold}
          strokeWidth="1.2"
          strokeOpacity="0.75"
        />
        {arcs.map((i) => {
          const x0 = i * 120;
          const mid = x0 + 60;
          const x1 = x0 + 120;
          return (
            <g key={i}>
              {/* Twin Pearl Mundavalya Swag */}
              <path
                d={`M ${x0} 5 Q ${mid} 36 ${x1} 5`}
                stroke={gold}
                strokeWidth="1.1"
                fill="none"
              />
              <path
                d={`M ${x0 + 14} 5 Q ${mid} 25 ${x1 - 14} 5`}
                stroke="#FBF4E4"
                strokeWidth="1.8"
                strokeDasharray="1 5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Mango Leaves (Amba Pan) */}
              <path
                d={`M ${mid - 24} 16 C ${mid - 29} 27 ${mid - 22} 31 ${mid - 19} 19 Z`}
                fill={emerald}
                fillOpacity="0.82"
              />
              <path
                d={`M ${mid + 24} 16 C ${mid + 29} 27 ${mid + 22} 31 ${mid + 19} 19 Z`}
                fill={emerald}
                fillOpacity="0.82"
              />
              {/* Marigold & Pearl Pendant Drop */}
              <circle cx={mid} cy="24" r="3.6" fill={saffron} />
              <circle cx={mid} cy="32" r="2.2" fill={kunkum} />
              <circle cx={mid} cy="39" r="1.8" fill="#FBF4E4" stroke={gold} strokeWidth="0.7" />
              {i > 0 && (
                <circle
                  cx={x0}
                  cy="6"
                  r="3.1"
                  fill={kunkum}
                  stroke={gold}
                  strokeWidth="0.9"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Paithani Peacock-Lotus Wedding Crest (S & A) with auspicious tilak mark.
 */
export function PaithaniCrest({
  monogram = "S & A",
  light = false,
}: {
  monogram?: string;
  light?: boolean;
}) {
  const gold = light ? "#F0BE5E" : "#C68D28";
  const ringBg = light ? "rgba(251, 244, 228, 0.08)" : "rgba(23, 84, 62, 0.06)";
  const textFill = light ? "#FBF4E4" : "#A6241C";
  const petalFill = light ? "#F0BE5E" : "#17543E";

  return (
    <div className="relative inline-flex items-center justify-center w-24 h-24 select-none">
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r="43"
          stroke={gold}
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <circle cx="50" cy="50" r="37" fill={ringBg} stroke={gold} strokeWidth="1.4" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path
            key={deg}
            d="M50 3 C53 9 52 13 50 14 C48 13 47 9 50 3 Z"
            fill={petalFill}
            fillOpacity="0.78"
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
        {/* Small Top Kunkum Tilak */}
        <circle cx="50" cy="19" r="2.2" fill="#A6241C" />
      </svg>
      <span
        className="absolute font-display text-lg font-semibold tracking-[0.14em]"
        style={{ color: textFill }}
      >
        {monogram}
      </span>
    </div>
  );
}

/**
 * Traditional Mangal Kalash & Mango Leaves Section Divider.
 */
export function MangalKalashDivider({ light = false }: { light?: boolean }) {
  const gold = light ? "#F0BE5E" : "#C68D28";
  const leaf = light ? "#85D0B1" : "#17543E";
  const pot = light ? "#D97118" : "#A6241C";

  return (
    <div className="my-6 flex items-center justify-center gap-4 select-none" aria-hidden="true">
      <div
        className="h-[1px] w-16 sm:w-32"
        style={{ background: `linear-gradient(90deg, transparent, ${gold})` }}
      />
      <svg width="56" height="38" viewBox="0 0 56 38" fill="none">
        {/* Mango Leaves Fan */}
        <path d="M28 15 C22 7 15 6 12 9 C16 14 22 15 28 15 Z" fill={leaf} fillOpacity="0.85" />
        <path d="M28 15 C34 7 41 6 44 9 C40 14 34 15 28 15 Z" fill={leaf} fillOpacity="0.85" />
        {/* Coconut */}
        <circle cx="28" cy="11" r="4.5" fill="#8E542B" stroke={gold} strokeWidth="0.9" />
        {/* Kalash Neck & Vessel */}
        <path
          d="M22 16 H34 L32 20 C36 22 37 31 32 34 H24 C19 31 20 22 24 20 Z"
          fill={gold}
          stroke={pot}
          strokeWidth="1.1"
        />
        <circle cx="28" cy="27" r="1.8" fill={pot} />
      </svg>
      <div
        className="h-[1px] w-16 sm:w-32"
        style={{ background: `linear-gradient(90deg, ${gold}, transparent)` }}
      />
    </div>
  );
}

/**
 * Peshwa Wada Carved Courtyard Arch Frame for Hero Visual.
 */
export function WadaArchFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-t-[180px] rounded-b-[28px] border-2 border-zari-gold/80 bg-kesari-mist p-3 sm:p-4 shadow-[0_24px_65px_rgba(44,24,16,0.16)] ${className}`}
    >
      <div className="relative overflow-hidden rounded-t-[168px] rounded-b-[20px] border border-paithani-emerald/45">
        {children}

        <svg
          viewBox="0 0 400 112"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-full h-auto z-10"
        >
          <path
            d="M4 112 C22 70 46 56 76 54 C102 52 120 34 146 28 C168 23 184 12 200 6 C216 12 232 23 254 28 C280 34 298 52 324 54 C354 56 378 70 396 112"
            stroke="#F0BE5E"
            strokeWidth="1.7"
            strokeOpacity="0.9"
            fill="none"
          />
          <circle cx="200" cy="14" r="3.2" fill="#F0BE5E" />
        </svg>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-wada-ink/75 to-transparent" />
      </div>
    </div>
  );
}

/**
 * Hand-crafted Brass Tamhan platter with golden saffron Akshata rice and kumkum blossoms.
 */
export function BrassTamhanAkshata({ offered }: { offered: boolean }) {
  return (
    <svg width="96" height="80" viewBox="0 0 96 80" fill="none" aria-hidden="true">
      {/* Golden Radiance when Akshata is Offered */}
      {offered && (
        <g className="animate-gentle-glow">
          <circle cx="48" cy="34" r="28" fill="#E59819" fillOpacity="0.18" />
          <circle cx="34" cy="20" r="2.2" fill="#D97118" />
          <circle cx="48" cy="14" r="2.6" fill="#A6241C" />
          <circle cx="62" cy="21" r="2.1" fill="#D97118" />
          <circle cx="40" cy="25" r="1.6" fill="#FBF4E4" />
          <circle cx="56" cy="25" r="1.6" fill="#FBF4E4" />
        </g>
      )}

      {/* Brass Tamhan Platter */}
      <ellipse
        cx="48"
        cy="54"
        rx="38"
        ry="13"
        fill="#C68D28"
        stroke="#741510"
        strokeWidth="1.2"
      />
      <ellipse cx="48" cy="52" rx="31" ry="9" fill="#F0BE5E" />

      {/* Mound of Saffron-Turmeric Akshata Grains */}
      <path
        d="M28 51 Q48 30 68 51 Z"
        fill={offered ? "#F3AD29" : "#E6BE68"}
        stroke="#C68D28"
        strokeWidth="1"
      />
      {/* Vermilion Kunkum Bowl & Hibiscus Petal */}
      <circle cx="32" cy="51" r="4.5" fill="#A6241C" stroke="#741510" strokeWidth="0.9" />
      <circle cx="64" cy="51" r="4.5" fill="#D97118" stroke="#741510" strokeWidth="0.9" />
      <circle cx="48" cy="40" r="3" fill="#A6241C" />
    </svg>
  );
}
