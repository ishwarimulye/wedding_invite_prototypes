"use client";

import React, { useState } from "react";
import { COUPLE_DETAILS } from "@/data/kashiData";
import { RoyalMonogramCrest } from "./KashiArtworks";

interface DeepamOpeningOverlayProps {
  opened: boolean;
  onOpen: () => void;
}

export default function DeepamOpeningOverlay({
  opened,
  onOpen,
}: DeepamOpeningOverlayProps) {
  const [parting, setParting] = useState(false);

  function handleEnter() {
    if (parting || opened) return;
    setParting(true);
    setTimeout(() => {
      onOpen();
    }, 850);
  }

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden transition-opacity duration-700 ${
        opened ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-hidden={opened}
    >
      {/* Left Velvet Gate Panel */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-[#080D16] border-r border-[#C59B4E]/20 transition-transform duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          parting ? "-translate-x-full" : "translate-x-0"
        }`}
      />
      {/* Right Velvet Gate Panel */}
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-[#080D16] border-l border-[#C59B4E]/20 transition-transform duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          parting ? "translate-x-full" : "translate-x-0"
        }`}
      />

      {/* Centered Romantic Storybook Prologue */}
      <div
        className={`relative z-10 h-full flex flex-col items-center justify-center text-center px-6 transition-all duration-700 ${
          parting ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <p className="font-devanagari text-sm sm:text-base tracking-[0.26em] text-[#C59B4E] mb-8">
          ॐ श्री गणेशाय नमः
        </p>

        <RoyalMonogramCrest className="w-20 h-20 sm:w-24 sm:h-24 mb-8" />

        <p className="text-[11px] uppercase tracking-[0.42em] text-[#C59B4E] mb-4">
          A Kashi Love Story · {COUPLE_DETAILS.datesDisplay}
        </p>

        <h1 className="font-royal text-4xl sm:text-6xl md:text-7xl tracking-[0.06em] text-[#F6F0E4]">
          {COUPLE_DETAILS.bride}
          <span className="font-serif-editorial italic font-normal text-[#E5CA8E] mx-3 sm:mx-5 text-4xl sm:text-6xl">
            &amp;
          </span>
          {COUPLE_DETAILS.groom}
        </h1>

        <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#D8CEBE] mt-5 max-w-lg leading-relaxed">
          “It began with monsoon rain at Assi Ghat, and now unfolds beside a thousand floating lamps.”
        </p>

        <button
          type="button"
          onClick={handleEnter}
          className="mt-12 inline-flex items-center gap-3 px-9 py-3.5 rounded-full border border-[#C59B4E]/70 text-xs uppercase tracking-[0.32em] text-[#F6F0E4] transition duration-300 hover:bg-[#3E0B16] hover:border-[#E5CA8E] cursor-pointer"
        >
          Open Their Story
        </button>
      </div>
    </div>
  );
}
