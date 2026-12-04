"use client";

import React, { useState } from "react";
import Image from "next/image";
import { STORY_CHAPTERS } from "@/data/kashiData";

export default function StoryTapestrySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STORY_CHAPTERS[activeIndex];

  return (
    <section
      id="story"
      className="relative bg-[#F6F0E4] text-[#1A1412] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Clean Editorial Masthead */}
        <div className="reveal-up max-w-2xl mb-14 sm:mb-16">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#3E0B16] mb-3">
            The Chronicle · प्रेम कथा
          </p>
          <h2 className="font-royal text-4xl sm:text-6xl leading-[1.02] text-[#1A1412]">
            From Assi Ghat{" "}
            <span className="font-serif-editorial italic font-normal text-[#3E0B16]">
              to Forever
            </span>
          </h2>
        </div>

        {/* Widescreen Editorial Story Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          {/* Left 7 Cols: Unframed Widescreen Photographic/Painted Feature */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E6DDD0]">
              <Image
                key={current.image}
                src={current.image}
                alt={current.title}
                fill
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
          </div>

          {/* Right 5 Cols: Chapter Prose & Interactive Index */}
          <div className="lg:col-span-5 space-y-6 pb-2">
            <div className="flex items-baseline justify-between border-b border-[#1A1412]/15 pb-3">
              <span className="font-royal text-4xl text-[#3E0B16]">
                {current.num}
              </span>
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#5C5048]">
                {current.place} · {current.season}
              </span>
            </div>

            <h3 className="font-royal text-2xl sm:text-4xl text-[#1A1412] leading-snug">
              {current.title}
            </h3>

            <p className="font-serif-editorial italic text-2xl text-[#3E0B16] leading-snug">
              “{current.quote}”
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-[#463B34]">
              {current.narrative}
            </p>
          </div>
        </div>

        {/* Quiet Horizontal Chapter Selector Strip */}
        <div className="mt-14 pt-6 border-t border-[#1A1412]/15 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STORY_CHAPTERS.map((chap, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left transition cursor-pointer group ${
                  active ? "opacity-100" : "opacity-50 hover:opacity-85"
                }`}
              >
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#3E0B16] block mb-1">
                  Chapter {chap.num}
                </span>
                <span className="font-serif-editorial text-xl sm:text-2xl text-[#1A1412] block border-b pb-1.5 border-transparent group-hover:border-[#3E0B16]/40">
                  {chap.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
