"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  CalendarPlus,
  Check,
  Clock,
  Heart,
  MapPin,
  Plane,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  GALLERY_FRAMES,
  GalleryFrame,
  INITIAL_BLESSINGS,
  LOVE_CHAPTERS,
  VIVAH_COUPLE,
  VIVAH_EVENTS,
  VivahBlessing,
  VivahEvent,
} from "@/data/vivahData";
import ToranVeilOpener from "./ToranVeilOpener";
import ShehnaiMusicFab from "./ShehnaiMusicFab";
import PanchMangalChakra from "./PanchMangalChakra";
import {
  AravalliPalaceSkyline,
  CeremonyRitualMotif,
  DiyaLampSvg,
  GaneshaKalashCrest,
  LotusWaveDivider,
  MarigoldPetalDrift,
  ToranBandanwar,
} from "./VivahIllustrations";

function getCountdown(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function downloadVivahIcs(ev: VivahEvent) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//VaidehiAndArjun//SwarnimVivah//EN",
    "BEGIN:VEVENT",
    `UID:${ev.id}@vaidehiarjun.in`,
    "DTSTAMP:20261204T120000Z",
    `DTSTART:${ev.startIso}`,
    `DTEND:${ev.endIso}`,
    `SUMMARY:${ev.title} — ${VIVAH_COUPLE.bride} & ${VIVAH_COUPLE.groom}`,
    `DESCRIPTION:${ev.description} Attire: ${ev.attire}`,
    `LOCATION:${ev.venueSpot}, ${VIVAH_COUPLE.venueName}, ${VIVAH_COUPLE.venueCity}`,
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

const BAND_TOP_HEX: Record<string, string> = {
  "haldi-phoolon-holi": "#f3a612",
  "mehendi-chooda": "#0a5847",
  "sangeet-mehfil": "#a61258",
  "shubh-vivah-pheras": "#840d22",
};

export default function SwarnimVivahPage() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [countdown, setCountdown] = useState<ReturnType<typeof getCountdown> | null>(
    null
  );
  const [lightbox, setLightbox] = useState<GalleryFrame | null>(null);

  // Interactive Sacred Diya Row (7 diyas, first 3 lit by default)
  const [litDiyas, setLitDiyas] = useState<boolean[]>([
    true,
    true,
    true,
    false,
    false,
    false,
    false,
  ]);
  const [diyaTotalCount, setDiyaTotalCount] = useState(108);

  // RSVP State
  const [blessings, setBlessings] = useState<VivahBlessing[]>(INITIAL_BLESSINGS);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    "Haldi & Phoolon Ki Holi",
    "Sangeet & Dholki Mehfil",
    "Baraat, Varmala & Pheras",
  ]);
  const [blessingText, setBlessingText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedEntry, setSubmittedEntry] = useState<VivahBlessing | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!opened) {
      document.body.classList.add("locked");
    } else {
      document.body.classList.remove("locked");
    }
    return () => document.body.classList.remove("locked");
  }, [opened]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 55);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const initTimer = setTimeout(() => {
      setCountdown(getCountdown(VIVAH_COUPLE.muhurthamIso));
    }, 0);
    const interval = setInterval(() => {
      setCountdown(getCountdown(VIVAH_COUPLE.muhurthamIso));
    }, 1000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal-up"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [opened]);

  useEffect(() => {
    let active = true;
    fetch("/api/rsvp")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.entries)) {
          setBlessings(data.entries);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function handleLightDiya(index: number) {
    setLitDiyas((prev) => {
      if (prev[index]) return prev;
      const next = [...prev];
      next[index] = true;
      return next;
    });
    if (!litDiyas[index]) {
      setDiyaTotalCount((c) => c + 1);
    }
  }

  function toggleEventChoice(title: string) {
    setSelectedEvents((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  }

  async function handleRsvpSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim()) {
      setErrorMsg("Please share your name to complete your RSVP card.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          relation,
          attending,
          guests,
          events: attending === "yes" ? selectedEvents : [],
          blessing: blessingText,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || "Unable to submit right now.");
      } else {
        if (Array.isArray(data?.entries)) {
          setBlessings(data.entries);
        }
        setSubmittedEntry(data?.entry ?? null);
        setName("");
        setRelation("");
        setBlessingText("");
      }
    } catch {
      setErrorMsg("Connection issue while saving your Ashirwad. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const litCount = litDiyas.filter(Boolean).length;

  return (
    <>
      <ToranVeilOpener
        onOpen={() => {
          setOpened(true);
          setMusicOn(true);
        }}
      />

      {opened && <MarigoldPetalDrift />}

      <ShehnaiMusicFab
        playing={musicOn}
        onToggle={() => setMusicOn((v) => !v)}
        visible={opened}
      />

      {/* Minimal Borderless Top Navigation */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          opened ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        } ${
          scrolled
            ? "bg-[#540616]/90 backdrop-blur-md border-b border-[#F7DC84]/25 py-3"
            : "bg-gradient-to-b from-[#2B0812]/80 to-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="font-display font-bold text-lg sm:text-xl tracking-wide text-[#FFF0B8] flex items-center gap-2"
          >
            <span>{VIVAH_COUPLE.bride}</span>
            <Heart className="w-4 h-4 text-[#F29F05] fill-[#F29F05]" />
            <span>{VIVAH_COUPLE.groom}</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.22em] text-[#FFF9EF]/85">
            <a href="#story" className="hover:text-[#F7DC84] transition-colors">
              Story
            </a>
            <a href="#events" className="hover:text-[#F7DC84] transition-colors">
              Celebrations
            </a>
            <a href="#rituals" className="hover:text-[#F7DC84] transition-colors">
              Sacred Rites
            </a>
            <a href="#gallery" className="hover:text-[#F7DC84] transition-colors">
              Gallery
            </a>
            <a href="#venue" className="hover:text-[#F7DC84] transition-colors">
              Palace
            </a>
            <a
              href="#rsvp"
              className="text-[#F7DC84] font-bold underline decoration-[#F7DC84]/60 underline-offset-4 hover:text-white"
            >
              RSVP
            </a>
          </nav>

          <a
            href="#rsvp"
            className="md:hidden text-xs font-bold uppercase tracking-[0.22em] text-[#F7DC84] underline underline-offset-4"
          >
            RSVP
          </a>
        </div>
      </header>

      <main id="top" className="relative">
        {/* ================================================================
            HERO — FULL-BLEED ROYAL PALACE MANDAP (NO CARDS)
           ================================================================ */}
        <section className="relative min-h-screen flex flex-col justify-between overflow-hidden">
          <Image
            src="/images/hero-royal-mandap.webp"
            alt="Royal Jaipur sandstone wedding mandap draped in marigolds over a lotus reflection pool"
            fill
            priority
            className="object-cover object-center"
          />

          {/* Warm Romantic Crimson & Twilight Scrim */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#2B0812]/80 via-[#480917]/45 to-[#840d22]"
            aria-hidden="true"
          />

          {/* Top Marigold Bandanwar Illustration */}
          <div className="relative z-10 pt-14 sm:pt-16">
            <ToranBandanwar className="w-full h-16 sm:h-20 opacity-95" />
          </div>

          {/* Center Monumental Typography */}
          <div className="relative z-10 mx-auto max-w-5xl px-5 py-10 text-center">
            <div className="flex flex-col items-center">
              <GaneshaKalashCrest className="w-16 h-16 sm:w-20 sm:h-20 text-[#F7DC84] mb-3" />
              <p className="font-hindi text-base sm:text-xl text-[#FFEAA3] tracking-wide">
                {VIVAH_COUPLE.sanskritBlessing}
              </p>
              <p className="mt-4 text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#FFF9EF]/85">
                With the Blessings of Both Families
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#FFF0B8]/90 font-editorial italic">
                {VIVAH_COUPLE.brideParents} &nbsp;·&nbsp; {VIVAH_COUPLE.groomParents}
              </p>
            </div>

            <h1 className="mt-6 font-display font-black text-6xl sm:text-8xl lg:text-[7.75rem] leading-[0.94] tracking-tight text-swarnim-gold drop-shadow-[0_12px_36px_rgba(0,0,0,0.55)]">
              {VIVAH_COUPLE.bride}
              <span className="block sm:inline font-editorial italic font-semibold text-4xl sm:text-6xl lg:text-7xl text-[#FFF9EF]/95 mx-3 sm:mx-5 my-1 sm:my-0">
                weds
              </span>
              {VIVAH_COUPLE.groom}
            </h1>

            <p className="mt-5 font-hindi text-2xl sm:text-3xl text-[#F7DC84]">
              {VIVAH_COUPLE.brideHindi} संग {VIVAH_COUPLE.groomHindi}
            </p>

            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-xl font-editorial italic text-[#FFF9EF]/92 leading-relaxed">
              {VIVAH_COUPLE.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm uppercase tracking-[0.26em] text-[#FFF0B8]">
              <span>{VIVAH_COUPLE.datesLabel}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F29F05]" />
              <span>{VIVAH_COUPLE.venueName}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F29F05]" />
              <span>{VIVAH_COUPLE.venueCity}</span>
            </div>
          </div>

          {/* Scroll Prompt */}
          <div className="relative z-10 pb-8 text-center">
            <a
              href="#countdown"
              className="inline-flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#FFF0B8]/80 hover:text-white transition-colors"
            >
              <span>Scroll the Royal Patrika</span>
              <span className="h-8 w-px bg-gradient-to-b from-[#F7DC84] to-transparent" />
            </a>
          </div>
        </section>

        {/* ================================================================
            BAND 1 — BORDERLESS MUHURAT COUNTDOWN (NO DIGIT BOXES / NO CARDS)
           ================================================================ */}
        <section
          id="countdown"
          className="surface-sindoor-mandap py-16 sm:py-24 px-5 sm:px-10 text-center"
        >
          <div className="mx-auto max-w-5xl reveal-up">
            <p className="font-hindi text-lg sm:text-xl text-[#F7DC84]">
              शुभ लग्न मुहूर्त · २९ नवम्बर २०२७ · सायं ६:१५ बजे
            </p>
            <h2 className="mt-2 font-display font-black text-3xl sm:text-5xl tracking-tight text-white">
              Until the Sacred Varmala &amp; Pheras
            </h2>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
              {[
                { label: "Days", value: countdown?.days ?? 0 },
                { label: "Hours", value: countdown?.hours ?? 0 },
                { label: "Minutes", value: countdown?.minutes ?? 0 },
                { label: "Seconds", value: countdown?.seconds ?? 0 },
              ].map((item, idx) => (
                <React.Fragment key={item.label}>
                  <div className="min-w-[82px] sm:min-w-[120px]">
                    <div className="font-display font-black text-5xl sm:text-7xl lg:text-8xl tabular-nums text-swarnim-gold leading-none">
                      {String(item.value).padStart(2, "0")}
                    </div>
                    <div className="mt-2 text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#FFF0B8]/80">
                      {item.label}
                    </div>
                  </div>
                  {idx < 3 && (
                    <DiyaLampSvg
                      lit
                      className="hidden sm:block w-10 h-10 shrink-0 opacity-90"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        <LotusWaveDivider topColor="#840d22" bottomColor="#fff9ef" />

        {/* ================================================================
            BAND 2 — OUR LOVE STORY (FLOWING ZARI THREAD, ZERO CARDS)
           ================================================================ */}
        <section
          id="story"
          className="surface-ivory-silk relative py-20 sm:py-28 px-5 sm:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24 reveal-up">
              <p className="font-hindi text-lg sm:text-xl text-[#B1122E]">
                हमारी प्रेम कथा · मानसून से मंडप तक
              </p>
              <h2 className="mt-2 font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#2B0812]">
                From First Chai to Forever
              </h2>
              <p className="mt-4 font-editorial italic text-lg sm:text-2xl text-[#6A2332]">
                Three seasons, two cities, and one golden thread woven by destiny.
              </p>
            </div>

            {/* Meandering Zari Golden Timeline */}
            <div className="relative">
              <div
                className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#D49926] to-transparent"
                aria-hidden="true"
              />

              <div className="space-y-20 sm:space-y-28">
                {LOVE_CHAPTERS.map((chap, idx) => {
                  const reverse = idx % 2 === 1;
                  return (
                    <article
                      key={chap.id}
                      className="relative grid grid-cols-1 md:grid-cols-12 items-center gap-10 md:gap-14 reveal-up"
                    >
                      {/* Center Zari Knot Dot */}
                      <div
                        className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-5 w-5 items-center justify-center rounded-full bg-[#B1122E] ring-4 ring-[#F7DC84]"
                        aria-hidden="true"
                      />

                      {/* Arch-masked Photo (Unboxed) */}
                      <div
                        className={`md:col-span-5 ${
                          reverse ? "md:order-2 md:col-start-8" : "md:col-start-1"
                        }`}
                      >
                        <div className="relative mx-auto max-w-sm">
                          <div className="arch-jharokha relative aspect-[4/5] overflow-hidden ring-2 ring-[#D49926]/65 ring-offset-4 ring-offset-[#fff9ef]">
                            <Image
                              src={chap.image}
                              alt={chap.imageAlt}
                              fill
                              className="object-cover transition-transform duration-700 hover:scale-105"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Open Editorial Text */}
                      <div
                        className={`md:col-span-5 ${
                          reverse
                            ? "md:order-1 md:col-start-1 md:text-right"
                            : "md:col-start-8"
                        }`}
                      >
                        <div
                          className={`flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#B1122E] font-semibold ${
                            reverse ? "md:justify-end" : ""
                          }`}
                        >
                          <span>{chap.year}</span>
                          <span className="h-px w-8 bg-[#D49926]" />
                          <span>{chap.place}</span>
                        </div>

                        <p className="mt-3 font-hindi text-xl text-[#D97706]">
                          {chap.hindiTag}
                        </p>

                        <h3 className="mt-1 font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#2B0812] leading-tight">
                          {chap.title}
                        </h3>

                        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4E1B28]">
                          {chap.story}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <LotusWaveDivider topColor="#fff9ef" bottomColor="#f3a612" flip />

        {/* ================================================================
            BAND 3 — FOUR VIBRANT CELEBRATION CHAPTERS (FULL-BLEED, ZERO CARDS)
           ================================================================ */}
        <section id="events" aria-label="Wedding Celebrations">
          {VIVAH_EVENTS.map((ev, idx) => {
            const nextEv = VIVAH_EVENTS[idx + 1];
            const bottomWaveColor = nextEv ? BAND_TOP_HEX[nextEv.id] : "#101936";
            const imgOnRight = idx % 2 === 0;
            const light = Boolean(ev.isLightSurface);

            return (
              <React.Fragment key={ev.id}>
                <div
                  className={`${ev.surfaceClass} relative overflow-hidden py-20 sm:py-28 px-5 sm:px-10`}
                >
                  <div className="mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16 reveal-up">
                      {/* Editorial Details Column */}
                      <div
                        className={`lg:col-span-6 ${
                          imgOnRight ? "lg:order-1" : "lg:order-2"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <CeremonyRitualMotif
                            motif={ev.motif}
                            className={`w-16 h-16 shrink-0 ${
                              light ? "text-[#7E0C20]" : "text-[#F7DC84]"
                            }`}
                          />
                          <div>
                            <p
                              className={`text-xs uppercase tracking-[0.3em] font-semibold ${
                                light ? "text-[#7E0C20]" : "text-[#F7DC84]"
                              }`}
                            >
                              {ev.chapter}
                            </p>
                            <p
                              className={`font-hindi text-xl sm:text-2xl mt-1 ${
                                light ? "text-[#2B0812]" : "text-[#FFEAA3]"
                              }`}
                            >
                              {ev.hindiTitle}
                            </p>
                          </div>
                        </div>

                        <h2
                          className={`mt-5 font-display font-black text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight ${
                            light ? "text-[#2B0812]" : "text-white"
                          }`}
                        >
                          {ev.title}
                        </h2>

                        {/* Hairline Schedule Row (No Card) */}
                        <div
                          className={`mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 border-y py-4 text-sm font-medium ${
                            light
                              ? "border-[#2B0812]/20 text-[#2B0812]"
                              : "border-[#F7DC84]/30 text-[#FFF0B8]"
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            <Clock className="w-4 h-4 shrink-0" />
                            {ev.dateLabel} · {ev.timeLabel}
                          </span>
                          <span className="inline-flex items-center gap-2">
                            <MapPin className="w-4 h-4 shrink-0" />
                            {ev.venueSpot}
                          </span>
                        </div>

                        <p
                          className={`mt-6 text-base sm:text-lg leading-relaxed ${
                            light ? "text-[#3B0F1A]" : "text-[#FFF9EF]/88"
                          }`}
                        >
                          {ev.description}
                        </p>

                        <p
                          className={`mt-3 font-editorial italic text-lg ${
                            light ? "text-[#631726]" : "text-[#F7DC84]"
                          }`}
                        >
                          ✦ {ev.ritualNote}
                        </p>

                        {/* Silk Thread Attire Palette + Calendar Action */}
                        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
                          <div>
                            <span
                              className={`block text-[11px] uppercase tracking-[0.26em] font-semibold ${
                                light ? "text-[#540616]" : "text-[#F7DC84]/85"
                              }`}
                            >
                              Attire Palette · {ev.attire}
                            </span>
                            <div className="mt-2.5 flex items-center gap-3">
                              {ev.swatches.map((sw) => (
                                <span
                                  key={sw.name}
                                  className="inline-flex items-center gap-2 text-xs font-medium"
                                >
                                  <span
                                    className="h-5 w-5 rounded-full ring-2 ring-white/70 shadow-sm"
                                    style={{ backgroundColor: sw.hex }}
                                  />
                                  <span className={light ? "text-[#2B0812]" : "text-[#FFF9EF]/90"}>
                                    {sw.name}
                                  </span>
                                </span>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => downloadVivahIcs(ev)}
                            className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] underline underline-offset-8 transition-opacity hover:opacity-80 cursor-pointer ${
                              light ? "text-[#2B0812]" : "text-[#F7DC84]"
                            }`}
                          >
                            <CalendarPlus className="w-4 h-4" />
                            Save to Calendar
                          </button>
                        </div>
                      </div>

                      {/* Unboxed Arch-Clipped .webp Scene */}
                      <div
                        className={`lg:col-span-6 ${
                          imgOnRight ? "lg:order-2" : "lg:order-1"
                        }`}
                      >
                        <div className="relative mx-auto max-w-xl">
                          <div
                            className={`arch-jharokha relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden ring-2 ring-offset-4 ${
                              light
                                ? "ring-[#7E0C20]/45 ring-offset-[#e89109]"
                                : "ring-[#F7DC84]/60 ring-offset-transparent"
                            }`}
                          >
                            <Image
                              src={ev.image}
                              alt={ev.imageAlt}
                              fill
                              className="object-cover transition-transform duration-700 hover:scale-105"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <LotusWaveDivider
                  topColor={BAND_TOP_HEX[ev.id]}
                  bottomColor={bottomWaveColor}
                  flip={idx % 2 === 1}
                />
              </React.Fragment>
            );
          })}
        </section>

        {/* ================================================================
            BAND 4 — INTERACTIVE PANCH-MANGAL RITUAL CHAKRA (ZERO CARDS)
           ================================================================ */}
        <PanchMangalChakra />

        <LotusWaveDivider topColor="#101936" bottomColor="#f8ecda" />

        {/* ================================================================
            BAND 5 — EDITORIAL ARCH GALLERY (UNBOXED .WEBP + LIGHTBOX)
           ================================================================ */}
        <section
          id="gallery"
          className="surface-sandstone-cream py-20 sm:py-28 px-5 sm:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal-up">
              <div>
                <p className="font-hindi text-lg sm:text-xl text-[#B1122E]">
                  शाही झलकियाँ · Royal Glimpses
                </p>
                <h2 className="mt-2 font-display font-black text-4xl sm:text-6xl tracking-tight text-[#2B0812]">
                  A Celebration in Vivid Hues
                </h2>
              </div>
              <p className="max-w-md font-editorial italic text-lg text-[#5E1E2D]">
                Click any palace arch to view the full wedding moodboard in high detail.
              </p>
            </div>

            {/* Staggered Unboxed Arch Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 reveal-up">
              {GALLERY_FRAMES.map((frame, idx) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setLightbox(frame)}
                  className={`group text-left focus:outline-none cursor-pointer ${
                    idx % 3 === 1 ? "lg:translate-y-8" : ""
                  }`}
                >
                  <div className="arch-dome relative aspect-[4/5] overflow-hidden ring-1 ring-[#D49926]/65">
                    <Image
                      src={frame.src}
                      alt={frame.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between border-b border-[#2B0812]/15 pb-3">
                    <span className="font-display font-bold text-xl text-[#2B0812] group-hover:text-[#B1122E] transition-colors">
                      {frame.caption}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B13] font-semibold">
                      {frame.tag}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            BAND 6 — SAMODE PALACE VENUE & INTERACTIVE DIYA BLESSING ROW
           ================================================================ */}
        <section id="venue" className="surface-sandstone-cream pt-12 pb-24">
          {/* Full-bleed Destination Banner */}
          <div className="relative h-[420px] sm:h-[520px] w-full overflow-hidden">
            <Image
              src="/images/palace-destination.webp"
              alt="Samode Palace sandstone heritage domes nestled against the Aravalli Hills at sunset"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B0812]/90 via-[#2B0812]/35 to-transparent" />

            <div className="relative z-10 flex h-full flex-col justify-end max-w-6xl mx-auto px-5 sm:px-10 pb-12">
              <p className="font-hindi text-lg sm:text-xl text-[#F7DC84]">
                विवाह स्थल · समोद पैलेस, जयपुर
              </p>
              <h2 className="mt-2 font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight">
                {VIVAH_COUPLE.venueName}
              </h2>
              <p className="mt-2 text-sm sm:text-base uppercase tracking-[0.26em] text-[#FFF0B8]">
                {VIVAH_COUPLE.venueCity} · 45 Minutes from Jaipur International Airport
              </p>
            </div>
          </div>

          {/* Illustrated Palace Skyline Silhouette */}
          <div className="mx-auto max-w-6xl px-5 sm:px-10 -mt-2 text-[#B1122E]">
            <AravalliPalaceSkyline className="w-full h-20 sm:h-28" />
          </div>

          {/* Unboxed 3-Column Hairline-Divided Hospitality Notes */}
          <div className="mx-auto max-w-6xl px-5 sm:px-10 mt-10 reveal-up">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#2B0812]/15">
              <div className="py-6 md:py-0 md:pr-8">
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#B1122E] font-bold">
                  <Plane className="w-4 h-4" />
                  Royal Arrivals
                </span>
                <h3 className="mt-3 font-display font-bold text-2xl text-[#2B0812]">
                  Chauffeur Transfers
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#4E1B28] leading-relaxed">
                  Dedicated heritage-fleet transfers await at Jaipur Airport (JAI) and Jaipur Junction from 27 Nov morning. Share your flight details in your RSVP note.
                </p>
              </div>

              <div className="py-6 md:py-0 md:px-8">
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#B1122E] font-bold">
                  <Sparkles className="w-4 h-4" />
                  Palace Hospitality
                </span>
                <h3 className="mt-3 font-display font-bold text-2xl text-[#2B0812]">
                  Suite Check-In
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#4E1B28] leading-relaxed">
                  Guests are welcomed with rosewater tilak, kesar-badam milk, and traditional bandhani pagris. Early check-in opens at 9:30 AM on Saturday.
                </p>
              </div>

              <div className="py-6 md:py-0 md:pl-8">
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#B1122E] font-bold">
                  <MapPin className="w-4 h-4" />
                  Dress &amp; Weather
                </span>
                <h3 className="mt-3 font-display font-bold text-2xl text-[#2B0812]">
                  November Evenings
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#4E1B28] leading-relaxed">
                  Sunlit afternoons around 25°C melt into crisp 13°C Aravalli nights—pack pashmina shawls or velvet bandhgalas for the Sangeet and Pheras.
                </p>
              </div>
            </div>
          </div>

          {/* Unique Interactive Element #2: Akhand Jyoti Sacred Diya Lighting */}
          <div className="mx-auto max-w-4xl px-5 sm:px-10 mt-20 text-center reveal-up">
            <div className="border-t border-[#D49926]/45 pt-14">
              <p className="font-hindi text-lg sm:text-xl text-[#B1122E]">
                अखण्ड ज्योति · दीप प्रज्वलन
              </p>
              <h3 className="mt-2 font-display font-black text-3xl sm:text-5xl text-[#2B0812]">
                Light a Sacred Diya for the Couple
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#5E1E2D] max-w-xl mx-auto">
                Tap an unlit earthen brass lamp below to offer a glowing blessing of warmth and prosperity.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-7">
                {litDiyas.map((isLit, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleLightDiya(i)}
                    aria-label={isLit ? `Diya ${i + 1} is lit` : `Light Diya ${i + 1}`}
                    className={`group flex flex-col items-center gap-1 transition-transform duration-300 cursor-pointer focus:outline-none ${
                      isLit ? "scale-105" : "hover:scale-110 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <DiyaLampSvg lit={isLit} className="w-14 h-14 sm:w-16 sm:h-16" />
                    <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#7E0C20]">
                      {isLit ? "Lit" : "Tap"}
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-6 font-editorial italic text-lg sm:text-xl text-[#7E0C20]">
                {diyaTotalCount} sacred diyas glowing for Vaidehi &amp; Arjun ({litCount}/7 lit in your courtyard)
              </p>
            </div>
          </div>
        </section>

        <LotusWaveDivider topColor="#f8ecda" bottomColor="#540616" />

        {/* ================================================================
            BAND 7 — RSVP SECTION (THE ONLY CARDS ON THE WEBSITE!)
           ================================================================ */}
        <section
          id="rsvp"
          className="surface-royal-rsvp relative py-20 sm:py-28 px-5 sm:px-10"
        >
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12 reveal-up">
              <p className="font-hindi text-lg sm:text-xl text-[#F7DC84]">
                स्नेह निमंत्रण एवं आशीर्वाद · कृपया उत्तर दें
              </p>
              <h2 className="mt-2 font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-swarnim-gold">
                The Royal RSVP Card
              </h2>
              <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-[#FFF0B8]/85">
                Kindly confirm your presence by 10 October 2027 so both families may prepare your Samode Palace suite and welcome.
              </p>
            </div>

            {/* CARD 1: THE HEIRLOOM ROYAL WEDDING RSVP CARD */}
            <div className="royal-rsvp-card rounded-3xl p-6 sm:p-12 reveal-up">
              <div className="flex flex-col items-center text-center border-b border-[#D4A537]/45 pb-7 mb-8">
                <GaneshaKalashCrest className="w-14 h-14 text-[#B1122E] mb-2" />
                <span className="text-[11px] uppercase tracking-[0.34em] text-[#9A6B13] font-bold">
                  Shubh Vivah Patrika · Samode Palace
                </span>
                <h3 className="mt-2 font-display font-black text-3xl sm:text-4xl text-[#2B0812]">
                  Grace Our Celebrations
                </h3>
              </div>

              {submittedEntry && (
                <div className="mb-8 rounded-2xl border border-[#0A5847]/35 bg-[#0A5847]/10 p-5 text-center">
                  <p className="inline-flex items-center gap-2 font-display font-bold text-xl text-[#0A5847]">
                    <Check className="w-5 h-5" />
                    Dhanyavaad, {submittedEntry.name}!
                  </p>
                  <p className="mt-1 text-sm text-[#2B0812]/80">
                    Your response and Ashirwad have been lovingly inscribed in the family keepsake below.
                  </p>
                </div>
              )}

              <form onSubmit={handleRsvpSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-xs uppercase tracking-[0.22em] font-bold text-[#7E0C20] mb-2"
                    >
                      Guest Full Name *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Vikram & Meera Deshpande"
                      className="w-full rounded-xl border border-[#D4A537]/70 bg-white/85 px-4 py-3 text-sm text-[#2B0812] placeholder:text-[#2B0812]/40 focus:border-[#B1122E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-relation"
                      className="block text-xs uppercase tracking-[0.22em] font-bold text-[#7E0C20] mb-2"
                    >
                      Relation &amp; City
                    </label>
                    <input
                      id="rsvp-relation"
                      type="text"
                      value={relation}
                      onChange={(e) => setRelation(e.target.value)}
                      placeholder="e.g. Bride's Cousin · Mumbai"
                      className="w-full rounded-xl border border-[#D4A537]/70 bg-white/85 px-4 py-3 text-sm text-[#2B0812] placeholder:text-[#2B0812]/40 focus:border-[#B1122E] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Attendance Toggle */}
                <div>
                  <span className="block text-xs uppercase tracking-[0.22em] font-bold text-[#7E0C20] mb-2">
                    Will You Join Us in Jaipur?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttending("yes")}
                      className={`rounded-xl border px-4 py-3.5 text-sm font-bold transition-all cursor-pointer ${
                        attending === "yes"
                          ? "border-[#B1122E] bg-[#B1122E] text-[#FFF9EF] shadow-md"
                          : "border-[#D4A537]/60 bg-white/60 text-[#2B0812] hover:bg-white"
                      }`}
                    >
                      ✦ Joyfully Attending in Person
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending("no")}
                      className={`rounded-xl border px-4 py-3.5 text-sm font-bold transition-all cursor-pointer ${
                        attending === "no"
                          ? "border-[#2B0812] bg-[#2B0812] text-[#FFF9EF] shadow-md"
                          : "border-[#D4A537]/60 bg-white/60 text-[#2B0812] hover:bg-white"
                      }`}
                    >
                      Sending Ashirwad From Afar
                    </button>
                  </div>
                </div>

                {attending === "yes" && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-center">
                      <div>
                        <label
                          htmlFor="rsvp-guests"
                          className="block text-xs uppercase tracking-[0.22em] font-bold text-[#7E0C20] mb-2"
                        >
                          Number of Guests
                        </label>
                        <select
                          id="rsvp-guests"
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="w-full rounded-xl border border-[#D4A537]/70 bg-white/85 px-4 py-3 text-sm text-[#2B0812] focus:border-[#B1122E] focus:outline-none"
                        >
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <span className="block text-xs uppercase tracking-[0.22em] font-bold text-[#7E0C20] mb-2">
                          Ceremonies You Will Grace
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {VIVAH_EVENTS.map((ev) => {
                            const active = selectedEvents.includes(ev.title);
                            return (
                              <button
                                key={ev.id}
                                type="button"
                                onClick={() => toggleEventChoice(ev.title)}
                                className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                                  active
                                    ? "border-[#0A5847] bg-[#0A5847] text-[#FFF9EF]"
                                    : "border-[#D4A537]/60 bg-white/70 text-[#2B0812]"
                                }`}
                              >
                                {active ? "✓ " : "+ "}
                                {ev.title.split("&")[0].trim()}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="rsvp-blessing"
                    className="block text-xs uppercase tracking-[0.22em] font-bold text-[#7E0C20] mb-2"
                  >
                    Ashirwad &amp; Travel / Dietary Note
                  </label>
                  <textarea
                    id="rsvp-blessing"
                    rows={3}
                    value={blessingText}
                    onChange={(e) => setBlessingText(e.target.value)}
                    placeholder="Share a warm blessing for Vaidehi & Arjun, or mention your arrival flight / dietary preference..."
                    className="w-full rounded-xl border border-[#D4A537]/70 bg-white/85 px-4 py-3 text-sm text-[#2B0812] placeholder:text-[#2B0812]/40 focus:border-[#B1122E] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-sm font-semibold text-[#B1122E]">{errorMsg}</p>
                )}

                <div className="pt-2 text-center">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#8D0B21] via-[#B1122E] to-[#8D0B21] px-10 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#FFF0B8] shadow-[0_12px_28px_rgba(141,11,33,0.35)] transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? "Inscribing RSVP..." : "Send Royal RSVP & Ashirwad"}
                  </button>
                </div>
              </form>
            </div>

            {/* CARD 2: COMPANION FAMILY ASHIRWAD GUESTBOOK CARD (Inside RSVP Section) */}
            <div className="royal-rsvp-card rounded-3xl p-6 sm:p-10 mt-10 reveal-up">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#D4A537]/40 pb-4 mb-6">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.28em] text-[#9A6B13] font-bold">
                    Live Family Guestbook
                  </span>
                  <h4 className="font-display font-bold text-2xl sm:text-3xl text-[#2B0812]">
                    Blessings &amp; Warm Wishes ({blessings.length})
                  </h4>
                </div>
                <span className="font-hindi text-lg text-[#B1122E]">
                  सपरिवार आशीर्वाद
                </span>
              </div>

              <div className="divide-y divide-[#D4A537]/30">
                {blessings.slice(0, 6).map((b) => (
                  <div key={b.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="font-display font-bold text-lg text-[#2B0812]">
                          {b.name}
                        </span>
                        <span className="ml-2 text-xs uppercase tracking-[0.18em] text-[#9A6B13] font-semibold">
                          · {b.relation}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[#7E0C20]">
                        {b.attending === "yes"
                          ? `Attending · ${b.guests} ${b.guests === 1 ? "Guest" : "Guests"}`
                          : "Blessings from Afar"}
                      </span>
                    </div>
                    <p className="mt-1.5 font-editorial italic text-base sm:text-lg text-[#4E1B28]">
                      “{b.blessing}”
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#2B0812] text-[#FFF0B8] py-12 px-5 text-center border-t border-[#F7DC84]/25">
        <GaneshaKalashCrest className="w-12 h-12 mx-auto text-[#F7DC84] mb-3" />
        <p className="font-display font-black text-2xl sm:text-3xl text-swarnim-gold">
          {VIVAH_COUPLE.bride} &amp; {VIVAH_COUPLE.groom}
        </p>
        <p className="mt-2 font-hindi text-base text-[#F7DC84]/85">
          शुभम भवतु · २७–२९ नवम्बर २०२७ · समोद पैलेस, जयपुर
        </p>
        <p className="mt-4 text-xs uppercase tracking-[0.26em] text-[#FFF9EF]/55">
          Sharma &amp; Malhotra Families · Crafted with Love
        </p>
      </footer>

      {/* Lightbox Modal for Gallery */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-5 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute -top-12 right-0 inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#FFF0B8] hover:text-white cursor-pointer"
            >
              <span>Close</span>
              <X className="w-5 h-5" />
            </button>
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl ring-1 ring-[#F7DC84]/50">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                className="object-contain bg-black"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-[#FFF0B8]">
              <p className="font-display font-bold text-xl">{lightbox.caption}</p>
              <span className="text-xs uppercase tracking-[0.24em] text-[#F7DC84]">
                {lightbox.tag}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
