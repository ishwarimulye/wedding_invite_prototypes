"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Compass, ExternalLink } from "lucide-react";
import { ROYAL_WEDDING, VENUE_PRECINCTS } from "@/data/royalWeddingData";

export default function VenueSection() {
  const [activeId, setActiveId] = useState(VENUE_PRECINCTS[0].id);
  const current =
    VENUE_PRECINCTS.find((p) => p.id === activeId) ?? VENUE_PRECINCTS[0];

  return (
    <section
      id="palace"
      className="relative overflow-hidden bg-parchment py-24 sm:py-32 text-ink"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Heading + Watercolor Palace Elevation Panorama */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-crimson">
              The Wedding Destination
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight">
              {ROYAL_WEDDING.venueTitle}
            </h2>
            <p className="mt-3 font-editorial text-2xl italic text-crimson/85">
              {ROYAL_WEDDING.venueSubtitle}
            </p>
          </div>
          <div className="lg:col-span-6 lg:text-right">
            <p className="text-sm sm:text-base text-ink/75 max-w-lg lg:ml-auto leading-relaxed">
              Anchored in the serene waters of Lake Pichola, this 17th-century
              marble island palace glows with floating diyas, carved sandstone
              pavilion arches, and unobstructed views of the Aravalli hills.
            </p>
          </div>
        </div>

        {/* Architectural Watercolor Panorama */}
        <div className="mt-12 relative">
          <div className="relative aspect-[21/9] sm:aspect-[24/9] w-full overflow-hidden">
            <Image
              src="/images/royal-wedding/palace-watercolor-elevation.webp"
              alt="Hand-painted watercolor architectural illustration of the Udaipur lake palace amidst bougainvillea"
              fill
              sizes="100vw"
              className="object-cover object-center mix-blend-multiply mask-radial-soft"
            />
          </div>
        </div>

        {/* Lower Split: Twilight Lake Photos + Interactive Precinct Guide */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Layered Twilight & Archway Photography */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(36,18,21,0.16)]">
              <Image
                src="/images/royal-wedding/lake-palace-twilight.webp"
                alt="Illuminated white marble lake palace reflected in Lake Pichola with floating diyas"
                fill
                sizes="(max-width: 1024px) 60vw, 360px"
                className="object-cover"
              />
            </div>
            <div className="col-span-5 relative aspect-[3/4] overflow-hidden rounded-t-[140px] rounded-b-2xl shadow-[0_24px_60px_rgba(36,18,21,0.18)]">
              <Image
                src="/images/royal-wedding/lake-archway-sunset.webp"
                alt="Carved cusped palace archway framing a wooden boat gliding toward the lake palace"
                fill
                sizes="(max-width: 1024px) 40vw, 260px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Interactive Precinct Tabs */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap gap-2 border-b border-ink/12 pb-4">
              {VENUE_PRECINCTS.map((precinct) => {
                const isActive = precinct.id === activeId;
                return (
                  <button
                    key={precinct.id}
                    type="button"
                    onClick={() => setActiveId(precinct.id)}
                    className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.2em] transition ${
                      isActive
                        ? "bg-crimson text-ivory"
                        : "text-ink/70 hover:text-crimson"
                    }`}
                  >
                    {precinct.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 min-h-[170px]">
              <h3 className="font-display text-2xl sm:text-3xl text-ink">
                {current.heading}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink/80">
                {current.detail}
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.24em] text-[#8a6121] font-semibold">
                {current.timing}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-ink/12 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm text-ink/75">
                <Compass className="h-4 w-4 text-crimson shrink-0" />
                <span>{ROYAL_WEDDING.venueAddress}</span>
              </div>
              <a
                href={ROYAL_WEDDING.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-crimson hover:underline"
              >
                <span>Open Palace Map</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
