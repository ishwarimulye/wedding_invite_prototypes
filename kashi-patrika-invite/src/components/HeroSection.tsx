"use client";

import React from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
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
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#071E24] text-[#FAF0E1] pt-24 pb-0"
    >
      {/* Full-bleed Painted Kashi Ghat Panorama */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-kashi-ghat.webp"
          alt="Hand-painted twilight panorama of Varanasi stone ghats and floating diyas on the Ganga"
          fill
          priority
          className="object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061A20]/94 via-[#071E24]/72 to-[#071E24]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061A20] via-transparent to-[#061A20]/55" />
      </div>

      {/* Asymmetric Editorial Spread */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-14 flex-1 flex items-center py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
          {/* Left 7 Columns: Monumental Asymmetric Typography */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.32em] text-[#F0CA86]">
              <span className="font-devanagari text-sm tracking-[0.16em]">
                शुभ विवाह आमंत्रण
              </span>
              <span className="w-8 h-px bg-[#D4A359]/70" />
              <span>{COUPLE_DETAILS.datesDisplay}</span>
            </div>

            <div className="relative">
              <h1 className="font-bodoni text-[3.5rem] sm:text-[5.5rem] lg:text-[6.8rem] xl:text-[7.5rem] leading-[0.88] tracking-[-0.02em] text-[#FAF0E1]">
                <span className="block">{COUPLE_DETAILS.bride}</span>
                <span className="flex items-baseline gap-4 sm:gap-6 mt-1 sm:mt-2">
                  <span className="font-instrument italic font-normal text-[#F0CA86] text-[4rem] sm:text-[6rem] lg:text-[7rem] leading-none">
                    &amp;
                  </span>
                  <span>{COUPLE_DETAILS.groom}</span>
                </span>
              </h1>
            </div>

            <p className="font-instrument italic text-xl sm:text-2xl lg:text-[1.7rem] text-[#EADBC8] max-w-xl leading-snug">
              Beneath the Chunar sandstone arches of Darbhanga Ghat, two families gather by the sacred Ganga for three days of turmeric, classical ragas, and seven Vedic vows.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs uppercase tracking-[0.24em]">
              <a
                href="#panchang"
                className="inline-flex items-center gap-2.5 bg-[#9E221B] text-[#FAF0E1] px-7 py-3.5 rounded-full border border-[#F0CA86]/50 hover:bg-[#B82921] transition shadow-lg"
              >
                Explore Panchang
                <ArrowDownRight className="w-4 h-4 text-[#F0CA86]" />
              </a>
              <a
                href="#rsvp"
                className="inline-flex items-center gap-2 text-[#F0CA86] border-b border-[#D4A359]/60 pb-1 hover:text-[#FFF8EC] hover:border-[#FFF8EC] transition"
              >
                Send Ashirwad &amp; RSVP
              </a>
            </div>
          </div>

          {/* Right 5 Columns: Overlapping Carved Jharokha Vignette (Cardless architectural cut) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-64 sm:w-80 lg:w-[22rem]">
              <span className="hidden sm:block absolute -left-9 top-16 -rotate-90 origin-left font-devanagari text-xs tracking-[0.28em] text-[#F0CA86]/80">
                काशी · दरभंगा घाट
              </span>
              <div className="relative aspect-[3/4] jharokha-arch overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.65)] ring-1 ring-[#D4A359]/55">
                <Image
                  src="/images/jharokha-garlands.webp"
                  alt="Carved sandstone jharokha draped with marigold and jasmine garlands"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071E24]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 inset-x-5 text-center">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#F0CA86]">
                    BrijRama Palace
                  </p>
                  <p className="font-instrument italic text-xl text-[#FAF0E1]">
                    Varanasi · Ganga Ghat
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sandstone Plinth Horizon Countdown (Zero Boxes — Monumental Typographic Bar) */}
      <div className="relative z-10 w-full bg-[#F5EAD8] text-[#1D1410] border-t border-[#D4A359]/60">
        <div className="zari-loom-trim w-full" />
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-6 sm:py-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#9E221B] font-semibold">
              Shubh Godhuli Muhurat
            </p>
            <p className="font-instrument italic text-xl sm:text-2xl text-[#1D1410]">
              {COUPLE_DETAILS.muhurthamDisplay}
            </p>
          </div>

          <div
            aria-label="Countdown to Godhuli Muhurat"
            className="flex items-baseline gap-5 sm:gap-9 tabular-nums"
          >
            {[
              { label: "Days", value: countdown?.days ?? 0 },
              { label: "Hours", value: countdown?.hours ?? 0 },
              { label: "Mins", value: countdown?.minutes ?? 0 },
              { label: "Secs", value: countdown?.seconds ?? 0 },
            ].map((item, idx) => (
              <React.Fragment key={item.label}>
                <div className="flex items-baseline gap-2">
                  <span className="font-bodoni text-3xl sm:text-4xl lg:text-[2.75rem] leading-none text-[#0B2E36]">
                    {String(item.value).padStart(2, "0")}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#5A463A]">
                    {item.label}
                  </span>
                </div>
                {idx < 3 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block w-1.5 h-1.5 rotate-45 bg-[#D4A359]"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
