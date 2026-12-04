"use client";

import React, { useState } from "react";
import Image from "next/image";
import { COUPLE_DETAILS } from "@/data/kashiData";
import { DeepamVesselSvg, KashiMonogramCrest } from "./KashiArtworks";

interface DeepamOpeningOverlayProps {
  opened: boolean;
  onOpen: () => void;
}

export default function DeepamOpeningOverlay({
  opened,
  onOpen,
}: DeepamOpeningOverlayProps) {
  const [launching, setLaunching] = useState(false);

  function handleLaunchDeepam() {
    if (launching || opened) return;
    setLaunching(true);
    setTimeout(() => {
      onOpen();
    }, 950);
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#061A20] text-[#FAF0E1] transition-all duration-1000 ${
        opened
          ? "pointer-events-none opacity-0 scale-105"
          : "opacity-100 scale-100"
      }`}
      aria-hidden={opened}
    >
      {/* Dimly lit twilight Kashi backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-kashi-ghat.webp"
          alt="Twilight Kashi Ganga Ghats"
          fill
          priority
          className={`object-cover transition-all duration-1000 ${
            launching ? "opacity-45 scale-105" : "opacity-25 scale-100"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061A20]/90 via-[#071E24]/78 to-[#041216]/95" />
      </div>

      {/* Banarasi Zari Border Top */}
      <div className="relative z-10 w-full">
        <div className="zari-loom-trim w-full" />
        <div className="pt-6 text-center px-4">
          <p className="font-devanagari text-sm sm:text-base tracking-[0.22em] text-[#F0CA86]">
            ॐ श्री गणेशाय नमः · काशी शुभ विवाह पत्रिका
          </p>
        </div>
      </div>

      {/* Centerpiece Invitation Crest & Couple */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl mx-auto">
        <KashiMonogramCrest light className="w-16 h-16 sm:w-20 sm:h-20 mb-5" />

        <p className="text-[11px] sm:text-xs uppercase tracking-[0.38em] text-[#D4A359] mb-4">
          {COUPLE_DETAILS.datesDisplay} · {COUPLE_DETAILS.venueCity}
        </p>

        <h1 className="font-bodoni text-5xl sm:text-7xl md:text-[5.25rem] leading-[0.95] tracking-tight text-[#FAF0E1]">
          {COUPLE_DETAILS.bride}
          <span className="block sm:inline font-instrument italic font-normal text-[#F0CA86] text-4xl sm:text-6xl mx-3">
            &amp;
          </span>
          {COUPLE_DETAILS.groom}
        </h1>

        <p className="font-instrument italic text-xl sm:text-2xl text-[#E5D5BE] mt-5 max-w-md leading-relaxed">
          “Offer a floating deepam onto the twilight Ganga to unroll our sacred wedding scroll.”
        </p>
      </div>

      {/* Interactive Deepam River Launch */}
      <div className="relative z-10 w-full pb-10 sm:pb-14 pt-4 flex flex-col items-center">
        {/* Shimmering Ganga Water Horizon */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#031217] via-[#0B2E36]/45 to-transparent" />
        <div className="pointer-events-none absolute inset-x-8 bottom-12 h-px bg-gradient-to-r from-transparent via-[#F0CA86]/45 to-transparent animate-river-shimmer" />

        <button
          type="button"
          onClick={handleLaunchDeepam}
          className="group relative flex flex-col items-center focus:outline-none cursor-pointer"
          aria-label="Offer Deepam and open wedding invitation"
        >
          <div
            className={`transition-all duration-1000 ease-out ${
              launching
                ? "translate-y-16 scale-75 opacity-0"
                : "animate-float-diya group-hover:scale-105"
            }`}
          >
            <DeepamVesselSvg lit className="w-28 h-28 sm:w-32 sm:h-32" />
          </div>

          <span
            className={`mt-2 inline-flex items-center gap-3 px-7 py-3 rounded-full border border-[#D4A359]/60 bg-[#0B2E36]/80 backdrop-blur-sm text-xs sm:text-sm uppercase tracking-[0.26em] text-[#F7E8CF] transition-all duration-300 group-hover:bg-[#9E221B] group-hover:border-[#F0CA86] group-hover:shadow-[0_0_32px_rgba(240,202,134,0.35)] ${
              launching ? "opacity-0 translate-y-2" : "opacity-100"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F0CA86] animate-pulse" />
            {launching ? "Offering Deepam..." : "Offer Deepam & Enter"}
          </span>
        </button>
      </div>
    </div>
  );
}
