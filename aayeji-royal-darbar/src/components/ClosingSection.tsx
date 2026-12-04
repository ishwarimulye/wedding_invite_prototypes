"use client";

import React from "react";
import Image from "next/image";
import { ROYAL_WEDDING } from "@/data/royalWeddingData";

export default function ClosingSection() {
  return (
    <footer className="relative overflow-hidden bg-ivory py-24 sm:py-28 text-ink">
      {/* Subtle Sandstone Jaali & Peacock Silhouettes */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-48 sm:w-72 opacity-20"
        aria-hidden="true"
      >
        <Image
          src="/images/royal-wedding/sandstone-jaali-arch.webp"
          alt=""
          fill
          className="object-cover mix-blend-multiply mask-radial-soft"
        />
      </div>
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-44 sm:w-64 h-64 opacity-35"
        aria-hidden="true"
      >
        <Image
          src="/images/royal-wedding/peacock-balustrade.webp"
          alt=""
          fill
          className="object-contain object-right-bottom mix-blend-multiply mask-radial-soft"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.34em] text-crimson font-semibold">
          शुभं भवतु · With Eternal Gratitude
        </p>

        <div className="relative mx-auto mt-7 h-28 w-32">
          <Image
            src="/images/royal-wedding/monogram-ivory-arch.webp"
            alt="Aarohi and Raghav royal crest"
            fill
            className="object-contain mix-blend-multiply"
          />
        </div>

        <h2 className="mt-5 font-display text-4xl sm:text-5xl text-ink">
          {ROYAL_WEDDING.bride.firstName} &amp; {ROYAL_WEDDING.groom.firstName}
        </h2>

        <p className="mt-4 font-editorial text-2xl italic text-crimson">
          We look forward to welcoming you beneath the carved arches of Lake
          Pichola.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-[0.26em] text-ink/65">
          <span>{ROYAL_WEDDING.dateHeadline}</span>
          <span>·</span>
          <span>{ROYAL_WEDDING.city}</span>
          <span>·</span>
          <span>{ROYAL_WEDDING.hashtag}</span>
        </div>

        <div className="mt-12 pt-8 border-t border-ink/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.24em] text-ink/55">
          <span>Bespoke Wedding Invitation by {ROYAL_WEDDING.brand}</span>
          <a
            href="#darshan"
            className="text-crimson hover:underline"
          >
            Return to Palace Gates &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
