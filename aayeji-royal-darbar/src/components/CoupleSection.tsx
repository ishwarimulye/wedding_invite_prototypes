"use client";

import React from "react";
import Image from "next/image";
import { ROYAL_WEDDING } from "@/data/royalWeddingData";

export default function CoupleSection() {
  return (
    <section
      id="couple"
      className="relative overflow-hidden bg-ivory py-24 sm:py-32 text-ink"
    >
      {/* Subtle Parchment Bougainvillea Bleed at Top-Right */}
      <div
        className="pointer-events-none absolute -top-4 right-0 w-44 sm:w-64 h-64 sm:h-80 opacity-75"
        aria-hidden="true"
      >
        <Image
          src="/images/royal-wedding/bougainvillea-branch.webp"
          alt=""
          fill
          className="object-contain object-top-right mix-blend-multiply"
        />
      </div>

      {/* Subtle Watercolor Palace Wash Along Bottom Edge */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-72 sm:w-96 h-40 opacity-20"
        aria-hidden="true"
      >
        <Image
          src="/images/royal-wedding/palace-watercolor-elevation.webp"
          alt=""
          fill
          className="object-cover object-left-bottom mix-blend-multiply mask-radial-soft"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Editorial Section Header */}
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-crimson">
            The Bride &amp; The Groom
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] text-ink">
            Two Houses,{" "}
            <span className="italic text-crimson">One Luminous Horizon</span>
          </h2>
        </div>

        {/* Asymmetric Overlapping Couple Portrait Spread */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Layered Editorial Portraits */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary Close-up Joyful Portrait */}
              <div className="relative w-[88%] sm:w-[82%] aspect-[10/9] overflow-hidden rounded-t-[200px] rounded-b-2xl shadow-[0_28px_70px_rgba(62,20,25,0.16)]">
                <Image
                  src="/images/royal-wedding/couple-portrait-closeup.webp"
                  alt="Aarohi in crimson zardozi lehenga and kundan jewelry smiling warmly at Raghav in ivory sherwani"
                  fill
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="object-cover object-center"
                />
              </div>

              {/* Secondary Overlapping Lake Balcony Moment */}
              <div className="relative -mt-16 sm:-mt-24 ml-auto w-[68%] sm:w-[62%] aspect-[16/11] overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(36,18,21,0.22)] ring-4 ring-ivory">
                <Image
                  src="/images/royal-wedding/couple-lake-balcony.webp"
                  alt="Aarohi and Raghav standing together beneath bougainvillea overlooking the white marble lake palace"
                  fill
                  sizes="(max-width: 1024px) 68vw, 360px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial Profiles & Crest (No Cards, Pure Typography) */}
          <div className="lg:col-span-6 space-y-10">
            {/* Bride */}
            <div className="relative pl-6 border-l border-crimson/25">
              <p className="text-[11px] uppercase tracking-[0.28em] text-rose-dusty font-semibold">
                The Bride · {ROYAL_WEDDING.bride.city}
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl text-ink">
                {ROYAL_WEDDING.bride.fullName}
              </h3>
              <p className="mt-1.5 font-editorial text-lg italic text-crimson/85">
                {ROYAL_WEDDING.bride.lineage}
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink/75">
                {ROYAL_WEDDING.bride.portraitNote}
              </p>
            </div>

            {/* Integrated Cream Crest Divider */}
            <div className="flex items-center gap-6 py-1">
              <div className="relative h-20 w-24 shrink-0 overflow-hidden">
                <Image
                  src="/images/royal-wedding/monogram-ivory-arch.webp"
                  alt="A & R carved arch crest"
                  fill
                  className="object-contain mix-blend-multiply"
                />
              </div>
              <p className="font-editorial text-xl italic leading-snug text-crimson">
                &ldquo;With the blessings of our ancestors and elders, we invite
                you to witness our sacred Saptapadi.&rdquo;
              </p>
            </div>

            {/* Groom */}
            <div className="relative pl-6 border-l border-gold/60">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#8a6121] font-semibold">
                The Groom · {ROYAL_WEDDING.groom.city}
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl text-ink">
                {ROYAL_WEDDING.groom.fullName}
              </h3>
              <p className="mt-1.5 font-editorial text-lg italic text-crimson/85">
                {ROYAL_WEDDING.groom.lineage}
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink/75">
                {ROYAL_WEDDING.groom.portraitNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
