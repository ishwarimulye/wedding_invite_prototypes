"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ROYAL_WEDDING } from "@/data/royalWeddingData";

export default function RoyalEntrance() {
  const [opened, setOpened] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleOpen = () => {
    setOpened(true);
    window.setTimeout(() => setDismissed(true), 1050);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Royal Wedding Invitation Curtain"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-700 ${
        opened ? "pointer-events-none" : ""
      }`}
    >
      {/* Left Crimson Velvet Curtain Panel */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-gradient-to-br from-[#4d0914] via-[#32060d] to-[#1e0308] transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          opened ? "-translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="relative h-full w-full opacity-30">
          <Image
            src="/images/royal-wedding/crimson-gold-brocade.webp"
            alt=""
            fill
            priority
            className="object-cover mix-blend-luminosity"
          />
        </div>
        <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-gold/55 to-transparent" />
      </div>

      {/* Right Crimson Velvet Curtain Panel */}
      <div
        className={`absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-gradient-to-bl from-[#4d0914] via-[#32060d] to-[#1e0308] transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          opened ? "translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="relative h-full w-full opacity-30">
          <Image
            src="/images/royal-wedding/crimson-gold-brocade.webp"
            alt=""
            fill
            priority
            className="object-cover scale-x-[-1] mix-blend-luminosity"
          />
        </div>
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-gold/55 to-transparent" />
      </div>

      {/* Center Palace Seal & Entry Invitation */}
      <div
        className={`relative z-10 mx-4 flex max-w-md flex-col items-center text-center transition-all duration-700 ${
          opened ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <p className="text-[11px] uppercase tracking-[0.38em] text-gold-bright/90">
          {ROYAL_WEDDING.brand} · Shahi Patrika
        </p>

        {/* Cream Arch Monogram Vignette */}
        <div className="relative mt-6 h-44 w-48 overflow-hidden rounded-t-full rounded-b-2xl shadow-[0_30px_70px_rgba(0,0,0,0.65)]">
          <Image
            src="/images/royal-wedding/monogram-ivory-arch.webp"
            alt="Aarohi and Raghav royal monogram inside carved arch"
            fill
            priority
            className="object-cover"
          />
        </div>

        <h2 className="mt-7 font-display text-3xl sm:text-4xl text-ivory tracking-wide">
          {ROYAL_WEDDING.bride.firstName}{" "}
          <span className="font-editorial italic text-gold-bright">&amp;</span>{" "}
          {ROYAL_WEDDING.groom.firstName}
        </h2>

        <p className="mt-2 font-editorial text-lg italic text-ivory/80">
          {ROYAL_WEDDING.dateHeadline} · {ROYAL_WEDDING.city}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          className="mt-8 group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-gold/65 bg-ivory/10 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.28em] text-gold-bright backdrop-blur-md transition-all duration-300 hover:bg-gold hover:text-crimson-deep hover:shadow-[0_0_40px_rgba(230,198,122,0.45)]"
        >
          <span>Unveil the Invitation</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            &rarr;
          </span>
        </button>
      </div>
    </div>
  );
}
