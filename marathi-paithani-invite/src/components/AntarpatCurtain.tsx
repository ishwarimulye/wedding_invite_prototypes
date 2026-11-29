"use client";

import React, { useState } from "react";
import { MARATHI_INVITE } from "@/data/marathiWeddingData";

export default function AntarpatCurtain({
  guestName,
  isParted,
  onPart,
}: {
  guestName: string;
  isParted: boolean;
  onPart: () => void;
}) {
  const [parting, setParting] = useState(false);

  if (isParted) return null;

  const handlePart = () => {
    if (parting) return;
    setParting(true);
    window.setTimeout(onPart, 900);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden ${
        parting ? "pointer-events-none" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Antarpat Ceremony Curtain"
    >
      {/* Left & Right Woven Saffron-Mango Silk Antarpat Panels */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-kesari-sun bg-zari-weave border-r-2 border-zari-amber/70 transition-transform duration-900 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          parting ? "-translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="h-full w-4 sm:w-8 bg-paithani-rani border-r border-zari-amber/80" />
      </div>

      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-kesari-sun bg-zari-weave border-l-2 border-zari-amber/70 transition-transform duration-900 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          parting ? "translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="ml-auto h-full w-4 sm:w-8 bg-paithani-rani border-l border-zari-amber/80" />
      </div>

      {/* Central Woven Silk Antarpat Banner */}
      <div
        className={`relative z-10 mx-5 w-full max-w-2xl transition-all duration-700 ${
          parting ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <div className="rounded-[40px] border-2 border-zari-amber/80 bg-honey-ivory/95 px-6 py-9 sm:px-12 sm:py-12 text-center shadow-[0_30px_90px_rgba(92,11,43,0.22)]">
          {/* Top Sacred Silk Swastik Emblem */}
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-zari-amber/70 bg-mango-mist">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 4 V24 M4 14 H24 M14 4 H21 M24 14 V21 M14 24 H7 M4 14 V7"
                stroke="#981D4D"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9" cy="9" r="1.4" fill="#D95D24" />
              <circle cx="19" cy="9" r="1.4" fill="#D95D24" />
              <circle cx="9" cy="19" r="1.4" fill="#D95D24" />
              <circle cx="19" cy="19" r="1.4" fill="#D95D24" />
            </svg>
          </div>

          <p className="mt-4 font-marathi text-sm font-medium text-tangerine tracking-wide">
            {MARATHI_INVITE.invocation} · {MARATHI_INVITE.shubhmangal}
          </p>

          <p className="mt-2 text-xs uppercase tracking-[0.26em] text-tamarind-muted">
            Sasneh Nimantran · Dear {guestName}
          </p>

          {/* Horizontal Sculptural Couple Lockup with Clear Parentage */}
          <div className="mt-6 grid gap-5 sm:grid-cols-11 items-center border-y border-zari-amber/35 py-6">
            <div className="sm:col-span-5">
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-rani-magenta">
                {MARATHI_INVITE.brideFirst}
              </h1>
              <p className="mt-1.5 text-xs leading-snug text-peacock-teal font-medium">
                {MARATHI_INVITE.brideParents}
              </p>
            </div>

            <div className="sm:col-span-1 flex justify-center">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-mango-mist font-serif italic text-xl text-tangerine border border-zari-amber/50">
                &amp;
              </span>
            </div>

            <div className="sm:col-span-5">
              <p className="font-serif text-4xl sm:text-5xl font-semibold text-rani-magenta">
                {MARATHI_INVITE.groomFirst}
              </p>
              <p className="mt-1.5 text-xs leading-snug text-peacock-teal font-medium">
                {MARATHI_INVITE.groomParents}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs uppercase tracking-[0.22em] text-tamarind-muted font-medium">
            {MARATHI_INVITE.dates} · {MARATHI_INVITE.city}
          </p>

          <button
            type="button"
            onClick={handlePart}
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-paithani-rani px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-honey-ivory shadow-[0_14px_34px_rgba(152,29,77,0.32)] transition hover:scale-[1.03]"
          >
            <span className="font-marathi text-sm font-normal normal-case tracking-normal text-halad-gold">
              अंतरपाट
            </span>
            Part the Silk Curtain
          </button>
        </div>
      </div>
    </div>
  );
}
