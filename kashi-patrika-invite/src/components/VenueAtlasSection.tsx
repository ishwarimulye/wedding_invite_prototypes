"use client";

import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { COUPLE_DETAILS, VENUE_LOGISTICS } from "@/data/kashiData";

export default function VenueAtlasSection() {
  return (
    <section
      id="venue"
      className="relative bg-[#ECE3D3] text-[#1A1412] pt-24 sm:pt-32 pb-24 sm:pb-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="reveal-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#3E0B16] mb-3">
              The Royal Venue · काशी राजमहल
            </p>
            <h2 className="font-royal text-4xl sm:text-6xl leading-[1.02] text-[#1A1412]">
              BrijRama Palace,{" "}
              <span className="font-serif-editorial italic font-normal text-[#3E0B16]">
                Est. 1812
              </span>
            </h2>
          </div>

          <a
            href="https://maps.google.com/?q=BrijRama+Palace+Darbhanga+Ghat+Varanasi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#3E0B16] border-b border-[#3E0B16]/45 pb-1 hover:opacity-75 transition self-start md:self-auto"
          >
            View Palace Coordinates
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Full-Width Unframed Architectural Palace Elevation */}
      <div className="relative w-full h-[46vh] sm:h-[58vh] lg:h-[66vh] overflow-hidden bg-[#D9CEBA]">
        <Image
          src="/images/venue-brijrama-palace.webp"
          alt="BrijRama Palace rising above the sandstone steps of Darbhanga Ghat in Varanasi"
          fill
          className="object-cover"
        />
      </div>

      {/* Clean 3-Column Hospitality Ledger below Elevation */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {VENUE_LOGISTICS.map((item) => (
            <div
              key={item.label}
              className="border-t border-[#1A1412]/20 pt-5 space-y-2.5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#3E0B16] font-semibold">
                  {item.label}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#5C5048]">
                  {item.timing}
                </span>
              </div>
              <h3 className="font-royal text-xl sm:text-2xl text-[#1A1412]">
                {item.headline}
              </h3>
              <p className="text-sm leading-relaxed text-[#463B34]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-[11px] uppercase tracking-[0.3em] text-[#5C5048]">
          {COUPLE_DETAILS.venueName} · {COUPLE_DETAILS.venueCity}
        </p>
      </div>
    </section>
  );
}
