"use client";

import React from "react";
import Image from "next/image";
import { CalendarPlus, Clock, MapPin, Sparkles } from "lucide-react";
import { CEREMONY_CHAPTERS, CeremonyChapter } from "@/data/royalWeddingData";

function downloadIcs(ceremony: CeremonyChapter) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aayeji Royal Darbar//Aarohi & Raghav//EN",
    "BEGIN:VEVENT",
    `UID:${ceremony.id}-aarohi-raghav@aayeji.in`,
    `DTSTART;TZID=Asia/Kolkata:${ceremony.isoStart}`,
    `DTEND;TZID=Asia/Kolkata:${ceremony.isoEnd}`,
    `SUMMARY:${ceremony.title} — Aarohi & Raghav`,
    `LOCATION:${ceremony.venue}, Udaipur, Rajasthan`,
    `DESCRIPTION:${ceremony.poeticLine} Attire: ${ceremony.attire}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${ceremony.id}-aarohi-raghav.ics`;
  anchor.click();
  URL.revokeObjectURL(url);
}

const MOOD_STYLES: Record<
  CeremonyChapter["themeMood"],
  {
    bg: string;
    text: string;
    muted: string;
    accent: string;
    divider: string;
    button: string;
    blendAccent: string;
  }
> = {
  emerald: {
    bg: "bg-[#12362f]",
    text: "text-ivory",
    muted: "text-ivory/80",
    accent: "text-gold-bright",
    divider: "border-ivory/15",
    button:
      "border-gold-bright/50 text-gold-bright hover:bg-gold-bright hover:text-[#12362f]",
    blendAccent: "mix-blend-screen opacity-25",
  },
  marigold: {
    bg: "bg-[#fbf1df]",
    text: "text-ink",
    muted: "text-ink/75",
    accent: "text-[#8e5612]",
    divider: "border-ink/12",
    button:
      "border-crimson/40 text-crimson hover:bg-crimson hover:text-ivory",
    blendAccent: "mix-blend-multiply opacity-25",
  },
  crimson: {
    bg: "bg-[#430812]",
    text: "text-ivory",
    muted: "text-ivory/80",
    accent: "text-gold-bright",
    divider: "border-ivory/15",
    button:
      "border-gold-bright/50 text-gold-bright hover:bg-gold-bright hover:text-crimson-deep",
    blendAccent: "mix-blend-lighten opacity-35",
  },
  champagne: {
    bg: "bg-[#efe1cc]",
    text: "text-ink",
    muted: "text-ink/80",
    accent: "text-crimson",
    divider: "border-ink/15",
    button:
      "border-crimson/45 text-crimson hover:bg-crimson hover:text-ivory",
    blendAccent: "mix-blend-multiply opacity-90",
  },
};

export default function CelebrationsSection() {
  return (
    <section id="celebrations" className="relative">
      {/* Section Preamble & Quick Jump Chapter Ribbon */}
      <div className="bg-parchment py-20 sm:py-24 text-ink">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-crimson">
                The Royal Itinerary
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight">
                Four Ceremonies of{" "}
                <span className="italic text-crimson">Light &amp; Devotion</span>
              </h2>
            </div>
            <p className="max-w-md font-editorial text-xl italic text-ink/75">
              Each gathering unfolds in a distinct sanctuary of the palace—from
              peony gardens to candlelit lakeside mandaps.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 border-t border-ink/10 pt-8">
            {CEREMONY_CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#ceremony-${ch.id}`}
                className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-ink/85 transition hover:border-crimson hover:text-crimson"
              >
                <span className="font-crest text-crimson">{ch.code}</span>
                <span>{ch.title}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Four Distinct Full-Bleed Atmospheric Ceremony Chapters */}
      {CEREMONY_CHAPTERS.map((ceremony, index) => {
        const mood = MOOD_STYLES[ceremony.themeMood];
        const imageFirst = index % 2 === 0;

        return (
          <article
            key={ceremony.id}
            id={`ceremony-${ceremony.id}`}
            className={`relative overflow-hidden ${mood.bg} ${mood.text} py-20 sm:py-28`}
          >
            {/* Organic Blended Decorative Accent Image (Unique per ceremony) */}
            {ceremony.accentImage && ceremony.id !== "vivah" && (
              <div
                className={`pointer-events-none absolute -bottom-8 ${
                  imageFirst ? "right-0" : "left-0"
                } w-56 sm:w-72 h-56 sm:h-72 ${mood.blendAccent}`}
                aria-hidden="true"
              >
                <Image
                  src={ceremony.accentImage}
                  alt=""
                  fill
                  className="object-contain mask-radial-soft"
                />
              </div>
            )}

            <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Visual Plate Column */}
                <div
                  className={`lg:col-span-6 ${
                    imageFirst ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative">
                    <div
                      className={`relative overflow-hidden shadow-[0_32px_85px_rgba(0,0,0,0.28)] ${
                        index === 0
                          ? "aspect-[4/3] rounded-t-[200px] rounded-b-2xl"
                          : index === 1
                          ? "aspect-[5/4] rounded-3xl"
                          : index === 2
                          ? "aspect-[16/10] rounded-2xl"
                          : "aspect-[4/3] rounded-t-[180px] rounded-b-3xl"
                      }`}
                    >
                      <Image
                        src={ceremony.image}
                        alt={ceremony.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 580px"
                        className="object-cover"
                      />
                    </div>

                    {/* For Shubh Vivah, float the ceremonial elephant illustration organically */}
                    {ceremony.id === "vivah" && ceremony.accentImage && (
                      <div className="relative -mt-14 sm:-mt-20 ml-auto mr-2 w-48 sm:w-60 aspect-[4/3] pointer-events-none">
                        <Image
                          src={ceremony.accentImage}
                          alt="Hand-painted ceremonial Baraat elephant illustration"
                          fill
                          className="object-contain mix-blend-multiply"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-6 ${
                    imageFirst ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-crest text-3xl sm:text-4xl ${mood.accent}`}
                    >
                      {ceremony.code}
                    </span>
                    <span className={`h-px w-10 bg-current opacity-30`} />
                    <span
                      className={`text-[11px] uppercase tracking-[0.28em] ${mood.accent}`}
                    >
                      {ceremony.dayLabel} · {ceremony.dateLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl sm:text-5xl font-normal leading-[1.08]">
                    {ceremony.title}
                  </h3>
                  <p
                    className={`mt-2 font-editorial text-lg italic ${mood.accent}`}
                  >
                    {ceremony.sanskritSub}
                  </p>

                  <p
                    className={`mt-6 font-editorial text-2xl italic leading-snug ${mood.text}`}
                  >
                    &ldquo;{ceremony.poeticLine}&rdquo;
                  </p>

                  <p
                    className={`mt-4 text-sm sm:text-base leading-relaxed ${mood.muted}`}
                  >
                    {ceremony.description}
                  </p>

                  {/* Ceremony Metadata Frieze */}
                  <div
                    className={`mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-b ${mood.divider} py-5 text-sm`}
                  >
                    <div className="flex items-start gap-3">
                      <Clock className={`h-4 w-4 mt-0.5 shrink-0 ${mood.accent}`} />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.24em] opacity-70">
                          Muhurat &amp; Time
                        </p>
                        <p className="mt-0.5 font-medium">{ceremony.time}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className={`h-4 w-4 mt-0.5 shrink-0 ${mood.accent}`} />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.24em] opacity-70">
                          Palace Precinct
                        </p>
                        <p className="mt-0.5 font-medium">{ceremony.venue}</p>
                      </div>
                    </div>
                    <div className="sm:col-span-2 flex items-start gap-3">
                      <Sparkles
                        className={`h-4 w-4 mt-0.5 shrink-0 ${mood.accent}`}
                      />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.24em] opacity-70">
                          Dress &amp; Palette Guidance
                        </p>
                        <p className="mt-0.5 font-medium">{ceremony.attire}</p>
                      </div>
                    </div>
                  </div>

                  {/* Highlights & Calendar Action */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs opacity-80">
                      {ceremony.rituals.map((ritual, rIdx) => (
                        <span key={ritual}>
                          {rIdx > 0 && <span className="mr-4">·</span>}
                          {ritual}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => downloadIcs(ceremony)}
                      className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition ${mood.button}`}
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                      <span>Save to Calendar</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
