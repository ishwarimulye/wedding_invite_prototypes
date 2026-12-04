"use client";

import React from "react";
import Image from "next/image";
import { ROYAL_WEDDING } from "@/data/royalWeddingData";

export default function HeroSection() {
  return (
    <section
      id="darshan"
      className="relative min-h-[96vh] w-full overflow-hidden bg-crimson-deep text-ivory flex items-end lg:items-center"
    >
      {/* Full-bleed Sunset Jharokha Palace Pavilion with Asymmetric Mask */}
      <div className="absolute inset-0">
        <Image
          src="/images/royal-wedding/hero-jharokha-sunset.webp"
          alt="Carved sandstone jharokha pavilion with crimson velvet drapes, brass lanterns, and bougainvillea overlooking the lakeside palace at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] lg:object-right animate-ken-burns"
        />
        {/* Rich directional velvet-to-sunset gradients so left typography sings without a box */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(102deg, rgba(38,5,11,0.96) 0%, rgba(56,9,17,0.86) 38%, rgba(74,10,21,0.42) 65%, rgba(38,5,11,0.22) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(38,5,11,0.92) 0%, rgba(38,5,11,0.18) 38%, rgba(38,5,11,0.35) 100%)",
          }}
        />
      </div>

      {/* Hanging Brass Lantern Accent on Upper Edge */}
      <div
        className="pointer-events-none absolute -top-2 right-[12%] hidden md:block w-36 h-48 overflow-hidden opacity-85 animate-lantern-sway mask-radial-soft"
        aria-hidden="true"
      >
        <Image
          src="/images/royal-wedding/brass-lanterns-velvet.webp"
          alt=""
          fill
          className="object-cover mix-blend-lighten"
        />
      </div>

      {/* Main Asymmetric Editorial Composition */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14 pt-24 pb-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-gold-bright">
              <span>{ROYAL_WEDDING.invocation}</span>
              <span className="h-px w-8 bg-gold/55" />
              <span>Curated by {ROYAL_WEDDING.brand}</span>
            </div>

            <p className="mt-7 font-editorial text-lg sm:text-xl italic text-ivory/85 max-w-xl leading-relaxed">
              Together with their families, the houses of Singhania &amp; Rathore
              joyfully invite you to the royal union of
            </p>

            {/* Oversized Editorial Names */}
            <h1 className="mt-5 font-display text-6xl sm:text-7xl lg:text-[6.25rem] font-normal leading-[0.94] tracking-tight text-ivory">
              <span className="block">{ROYAL_WEDDING.bride.firstName}</span>
              <span className="my-2 flex items-center gap-5">
                <span className="font-editorial text-4xl sm:text-5xl italic text-gold-bright">
                  &amp;
                </span>
                <span className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-gold/70 to-transparent" />
              </span>
              <span className="block lg:pl-14">
                {ROYAL_WEDDING.groom.firstName}
              </span>
            </h1>

            <p className="mt-8 max-w-lg font-editorial text-xl sm:text-2xl leading-relaxed text-ivory/90">
              &ldquo;{ROYAL_WEDDING.welcomeVerse}&rdquo;
            </p>

            {/* Architectural Date & Venue Frieze */}
            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 border-t border-gold/25 pt-7">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold-bright/85">
                  Muhurat Dates
                </p>
                <p className="mt-1 font-display text-lg text-ivory">
                  {ROYAL_WEDDING.dateHeadline}
                </p>
              </div>
              <div className="hidden sm:block h-9 w-px bg-gold/25" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold-bright/85">
                  Royal Sanctuary
                </p>
                <p className="mt-1 font-display text-lg text-ivory">
                  {ROYAL_WEDDING.venueTitle} · Udaipur
                </p>
              </div>
            </div>

            {/* Minimal Editorial Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#celebrations"
                className="inline-flex items-center gap-3 rounded-full bg-gold-bright px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-crimson-deep transition hover:bg-ivory"
              >
                <span>The Celebrations</span>
                <span>&darr;</span>
              </a>
              <a
                href="#rsvp"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/35 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-ivory transition hover:border-gold-bright hover:text-gold-bright"
              >
                Confirm Presence
              </a>
            </div>
          </div>

          {/* Right Inset Architectural Portal Preview */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-[180px] rounded-b-2xl shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
                <Image
                  src="/images/royal-wedding/palace-grand-portal.webp"
                  alt="Rose-petal strewn marble walkway framing the illuminated Udaipur palace courtyard"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-crimson-deep/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-ivory/90">
                  <span>Padharo Mhare Desh</span>
                  <span className="font-crest text-gold-bright">
                    {ROYAL_WEDDING.monogram}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
