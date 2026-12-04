"use client";

import React from "react";
import Image from "next/image";
import { COUPLE_DETAILS } from "@/data/kashiData";

interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface HeroSectionProps {
  countdown: CountdownValues | null;
}

export default function HeroSection({ countdown }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#080D16] text-[#F6F0E4]"
    >
      {/* Full-Screen Painted Palace & Riverfront Backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-kashi-ghat.webp"
          alt="Hand-painted twilight panorama of Varanasi stone ghats and floating lamps"
          fill
          priority
          className="object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080D16]/80 via-[#080D16]/45 to-[#080D16]/95" />
      </div>

      {/* Top Prologue Invocation */}
      <div className="relative z-10 pt-10 sm:pt-14 px-6 text-center">
        <p className="font-devanagari text-xs sm:text-sm tracking-[0.28em] text-[#E5CA8E]">
          शुभ विवाह · काशी कथा
        </p>
      </div>

      {/* Centered Romantic Story Title */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center py-12">
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.42em] text-[#E5CA8E] mb-6">
          Chapter I · {COUPLE_DETAILS.datesDisplay} · Varanasi
        </p>

        <h1 className="font-royal text-5xl sm:text-7xl md:text-8xl lg:text-[6.75rem] leading-[0.95] tracking-[0.06em] text-[#F6F0E4]">
          {COUPLE_DETAILS.bride}
          <span className="block sm:inline font-serif-editorial italic font-normal text-[#E5CA8E] text-5xl sm:text-7xl md:text-8xl mx-3 sm:mx-6">
            &amp;
          </span>
          {COUPLE_DETAILS.groom}
        </h1>

        <p className="font-serif-editorial italic text-xl sm:text-3xl text-[#E8DFD1] max-w-2xl mx-auto mt-6 leading-relaxed">
          Where the sacred river remembers their names, and two families gather beneath palace lanterns to celebrate forever.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-[11px] uppercase tracking-[0.28em]">
          <a
            href="#story"
            className="px-8 py-3.5 rounded-full bg-[#3E0B16] border border-[#C59B4E]/60 text-[#F6F0E4] hover:bg-[#53101F] transition"
          >
            Read Their Story
          </a>
          <a
            href="#rsvp"
            className="text-[#E5CA8E] border-b border-[#C59B4E]/60 pb-1 hover:text-[#F6F0E4] transition"
          >
            Send Your Blessing
          </a>
        </div>
      </div>

      {/* Quiet Bottom Horizon Strip & Muhurat Countdown */}
      <div className="relative z-10 w-full border-t border-[#C59B4E]/20 bg-[#080D16]/75 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="font-serif-editorial italic text-lg sm:text-xl text-[#D8CEBE]">
            {COUPLE_DETAILS.muhurthamDisplay}
          </p>

          <div
            aria-label="Countdown to Godhuli Muhurat"
            className="flex items-baseline gap-6 sm:gap-9 tabular-nums"
          >
            {[
              { label: "Days", value: countdown?.days ?? 0 },
              { label: "Hours", value: countdown?.hours ?? 0 },
              { label: "Mins", value: countdown?.minutes ?? 0 },
              { label: "Secs", value: countdown?.seconds ?? 0 },
            ].map((item) => (
              <div key={item.label} className="flex items-baseline gap-2">
                <span className="font-royal text-2xl sm:text-3xl text-[#E5CA8E]">
                  {String(item.value).padStart(2, "0")}
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#A89E8E]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
