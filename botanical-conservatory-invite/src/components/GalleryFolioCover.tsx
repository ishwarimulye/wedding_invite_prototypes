"use client";

import React, { useState } from "react";
import { ART_WEDDING_INFO } from "@/data/indianArtWeddingData";
import { KalamkariPanel } from "./KalamkariMotifs";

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
      aria-label="Kalamkari Royal Indigo Wedding Invitation"
    >
      <div className="w-full max-w-xl">
        <KalamkariPanel darkIndigo>
          <div className="text-center space-y-4 py-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-ochre">
              {ART_WEDDING_INFO.invocation}
            </p>

            <p className="font-gallery text-2xl italic text-khadi/90">
              Dear {guestName}, you are invited to the wedding of
            </p>

            <div className="border-y border-ochre/40 py-5 space-y-3">
              <div>
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-wider text-ochre uppercase">
                  {ART_WEDDING_INFO.brideFirst}
                </h1>
                <p className="mt-1 text-xs text-khadi/85">
                  {ART_WEDDING_INFO.brideParents} ·{" "}
                  <span className="italic">{ART_WEDDING_INFO.brideCity}</span>
                </p>
              </div>

              <p className="font-gallery text-3xl italic text-ochre">with</p>

              <div>
                <p className="font-display text-4xl sm:text-5xl font-bold tracking-wider text-ochre uppercase">
                  {ART_WEDDING_INFO.groomFirst}
                </p>
                <p className="mt-1 text-xs text-khadi/85">
                  {ART_WEDDING_INFO.groomParents} ·{" "}
                  <span className="italic">{ART_WEDDING_INFO.groomCity}</span>
                </p>
              </div>
            </div>

            <p className="font-gallery text-lg italic text-ochre">
              {ART_WEDDING_INFO.dates} · {ART_WEDDING_INFO.venue},{" "}
              {ART_WEDDING_INFO.city}
            </p>

            <button
              type="button"
              onClick={handleOpen}
              className="mt-2 inline-flex items-center gap-3 rounded-full border border-ochre bg-vermilion px-9 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-khadi shadow-md transition hover:bg-ochre hover:text-cobalt"
            >
              Open Kalamkari Invitation
            </button>
          </div>
        </KalamkariPanel>
      </div>
    </div>
  );
}
