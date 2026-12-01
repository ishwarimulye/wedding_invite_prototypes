"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CalendarPlus, Train } from "lucide-react";
import { EXPRESS_INFO, TRAIN_STATIONS, TrainStation } from "@/data/filmyWeddingData";

function downloadStationIcs(s: TrainStation) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mohabbat Express Naina & Aditya//EN",
    "BEGIN:VEVENT",
    `UID:station-${s.stop}-naina-aditya@udaipur`,
    `DTSTART:${s.isoStart}`,
    `DTEND:${s.isoEnd}`,
    `SUMMARY:${s.stationName} — Naina & Aditya`,
    `LOCATION:${s.platformVenue}, ${EXPRESS_INFO.venue}, ${EXPRESS_INFO.city}`,
    `DESCRIPTION:${s.dialogue} Dress code: ${s.costumeCode}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `mohabbat-express-stop-${s.stop}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function TrainRouteTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const station = TRAIN_STATIONS[activeIndex];

  return (
    <div className="space-y-8">
      {/* Interactive Railway Route Map */}
      <div className="relative rounded-3xl border border-marquee-gold/45 bg-midnight-soft/85 p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <span className="font-ticket text-xs uppercase tracking-widest text-marquee-gold font-bold">
            JOURNEY TIMETABLE · SELECT A CEREMONY STOP
          </span>
          <span className="font-ticket text-xs text-cinema-cream/75">
            Stop {station.stop} / 04
          </span>
        </div>

        <div className="relative pt-8 pb-2">
          <div className="relative h-2 w-full rounded-full bg-cinema-cream/15 border-y border-marquee-gold/35">
            <div
              className="h-full rounded-full bg-marquee-gold transition-all duration-500"
              style={{
                width: `${((activeIndex + 0.5) / TRAIN_STATIONS.length) * 100}%`,
              }}
            />

            <div
              className="absolute -top-8 -translate-x-1/2 transition-all duration-500 animate-chug"
              style={{
                left: `${((activeIndex + 0.5) / TRAIN_STATIONS.length) * 100}%`,
              }}
            >
              <div className="flex items-center gap-1 rounded-full bg-marquee-gold px-3 py-1 text-midnight-reel shadow-md">
                <Train className="h-4 w-4" />
                <span className="font-ticket text-[10px] font-bold">
                  {station.stop}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {TRAIN_STATIONS.map((s, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={s.stop}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-marquee-gold bg-cinema-cream text-midnight-reel shadow-lg"
                      : "border-cinema-cream/20 bg-midnight-reel/55 text-cinema-cream hover:border-marquee-gold/65"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-ticket text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                        active
                          ? "bg-poster-red text-cinema-cream"
                          : "bg-cinema-cream/15 text-marquee-gold"
                      }`}
                    >
                      {s.stop}
                    </span>
                    <span className="font-ticket text-[10px] opacity-80">
                      {s.day}
                    </span>
                  </div>
                  <p className="mt-2 font-poster text-xl leading-tight">
                    {s.stationName}
                  </p>
                  <p className="mt-0.5 font-ticket text-[10px] opacity-75">
                    {s.coach}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Ceremony Showcase Card */}
      <div
        key={station.stop}
        className="grid items-center gap-7 rounded-3xl border border-marquee-gold/55 bg-cinema-cream p-6 sm:p-9 text-reel-ink poster-card-shadow-gold lg:grid-cols-12"
      >
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-marquee-gold/50">
            <Image
              src={station.image}
              alt={station.stationName}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            <span
              className="absolute top-3 left-3 rounded-full px-3.5 py-1 font-ticket text-[10px] font-bold uppercase shadow"
              style={{
                backgroundColor: station.badgeHex,
                color: station.badgeHex === "#F2B705" ? "#141824" : "#F5EFE2",
              }}
            >
              {station.coach}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-marquee-gold/30 pb-2 font-ticket text-xs font-bold text-rail-mint">
            <span>
              {station.day} · {station.time}
            </span>
            <span>{station.platformVenue}</span>
          </div>

          <div>
            <p className="font-ticket text-xs font-bold text-poster-red">
              {station.songTagline}
            </p>
            <h3 className="mt-1 font-poster text-4xl sm:text-5xl text-midnight-reel">
              {station.stationName}
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-reel-muted">
            {station.dialogue}
          </p>

          <div className="space-y-1.5 rounded-2xl bg-ticket-buff/85 p-4 text-xs border border-marquee-gold/35">
            <p>
              <span className="font-ticket font-bold text-rail-mint uppercase">
                Attire:
              </span>{" "}
              {station.costumeCode}
            </p>
            <p>
              <span className="font-ticket font-bold text-poster-red uppercase">
                Hospitality:
              </span>{" "}
              {station.snackStop}
            </p>
          </div>

          <button
            type="button"
            onClick={() => downloadStationIcs(station)}
            className="inline-flex items-center gap-2 rounded-full bg-marquee-gold px-5 py-2.5 font-ticket text-xs font-bold uppercase text-midnight-reel shadow-sm transition hover:bg-poster-red hover:text-cinema-cream"
          >
            <CalendarPlus className="h-4 w-4" />
            Save to Calendar
          </button>
        </div>
      </div>
    </div>
  );
}
