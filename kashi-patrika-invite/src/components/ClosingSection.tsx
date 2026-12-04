import React from "react";
import { ArrowUp } from "lucide-react";
import { COUPLE_DETAILS } from "@/data/kashiData";
import { RoyalMonogramCrest } from "./KashiArtworks";

export default function ClosingSection() {
  return (
    <footer className="relative bg-[#060910] text-[#F6F0E4] py-20 sm:py-24 border-t border-[#C59B4E]/20">
      <div className="max-w-3xl mx-auto px-6 text-center space-y-6">
        <div className="flex justify-center">
          <RoyalMonogramCrest className="w-16 h-16" />
        </div>

        <p className="font-devanagari text-2xl sm:text-3xl text-[#E5CA8E]">
          सौभाग्यवती भव · शुभमस्तु
        </p>

        <h2 className="font-royal text-3xl sm:text-5xl tracking-[0.06em] text-[#F6F0E4]">
          {COUPLE_DETAILS.bride}{" "}
          <span className="font-serif-editorial italic font-normal text-[#E5CA8E]">
            &amp;
          </span>{" "}
          {COUPLE_DETAILS.groom}
        </h2>

        <p className="font-serif-editorial italic text-xl text-[#CFC4B2] max-w-lg mx-auto">
          “And so, beneath the twilight stars of Kashi, their next chapter begins—with you beside them.”
        </p>

        <div className="pt-4">
          <a
            href="#hero"
            className="inline-flex items-center gap-2 rounded-full border border-[#C59B4E]/45 px-6 py-2.5 text-[10px] uppercase tracking-[0.26em] text-[#E5CA8E] hover:bg-[#3E0B16] hover:text-[#F6F0E4] transition"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Return to Prologue
          </a>
        </div>

        <p className="pt-6 text-[10px] uppercase tracking-[0.3em] text-[#7D7468]">
          {COUPLE_DETAILS.datesDisplay} · {COUPLE_DETAILS.venueName} · {COUPLE_DETAILS.venueCity}
        </p>
      </div>
    </footer>
  );
}
