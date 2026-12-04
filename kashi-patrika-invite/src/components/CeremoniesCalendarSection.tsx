"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CalendarPlus, Clock, MapPin } from "lucide-react";
import { CEREMONIES, CeremonyEvent, COUPLE_DETAILS } from "@/data/kashiData";

function downloadCeremonyIcs(ev: CeremonyEvent) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//NandiniAndAgastya//KashiRoyalVivah//EN",
    "BEGIN:VEVENT",
    `UID:${ev.id}@nandiniagastya.in`,
    "DTSTAMP:20261204T120000Z",
    `DTSTART:${ev.startIso}`,
    `DTEND:${ev.endIso}`,
    `SUMMARY:${ev.title} — ${COUPLE_DETAILS.bride} & ${COUPLE_DETAILS.groom}`,
    `DESCRIPTION:${ev.description} Attire: ${ev.attire}`,
    `LOCATION:${ev.venueArea}, ${COUPLE_DETAILS.venueName}, ${COUPLE_DETAILS.venueCity}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${ev.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function CeremoniesCalendarSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = CEREMONIES[selectedIdx];

  return (
    <section
      id="panchang"
      className="relative bg-[#3E0B16] text-[#F6F0E4] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="reveal-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-[#C59B4E]/25">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#E5CA8E] mb-3">
              The Royal Calendar · शुभ उत्सव
            </p>
            <h2 className="font-royal text-4xl sm:text-6xl leading-[1.02]">
              Three Days at{" "}
              <span className="font-serif-editorial italic font-normal text-[#E5CA8E]">
                the Palace
              </span>
            </h2>
          </div>
          <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#E3D5C3] max-w-md">
            Select any gathering from the royal itinerary to inspect timings, dress palette, and venue terrace.
          </p>
        </div>

        {/* Interactive Asymmetric Royal Calendar Ledger (No Repetitive Stacked Bands) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12 sm:pt-16 items-start">
          {/* Left 5 Cols: Interactive Itinerary List */}
          <div className="lg:col-span-5 divide-y divide-[#C59B4E]/20 border-t border-b border-[#C59B4E]/20">
            {CEREMONIES.map((ev, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left py-6 transition-all duration-300 cursor-pointer flex items-start gap-5 ${
                    isSelected ? "opacity-100" : "opacity-55 hover:opacity-85"
                  }`}
                >
                  <span
                    className={`font-royal text-2xl sm:text-3xl leading-none pt-1 ${
                      isSelected ? "text-[#E5CA8E]" : "text-[#C59B4E]/60"
                    }`}
                  >
                    {ev.number}
                  </span>
                  <div className="space-y-1 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[#E5CA8E]">
                      {ev.dayLabel} · {ev.timeRange}
                    </p>
                    <h3 className="font-royal text-xl sm:text-2xl text-[#F6F0E4]">
                      {ev.title}
                    </h3>
                    <p className="font-serif-editorial italic text-lg text-[#D8C7B2]">
                      {ev.venueArea}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols: Active Royal Celebration Showcase */}
          <div className="lg:col-span-7 space-y-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#29060E]">
              <Image
                key={active.image}
                src={active.image}
                alt={active.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="font-devanagari text-lg text-[#E5CA8E]">
                  {active.sanskritName}
                </p>
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#D8C7B2]">
                  {active.tithi}
                </span>
              </div>

              <h3 className="font-royal text-3xl sm:text-4xl text-[#F6F0E4]">
                {active.title}
              </h3>

              <p className="text-base leading-relaxed text-[#E6DAC8]">
                {active.description}
              </p>

              <div className="pt-4 border-t border-[#C59B4E]/20 flex flex-wrap items-center justify-between gap-5 text-xs">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-5 text-[#F6F0E4]">
                    <span className="inline-flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#E5CA8E]" />
                      {active.timeRange}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#E5CA8E]" />
                      {active.venueArea}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <span className="uppercase tracking-[0.2em] text-[#C59B4E]">
                      Attire:
                    </span>
                    <div className="flex items-center gap-1.5">
                      {active.swatches.map((s) => (
                        <span
                          key={s.name}
                          title={s.name}
                          style={{ backgroundColor: s.hex }}
                          className="w-3.5 h-3.5 rounded-full ring-1 ring-white/40"
                        />
                      ))}
                    </div>
                    <span className="font-serif-editorial italic text-lg text-[#E8DFD1]">
                      {active.attire}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => downloadCeremonyIcs(active)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C59B4E]/60 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#F6F0E4] hover:bg-[#53101F] transition cursor-pointer"
                >
                  <CalendarPlus className="w-3.5 h-3.5 text-[#E5CA8E]" />
                  Add to Calendar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
