"use client";

import React, { useState } from "react";
import { Heart, Scissors } from "lucide-react";
import { EXPRESS_INFO } from "@/data/filmyWeddingData";
import {
  MarigoldFestoonTrim,
  WeddingFlourishDivider,
} from "./WeddingGarlands";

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
      className={`fixed inset-0 z-50 flex items-center justify-center bg-velvet-plum px-4 py-6 transition-all duration-700 ${
        stamped ? "pointer-events-none opacity-0 scale-105" : "opacity-100"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Shubh Vivah Wedding Invitation Pass"
    >
      <div className="wedding-ribbon-trim pointer-events-none fixed inset-x-0 top-0 h-2" />
      <div className="wedding-ribbon-trim pointer-events-none fixed inset-x-0 bottom-0 h-2" />

      <div className="relative w-full max-w-4xl">
        {/* Vintage Wedding Keepsake Invitation Ticket */}
        <div className="relative grid overflow-hidden rounded-[32px] border-2 border-marquee-gold/85 bg-ticket-paper text-reel-ink poster-card-shadow-gold lg:grid-cols-12">
          {/* Top Marigold Festoon Trim spanning main side */}
          <div className="lg:col-span-8 p-6 sm:p-10 relative">
            <MarigoldFestoonTrim />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-b border-marquee-gold/40 pb-3">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-poster-red fill-poster-red/20" />
                <span className="font-ticket text-[11px] font-bold uppercase tracking-[0.2em] text-rail-mint">
                  {EXPRESS_INFO.invocation}
                </span>
              </div>
              <span className="rounded-full bg-marquee-gold/25 border border-marquee-gold/65 px-3 py-0.5 font-ticket text-[10px] font-bold text-midnight-reel">
                {EXPRESS_INFO.dates}
              </span>
            </div>

            <p className="mt-4 font-script text-3xl text-poster-red">
              You Are Invited, {guestName}
            </p>

            {/* Couple & Highlighted Parent Lineage */}
            <div className="mt-1">
              <h1 className="font-poster text-5xl sm:text-6xl tracking-tight text-midnight-reel leading-none">
                {EXPRESS_INFO.brideFirst}{" "}
                <span className="font-script text-5xl sm:text-6xl text-poster-red font-normal">
                  &amp;
                </span>{" "}
                {EXPRESS_INFO.groomFirst}
              </h1>

              <WeddingFlourishDivider />

              <div className="mt-2 grid gap-3 sm:grid-cols-2 rounded-2xl border border-marquee-gold/50 bg-ticket-buff/80 p-4 text-left">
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

            {stamped && (
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-cinema-cream/40">
                <div className="-rotate-12 rounded-2xl border-4 border-poster-red px-7 py-2 font-poster text-4xl sm:text-5xl uppercase tracking-widest text-poster-red shadow-lg bg-cinema-cream/95">
                  SHUBH VIVAH ✓
                </div>
              </div>
            )}
          </div>

          {/* Perforated Tear Line + Right Keepsake Stub */}
          <div className="lg:col-span-4 border-t-2 lg:border-t-0 lg:border-l-2 border-dashed border-marquee-gold/60 bg-marquee-gold/18 p-6 sm:p-8 flex flex-col justify-between items-center text-center relative">
            <span className="hidden lg:inline-flex -left-3.5 top-8 absolute bg-cinema-cream p-1.5 rounded-full border border-marquee-gold/65 text-poster-red shadow-sm">
              <Scissors className="h-3.5 w-3.5 -rotate-90" />
            </span>

            <div className="space-y-1.5">
              <p className="font-ticket text-[10px] font-bold uppercase tracking-[0.22em] text-rail-mint">
                SAVE THE DATE
              </p>
              <p className="font-script text-4xl text-poster-red">
                With Blessings
              </p>
              <p className="text-xs italic text-reel-muted">
                Suryakoti Palace Gardens · Udaipur
              </p>
            </div>

            <div className="my-5 rounded-2xl border border-marquee-gold/50 bg-cinema-cream/80 px-5 py-3 w-full">
              <p className="font-ticket text-[10px] uppercase text-reel-muted">
                CELEBRATION TRAIN
              </p>
              <p className="font-poster text-xl text-midnight-reel mt-0.5">
                Mohabbat Express
              </p>
            </div>

            <button
              type="button"
              onClick={handleStamp}
              className="w-full rounded-full bg-poster-red px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-cinema-cream shadow-md transition hover:bg-poster-red-deep"
            >
              Open Wedding Invitation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
