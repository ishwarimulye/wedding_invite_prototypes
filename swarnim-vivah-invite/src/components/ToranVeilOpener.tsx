"use client";

import React, { useState } from "react";
import { VIVAH_COUPLE } from "@/data/vivahData";
import {
  BrassGhantiBell,
  GaneshaKalashCrest,
  ToranBandanwar,
} from "./VivahIllustrations";

interface Props {
  onOpen: () => void;
}

export default function ToranVeilOpener({ onOpen }: Props) {
  const [parting, setParting] = useState(false);
  const [gone, setGone] = useState(false);

  if (gone) return null;

  function playGhantiChime() {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const freqs = [523.25, 659.25, 783.99, 1046.5];
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + i * 0.09);
        g.gain.setValueAtTime(0.001, now + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.11, now + i * 0.09 + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.09 + 1.4);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + i * 0.09);
        osc.stop(now + i * 0.09 + 1.45);
      });
    } catch {
      // Ignore audio restrictions
    }
  }

  function handleUnveil() {
    if (parting) return;
    playGhantiChime();
    setParting(true);
    setTimeout(() => {
      onOpen();
    }, 520);
    setTimeout(() => {
      setGone(true);
    }, 1250);
  }

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden transition-opacity duration-500 ${
        parting ? "pointer-events-none" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Royal Hindu Wedding Invitation Veil"
    >
      {/* Left Silk Curtain */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 surface-sindoor-mandap border-r border-[#F7DC84]/40 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          parting ? "-translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#D49926]/30 to-transparent" />
      </div>

      {/* Right Silk Curtain */}
      <div
        className={`absolute inset-y-0 right-0 w-1/2 surface-sindoor-mandap border-l border-[#F7DC84]/40 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          parting ? "translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#D49926]/30 to-transparent" />
      </div>

      {/* Hanging Marigold & Mango-Leaf Toran Across Top */}
      <div
        className={`absolute inset-x-0 top-0 z-20 transition-all duration-700 ${
          parting ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <ToranBandanwar className="w-full h-20 sm:h-24" />
      </div>

      {/* Center Unboxed Invocation & Interactive Ghanti Bell */}
      <div
        className={`relative z-30 flex min-h-screen flex-col items-center justify-center px-6 text-center transition-all duration-700 ${
          parting ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <p className="font-hindi text-base sm:text-xl tracking-wide text-[#F7DC84] mb-3">
          {VIVAH_COUPLE.sanskritBlessing}
        </p>

        <GaneshaKalashCrest className="w-20 h-20 sm:w-24 sm:h-24 text-[#F7DC84] mb-4" />

        <span className="text-[11px] sm:text-xs uppercase tracking-[0.38em] text-[#FFF0B8]/80 mb-3">
          Shubh Vivah Patrika · Jaipur
        </span>

        <h1 className="font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tight text-swarnim-gold leading-none">
          {VIVAH_COUPLE.bride} &amp; {VIVAH_COUPLE.groom}
        </h1>

        <p className="font-hindi text-xl sm:text-2xl text-[#FFEAA3]/90 mt-3">
          {VIVAH_COUPLE.brideHindi} एवं {VIVAH_COUPLE.groomHindi}
        </p>

        <p className="mt-4 max-w-md text-sm sm:text-base text-[#FFF9EF]/85 font-editorial italic">
          {VIVAH_COUPLE.datesLabel} · {VIVAH_COUPLE.venueName}
        </p>

        <button
          type="button"
          onClick={handleUnveil}
          className="group mt-9 inline-flex flex-col items-center gap-3 focus:outline-none cursor-pointer"
        >
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#F7DC84]/80 bg-[#540616]/80 shadow-[0_0_40px_rgba(242,159,5,0.45)] transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
            <BrassGhantiBell className="w-12 h-12 transition-transform duration-300 group-hover:rotate-12" />
          </span>
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#FFF0B8] underline decoration-[#F7DC84]/50 underline-offset-8 group-hover:text-white">
            Tap the Temple Bell to Unveil
          </span>
        </button>
      </div>
    </div>
  );
}
