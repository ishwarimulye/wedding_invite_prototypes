"use client";

import React, { useState } from "react";
import { Disc3 } from "lucide-react";
import { VINYL_JUKEBOX } from "@/data/filmyWeddingData";

export default function VinylJukebox() {
  const [activeIdx, setActiveIdx] = useState(0);
  const track = VINYL_JUKEBOX[activeIdx];

  return (
    <div className="rounded-[32px] border border-marquee-gold/55 bg-ticket-buff/85 p-6 sm:p-10 poster-card-shadow">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <div
              className="relative z-10 flex h-56 w-56 sm:h-64 sm:w-64 flex-col justify-between rounded-2xl border-2 border-marquee-gold/70 p-5 shadow-lg"
              style={{
                backgroundColor: track.sleeveColor,
                color:
                  track.sleeveColor === "#F2B705" ? "#2B1518" : "#FBF4E6",
              }}
            >
              <span className="font-ticket text-[10px] font-bold uppercase tracking-widest opacity-85">
                {track.side}
              </span>
              <div>
                <p className="font-poster text-2xl sm:text-3xl leading-tight">
                  {track.songTitle}
                </p>
                <p className="mt-1 text-xs italic opacity-90">{track.movie}</p>
              </div>
              <span className="text-[11px] uppercase tracking-wider opacity-80">
                Naina &amp; Aditya Wedding Songs
              </span>
            </div>

            <div className="hidden sm:flex -ml-20 h-52 w-52 items-center justify-center rounded-full border-4 border-marquee-gold/70 bg-[#2c121b] shadow-xl animate-vinyl-slow">
              <div className="flex h-36 w-36 items-center justify-center rounded-full border border-cinema-cream/20">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-marquee-gold bg-poster-red">
                  <div className="h-3.5 w-3.5 rounded-full bg-cinema-cream" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-marquee-gold/70 bg-marquee-gold/25 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-midnight-reel">
              <Disc3 className="h-3.5 w-3.5 text-poster-red" />
              Sangeet &amp; Vows Anthology
            </div>
            <h3 className="mt-3 font-poster text-3xl sm:text-4xl text-midnight-reel">
              Songs That Tell Our Story
            </h3>
          </div>

          <div
            key={track.id}
            className="rounded-2xl border border-marquee-gold/45 bg-cinema-cream p-5"
          >
            <p className="font-poster text-xl sm:text-2xl italic leading-snug text-poster-red">
              {track.lyricExcerpt}
            </p>
            <p className="mt-2.5 text-sm sm:text-[15px] text-reel-muted leading-relaxed">
              {track.coupleNote}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {VINYL_JUKEBOX.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-xl border px-3 py-2.5 text-left transition ${
                  idx === activeIdx
                    ? "border-midnight-reel bg-midnight-reel text-marquee-gold shadow-sm"
                    : "border-marquee-gold/40 bg-cinema-cream text-midnight-reel hover:border-midnight-reel"
                }`}
              >
                <span className="block font-ticket text-[9px] uppercase opacity-75">
                  Song 0{idx + 1}
                </span>
                <span className="block text-xs font-semibold truncate mt-0.5">
                  {item.songTitle}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
