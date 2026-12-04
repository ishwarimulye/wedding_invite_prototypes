"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Compass, ExternalLink } from "lucide-react";
import { COUPLE_DETAILS, VENUE_LOGISTICS } from "@/data/kashiData";

export default function VenueAtlasSection() {
  const [activeTab, setActiveTab] = useState(0);
  const current = VENUE_LOGISTICS[activeTab];

  return (
    <section
      id="venue"
      className="relative bg-[#0B2E36] text-[#FAF0E1] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="reveal-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[#D4A359]/25">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[#F0CA86] mb-2">
              Chapter VI · काशी घाट एवं स्थान
            </p>
            <h2 className="font-bodoni text-4xl sm:text-6xl leading-[0.95]">
              BrijRama Palace{" "}
              <span className="font-instrument italic font-normal text-[#F0CA86]">
                &amp; Darbhanga Ghat
              </span>
            </h2>
          </div>

          <a
            href="https://maps.google.com/?q=BrijRama+Palace+Darbhanga+Ghat+Varanasi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.24em] text-[#F0CA86] border-b border-[#D4A359]/60 pb-1.5 hover:text-[#FFF8EC] transition self-start md:self-auto"
          >
            <Compass className="w-4 h-4" />
            Open Ghat Coordinates
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Full-bleed Architectural Illustration & Open Logistics Strip */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] dome-arch overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.5)] ring-1 ring-[#D4A359]/45">
              <Image
                src="/images/venue-brijrama-palace.webp"
                alt="Architectural gouache painting of BrijRama Palace on Darbhanga Ghat in Varanasi"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071E24]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.22em] text-[#F0CA86]">
                <span>25°18′19″N · 83°00′35″E</span>
                <span>{COUPLE_DETAILS.venueCity}</span>
              </div>
            </div>
          </div>

          {/* Open Logistics Column (Zero Cards) */}
          <div className="lg:col-span-5 space-y-7">
            <p className="font-instrument italic text-2xl sm:text-3xl text-[#F0CA86] leading-snug">
              Built in 1812 in warm Chunar sandstone, perched directly above the sacred steps of Darbhanga Ghat.
            </p>

            {/* Interactive Travel Switcher Tabs */}
            <div className="flex flex-wrap gap-5 border-b border-[#D4A359]/25 pb-3">
              {VENUE_LOGISTICS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`text-xs uppercase tracking-[0.2em] pb-2 -mb-3.5 border-b-2 transition cursor-pointer ${
                    idx === activeTab
                      ? "border-[#F0CA86] text-[#FAF0E1] font-semibold"
                      : "border-transparent text-[#8DA9AF] hover:text-[#EADBC8]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="space-y-3 pt-1">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D4A359]">
                {current.timing}
              </p>
              <h3 className="font-bodoni text-2xl sm:text-3xl text-[#FAF0E1]">
                {current.headline}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#D4E1E3]">
                {current.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
