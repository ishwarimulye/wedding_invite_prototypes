"use client";

import React, { useState } from "react";
import { PANCH_MANGAL_RITUALS } from "@/data/vivahData";

export default function PanchMangalChakra() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PANCH_MANGAL_RITUALS[activeIndex];
  const rotationDeg = -(activeIndex * 72);

  return (
    <section
      id="rituals"
      className="surface-indigo-chakra relative overflow-hidden py-24 sm:py-32 px-5 sm:px-10"
    >
      {/* Subtle Mandala Watermark */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] opacity-[0.07] spin-mandala-slow">
        <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
          <circle cx="100" cy="100" r="90" stroke="#F7DC84" strokeWidth="1" />
          <circle cx="100" cy="100" r="64" stroke="#F7DC84" strokeWidth="0.9" strokeDasharray="4 4" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
            <path
              key={a}
              d="M100 100 Q112 52 100 14 Q88 52 100 100 Z"
              stroke="#F7DC84"
              strokeWidth="0.9"
              transform={`rotate(${a} 100 100)`}
            />
          ))}
        </svg>
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center mb-14 sm:mb-20 reveal-up">
          <p className="font-hindi text-lg sm:text-xl text-[#F7DC84] tracking-wide">
            वैदिक संस्कार · पंच-मंगल चक्र
          </p>
          <h2 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-swarnim-gold mt-2">
            The Five Sacred Rites
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#FFF9EF]/80">
            Tap any lotus petal on the Sacred Vivah Chakra to turn the wheel and discover the Sanskrit Vedic vows uniting Vaidehi &amp; Arjun.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
          {/* Interactive Rotating Mandala Wheel (NO card wrapper) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center reveal-up">
            <div className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] flex items-center justify-center">
              {/* Rotating Inner Brass Mandala */}
              <svg
                viewBox="0 0 320 320"
                className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `rotate(${rotationDeg}deg)` }}
                aria-hidden="true"
              >
                <circle
                  cx="160"
                  cy="160"
                  r="146"
                  stroke="#F7DC84"
                  strokeOpacity="0.25"
                  strokeWidth="1.2"
                  strokeDasharray="5 6"
                  fill="none"
                />
                <circle
                  cx="160"
                  cy="160"
                  r="102"
                  stroke="#F29F05"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                  fill="none"
                />
                {[0, 72, 144, 216, 288].map((angle) => (
                  <g key={angle} transform={`rotate(${angle} 160 160)`}>
                    <path
                      d="M160 160 Q182 104 160 44 Q138 104 160 160 Z"
                      fill="#F29F05"
                      fillOpacity="0.12"
                      stroke="#F7DC84"
                      strokeOpacity="0.55"
                      strokeWidth="1.2"
                    />
                  </g>
                ))}
                {/* Center Sacred Fire Emblem */}
                <circle cx="160" cy="160" r="38" fill="#540616" stroke="#F7DC84" strokeWidth="2" />
                <path
                  d="M160 137 C168 150 170 158 160 170 C150 158 152 150 160 137 Z"
                  fill="#F59E0B"
                />
                <path
                  d="M160 146 C164 154 165 160 160 166 C155 160 156 154 160 146 Z"
                  fill="#FEF08A"
                />
              </svg>

              {/* Fixed Interactive Radial Petal Buttons */}
              {PANCH_MANGAL_RITUALS.map((ritual, idx) => {
                const rad = ((idx * 72 - 90) * Math.PI) / 180;
                const radiusPct = 39;
                const left = 50 + radiusPct * Math.cos(rad);
                const top = 50 + radiusPct * Math.sin(rad);
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={ritual.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    style={{ left: `${left}%`, top: `${top}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center rounded-full transition-all duration-300 cursor-pointer focus:outline-none ${
                      isActive
                        ? "h-16 w-16 sm:h-20 sm:w-20 bg-[#F29F05] text-[#2B0812] shadow-[0_0_28px_rgba(242,159,5,0.65)] scale-110"
                        : "h-13 w-13 sm:h-16 sm:w-16 bg-[#1A264F]/90 text-[#FFF0B8] border border-[#F7DC84]/45 hover:border-[#F7DC84] hover:scale-105"
                    }`}
                    aria-label={`Select ritual ${ritual.title}`}
                  >
                    <span className="text-[11px] font-bold tracking-widest">
                      {ritual.step}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider leading-tight text-center px-1">
                      {ritual.title.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Unboxed Editorial Ritual Reading */}
          <div className="lg:col-span-7 reveal-up">
            <div className="border-l-2 border-[#F7DC84]/55 pl-6 sm:pl-10">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#F7DC84]">
                <span>Rite {current.step} of 05</span>
                <span className="h-px w-10 bg-[#F7DC84]/50" />
                <span className="font-hindi text-base tracking-normal text-[#FFEAA3]">
                  {current.sanskrit}
                </span>
              </div>

              <h3 className="font-display font-black text-3xl sm:text-5xl text-white mt-3 leading-tight">
                {current.title}
              </h3>

              <blockquote className="mt-6 font-hindi text-xl sm:text-2xl text-[#F7DC84] leading-relaxed">
                “{current.shloka}”
              </blockquote>

              <p className="mt-3 font-editorial italic text-lg sm:text-xl text-[#FFF0B8]/90">
                {current.translation}
              </p>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#FFF9EF]/80 max-w-xl">
                {current.meaning}
              </p>

              {/* Inline Text Step Selector */}
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#F7DC84]/20 pt-5">
                {PANCH_MANGAL_RITUALS.map((r, idx) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`text-xs uppercase tracking-[0.2em] pb-1 transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? "text-[#F7DC84] border-b-2 border-[#F7DC84] font-bold"
                        : "text-[#FFF9EF]/55 hover:text-[#FFF9EF]"
                    }`}
                  >
                    {r.step} · {r.title.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
