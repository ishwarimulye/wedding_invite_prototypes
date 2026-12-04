import React from "react";
import { ArrowUp } from "lucide-react";
import { COUPLE_DETAILS } from "@/data/kashiData";
import { DeepamVesselSvg } from "./KashiArtworks";

export default function ClosingSection() {
  return (
    <footer className="relative bg-[#041317] text-[#FAF0E1] pt-20 pb-14 overflow-hidden border-t border-[#D4A359]/30">
      <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
        <div className="flex justify-center animate-float-diya">
          <DeepamVesselSvg lit className="w-20 h-20" />
        </div>

        <p className="font-devanagari text-2xl sm:text-3xl text-[#F0CA86]">
          सौभाग्यवती भव · शुभमस्तु
        </p>

        <h2 className="font-bodoni text-3xl sm:text-5xl text-[#FAF0E1]">
          {COUPLE_DETAILS.bride}{" "}
          <span className="font-instrument italic text-[#F0CA86]">&amp;</span>{" "}
          {COUPLE_DETAILS.groom}
        </h2>

        <p className="font-instrument italic text-xl text-[#D4E1E3] max-w-lg mx-auto">
          With love &amp; anticipation, the Upadhyay &amp; Mishra families await you by the sacred waters of Kashi.
        </p>

        <div className="pt-4">
          <a
            href="#hero"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4A359]/50 px-5 py-2.5 text-[11px] uppercase tracking-[0.24em] text-[#F0CA86] hover:bg-[#9E221B] hover:text-[#FAF0E1] transition"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Return to Ghat Horizon
          </a>
        </div>

        <p className="pt-6 text-[10px] uppercase tracking-[0.3em] text-[#6B8B92]">
          {COUPLE_DETAILS.datesDisplay} · {COUPLE_DETAILS.venueName} · {COUPLE_DETAILS.venueCity}
        </p>
      </div>
    </footer>
  );
}
