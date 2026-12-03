"use client";

import React, { useState } from "react";
import { ROYAL_COUPLE } from "@/data/rajwadaData";
import { RoyalPeacockCrest } from "./RoyalIllustrations";

interface Props {
  onEnter: () => void;
}

export default function PalaceDoorReveal({ onEnter }: Props) {
  const [phase, setPhase] = useState<"closed" | "opening" | "gone">("closed");

  function handleOpen() {
    if (phase !== "closed") return;
    setPhase("opening");
    setTimeout(() => {
      setPhase("gone");
      onEnter();
    }, 1250);
  }

  return (
    <div
      className={`palace-gate-overlay ${phase === "opening" ? "opening" : ""} ${
        phase === "gone" ? "opening gone" : ""
      }`}
      aria-label="Royal Palace Entrance"
      aria-hidden={phase === "gone"}
    >
      {/* Twin Carved Imperial Aubergine & Champagne Gold Palace Doors */}
      <div className="palace-door palace-door-left" />
      <div className="palace-door palace-door-right" />

      {/* Center Champagne Gold Medallion */}
      <div className="palace-crest w-full max-w-md px-6 text-center">
        <div className="relative inline-flex flex-col items-center">
          <button
            type="button"
            onClick={handleOpen}
            aria-label="Open the Palace Gates to enter invitation"
            className="crest-pulse relative w-60 h-60 sm:w-72 sm:h-72 rounded-full flex flex-col items-center justify-center p-6 cursor-pointer transition-transform hover:scale-[1.03] active:scale-[0.98]"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, #FAF4EA 0%, #F1E3CC 62%, #E2C692 100%)",
              boxShadow:
                "0 28px 70px rgba(0, 0, 0, 0.72), inset 0 0 0 2px #DFBD69, inset 0 0 0 10px #FAF4EA, inset 0 0 0 12px rgba(223, 189, 105, 0.5)",
            }}
          >
            <RoyalPeacockCrest className="w-24 h-12 mb-1" />
            <p className="font-devanagari text-xs sm:text-sm font-bold text-[#8F1D3A]">
              ॥ शुभ विवाह निमंत्रण ॥
            </p>
            <p className="font-display font-black text-3xl sm:text-4xl text-[#22101A] leading-tight mt-1">
              {ROYAL_COUPLE.bride}{" "}
              <span className="font-editorial italic text-[#8F1D3A] font-semibold">
                &amp;
              </span>{" "}
              {ROYAL_COUPLE.groom}
            </p>
            <p className="text-[10px] uppercase tracking-[0.28em] font-bold text-[#5E3042] mt-2">
              {ROYAL_COUPLE.weddingDates} · Jodhpur
            </p>
          </button>

          <button
            type="button"
            onClick={handleOpen}
            className="mt-8 rounded-full bg-gradient-to-r from-[#F6E4B4] via-[#DFBD69] to-[#B88B36] px-9 py-3.5 text-xs sm:text-sm font-black uppercase tracking-[0.24em] text-[#1A081B] shadow-[0_14px_34px_rgba(223,189,105,0.4)] hover:scale-[1.04] transition-transform cursor-pointer"
          >
            Enter the Palace Courtyard
          </button>
        </div>
      </div>
    </div>
  );
}
