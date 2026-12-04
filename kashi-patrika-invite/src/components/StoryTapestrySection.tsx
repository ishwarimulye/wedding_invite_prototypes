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
      className="relative bg-[#071E24] text-[#FAF0E1] overflow-hidden"
    >
      <div className="zari-loom-trim w-full" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        {/* Section Title + Silk Loom Chapter Thread Selector */}
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-10 border-b border-[#D4A359]/25">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[#F0CA86] mb-2">
              Chapter III · हमारी कथा
            </p>
            <h2 className="font-bodoni text-4xl sm:text-6xl leading-[0.95]">
              Woven Along{" "}
              <span className="font-instrument italic font-normal text-[#F0CA86]">
                the Ghats
              </span>
            </h2>
          </div>

          {/* Interactive Loom Thread Tabs (Zero Cards) */}
          <div
            role="tablist"
            aria-label="Story Chapters"
            className="flex flex-wrap items-center gap-3 sm:gap-5"
          >
            {STORY_CHAPTERS.map((chap, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={chap.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex items-center gap-2.5 pb-2 border-b-2 transition cursor-pointer ${
                    active
                      ? "border-[#F0CA86] text-[#FAF0E1]"
                      : "border-transparent text-[#8DA9AF] hover:text-[#EADBC8]"
                  }`}
                >
                  <span
                    className={`font-bodoni italic text-lg ${
                      active ? "text-[#F0CA86]" : "text-[#6B8B92]"
                    }`}
                  >
                    {chap.roman}.
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em]">
                    {chap.title.split(" ").slice(0, 2).join(" ")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Split Editorial Tapestry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-12 sm:pt-16">
          {/* Left 6 Cols: Editorial Painted Scene inside Dome Arch */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] dome-arch overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.55)] ring-1 ring-[#D4A359]/45">
              <Image
                key={current.image}
                src={current.image}
                alt={current.title}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071E24]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-[#F0CA86]">
                <span>{current.place}</span>
                <span>{current.season}</span>
              </div>
            </div>
          </div>

          {/* Right 6 Cols: Monumental Watermark Roman + Story Prose */}
          <div className="lg:col-span-6 relative space-y-6">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none font-bodoni italic text-[7rem] sm:text-[9.5rem] leading-none text-[#D4A359]/12 block -mb-14 sm:-mb-20"
            >
              {current.roman}
            </span>

            <p className="font-devanagari text-lg text-[#F0CA86]">
              {current.sanskritTag}
            </p>

            <h3 className="font-bodoni text-3xl sm:text-5xl text-[#FAF0E1] leading-tight">
              {current.title}
            </h3>

            <p className="font-instrument italic text-2xl sm:text-3xl text-[#F0CA86] leading-snug">
              “{current.quote}”
            </p>

            <p className="text-base sm:text-lg leading-relaxed text-[#D4E1E3] max-w-xl">
              {current.narrative}
            </p>

            {/* Next / Previous Chapter Thread Controls */}
            <div className="pt-4 flex items-center gap-6 text-xs uppercase tracking-[0.26em]">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === 0 ? STORY_CHAPTERS.length - 1 : prev - 1
                  )
                }
                className="text-[#D4A359] hover:text-[#FAF0E1] border-b border-[#D4A359]/40 pb-1 transition cursor-pointer"
              >
                ← Previous Folio
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % STORY_CHAPTERS.length)
                }
                className="text-[#F0CA86] hover:text-[#FAF0E1] border-b border-[#F0CA86]/60 pb-1 transition cursor-pointer"
              >
                Next Folio →
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="zari-loom-trim w-full" />
    </section>
  );
}
