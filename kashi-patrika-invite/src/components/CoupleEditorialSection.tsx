"use client";

import React, { useState } from "react";
import Image from "next/image";
import { COUPLE_DETAILS } from "@/data/kashiData";

export default function CoupleEditorialSection() {
  const [familySide, setFamilySide] = useState<"upadhyay" | "mishra">("upadhyay");

  return (
    <section
      id="couple"
      className="relative bg-[#07090F] text-[#F6F0E4] overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[84vh]">
        {/* Left 6 Cols: Full-Bleed Painted Sandstone Jharokha Balcony (No people images) */}
        <div className="lg:col-span-6 relative min-h-[460px] sm:min-h-[600px] lg:min-h-full overflow-hidden">
          <Image
            src="/images/jharokha-garlands.webp"
            alt="Carved Chunar sandstone palace balcony draped in mogra jasmine and marigold garlands overlooking the river"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="hidden lg:block absolute inset-y-0 right-0 w-36 bg-gradient-to-l from-[#07090F] to-transparent" />
          <div className="lg:hidden absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090F] to-transparent" />
        </div>

        {/* Right 6 Cols: Storybook Introduction of the Two Protagonists */}
        <div className="lg:col-span-6 flex flex-col justify-center px-7 sm:px-14 lg:px-16 xl:px-20 py-16 sm:py-24 space-y-10">
          <div className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.36em] text-[#C59B4E]">
              Chapter II · The Two Souls
            </p>
            <h2 className="font-royal text-3xl sm:text-5xl leading-tight text-[#F6F0E4]">
              A Stone Architect{" "}
              <span className="font-serif-editorial italic font-normal text-[#E5CA8E]">
                &amp; a Keeper of Ragas
              </span>
            </h2>
            <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#D8CEBE] leading-relaxed">
              “{COUPLE_DETAILS.sanskritBlessing}”
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-[#C59B4E]/20">
            <div className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C59B4E]">
                {COUPLE_DETAILS.brideRole}
              </p>
              <h3 className="font-royal text-2xl sm:text-3xl text-[#F6F0E4]">
                {COUPLE_DETAILS.brideFull}
              </h3>
              <p className="text-xs leading-relaxed text-[#A89E8E]">
                {COUPLE_DETAILS.brideParents}
              </p>
              <p className="text-sm leading-relaxed text-[#D8CEBE] pt-1">
                {COUPLE_DETAILS.brideNote}
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C59B4E]">
                {COUPLE_DETAILS.groomRole}
              </p>
              <h3 className="font-royal text-2xl sm:text-3xl text-[#F6F0E4]">
                {COUPLE_DETAILS.groomFull}
              </h3>
              <p className="text-xs leading-relaxed text-[#A89E8E]">
                {COUPLE_DETAILS.groomParents}
              </p>
              <p className="text-sm leading-relaxed text-[#D8CEBE] pt-1">
                {COUPLE_DETAILS.groomNote}
              </p>
            </div>
          </div>

          {/* Family Letters Toggle */}
          <div className="pt-6 border-t border-[#C59B4E]/20 space-y-4">
            <div className="flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-[0.26em]">
              <button
                type="button"
                onClick={() => setFamilySide("upadhyay")}
                className={`pb-1 border-b transition cursor-pointer ${
                  familySide === "upadhyay"
                    ? "border-[#E5CA8E] text-[#E5CA8E]"
                    : "border-transparent text-[#8F8577] hover:text-[#D8CEBE]"
                }`}
              >
                Letter from Kabir Chaura
              </button>
              <button
                type="button"
                onClick={() => setFamilySide("mishra")}
                className={`pb-1 border-b transition cursor-pointer ${
                  familySide === "mishra"
                    ? "border-[#E5CA8E] text-[#E5CA8E]"
                    : "border-transparent text-[#8F8577] hover:text-[#D8CEBE]"
                }`}
              >
                Letter from Lucknow
              </button>
            </div>

            <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#E8DFD1] leading-relaxed">
              {familySide === "upadhyay"
                ? "“Our courtyard in Kabir Chaura has waited years to welcome your laughter to the ghats. Come walk barefoot across warm Chunar stone and bless Nandini as her next chapter opens.” — Vasundhara & Raghavendra"
                : "“From the morning Agastya first played us a sunrise recording beside Assi Ghat, we knew his heart had found its home. We await you beside the river with music and joy.” — Sunita & Suryaprakash"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
