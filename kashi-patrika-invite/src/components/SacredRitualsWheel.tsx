"use client";

import React, { useState } from "react";
import Image from "next/image";
import { VEDIC_RITUALS } from "@/data/kashiData";

export default function SacredRitualsWheel() {
  const [activeStep, setActiveStep] = useState(0);
  const current = VEDIC_RITUALS[activeStep];

  return (
    <section
      id="rituals"
      className="relative bg-[#0A261F] text-[#F6F0E4] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left 5 Cols: Authentic Close-Up Photography of Mauli Ritual */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#061813]">
              <Image
                src="/images/ritual-mauli-hands.webp"
                alt="Bride tying the sacred crimson mauli thread onto the groom's wrist over antique gold silk"
                fill
                className="object-cover"
              />
            </div>
            <p className="font-serif-editorial italic text-lg text-[#C9D8D1]">
              Kautuka Bandhanam — tying the sacred crimson thread before the Vedic fire.
            </p>
          </div>

          {/* Right 7 Cols: Quiet Architectural 7-Vow Chronicle */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.34em] text-[#E5CA8E]">
                Sacred Traditions · वैदिक संस्कार
              </p>
              <h2 className="font-royal text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">
                Seven Steps{" "}
                <span className="font-serif-editorial italic font-normal text-[#E5CA8E]">
                  Before the Fire
                </span>
              </h2>
            </div>

            {/* Minimal Numbered Vow Selector */}
            <div className="flex flex-wrap gap-3 border-b border-[#C59B4E]/20 pb-5">
              {VEDIC_RITUALS.map((r, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={r.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] transition cursor-pointer ${
                      isActive
                        ? "bg-[#E5CA8E] text-[#0A261F] font-semibold"
                        : "border border-[#C59B4E]/30 text-[#D4E2DC] hover:border-[#E5CA8E]"
                    }`}
                  >
                    0{r.step} · {r.title}
                  </button>
                );
              })}
            </div>

            {/* Active Vow Mantra & Meaning */}
            <div className="space-y-5 pt-2">
              <p className="font-devanagari text-2xl sm:text-3xl text-[#E5CA8E]">
                {current.sanskrit}
              </p>

              <h3 className="font-royal text-3xl sm:text-4xl text-[#F6F0E4]">
                {current.title}
              </h3>

              <blockquote className="border-l border-[#C59B4E] pl-6 py-1 space-y-2">
                <p className="font-devanagari text-xl sm:text-2xl text-[#F6F0E4]">
                  “{current.mantra}”
                </p>
                <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#E5CA8E]">
                  {current.translation}
                </p>
              </blockquote>

              <p className="text-base leading-relaxed text-[#D0DED8] max-w-2xl">
                {current.meaning}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
