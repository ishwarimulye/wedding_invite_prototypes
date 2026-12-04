import React from "react";

export function RoyalMonogramCrest({
  className = "w-14 h-14",
  color = "#C59B4E",
  textColor = "#F6F0E4",
}: {
  className?: string;
  color?: string;
  textColor?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="52" stroke={color} strokeWidth="0.9" opacity="0.65" />
      <circle cx="60" cy="60" r="45" stroke={color} strokeWidth="0.6" opacity="0.4" />
      <path
        d="M44 27 C52 21 68 21 76 27 C67 31 53 31 44 27 Z"
        fill={color}
        opacity="0.85"
      />
      <text
        x="60"
        y="67"
        textAnchor="middle"
        fill={textColor}
        fontSize="24"
        fontFamily="var(--font-royal), Georgia, serif"
        letterSpacing="2"
      >
        N·A
      </text>
      <path
        d="M42 82 Q60 88 78 82"
        stroke={color}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}
