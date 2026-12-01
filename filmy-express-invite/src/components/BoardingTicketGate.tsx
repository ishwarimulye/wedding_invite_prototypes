"use client";

import React, { useState } from "react";
import { Scissors, TrainFront } from "lucide-react";
import { EXPRESS_INFO } from "@/data/filmyWeddingData";

export default function BoardingTicketGate({
  guestName,
  isBoarded,
  onBoard,
}: {
  guestName: string;
  isBoarded: boolean;
  onBoard: () => void;
}) {
  const [stamped, setStamped] = useState(false);

  if (isBoarded) return null;

  const handleStamp = () => {
    if (stamped) return;
    setStamped(true);
    window.setTimeout(onBoard, 950);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-midnight-reel px-4 py-6 transition-all duration-700 ${
        stamped ? "pointer-events-none opacity-0 scale-105" : "opacity-100"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Mohabbat Express Wedding Invitation Ticket"
    >
      {/* Subtle 35mm Cinema Sprocket Border */}
      <div className="film-sprockets pointer-events-none fixed inset-x-0 top-0 h-5 opacity-75" />
      <div className="film-sprockets pointer-events-none fixed inset-x-0 bottom-0 h-5 opacity-75" />

      <div className="relative w-full max-w-4xl">
        {/* Collectible Vintage Perforated Wedding Ticket */}
        <div className="relative grid overflow-hidden rounded-[28px] border-2 border-marquee-gold/80 bg-ticket-paper text-reel-ink poster-card-shadow-gold lg:grid-cols-12">
          {/* Left Main Wedding Invitation Ticket */}
          <div className="lg:col-span-8 p-6 sm:p-10 relative">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rail-mint/30 pb-3">
              <div className="flex items-center gap-2">
                <TrainFront className="h-4 w-4 text-poster-red" />
                <span className="font-ticket text-[11px] font-bold uppercase tracking-[0.2em] text-rail-mint">
                  WEDDING EXPRESS · INVITATION PASS
                </span>
              </div>
              <span className="rounded-full bg-marquee-gold/25 border border-marquee-gold/60 px-3 py-0.5 font-ticket text-[11px] font-bold text-midnight-reel">
                {EXPRESS_INFO.trainNo}
              </span>
            </div>

            <p className="mt-4 font-ticket text-[11px] uppercase tracking-[0.2em] text-poster-red font-bold">
              || शुभ विवाह || · With Love &amp; Blessings
            </p>

            {/* Couple & Highlighted Parent Lineage */}
            <div className="mt-2">
              <h1 className="font-poster text-5xl sm:text-6xl tracking-tight text-midnight-reel leading-none">
                {EXPRESS_INFO.brideFirst}{" "}
                <span className="text-poster-red">&amp;</span>{" "}
                {EXPRESS_INFO.groomFirst}
              </h1>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 rounded-2xl border border-marquee-gold/50 bg-ticket-buff/80 p-4 text-left">
                <div>
                  <p className="font-ticket text-[10px] uppercase tracking-wider text-poster-red font-bold">
                    BRIDE · {EXPRESS_INFO.brideFull}
                  </p>
                  <p className="mt-1 text-sm font-medium text-midnight-reel leading-snug">
                    {EXPRESS_INFO.brideRelation}
                  </p>
                  <p className="mt-0.5 text-xs italic text-reel-muted">
                    {EXPRESS_INFO.brideCity}
                  </p>
                </div>
                <div className="sm:border-l sm:border-marquee-gold/40 sm:pl-4">
                  <p className="font-ticket text-[10px] uppercase tracking-wider text-rail-mint font-bold">
                    GROOM · {EXPRESS_INFO.groomFull}
                  </p>
                  <p className="mt-1 text-sm font-medium text-midnight-reel leading-snug">
                    {EXPRESS_INFO.groomRelation}
                  </p>
                  <p className="mt-0.5 text-xs italic text-reel-muted">
                    {EXPRESS_INFO.groomCity}
                  </p>
                </div>
              </div>
            </div>

            {/* Route Metadata Grid */}
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-dashed border-midnight-reel/25 pt-4 font-ticket">
              <div>
                <p className="text-[10px] text-reel-muted uppercase">GUEST</p>
                <p className="mt-0.5 text-sm font-bold text-poster-red truncate">
                  {guestName}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-reel-muted uppercase">
                  DESTINATION
                </p>
                <p className="mt-0.5 text-sm font-bold text-midnight-reel">
                  Udaipur Palace
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[10px] text-reel-muted uppercase">DATES</p>
                <p className="mt-0.5 text-sm font-bold text-midnight-reel">
                  18–19 Dec 2027
                </p>
              </div>
            </div>

            {stamped && (
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-cinema-cream/40">
                <div className="-rotate-12 rounded-2xl border-4 border-poster-red px-7 py-2 font-poster text-4xl sm:text-5xl uppercase tracking-widest text-poster-red shadow-lg bg-cinema-cream/95">
                  INVITED ✓
                </div>
              </div>
            )}
          </div>

          {/* Perforated Tear Line + Right Keepsake Stub */}
          <div className="lg:col-span-4 border-t-2 lg:border-t-0 lg:border-l-2 border-dashed border-midnight-reel/30 bg-marquee-gold/18 p-6 sm:p-8 flex flex-col justify-between items-center text-center relative">
            <span className="hidden lg:inline-flex -left-3.5 top-6 absolute bg-cinema-cream p-1.5 rounded-full border border-marquee-gold/60 text-poster-red shadow-sm">
              <Scissors className="h-3.5 w-3.5 -rotate-90" />
            </span>

            <div className="space-y-1.5">
              <p className="font-ticket text-[10px] font-bold uppercase tracking-[0.22em] text-rail-mint">
                {EXPRESS_INFO.pnrCode}
              </p>
              <p className="font-poster text-2xl text-midnight-reel">
                Mohabbat Express
              </p>
              <p className="text-xs italic text-reel-muted">
                All aboard for two joyful days in Udaipur
              </p>
            </div>

            {/* Ticket Notch Barcode */}
            <div
              className="my-5 flex h-9 w-40 items-end justify-center gap-[3px] opacity-65"
              aria-hidden="true"
            >
              {[26, 34, 18, 36, 22, 32, 38, 20, 30, 24, 36, 22, 32, 28].map(
                (h, idx) => (
                  <span
                    key={idx}
                    className="w-[2.5px] rounded-full bg-midnight-reel"
                    style={{ height: `${h}px` }}
                  />
                )
              )}
            </div>

            <button
              type="button"
              onClick={handleStamp}
              className="w-full rounded-full bg-poster-red px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-cinema-cream shadow-md transition hover:bg-poster-red-deep"
            >
              Open Wedding Invitation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
