"use client";

import React from "react";
import { CHAPTER_RAIL } from "@/data/kashiData";

interface GhatChapterRailProps {
  activeSection: string;
}

export default function GhatChapterRail({ activeSection }: GhatChapterRailProps) {
  return (
    <>
      {/* Minimalist Top-Left Royal Monogram */}
      <a
        href="#hero"
        className="fixed top-5 left-5 sm:top-7 sm:left-8 z-40 inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.28em] text-[#F6F0E4] mix-blend-difference"
      >
        <span className="font-royal text-sm sm:text-base tracking-[0.18em]">
          N <span className="font-serif-editorial italic">&amp;</span> A
        </span>
      </a>

      {/* Quiet Desktop Right-Edge Editorial Index */}
      <nav
        aria-label="Invitation Chapters"
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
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
                className={`text-[10px] uppercase tracking-[0.26em] transition-all duration-300 px-2.5 py-0.5 rounded-full bg-[#080D16]/75 backdrop-blur-sm ${
                  isActive
                    ? "opacity-100 text-[#E5CA8E]"
                    : "opacity-0 group-hover:opacity-100 text-[#D8CEBE]"
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block transition-all duration-300 ${
                  isActive
                    ? "w-7 h-px bg-[#E5CA8E]"
                    : "w-3 h-px bg-[#C59B4E]/45 group-hover:w-5 group-hover:bg-[#E5CA8E]"
                }`}
              />
            </a>
          );
        })}
      </nav>

      {/* Mobile Floating Chapter Pill */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-4 right-4 z-40 max-w-[68vw] overflow-x-auto rounded-full border border-[#C59B4E]/40 bg-[#080D16]/90 backdrop-blur-md px-3.5 py-2 flex items-center gap-3.5 shadow-xl"
      >
        {CHAPTER_RAIL.filter((c) =>
          ["couple", "story", "panchang", "rituals", "venue", "rsvp"].includes(c.id)
        ).map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`whitespace-nowrap text-[10px] uppercase tracking-[0.2em] transition ${
                isActive ? "text-[#E5CA8E] font-semibold" : "text-[#CFC4B2]"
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
