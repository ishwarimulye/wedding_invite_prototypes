"use client";

import React, { useState } from "react";
import { MARATHI_INVITE } from "@/data/marathiWeddingData";
import {
  MundavalyaToran,
  PaithaniCrest,
  PaithaniZariCorner,
} from "./MarathiMotifs";

export default function WadaPatrikaCover({
  guestName,
  isOpen,
  onOpen,
}: {
  guestName: string;
  isOpen: boolean;
  onOpen: () => void;
}) {
  const [opening, setOpening] = useState(false);

  if (isOpen) return null;

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpen, 650);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-paithani-silk px-4 py-6 transition-all duration-700 ${
        opening
          ? "opacity-0 -translate-y-4 pointer-events-none"
          : "opacity-100 translate-y-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Marathi Lagna Patrika Invitation Cover"
    >
      <div className="relative w-full max-w-lg rounded-t-[170px] rounded-b-[34px] border-2 border-zari-gold/80 bg-halad-cream shadow-[0_28px_85px_rgba(44,24,16,0.22)] overflow-hidden">
        {/* Arched Hairline Zari Rule */}
        <div className="pointer-events-none absolute inset-3 rounded-t-[158px] rounded-b-[24px] border border-zari-gold/45 z-10" />

        <PaithaniZariCorner
          position="bottom-left"
          className="absolute bottom-3 left-3 w-14 h-14 z-10"
        />
        <PaithaniZariCorner
          position="bottom-right"
          className="absolute bottom-3 right-3 w-14 h-14 z-10"
        />

        {/* Paithani Emerald Canopy Header */}
        <div className="bg-paithani-emerald-card px-10 pt-10 pb-4 text-center border-b-2 border-zari-gold/75">
          <p className="font-devanagari text-xs sm:text-sm font-semibold tracking-wider text-kesari-mist">
            {MARATHI_INVITE.invocation}
          </p>
          <p className="mt-1 font-devanagari text-[11px] tracking-widest text-zari-gold">
            {MARATHI_INVITE.marathiBanner}
          </p>
          <div className="mt-2">
            <MundavalyaToran light />
          </div>
        </div>

        {/* Cover Body */}
        <div className="relative z-10 flex flex-col items-center px-7 pt-6 pb-10 sm:px-12 sm:pb-11 text-center">
          <PaithaniCrest monogram="S & A" />

          <p className="mt-4 font-script text-3xl text-kunkum">
            Dear {guestName},
          </p>

          <p className="mt-1.5 text-[11px] uppercase tracking-[0.26em] text-wada-muted">
            With blessings of elders &amp; family
          </p>

          <div className="mt-3 space-y-1.5">
            <div>
              <h1 className="font-display text-5xl font-semibold text-kunkum leading-tight">
                {MARATHI_INVITE.brideFirst}
              </h1>
              <p className="mt-0.5 text-xs sm:text-sm font-medium text-paithani-emerald">
                {MARATHI_INVITE.brideParents}
              </p>
            </div>

            <span className="block font-script text-4xl text-zari-shimmer font-normal">
              &amp;
            </span>

            <div>
              <p className="font-display text-5xl font-semibold text-kunkum leading-tight">
                {MARATHI_INVITE.groomFirst}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-medium text-paithani-emerald">
                {MARATHI_INVITE.groomParents}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs uppercase tracking-[0.22em] text-kesari font-semibold">
            {MARATHI_INVITE.dates} · {MARATHI_INVITE.city}
          </p>

          {/* Kunkum-Gold Patrika Seal CTA */}
          <button
            type="button"
            onClick={handleOpen}
            className="group mt-6 flex flex-col items-center gap-3 focus:outline-none"
          >
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-zari-gold bg-kunkum-velvet text-halad-cream shadow-[0_12px_30px_rgba(166,36,28,0.3)] transition duration-300 group-hover:scale-105 group-hover:shadow-[0_16px_38px_rgba(198,141,40,0.4)]">
              <span className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-zari-gold/80" />
              <span className="font-devanagari text-xs font-semibold leading-snug text-halad-cream">
                सस्नेह
                <span className="block font-sans text-[9px] uppercase tracking-[0.22em] text-zari-gold">
                  Open
                </span>
              </span>
            </span>
            <span className="rounded-full border border-zari-gold/70 bg-kesari-mist px-6 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-kunkum transition group-hover:bg-terracotta-blush">
              Tap Seal to Open Patrika
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
