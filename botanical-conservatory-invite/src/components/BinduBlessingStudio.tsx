"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { SACRED_PIGMENTS } from "@/data/indianArtWeddingData";

export default function BinduBlessingStudio() {
  const [selectedPigment, setSelectedPigment] = useState(SACRED_PIGMENTS[0]);
  const [rings, setRings] = useState<string[]>(["#C93A2B", "#DDA027"]);

  const handleAddRing = () => {
    if (rings.length >= 6) return;
    setRings((prev) => [...prev, selectedPigment.hex]);
  };

  const handleReset = () => {
    setRings(["#C93A2B", "#DDA027"]);
  };

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      {/* Left: Dynamic Generative Concentric Bindu Art Piece */}
      <div className="lg:col-span-6 flex justify-center">
        <svg
          viewBox="0 0 320 320"
          className="w-72 h-72 sm:w-80 sm:h-80 select-none"
          role="img"
          aria-label="Interactive Contemporary Bindu Mandala Painting"
        >
          <rect
            x="8"
            y="8"
            width="304"
            height="304"
            rx="16"
            fill="#EFE3CE"
            fillOpacity="0.45"
            stroke="#1C1917"
            strokeOpacity="0.18"
          />

          {/* Square Temple Chakra Lines */}
          <rect
            x="40"
            y="40"
            width="240"
            height="240"
            fill="none"
            stroke="#1C1917"
            strokeOpacity="0.2"
            strokeDasharray="4 4"
          />
          <polygon
            points="160,36 284,244 36,244"
            fill="none"
            stroke="#1E3F91"
            strokeOpacity="0.25"
            strokeWidth="1.2"
          />

          {/* Painted Concentric Pigment Rings added by Guest */}
          {rings.map((hex, i) => {
            const radius = 112 - i * 16;
            return (
              <g key={`${hex}-${i}`}>
                <circle
                  cx="160"
                  cy="160"
                  r={radius}
                  fill={hex}
                  fillOpacity="0.18"
                  stroke={hex}
                  strokeWidth="6"
                />
                {i % 2 === 1 && (
                  <circle
                    cx="160"
                    cy="160"
                    r={radius - 6}
                    fill="none"
                    stroke="#F7EFE1"
                    strokeWidth="1.5"
                    strokeDasharray="2 6"
                  />
                )}
              </g>
            );
          })}

          {/* Innermost Eternal Black & Gold Bindu Core */}
          <circle cx="160" cy="160" r="16" fill="#1C1917" />
          <circle cx="160" cy="160" r="6" fill="#DDA027" />
        </svg>
      </div>

      {/* Right: Pigment Mixing Studio Controls */}
      <div className="lg:col-span-6 space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt">
            INTERACTIVE STUDIO · BINDU MANDALA
          </p>
          <h3 className="mt-2 font-gallery text-3xl sm:text-4xl font-bold text-ink">
            Paint a Blessing Ring for Tara &amp; Neel
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ash">
            In Contemporary Indian Art, concentric circles represent two lives
            expanding into one shared universe. Choose a mineral pigment and add
            your stroke to the wedding mandala.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {SACRED_PIGMENTS.map((p) => {
            const active = p.id === selectedPigment.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPigment(p)}
                className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                  active
                    ? "border-ink bg-khadi-warm font-semibold"
                    : "border-ink/15 hover:border-ink/50"
                }`}
              >
                <span
                  className="h-5 w-5 rounded-full shrink-0 border border-ink/20"
                  style={{ backgroundColor: p.hex }}
                />
                <div className="min-w-0">
                  <p className="text-xs text-ink truncate">{p.name}</p>
                  <p className="text-[10px] text-ash truncate">{p.meaning}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={handleAddRing}
            disabled={rings.length >= 6}
            className="rounded-full bg-cobalt px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-khadi transition hover:bg-vermilion disabled:opacity-50"
          >
            {rings.length >= 6
              ? "Mandala Complete ✓"
              : `Paint ${selectedPigment.name}`}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/25 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ink hover:border-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Canvas
          </button>
        </div>
      </div>
    </div>
  );
}
