"use client";

import React from "react";

/**
 * Festive Genda-Phool (Marigold) & Ashoka leaf garland swag trim for wedding stationery.
 */
export function MarigoldFestoonTrim() {
  const swags = [0, 1, 2, 3, 4, 5, 6];
  return (
    <div className="w-full overflow-hidden select-none" aria-hidden="true">
      <svg
        viewBox="0 0 840 46"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-10"
        fill="none"
      >
        {swags.map((i) => {
          const x0 = i * 120;
          const mid = x0 + 60;
          const x1 = x0 + 120;
          return (
            <g key={i}>
              <path
                d={`M ${x0} 3 Q ${mid} 31 ${x1} 3`}
                stroke="#E6A825"
                strokeWidth="1.5"
                strokeOpacity="0.85"
              />
              {/* Green Mango Leaves */}
              <path
                d={`M ${mid - 24} 13 C ${mid - 27} 22 ${mid - 20} 25 ${mid - 19} 16 Z`}
                fill="#1D635D"
                fillOpacity="0.72"
              />
              <path
                d={`M ${mid + 24} 13 C ${mid + 27} 22 ${mid + 20} 25 ${mid + 19} 16 Z`}
                fill="#1D635D"
                fillOpacity="0.72"
              />
              {/* Marigold & Mogra Drop */}
              <circle cx={mid} cy="19" r="4" fill="#E6A825" />
              <circle cx={mid} cy="28" r="2.6" fill="#C42F33" />
              <circle cx={mid} cy="35" r="1.8" fill="#FBF4E6" stroke="#E6A825" strokeWidth="0.9" />
              {i > 0 && <circle cx={x0} cy="4" r="3" fill="#C42F33" stroke="#E6A825" strokeWidth="0.8" />}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Delicate lotus & sindoor flourish divider between wedding chapters.
 */
export function WeddingFlourishDivider({ light = false }: { light?: boolean }) {
  const gold = light ? "#F2C76B" : "#E6A825";
  const accent = light ? "#FBF4E6" : "#C42F33";

  return (
    <div className="my-4 flex items-center justify-center gap-3 select-none" aria-hidden="true">
      <div
        className="h-[1px] w-14 sm:w-28"
        style={{ background: `linear-gradient(90deg, transparent, ${gold})` }}
      />
      <svg width="40" height="24" viewBox="0 0 40 24" fill="none">
        <path
          d="M20 2 C22.5 8 22.5 14 20 19 C17.5 14 17.5 8 20 2 Z"
          fill={accent}
          fillOpacity="0.2"
          stroke={gold}
          strokeWidth="1.2"
        />
        <path
          d="M20 19 C14 16 12 11 12 6 C16 8 18 13 20 19 Z"
          stroke={gold}
          strokeWidth="1.1"
          fill={gold}
          fillOpacity="0.16"
        />
        <path
          d="M20 19 C26 16 28 11 28 6 C24 8 22 13 20 19 Z"
          stroke={gold}
          strokeWidth="1.1"
          fill={gold}
          fillOpacity="0.16"
        />
        <circle cx="20" cy="21" r="1.6" fill={accent} />
      </svg>
      <div
        className="h-[1px] w-14 sm:w-28"
        style={{ background: `linear-gradient(90deg, ${gold}, transparent)` }}
      />
    </div>
  );
}
