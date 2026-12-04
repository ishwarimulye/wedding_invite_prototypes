"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ROYAL_WEDDING, STORY_SPREADS } from "@/data/royalWeddingData";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getRemainingTime(targetISO: string): TimeLeft {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function StorySection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const initial = window.setTimeout(() => {
      setTimeLeft(getRemainingTime(ROYAL_WEDDING.vivahTargetISO));
    }, 0);
    const timer = window.setInterval(() => {
      setTimeLeft(getRemainingTime(ROYAL_WEDDING.vivahTargetISO));
    }, 1000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(timer);
    };
  }, []);

  const [chapterOne, chapterTwo, chapterThree] = STORY_SPREADS;

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-gradient-to-b from-twilight via-[#1a2232] to-[#290c14] py-24 sm:py-32 text-ivory"
    >
      {/* Subtle Brocade Textile Edge Accent */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-28 opacity-15 mask-edge-fade-y"
        aria-hidden="true"
      >
        <Image
          src="/images/royal-wedding/crimson-gold-brocade.webp"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-14 border-b border-ivory/15">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-gold-bright">
              Our Chronicle
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight">
              Written in{" "}
              <span className="italic text-gold-bright">
                Monsoon &amp; Moonlight
              </span>
            </h2>
          </div>
          <p className="max-w-md font-editorial text-xl italic text-ivory/80">
            Three chapters across Jaipur and Udaipur that led two families to
            one sacred mandap.
          </p>
        </div>

        {/* Chapter I — Asymmetric Editorial Spread */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[5/4] overflow-hidden rounded-t-[170px] rounded-b-xl shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
              <Image
                src={chapterOne.image}
                alt={chapterOne.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-6">
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold-bright">
              {chapterOne.chapter} · {chapterOne.year} · {chapterOne.place}
            </p>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl text-ivory">
              {chapterOne.title}
            </h3>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-ivory/80 max-w-2xl">
              {chapterOne.narrative}
            </p>
            <p className="mt-6 font-editorial text-2xl italic text-gold-bright/95">
              &ldquo;{chapterOne.quote}&rdquo;
            </p>
          </div>
        </div>

        {/* Chapter II — Dramatic Full-Square Palace Hall Proposal Centerpiece */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold-bright">
              {chapterTwo.chapter} · {chapterTwo.year} · {chapterTwo.place}
            </p>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl text-ivory">
              {chapterTwo.title}
            </h3>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-ivory/80">
              {chapterTwo.narrative}
            </p>
            <p className="mt-6 font-editorial text-2xl italic text-gold-bright/95">
              &ldquo;{chapterTwo.quote}&rdquo;
            </p>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative aspect-square max-w-xl mx-auto overflow-hidden rounded-3xl shadow-[0_36px_95px_rgba(0,0,0,0.58)]">
              <Image
                src={chapterTwo.image}
                alt={chapterTwo.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a2232]/55 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        {/* Chapter III — Panoramic Peacock Pavilion & Architectural Countdown Frieze */}
        <div className="mt-24">
          <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden rounded-3xl shadow-[0_36px_95px_rgba(0,0,0,0.6)]">
            <Image
              src="/images/royal-wedding/peacock-pavilion-couple.webp"
              alt="Aarohi and Raghav beneath emerald and crimson velvet drapes flanked by gilded peacocks"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(24,8,12,0.92) 0%, rgba(24,8,12,0.35) 55%, rgba(24,8,12,0.12) 100%)",
              }}
            />
            <div className="absolute bottom-6 sm:bottom-10 inset-x-6 sm:inset-x-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="text-[11px] uppercase tracking-[0.3em] text-gold-bright">
                  {chapterThree.chapter} · {chapterThree.year} ·{" "}
                  {chapterThree.place}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-4xl text-ivory">
                  {chapterThree.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-ivory/85 leading-relaxed">
                  {chapterThree.narrative}
                </p>
              </div>
              <p className="font-editorial text-xl sm:text-2xl italic text-gold-bright shrink-0">
                &ldquo;{chapterThree.quote}&rdquo;
              </p>
            </div>
          </div>

          {/* Architectural Muhurat Countdown Strip (No Boxes, Typographic Frieze) */}
          <div className="mt-14 pt-10 border-t border-ivory/15 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold-bright">
                Countdown to the Sacred Pheras
              </p>
              <p className="mt-1 font-editorial text-xl italic text-ivory/80">
                Sunday, 21 February 2027 · 7:30 PM IST · Lake Pichola
              </p>
            </div>

            <div className="grid grid-cols-4 gap-6 sm:gap-10 text-center">
              {[
                { label: "Days", value: timeLeft?.days ?? 78 },
                { label: "Hours", value: timeLeft?.hours ?? 22 },
                { label: "Minutes", value: timeLeft?.minutes ?? 10 },
                { label: "Seconds", value: timeLeft?.seconds ?? 0 },
              ].map((unit) => (
                <div key={unit.label}>
                  <p className="font-display text-3xl sm:text-5xl text-gold-bright tabular-nums">
                    {String(unit.value).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-ivory/70">
                    {unit.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
