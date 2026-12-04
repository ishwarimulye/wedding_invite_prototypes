"use client";

import React, { useState } from "react";
import { COUPLE_DETAILS } from "@/data/kashiData";
import { ChunarArchDivider, CoupleJharokhaArtwork } from "./KashiArtworks";

export default function CoupleEditorialSection() {
  const [activeFamily, setActiveFamily] = useState<"upadhyay" | "mishra">("upadhyay");

  return (
    <section
      id="couple"
      className="relative kagzi-grain bg-[#F5EAD8] text-[#1D1410] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Editorial Chapter Header */}
        <div className="reveal-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[#C9A87C]/50">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[#9E221B] font-semibold mb-2">
              Chapter II · वर एवं वधू परिचय
            </p>
            <h2 className="font-bodoni text-4xl sm:text-6xl lg:text-[4.2rem] leading-[0.95] text-[#0B2E36]">
              Two Families,{" "}
              <span className="font-instrument italic font-normal text-[#9E221B]">
                One Sacred Shore
              </span>
            </h2>
          </div>
          <p className="font-devanagari text-base sm:text-lg text-[#5A463A] max-w-sm">
            {COUPLE_DETAILS.sanskritBlessing}
          </p>
        </div>

        {/* Asymmetric 12-Col Editorial Composition (Zero Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center pt-12 sm:pt-16">
          {/* Left 5 Cols: Custom Painted Jharokha Couple Illustration */}
          <div className="reveal-up lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="aspect-[460/600] w-full overflow-hidden shadow-[0_24px_60px_rgba(29,20,16,0.18)]">
                <CoupleJharokhaArtwork className="w-full h-full" />
              </div>
              <p className="mt-4 text-center text-[11px] uppercase tracking-[0.26em] text-[#5A463A]">
                {COUPLE_DETAILS.nakshatra}
              </p>
            </div>
          </div>

          {/* Right 7 Cols: Open Editorial Columns & Family Note Switcher */}
          <div className="reveal-up lg:col-span-7 space-y-10">
            <blockquote className="font-instrument italic text-2xl sm:text-4xl leading-snug text-[#0B2E36]">
              “With the blessings of Kashi Vishwanath and our beloved elders, we joyfully invite you to witness the sacred union of our children.”
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-2">
              {/* Bride Open Column */}
              <div className="border-t-2 border-[#9E221B] pt-5 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#9E221B] font-semibold">
                  The Bride · वधू
                </p>
                <h3 className="font-bodoni text-3xl sm:text-4xl text-[#1D1410]">
                  {COUPLE_DETAILS.brideFull}
                </h3>
                <p className="text-xs uppercase tracking-[0.16em] text-[#5A463A]">
                  {COUPLE_DETAILS.brideParents}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#46362C]">
                  {COUPLE_DETAILS.brideNote}
                </p>
              </div>

              {/* Groom Open Column */}
              <div className="border-t-2 border-[#0B2E36] pt-5 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#0B2E36] font-semibold">
                  The Groom · वर
                </p>
                <h3 className="font-bodoni text-3xl sm:text-4xl text-[#1D1410]">
                  {COUPLE_DETAILS.groomFull}
                </h3>
                <p className="text-xs uppercase tracking-[0.16em] text-[#5A463A]">
                  {COUPLE_DETAILS.groomParents}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#46362C]">
                  {COUPLE_DETAILS.groomNote}
                </p>
              </div>
            </div>

            {/* Interactive Family Welcome Note Toggle (Borderless inline typography) */}
            <div className="pt-4 border-t border-[#C9A87C]/50">
              <div className="flex flex-wrap items-center gap-6 mb-4">
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#5A463A]">
                  Host Invitation Note:
                </span>
                <button
                  type="button"
                  onClick={() => setActiveFamily("upadhyay")}
                  className={`text-xs uppercase tracking-[0.2em] pb-1 border-b-2 transition cursor-pointer ${
                    activeFamily === "upadhyay"
                      ? "border-[#9E221B] text-[#9E221B] font-semibold"
                      : "border-transparent text-[#5A463A] hover:text-[#1D1410]"
                  }`}
                >
                  Upadhyay Parivar · Varanasi
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFamily("mishra")}
                  className={`text-xs uppercase tracking-[0.2em] pb-1 border-b-2 transition cursor-pointer ${
                    activeFamily === "mishra"
                      ? "border-[#0B2E36] text-[#0B2E36] font-semibold"
                      : "border-transparent text-[#5A463A] hover:text-[#1D1410]"
                  }`}
                >
                  Mishra Parivar · Lucknow
                </button>
              </div>

              <p className="font-instrument italic text-xl sm:text-2xl text-[#3A2B22] leading-relaxed">
                {activeFamily === "upadhyay"
                  ? "“Our home in Kabir Chaura has waited years to welcome your laughter to the ghats. Come barefoot onto warm sandstone, share thandai in brass cups, and bless Nandini as she steps into her next chapter.” — Vasundhara & Raghavendra"
                  : "“When Agastya first brought us to Assi Ghat at sunrise, we understood why his heart had found its anchor here. We cannot wait to row across the Ganga together with music, conch shells, and joy.” — Sunita & Suryaprakash"}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <ChunarArchDivider color="#9E221B" />
        </div>
      </div>
    </section>
  );
}
