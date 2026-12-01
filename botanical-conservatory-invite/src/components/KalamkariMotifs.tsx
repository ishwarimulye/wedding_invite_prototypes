"use client";

import React from "react";

/**
 * Multi-petal Folk Lotus corner medallion inspired by Kalamkari textile borders.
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
 * Geometric Kalamkari Folk Diamond & Rosette Frame wrapping Indigo & Photography Panels.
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
        className={`relative rounded-lg border-2 border-ochre p-5 sm:p-8 ${
          darkIndigo ? "bg-kalamkari-indigo text-khadi" : "bg-khadi text-ink"
        }`}
      >
        <FolkLotusRosette className="absolute top-3 left-3 w-7 h-7 z-20" />
        <FolkLotusRosette className="absolute top-3 right-3 w-7 h-7 z-20" />
        <FolkLotusRosette className="absolute bottom-3 left-3 w-7 h-7 z-20" />
        <FolkLotusRosette className="absolute bottom-3 right-3 w-7 h-7 z-20" />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
