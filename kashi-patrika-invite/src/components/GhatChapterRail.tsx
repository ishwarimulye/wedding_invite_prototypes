"use client";

import React from "react";
import { CHAPTER_RAIL } from "@/data/kashiData";
import { KashiMonogramCrest } from "./KashiArtworks";

interface GhatChapterRailProps {
  activeSection: string;
}

export default function GhatChapterRail({ activeSection }: GhatChapterRailProps) {
  return (
    <>
      {/* Minimal Top-Left Monogram Anchor (No full bar, pure floating crest) */}
      <a
        href="#hero"
        className="fixed top-4 left-4 sm:top-6 sm:left-7 z-40 inline-flex items-center gap-3 rounded-full bg-[#071E24]/78 backdrop-blur-md border border-[#D4A359]/45 px-3.5 py-1.5 text-[#FAF0E1] shadow-md transition hover:border-[#F0CA86]"
      >
        <KashiMonogramCrest light className="w-7 h-7" />
        <span className="font-bodoni text-xs sm:text-sm tracking-[0.16em] uppercase">
          N <span className="text-[#F0CA86] italic font-instrument">&amp;</span> A
        </span>
      </a>

      {/* Signature Desktop Right-Edge Vertical "Ghat Steps" Chapter Rail */}
      <nav
        aria-label="Wedding Patrika Chapters"
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
      >
        {CHAPTER_RAIL.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group flex items-center gap-3 py-0.5 focus:outline-none"
            >
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] transition-all duration-300 backdrop-blur-md border ${
                  isActive
                    ? "opacity-100 translate-x-0 bg-[#071E24]/90 text-[#F0CA86] border-[#D4A359]/60 shadow"
                    : "opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-[#071E24]/80 text-[#F5EAD8] border-[#D4A359]/30"
                }`}
              >
                <span className="font-devanagari mr-1.5 text-[#F0CA86]">
                  {item.devanagari}
                </span>
                {item.label}
              </span>
              <span
                className={`relative flex items-center justify-center transition-all duration-300 ${
                  isActive ? "w-5 h-5" : "w-3.5 h-3.5 group-hover:w-4 group-hover:h-4"
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-[#F59E0B]/40 animate-ping" />
                )}
                <span
                  className={`block rounded-full border transition-all duration-300 ${
                    isActive
                      ? "w-2.5 h-2.5 bg-[#F0CA86] border-[#FFF7E2] shadow-[0_0_12px_rgba(240,202,134,0.85)]"
                      : "w-2 h-2 bg-[#071E24]/70 border-[#D4A359]/75 group-hover:bg-[#D4A359]"
                  }`}
                />
              </span>
            </a>
          );
        })}
      </nav>

      {/* Mobile Floating Quick Chapter Strip */}
      <nav
        aria-label="Mobile Patrika Navigation"
        className="lg:hidden fixed bottom-4 right-4 z-40 max-w-[66vw] overflow-x-auto no-scrollbar rounded-full border border-[#D4A359]/50 bg-[#071E24]/90 backdrop-blur-md px-3 py-2 flex items-center gap-3 shadow-xl"
      >
        {CHAPTER_RAIL.filter((c) =>
          ["couple", "story", "panchang", "rituals", "venue", "rsvp"].includes(c.id)
        ).map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`whitespace-nowrap text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 rounded-full transition ${
                isActive
                  ? "bg-[#9E221B] text-[#FAF0E1]"
                  : "text-[#E6D3B7] hover:text-[#F0CA86]"
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </>
  );
}
