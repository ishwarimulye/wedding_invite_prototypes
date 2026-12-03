import React from "react";

export function RoyalPeacockCrest({ className = "w-28 h-14 mx-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 80" className={className} fill="none" aria-hidden="true">
      {/* Central Crowned Lotus */}
      <path
        d="M90 10 C98 24 98 36 90 48 C82 36 82 24 90 10 Z"
        fill="#D4AF37"
        fillOpacity="0.9"
      />
      <path
        d="M90 48 C100 32 112 26 122 30 C116 42 104 48 90 48 Z"
        fill="#FDE68A"
        fillOpacity="0.85"
      />
      <path
        d="M90 48 C80 32 68 26 58 30 C64 42 76 48 90 48 Z"
        fill="#FDE68A"
        fillOpacity="0.85"
      />
      {/* Symmetrical Royal Filigree Scrolls */}
      <path
        d="M54 44 C38 36 22 44 14 54 C24 58 38 56 50 50"
        stroke="#D4AF37"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M126 44 C142 36 158 44 166 54 C156 58 142 56 130 50"
        stroke="#D4AF37"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Jewel Dots */}
      <circle cx="90" cy="58" r="4" fill="#9F1239" stroke="#FDE68A" strokeWidth="1.5" />
      <circle cx="42" cy="48" r="2.5" fill="#FDE68A" />
      <circle cx="138" cy="48" r="2.5" fill="#FDE68A" />
      <path d="M24 66 Q90 74 156 66" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.6" />
    </svg>
  );
}

export function MashalTorchIllustration({ className = "w-16 h-44" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 220" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="mashalGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="brassShaft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="45%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="36" r="32" fill="url(#mashalGlow)" />
      {/* Royal Flame */}
      <path
        d="M40 8 C48 20 50 32 40 44 C30 32 32 20 40 8 Z"
        fill="#FEF08A"
        className="animate-pulse"
      />
      <path d="M40 18 C44 26 45 34 40 42 C35 34 36 26 40 18 Z" fill="#EA580C" />
      {/* Carved Torch Cup */}
      <path d="M22 46 L58 46 L50 66 L30 66 Z" fill="url(#brassShaft)" />
      <ellipse cx="40" cy="46" rx="18" ry="4" fill="#B45309" />
      {/* Fluted Brass Pillar */}
      <path d="M35 66 L45 66 L43 185 L54 202 L26 202 L37 185 Z" fill="url(#brassShaft)" />
      <ellipse cx="40" cy="100" rx="8" ry="3" fill="#FDE68A" />
      <ellipse cx="40" cy="145" rx="7" ry="3" fill="#FDE68A" />
      <rect x="20" y="202" width="40" height="7" rx="3.5" fill="#92400E" />
    </svg>
  );
}

export function RoyalArchDivider({
  topColor,
  bottomColor,
  goldLine = "#D4AF37",
}: {
  topColor: string;
  bottomColor: string;
  goldLine?: string;
}) {
  return (
    <div style={{ backgroundColor: topColor }} className="w-full overflow-hidden leading-none pointer-events-none select-none" aria-hidden="true">
      <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-10 sm:h-14 md:h-16 block">
        <path
          d="M0,24 Q180,68 360,24 Q540,68 720,18 Q900,68 1080,24 Q1260,68 1440,24 L1440,72 L0,72 Z"
          fill={bottomColor}
        />
        <path
          d="M0,24 Q180,68 360,24 Q540,68 720,18 Q900,68 1080,24 Q1260,68 1440,24"
          fill="none"
          stroke={goldLine}
          strokeWidth="2"
          opacity="0.78"
        />
      </svg>
    </div>
  );
}

export function RoyalEventEmblem({
  motif,
  className = "w-24 h-24",
}: {
  motif: "mehendi" | "sangeet" | "baraat" | "mehfil";
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="52" stroke="#FDE68A" strokeWidth="1.2" strokeDasharray="3 5" opacity="0.6" />
      <circle cx="60" cy="60" r="42" stroke="#D4AF37" strokeWidth="1.3" opacity="0.7" />
      {motif === "mehendi" && (
        <>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={deg}
              transform={`rotate(${deg} 60 60)`}
              d="M60 22 C66 32 66 40 60 46 C54 40 54 32 60 22 Z"
              fill="#FDE68A"
              fillOpacity="0.85"
            />
          ))}
          <circle cx="60" cy="60" r="8" fill="#15803D" stroke="#FDE68A" strokeWidth="2" />
        </>
      )}
      {motif === "sangeet" && (
        <>
          <circle cx="60" cy="60" r="24" stroke="#FDE68A" strokeWidth="1.5" />
          <path d="M46 72 V42 L74 36 V66" stroke="#FDE68A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="42" cy="72" r="6" fill="#F59E0B" />
          <circle cx="70" cy="66" r="6" fill="#F59E0B" />
        </>
      )}
      {motif === "baraat" && (
        <>
          {/* Royal Chhatri Umbrella & Sacred Agni */}
          <path d="M28 52 Q60 24 92 52 Z" fill="#F59E0B" stroke="#FDE68A" strokeWidth="1.6" />
          <line x1="60" y1="24" x2="60" y2="88" stroke="#FDE68A" strokeWidth="2" />
          <circle cx="60" cy="21" r="3.5" fill="#FDE68A" />
          <path d="M44 88 H76" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {motif === "mehfil" && (
        <>
          {/* Chandelier / Starburst */}
          <path d="M60 22 L66 48 L92 54 L66 60 L60 88 L54 60 L28 54 L54 48 Z" fill="#FDE68A" fillOpacity="0.9" />
          <circle cx="60" cy="54" r="6" fill="#9F1239" />
        </>
      )}
    </svg>
  );
}

export function RajputPalaceSkyline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 160"
      preserveAspectRatio="xMidYMax slice"
      className={`w-full pointer-events-none select-none ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="M0 160 L0 120 L70 120 L80 96 L95 84 L110 96 L120 120 L250 120 L250 92 Q285 60 320 92 L320 120 L480 120 L495 86 L530 62 Q600 18 670 62 L705 86 L720 120 L880 120 L880 92 Q915 60 950 92 L950 120 L1080 120 L1090 96 L1105 84 L1120 96 L1130 120 L1200 120 L1200 160 Z"
        opacity="0.24"
      />
      <circle cx="600" cy="30" r="5" opacity="0.45" />
      <rect x="0" y="155" width="1200" height="5" opacity="0.35" />
    </svg>
  );
}

const ROSE_PETALS = [
  { left: "7%", delay: "0s", duration: "13s", color: "#E11D48" },
  { left: "16%", delay: "3.2s", duration: "15s", color: "#F59E0B" },
  { left: "26%", delay: "1.4s", duration: "14s", color: "#FDE68A" },
  { left: "38%", delay: "4.6s", duration: "16s", color: "#BE123C" },
  { left: "51%", delay: "2.1s", duration: "13.5s", color: "#FB7185" },
  { left: "63%", delay: "5.2s", duration: "15.5s", color: "#FACC15" },
  { left: "75%", delay: "0.9s", duration: "14.5s", color: "#E11D48" },
  { left: "86%", delay: "3.8s", duration: "16s", color: "#FDE68A" },
  { left: "94%", delay: "2.5s", duration: "13s", color: "#BE123C" },
];

export function RosePetalDrift({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {ROSE_PETALS.map((p, idx) => (
        <span
          key={idx}
          className="animate-rose-petal absolute -top-8 block w-[14px] h-[11px] rounded-[70%_12%]"
          style={{
            left: p.left,
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}
