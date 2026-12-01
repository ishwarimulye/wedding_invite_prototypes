"use client";

import React, { useState } from "react";
import { ART_WEDDING_INFO } from "@/data/indianArtWeddingData";

export default function GalleryFolioCover({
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
      className={`fixed inset-0 z-50 flex items-center justify-center bg-khadi-continuous px-4 py-6 transition-all duration-700 ${
        opening
          ? "opacity-0 -translate-y-4 pointer-events-none"
          : "opacity-100 translate-y-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Contemporary Indian Art Wedding Monograph"
    >
      <div className="w-full max-w-2xl border-y-2 border-ink py-10 sm:py-14 px-4 sm:px-8 text-center">
        {/* Geometric Bindu & Triangle Concentric Motif */}
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          className="mx-auto"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="29" stroke="#1C1917" strokeWidth="1.2" />
          <polygon
            points="32,8 53,46 11,46"
            stroke="#1E3F91"
            strokeWidth="1.4"
            fill="none"
          />
          <circle cx="32" cy="33" r="10" fill="#C93A2B" />
          <circle cx="32" cy="33" r="4" fill="#DDA027" />
        </svg>

        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.28em] text-cobalt">
          {ART_WEDDING_INFO.invocation}
        </p>

        <p className="mt-2 font-editorial text-2xl sm:text-3xl italic text-vermilion">
          Inviting {guestName} to the Union of
        </p>

        <h1 className="mt-2 font-gallery text-5xl sm:text-7xl font-extrabold tracking-tight text-ink leading-none">
          {ART_WEDDING_INFO.brideFirst}{" "}
          <span className="font-editorial italic font-normal text-vermilion">
            &amp;
          </span>{" "}
          {ART_WEDDING_INFO.groomFirst}
        </h1>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 border-y border-ink/20 py-4 text-center">
          <div>
            <p className="font-gallery text-sm font-bold text-vermilion">
              {ART_WEDDING_INFO.brideFull}
            </p>
            <p className="mt-0.5 text-xs text-ink">
              {ART_WEDDING_INFO.brideParents}
            </p>
            <p className="text-[11px] italic text-ash">
              {ART_WEDDING_INFO.brideCity}
            </p>
          </div>
          <div className="border-t sm:border-t-0 sm:border-l border-ink/20 pt-3 sm:pt-0 sm:pl-4">
            <p className="font-gallery text-sm font-bold text-cobalt">
              {ART_WEDDING_INFO.groomFull}
            </p>
            <p className="mt-0.5 text-xs text-ink">
              {ART_WEDDING_INFO.groomParents}
            </p>
            <p className="text-[11px] italic text-ash">
              {ART_WEDDING_INFO.groomCity}
            </p>
          </div>
        </div>

        <p className="mt-5 text-xs uppercase tracking-[0.24em] text-ash font-semibold">
          {ART_WEDDING_INFO.dates} · {ART_WEDDING_INFO.city}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-vermilion px-9 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-khadi shadow-md transition hover:bg-cobalt"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-ochre" />
          Enter the Exhibition
        </button>
      </div>
    </div>
  );
}
