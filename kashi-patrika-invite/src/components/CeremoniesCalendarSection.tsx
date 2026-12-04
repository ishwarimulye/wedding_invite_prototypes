"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CalendarPlus, Clock, MapPin, Sparkles } from "lucide-react";
import {
  CEREMONIES,
  CeremonyEvent,
  COUPLE_DETAILS,
  PANCHANG_DAYS,
} from "@/data/kashiData";
import { VivahMandapArtwork } from "./KashiArtworks";

function downloadCeremonyIcs(ev: CeremonyEvent) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//NandiniAndAgastya//KashiPatrika//EN",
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
  const [selectedDay, setSelectedDay] = useState<
    "all" | "day-1" | "day-2" | "day-3"
  >("all");

  const visibleCeremonies =
    selectedDay === "all"
      ? CEREMONIES
      : CEREMONIES.filter((c) => c.dayKey === selectedDay);

  return (
    <section id="panchang" className="relative overflow-hidden">
      {/* Illustrated Wedding Panchang Calendar Header Strip */}
      <div className="kagzi-grain bg-[#F5EAD8] text-[#1D1410] pt-20 pb-14 sm:pt-28 sm:pb-16">
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="reveal-up flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-10 border-b border-[#C9A87C]/60">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-[#9E221B] font-semibold mb-2">
                Chapter IV · शुभ मुहूर्त पंचांग
              </p>
              <h2 className="font-bodoni text-4xl sm:text-6xl lg:text-[4.25rem] leading-[0.95] text-[#0B2E36]">
                Three Days of{" "}
                <span className="font-instrument italic font-normal text-[#9E221B]">
                  Sacred Celebration
                </span>
              </h2>
            </div>

            <p className="font-instrument italic text-xl sm:text-2xl text-[#46362C] max-w-md">
              Follow the lunar Panchang from turmeric morning courts to twilight Bajra boats along Darbhanga Ghat.
            </p>
          </div>

          {/* Interactive 3-Day Panchang Bar (Open Editorial Columns, No Cards) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-8">
            <button
              type="button"
              onClick={() => setSelectedDay("all")}
              className={`text-left pb-4 border-b-2 transition cursor-pointer ${
                selectedDay === "all"
                  ? "border-[#9E221B] text-[#1D1410]"
                  : "border-[#C9A87C]/35 text-[#6D5647] hover:text-[#1D1410]"
              }`}
            >
              <span className="text-[10px] uppercase tracking-[0.28em] block">
                Full Scroll
              </span>
              <span className="font-bodoni text-2xl sm:text-3xl block mt-1">
                All Celebrations
              </span>
              <span className="font-instrument italic text-base text-[#9E221B] block">
                21 – 23 Feb · Four Gatherings
              </span>
            </button>

            {PANCHANG_DAYS.map((day) => {
              const active = selectedDay === day.key;
              return (
                <button
                  key={day.key}
                  type="button"
                  onClick={() => setSelectedDay(day.key)}
                  className={`text-left pb-4 border-b-2 transition cursor-pointer ${
                    active
                      ? "border-[#9E221B] text-[#1D1410]"
                      : "border-[#C9A87C]/35 text-[#6D5647] hover:text-[#1D1410]"
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-[0.28em] block">
                    {day.day} · {day.tithi}
                  </span>
                  <span className="font-bodoni text-2xl sm:text-3xl block mt-1">
                    {day.date}
                  </span>
                  <span className="font-instrument italic text-base text-[#0B2E36] block">
                    {day.mood}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Full-Width Tonal Ceremony Spreads (Zero Cards) */}
      <div>
        {visibleCeremonies.map((ev, index) => {
          const isFlipped = index % 2 === 1;
          const isVivah = ev.id === "baraat-vivah";

          return (
            <article
              key={ev.id}
              style={{ backgroundColor: ev.bgHex, color: ev.textHex }}
              className="relative py-16 sm:py-24 lg:py-28 overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isFlipped ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3] jharokha-arch overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.32)] ring-1 ring-white/20">
                      <Image
                        src={ev.image}
                        alt={ev.title}
                        fill
                        className="object-cover"
                      />
                      {isVivah && (
                        <>
                          <div className="absolute inset-0 bg-[#4A0D0C]/40" />
                          <div className="absolute inset-0 flex items-end justify-center p-2 sm:p-4">
                            <VivahMandapArtwork className="w-full h-full drop-shadow-2xl" />
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Editorial Typography Column */}
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      isFlipped ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4 border-b border-current/20 pb-3">
                      <span
                        style={{ color: ev.accentHex }}
                        className="font-bodoni italic text-5xl sm:text-6xl leading-none"
                      >
                        {ev.number}
                      </span>
                      <div className="text-right">
                        <p className="text-[11px] uppercase tracking-[0.26em] opacity-85">
                          {ev.dayLabel}
                        </p>
                        <p
                          style={{ color: ev.mutedHex }}
                          className="text-xs tracking-[0.18em] uppercase"
                        >
                          {ev.tithi}
                        </p>
                      </div>
                    </div>

                    <p
                      style={{ color: ev.accentHex }}
                      className="font-devanagari text-lg sm:text-xl"
                    >
                      {ev.sanskritName}
                    </p>

                    <h3 className="font-bodoni text-3xl sm:text-5xl leading-[1.02]">
                      {ev.title}
                    </h3>

                    <p
                      style={{ color: ev.mutedHex }}
                      className="text-base sm:text-lg leading-relaxed"
                    >
                      {ev.description}
                    </p>

                    {/* Open Typographic Schedule & Attire Lines (No Card Boxes) */}
                    <div className="pt-2 space-y-3 border-t border-current/20 text-sm">
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                        <span className="inline-flex items-center gap-2 font-medium">
                          <Clock className="w-4 h-4 opacity-80" />
                          {ev.timeRange}
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <MapPin className="w-4 h-4 opacity-80" />
                          {ev.venueArea}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs sm:text-sm opacity-90">
                        <Sparkles className="w-4 h-4 shrink-0" />
                        <span>{ev.ritualHighlight}</span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] uppercase tracking-[0.22em] opacity-80">
                            Attire:
                          </span>
                          <div className="flex items-center gap-1.5">
                            {ev.swatches.map((sw) => (
                              <span
                                key={sw.name}
                                title={sw.name}
                                style={{ backgroundColor: sw.hex }}
                                className="w-4 h-4 rounded-full ring-1 ring-white/50 shadow-sm"
                              />
                            ))}
                          </div>
                          <span className="text-xs sm:text-sm italic font-instrument text-lg">
                            {ev.attire}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => downloadCeremonyIcs(ev)}
                          className="inline-flex items-center gap-2 rounded-full border border-current/35 px-4 py-2 text-[11px] uppercase tracking-[0.22em] transition hover:bg-black/15 cursor-pointer"
                        >
                          <CalendarPlus className="w-3.5 h-3.5" />
                          Add to Calendar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
