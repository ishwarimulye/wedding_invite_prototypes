"use client";

import React from "react";

export function GaneshaKalashCrest({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Outer scalloped lotus halo */}
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        opacity="0.7"
      />
      <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      {/* Sacred Kalash Pot */}
      <path
        d="M42 72 C39 84 46 96 60 96 C74 96 81 84 78 72 C75 63 70 59 69 54 L51 54 C50 59 45 63 42 72 Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path d="M47 54 L73 54" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      {/* Swastik / Sacred Tilak on Kalash */}
      <path
        d="M60 68 V84 M52 76 H68 M60 68 H66 M60 84 H54 M52 76 V70 M68 76 V82"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Coconut */}
      <ellipse cx="60" cy="44" rx="11" ry="12" stroke="currentColor" strokeWidth="1.8" fill="currentColor" fillOpacity="0.2" />
      {/* Mango Leaves */}
      <path
        d="M49 52 C37 46 31 36 33 27 C42 30 49 38 52 50"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <path
        d="M71 52 C83 46 89 36 87 27 C78 30 71 38 68 50"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <path
        d="M55 49 C47 36 47 24 53 16 C59 23 61 35 58 47"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M65 49 C73 36 73 24 67 16 C61 23 59 35 62 47"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Top Shubh Star */}
      <circle cx="60" cy="12" r="2.6" fill="currentColor" />
    </svg>
  );
}

export function ToranBandanwar({ className = "w-full h-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 110"
      preserveAspectRatio="none"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Top Zari Rope */}
      <path
        d="M0 8 Q150 28 300 8 Q450 28 600 8 Q750 28 900 8 Q1050 28 1200 8"
        stroke="#F7DC84"
        strokeWidth="3"
      />
      {/* Scalloped Marigold Swags + Mango Leaves */}
      {[0, 150, 300, 450, 600, 750, 900, 1050].map((x) => (
        <g key={x}>
          <path
            d={`M${x} 10 Q${x + 75} 56 ${x + 150} 10`}
            stroke="#EA580C"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.92"
          />
          <path
            d={`M${x + 12} 14 Q${x + 75} 50 ${x + 138} 14`}
            stroke="#FBBF24"
            strokeWidth="4.5"
            strokeDasharray="6 7"
            strokeLinecap="round"
          />
          {/* Mango leaf pairs */}
          <path
            d={`M${x + 42} 28 C${x + 36} 46 ${x + 40} 58 ${x + 48} 66 C${x + 54} 56 ${x + 52} 42 ${x + 42} 28 Z`}
            fill="#15803D"
            stroke="#F7DC84"
            strokeWidth="0.9"
          />
          <path
            d={`M${x + 108} 28 C${x + 102} 46 ${x + 104} 58 ${x + 112} 66 C${x + 118} 56 ${x + 118} 42 ${x + 108} 28 Z`}
            fill="#15803D"
            stroke="#F7DC84"
            strokeWidth="0.9"
          />
          {/* Hanging Jasmine & Brass Bell */}
          <line
            x1={x + 75}
            y1="33"
            x2={x + 75}
            y2="78"
            stroke="#FFF9EF"
            strokeWidth="2.5"
            strokeDasharray="4 4"
          />
          <circle cx={x + 75} cy="84" r="7" fill="#F59E0B" stroke="#F7DC84" strokeWidth="1.5" />
          <circle cx={x + 75} cy="94" r="4" fill="#B1122E" />
        </g>
      ))}
    </svg>
  );
}

export function BrassGhantiBell({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <circle cx="40" cy="12" r="5" stroke="#F7DC84" strokeWidth="2.4" />
      <path
        d="M36 17 L44 17 L46 25 C55 29 58 43 63 54 L17 54 C22 43 25 29 34 25 Z"
        fill="url(#brassGrad)"
        stroke="#FFF0B8"
        strokeWidth="1.8"
      />
      <ellipse cx="40" cy="54" rx="23" ry="4.5" fill="#D49926" stroke="#FFF0B8" strokeWidth="1.5" />
      <circle cx="40" cy="61" r="4.5" fill="#FDE047" />
      <defs>
        <linearGradient id="brassGrad" x1="17" y1="17" x2="63" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="50%" stopColor="#E0B341" />
          <stop offset="100%" stopColor="#9A6B13" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function DiyaLampSvg({
  lit = true,
  className = "w-12 h-12",
}: {
  lit?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      {/* Glow Halo when lit */}
      {lit && (
        <circle cx="40" cy="24" r="20" fill="#F59E0B" fillOpacity="0.22" />
      )}
      {/* Flame */}
      {lit ? (
        <g className="diya-flame">
          <path
            d="M40 10 C47 21 48 29 40 36 C32 29 33 21 40 10 Z"
            fill="#F59E0B"
          />
          <path
            d="M40 17 C43.5 23 44 28 40 33 C36 28 36.5 23 40 17 Z"
            fill="#FEF08A"
          />
        </g>
      ) : (
        <path
          d="M40 27 L40 36"
          stroke="#9CA3AF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      )}
      {/* Earthen / Brass Bowl */}
      <path
        d="M15 44 Q40 50 65 44 C61 60 51 66 40 66 C29 66 19 60 15 44 Z"
        fill={lit ? "#D97706" : "#78350F"}
        stroke="#F7DC84"
        strokeWidth="1.8"
      />
      <path
        d="M22 50 Q40 56 58 50"
        stroke="#FFF0B8"
        strokeWidth="1.2"
        strokeDasharray="3 3"
        opacity="0.7"
      />
      <ellipse cx="40" cy="68" rx="14" ry="3.2" fill="#92400E" stroke="#F7DC84" strokeWidth="1" />
    </svg>
  );
}

export function LotusWaveDivider({
  topColor,
  bottomColor,
  flip = false,
}: {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
}) {
  return (
    <div
      className="relative w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        className={`block w-full h-12 sm:h-16 ${flip ? "scale-x-[-1]" : ""}`}
      >
        <path
          d="M0,28 C120,76 240,76 360,28 C480,76 600,76 720,28 C840,76 960,76 1080,28 C1200,76 1320,76 1440,28 L1440,84 L0,84 Z"
          fill={bottomColor}
        />
        <path
          d="M0,28 C120,76 240,76 360,28 C480,76 600,76 720,28 C840,76 960,76 1080,28 C1200,76 1320,76 1440,28"
          fill="none"
          stroke="#F7DC84"
          strokeWidth="2.2"
          strokeOpacity="0.65"
        />
      </svg>
    </div>
  );
}

export function CeremonyRitualMotif({
  motif,
  className = "w-20 h-20",
}: {
  motif: "haldi" | "mehendi" | "sangeet" | "vivah";
  className?: string;
}) {
  if (motif === "haldi") {
    return (
      <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
        <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.5" />
        {/* Brass Urli with Marigolds */}
        <path
          d="M22 52 Q48 59 74 52 C70 68 60 75 48 75 C36 75 26 68 22 52 Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="38" cy="47" r="7" fill="#EA580C" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="44" r="8" fill="#FACC15" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="60" cy="48" r="6.5" fill="#EA580C" stroke="currentColor" strokeWidth="1.5" />
        <path d="M48 22 C44 29 44 33 48 37 C52 33 52 29 48 22 Z" fill="currentColor" opacity="0.7" />
      </svg>
    );
  }
  if (motif === "mehendi") {
    return (
      <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
        <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.5" />
        {/* Blooming Lotus Mandala */}
        <path
          d="M48 18 C57 31 61 42 48 56 C35 42 39 31 48 18 Z"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M48 56 C30 50 24 38 28 28 C38 33 44 43 48 56 Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M48 56 C66 50 72 38 68 28 C58 33 52 43 48 56 Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M28 65 Q48 75 68 65"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="48" cy="69" r="3" fill="currentColor" />
      </svg>
    );
  }
  if (motif === "sangeet") {
    return (
      <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
        <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.5" />
        {/* Dholak & Musical Notes */}
        <ellipse cx="48" cy="54" rx="22" ry="13" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="2" />
        <ellipse cx="27" cy="54" rx="5" ry="12" stroke="currentColor" strokeWidth="1.8" />
        <ellipse cx="69" cy="54" rx="5" ry="12" stroke="currentColor" strokeWidth="1.8" />
        <path d="M32 45 L40 65 L48 43 L56 65 L64 45" stroke="currentColor" strokeWidth="1.4" />
        <path d="M44 26 L44 36 M44 26 L56 23 L56 33" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="41" cy="36" r="3" fill="currentColor" />
        <circle cx="53" cy="33" r="3" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.5" />
      {/* Sacred Havan Kund Fire */}
      <path
        d="M48 18 C58 31 60 40 48 50 C36 40 38 31 48 18 Z"
        fill="#F59E0B"
        fillOpacity="0.8"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M48 27 C52 34 53 39 48 45 C43 39 44 34 48 27 Z"
        fill="#FEF08A"
      />
      <path d="M24 54 H72 L64 66 H32 Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.14" />
      <path d="M28 66 H68 L64 74 H32 Z" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function AravalliPalaceSkyline({ className = "w-full h-28" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 160"
      preserveAspectRatio="xMidYMax meet"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Distant Aravalli Hills */}
      <path
        d="M0 155 Q180 75 360 130 Q540 60 760 125 Q980 70 1200 135 L1200 160 L0 160 Z"
        fill="currentColor"
        fillOpacity="0.08"
      />
      {/* Palace Chhatris & Domes */}
      <path
        d="M220 158 V112 H280 V158 M235 112 Q250 78 265 112 M340 158 V94 H440 V158 M365 94 Q390 52 415 94 M520 158 V76 H680 V158 M550 76 Q600 22 650 76 M600 22 V10 M760 158 V94 H860 V158 M785 94 Q810 52 835 94 M920 158 V112 H980 V158 M935 112 Q950 78 965 112"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        fillOpacity="0.12"
      />
      {/* Grand Central Arch */}
      <path
        d="M572 158 V118 Q600 94 628 118 V158"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <line x1="80" y1="158" x2="1120" y2="158" stroke="currentColor" strokeWidth="1.6" opacity="0.6" />
    </svg>
  );
}

export function MarigoldPetalDrift() {
  const petals = [
    { left: "6%", delay: "0s", dur: "13s", size: 14, color: "#F59E0B" },
    { left: "16%", delay: "3.2s", dur: "16s", size: 11, color: "#E11D48" },
    { left: "28%", delay: "1.5s", dur: "14s", size: 15, color: "#FB923C" },
    { left: "42%", delay: "5s", dur: "17s", size: 12, color: "#FACC15" },
    { left: "58%", delay: "2.1s", dur: "15s", size: 14, color: "#EC4899" },
    { left: "71%", delay: "6.4s", dur: "14s", size: 12, color: "#F59E0B" },
    { left: "84%", delay: "0.8s", dur: "16s", size: 15, color: "#E11D48" },
    { left: "93%", delay: "4.4s", dur: "13.5s", size: 11, color: "#FACC15" },
  ];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p, idx) => (
        <span
          key={idx}
          className="petal-float absolute -top-6 block rounded-full opacity-75"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 0.72)}px`,
            backgroundColor: p.color,
            borderRadius: "70% 30% 70% 30% / 60% 40% 60% 40%",
            animationDelay: p.delay,
            animationDuration: p.dur,
          }}
        />
      ))}
    </div>
  );
}
