"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  CalendarPlus,
  Check,
  Clock,
  Compass,
  Heart,
  MapPin,
  Plane,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  INITIAL_ROYAL_BLESSINGS,
  ROYAL_COUPLE,
  ROYAL_EVENTS,
  ROYAL_GALLERY,
  RoyalBlessing,
  RoyalEvent,
} from "@/data/rajwadaData";
import PalaceDoorReveal from "./PalaceDoorReveal";
import RoyalMusicFab from "./RoyalMusicFab";
import {
  MashalTorchIllustration,
  RajputPalaceSkyline,
  RosePetalDrift,
  RoyalArchDivider,
  RoyalEventEmblem,
  RoyalPeacockCrest,
} from "./RoyalIllustrations";

function getTimeLeft(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function downloadRoyalIcs(ev: RoyalEvent) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//RheaAndVeer//RajwadaMehfil//EN",
    "BEGIN:VEVENT",
    `UID:${ev.id}@rheaveer.in`,
    "DTSTAMP:20261203T153000Z",
    `DTSTART:${ev.startIso}`,
    `DTEND:${ev.endIso}`,
    `SUMMARY:${ev.title} — ${ROYAL_COUPLE.bride} & ${ROYAL_COUPLE.groom}`,
    `DESCRIPTION:${ev.description} Attire: ${ev.attire}`,
    `LOCATION:${ev.venueArea}, ${ROYAL_COUPLE.venueName}, ${ROYAL_COUPLE.venueCity}`,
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

const BAND_THEME_CLASSES: Record<RoyalEvent["theme"], string> = {
  emerald: "surface-royal-emerald text-[#FFF8EB]",
  burgundy: "surface-palace-burgundy text-[#FFF8EB]",
  saffron:
    "bg-gradient-to-br from-[#D97706] via-[#B45309] to-[#7F1D1D] text-[#FFF8EB]",
  velvet:
    "bg-gradient-to-br from-[#580A18] via-[#701A75] to-[#4A0916] text-[#FFF8EB]",
};

export default function RajwadaPage() {
  const [entered, setEntered] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [timeLeft, setTimeLeft] = useState<ReturnType<typeof getTimeLeft> | null>(
    null
  );
  const [lightbox, setLightbox] = useState<(typeof ROYAL_GALLERY)[number] | null>(
    null
  );

  const [blessings, setBlessings] = useState<RoyalBlessing[]>(
    INITIAL_ROYAL_BLESSINGS
  );
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    "Rajwada Sangeet & Sufi Mehfil",
    "Shahi Baraat, Varmala & Pheras",
    "Darbar-e-Khas Royal Banquet",
  ]);
  const [blessingText, setBlessingText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedEntry, setSubmittedEntry] = useState<RoyalBlessing | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!entered) {
      document.body.classList.add("locked");
    } else {
      document.body.classList.remove("locked");
    }
    return () => document.body.classList.remove("locked");
  }, [entered]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 45);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const init = setTimeout(() => {
      setTimeLeft(getTimeLeft(ROYAL_COUPLE.muhurthamIso));
    }, 0);
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(ROYAL_COUPLE.muhurthamIso));
    }, 1000);
    return () => {
      clearTimeout(init);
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
  }, [entered]);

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

  function toggleEvent(title: string) {
    setSelectedEvents((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim()) {
      setErrorMsg("Please share your name to record your royal RSVP.");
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
          events: selectedEvents,
          blessing: blessingText,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || "Unable to record your blessing right now.");
      } else {
        if (Array.isArray(data.entries)) {
          setBlessings(data.entries);
        }
        setSubmittedEntry(data.entry ?? null);
        setName("");
        setRelation("");
        setBlessingText("");
      }
    } catch {
      setErrorMsg("Network pause — please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PalaceDoorReveal
        onEnter={() => {
          setEntered(true);
          setMusicOn(true);
        }}
      />

      <RosePetalDrift active={entered} />

      <RoyalMusicFab
        visible={entered}
        playing={musicOn}
        onToggle={() => setMusicOn((v) => !v)}
      />

      {/* Sticky Royal Header */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#3E0712]/92 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-xl"
            : "bg-gradient-to-b from-[#240309]/80 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between text-[#FFF8EB]">
          <a href="#top" className="flex items-center gap-3 group">
            <span className="font-devanagari text-sm text-[#FDE68A]">
              ॥ शुभ विवाह ॥
            </span>
            <span className="hidden sm:inline-block h-4 w-px bg-[#D4AF37]/45" />
            <span className="font-display font-bold text-lg sm:text-xl tracking-wide group-hover:text-[#FDE68A] transition-colors">
              {ROYAL_COUPLE.bride}{" "}
              <span className="font-editorial italic text-[#D4AF37]">&amp;</span>{" "}
              {ROYAL_COUPLE.groom}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.22em] font-semibold text-[#FFF8EB]/90">
            <a href="#story" className="hover:text-[#FDE68A] transition-colors">
              Our Story
            </a>
            <a href="#celebrations" className="hover:text-[#FDE68A] transition-colors">
              Celebrations
            </a>
            <a href="#venue" className="hover:text-[#FDE68A] transition-colors">
              Sheesh Mahal
            </a>
            <a href="#gallery" className="hover:text-[#FDE68A] transition-colors">
              Moments
            </a>
            <a
              href="#rsvp"
              className="rounded-full border border-[#D4AF37]/75 px-5 py-2 text-[#FDE68A] hover:bg-[#D4AF37] hover:text-[#2C100B] transition-colors"
            >
              Royal RSVP
            </a>
          </nav>
        </div>
      </header>

      <main className="w-full overflow-x-hidden">
        {/* ================= 1. FULL-BLEED ROYAL PALACE HERO ================= */}
        <section
          id="top"
          className="relative min-h-screen flex flex-col justify-end pb-16 sm:pb-24 pt-28 px-5 sm:px-10 bg-[#2A050C] text-[#FFF8EB] overflow-hidden"
        >
          <div className="absolute inset-0">
            <Image
              src="/images/hero-rajwada-couple.jpg"
              alt="Rhea and Veer on the candlelit Jodhpur palace terrace at twilight"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(36,3,9,0.62) 0%, rgba(36,3,9,0.22) 38%, rgba(54,8,16,0.58) 70%, rgba(13,59,46,0.92) 100%)",
              }}
            />
          </div>

          <div className="relative z-20 max-w-5xl mx-auto text-center">
            <p className="font-devanagari text-base sm:text-xl text-[#FDE68A] tracking-wider mb-3">
              ॥ श्री गणेशाय नमः ॥ &nbsp;·&nbsp; शाही विवाह उत्सव
            </p>
            <p className="text-xs sm:text-sm uppercase tracking-[0.34em] font-semibold text-[#FDE68A]/90">
              With the Royal Blessings of
            </p>
            <p className="mt-2 font-editorial italic text-lg sm:text-2xl text-[#FFF8EB]/95 max-w-3xl mx-auto">
              {ROYAL_COUPLE.brideParents} <span className="text-[#D4AF37]">&amp;</span>{" "}
              {ROYAL_COUPLE.groomParents}
            </p>

            <h1 className="mt-5 font-display font-black tracking-tight leading-[0.9] text-[#FFF8EB] drop-shadow-[0_12px_36px_rgba(0,0,0,0.65)]">
              <span className="text-[3.75rem] sm:text-[6rem] md:text-[7.75rem]">
                {ROYAL_COUPLE.bride}
              </span>
              <span className="font-editorial italic font-semibold text-[#D4AF37] text-[2.75rem] sm:text-[4.5rem] px-3 sm:px-5">
                &amp;
              </span>
              <span className="text-[3.75rem] sm:text-[6rem] md:text-[7.75rem]">
                {ROYAL_COUPLE.groom}
              </span>
            </h1>

            <div className="w-48 h-[2px] gold-hairline mx-auto my-6" />

            <p className="font-editorial text-xl sm:text-3xl font-semibold text-[#FDE68A]">
              {ROYAL_COUPLE.weddingDates} &nbsp;·&nbsp; {ROYAL_COUPLE.venueCity}
            </p>
            <p className="mt-2 text-sm sm:text-base text-[#FFF8EB]/85 max-w-xl mx-auto">
              Three candlelit nights of Sufi melodies, rose-petal Baraats, and royal Mewar hospitality at Umaid Heritage Haveli.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-6">
              <a
                href="#rsvp"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FDE68A] via-[#D4AF37] to-[#B45309] px-8 py-4 text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-[#2C100B] shadow-[0_14px_34px_rgba(212,175,55,0.42)] hover:scale-[1.03] transition-transform"
              >
                <Sparkles className="w-4 h-4" />
                Grace Us With Your RSVP
              </a>
              <a
                href="#celebrations"
                className="inline-flex items-center rounded-full border-2 border-[#FDE68A]/75 px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#FFF8EB] hover:bg-[#FDE68A]/15 transition-colors"
              >
                Royal Itinerary
              </a>
            </div>
          </div>
        </section>

        {/* ================= 2. ROYAL EMERALD COUNTDOWN (NO CARDS) ================= */}
        <section className="surface-royal-emerald text-[#FFF8EB] py-16 sm:py-24 px-5 sm:px-10 relative overflow-hidden">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">
            <div className="hidden lg:block shrink-0">
              <MashalTorchIllustration className="w-20 h-48" />
            </div>

            <div className="flex-1 text-center reveal-up">
              <RoyalPeacockCrest className="w-32 h-14 mx-auto mb-3" />
              <p className="text-xs uppercase tracking-[0.32em] font-bold text-[#FDE68A]">
                Subha Muhurtham Countdown
              </p>
              <h2 className="mt-2 font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight">
                Until the Palace Diyas Awaken
              </h2>
              <p className="mt-2 font-editorial italic text-xl sm:text-2xl text-[#FDE68A]/90">
                {ROYAL_COUPLE.muhurthamDisplay}
              </p>

              {/* Open Sculptural Countdown Numerals — ZERO CARDS */}
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-8 items-center">
                {[
                  { label: "Days", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
                  { label: "Hours", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
                  { label: "Minutes", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
                  { label: "Seconds", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
                ].map((unit, i) => (
                  <div key={unit.label} className="relative flex flex-col items-center">
                    {i > 0 && (
                      <span
                        aria-hidden="true"
                        className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 text-[#D4AF37]/50 text-2xl"
                      >
                        ✦
                      </span>
                    )}
                    <span className="font-display font-black text-6xl sm:text-7xl md:text-8xl leading-none text-[#FDE68A] tabular-nums">
                      {unit.value}
                    </span>
                    <span className="mt-3 h-[2px] w-10 bg-[#D4AF37]/70" />
                    <span className="mt-2 text-xs uppercase tracking-[0.26em] font-bold text-[#FFF8EB]/85">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:block shrink-0">
              <MashalTorchIllustration className="w-20 h-48" />
            </div>
          </div>
        </section>

        <RoyalArchDivider topColor="#0D3B2E" bottomColor="#FBF2E3" />

        {/* ================= 3. ROYAL ROMANTIC STORY (ROSEWATER IVORY) ================= */}
        <section
          id="story"
          className="surface-rosewater-ivory py-20 sm:py-28 px-5 sm:px-10 relative"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Arched Jharokha Couple Portrait */}
            <div className="lg:col-span-5 flex justify-center reveal-up">
              <div className="relative w-full max-w-md">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3.5 jharokha-arch border-2 border-dashed border-[#D4AF37]/65 pointer-events-none"
                />
                <div className="relative h-[430px] sm:h-[520px] w-full jharokha-arch overflow-hidden shadow-[0_26px_65px_rgba(74,9,22,0.24)]">
                  <Image
                    src="/images/couple-jharokha.jpg"
                    alt="Rhea and Veer holding hands beneath rose-draped sandstone arch"
                    fill
                    sizes="(max-width: 1024px) 100vw, 448px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Open Prose & Timeline (Zero Cards) */}
            <div className="lg:col-span-7 space-y-8 reveal-up">
              <p className="text-xs uppercase tracking-[0.3em] font-bold text-[#9F1239]">
                Our Royal Tale · प्रेम कथा
              </p>
              <h2 className="font-display font-black text-4xl sm:text-6xl text-[#2C100B] leading-[1.03]">
                Written in Starlight{" "}
                <span className="font-editorial italic font-semibold text-[#881337]">
                  Across Rajasthan
                </span>
              </h2>
              <p className="font-editorial text-2xl sm:text-3xl leading-relaxed text-[#4A2014]">
                <span className="float-left font-display font-black text-6xl sm:text-7xl text-[#881337] leading-[0.8] mr-3 mt-1">
                  F
                </span>
                rom an impromptu dusk boat ride across Lake Pichola to a lantern-lit promise overlooking Mehrangarh Fort, our journey has been painted in sandstone gold, crimson rose petals, and the quiet joy of coming home to one another.
              </p>

              <div className="pl-8 space-y-7 border-l-2 border-[#D4AF37]/70 pt-2">
                {[
                  {
                    when: "Nov 2024 · Udaipur",
                    title: "A Monsoon Evening by the Lake",
                    note: "Two strangers sharing umbrellas and saffron kahwa while palace lanterns flickered across the water.",
                  },
                  {
                    when: "Jan 2026 · Jodhpur",
                    title: "The Rooftop Proposal",
                    note: "Beneath a winter sky of floating wish-lanterns and marigold strings, Veer asked for forever.",
                  },
                  {
                    when: "Nov 2027 · Sheesh Mahal",
                    title: "Seven Vows Around Agni",
                    note: "Now both houses invite you to witness our royal Baraat, Varmala, and Saptapadi.",
                  },
                ].map((m) => (
                  <div key={m.when} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full bg-[#881337] ring-4 ring-[#FDE68A]"
                    />
                    <p className="text-xs uppercase tracking-[0.25em] font-bold text-[#B45309]">
                      {m.when}
                    </p>
                    <h3 className="font-display font-bold text-2xl text-[#2C100B] mt-0.5">
                      {m.title}
                    </h3>
                    <p className="text-base text-[#5C2B1E] mt-1">{m.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <RoyalArchDivider topColor="#FBF2E3" bottomColor="#0D3B2E" />

        {/* ================= 4. FOUR ROYAL CELEBRATIONS (CARDLESS CHAPTERS) ================= */}
        <section id="celebrations" className="relative overflow-hidden">
          <div className="surface-royal-emerald text-[#FFF8EB] pt-14 pb-12 px-5 sm:px-10 text-center">
            <p className="font-devanagari text-lg text-[#FDE68A]">
              ॥ शाही उत्सव ॥
            </p>
            <h2 className="mt-1 font-display font-black text-4xl sm:text-6xl">
              The Royal Celebrations
            </h2>
            <p className="mt-3 font-editorial italic text-xl sm:text-2xl text-[#FDE68A]/90">
              {ROYAL_COUPLE.quote}
            </p>
          </div>

          {ROYAL_EVENTS.map((ev, idx) => (
            <div
              key={ev.id}
              className={`${BAND_THEME_CLASSES[ev.theme]} py-16 sm:py-22 px-5 sm:px-10 border-t border-[#D4AF37]/30`}
            >
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center reveal-up">
                <div
                  className={`lg:col-span-4 flex items-center gap-6 ${
                    idx % 2 === 1 ? "lg:order-2 lg:justify-end" : ""
                  }`}
                >
                  <span className="font-display font-black text-7xl sm:text-8xl text-[#FDE68A]/25 leading-none select-none">
                    {ev.number}
                  </span>
                  <RoyalEventEmblem motif={ev.motif} className="w-28 h-28 shrink-0" />
                </div>

                <div className={`lg:col-span-8 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <p className="font-devanagari text-sm sm:text-base font-bold text-[#FDE68A]">
                    {ev.hindiTag}
                  </p>
                  <h3 className="mt-1.5 font-display font-black text-3xl sm:text-5xl leading-tight">
                    {ev.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm sm:text-base font-semibold text-[#FDE68A]/90">
                    <span className="inline-flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {ev.dateLabel} · {ev.timeLabel}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {ev.venueArea}
                    </span>
                  </div>
                  <p className="mt-4 text-base sm:text-lg text-[#FFF8EB]/90 leading-relaxed max-w-2xl">
                    {ev.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#D4AF37]/30 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#FDE68A]">
                        Attire:
                      </span>
                      {ev.swatches.map((s) => (
                        <span
                          key={s.name}
                          title={s.name}
                          className="w-4 h-4 rounded-full ring-2 ring-[#FDE68A]/70 inline-block"
                          style={{ backgroundColor: s.hex }}
                        />
                      ))}
                      <span className="font-editorial italic text-base text-[#FFF8EB]/90">
                        {ev.attire}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => downloadRoyalIcs(ev)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FDE68A] px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-bold text-[#2C100B] hover:bg-[#FFF8EB] transition-colors cursor-pointer"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      Save to Calendar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* ================= 5. PALACE VENUE SHOWCASE ================= */}
        <section
          id="venue"
          className="surface-palace-burgundy text-[#FFF8EB] pt-20 sm:pt-28 pb-10 px-5 sm:px-10 relative overflow-hidden"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto reveal-up">
              <p className="text-xs uppercase tracking-[0.32em] font-bold text-[#FDE68A]">
                The Royal Estate · राजवाडा प्रांगण
              </p>
              <h2 className="mt-2 font-display font-black text-4xl sm:text-6xl leading-tight">
                {ROYAL_COUPLE.venueName}
              </h2>
              <p className="mt-2 font-editorial italic text-2xl text-[#FDE68A]/90">
                {ROYAL_COUPLE.venueAddress}
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7 reveal-up">
                <div className="relative h-[340px] sm:h-[440px] w-full jharokha-arch overflow-hidden ring-2 ring-[#D4AF37]/60 shadow-[0_28px_70px_rgba(0,0,0,0.55)]">
                  <Image
                    src="/images/palace-courtyard.jpg"
                    alt="Umaid Heritage Haveli palace courtyard illuminated at twilight"
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6 reveal-up">
                <p className="font-editorial text-2xl sm:text-3xl leading-snug text-[#FDE68A]">
                  Carved Jodhpur sandstone domes, lotus reflecting pools lit with mashal torches, and warm Marwari hospitality.
                </p>
                <div className="space-y-4 pt-4 border-t border-[#D4AF37]/30 text-sm sm:text-base text-[#FFF8EB]/85">
                  <div className="flex items-start gap-3">
                    <Plane className="w-5 h-5 text-[#FDE68A] shrink-0 mt-0.5" />
                    <p>
                      <strong className="text-[#FFF8EB]">Air &amp; Rail:</strong> 20 minutes from Jodhpur Airport (JDH) with royal vintage-car &amp; chauffeur welcomes.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#FDE68A] shrink-0 mt-0.5" />
                    <p>
                      <strong className="text-[#FFF8EB]">Palace Concierge:</strong> Dedicated saree-draping, safa-tying (turban), and luggage assistance upon arrival.
                    </p>
                  </div>
                </div>
                <a
                  href={ROYAL_COUPLE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FDE68A] to-[#D4AF37] px-7 py-3.5 text-xs sm:text-sm uppercase tracking-[0.2em] font-black text-[#2C100B] hover:scale-[1.03] transition-transform"
                >
                  <Compass className="w-4 h-4" />
                  Jodhpur Palace Directions
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 text-[#D4AF37]">
            <RajputPalaceSkyline className="h-24 sm:h-32" />
          </div>
        </section>

        <RoyalArchDivider topColor="#4A0916" bottomColor="#FBF2E3" />

        {/* ================= 6. CANDLELIT GALLERY (UNBOXED TAPESTRY) ================= */}
        <section
          id="gallery"
          className="surface-rosewater-ivory py-20 sm:py-28 px-5 sm:px-10"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto reveal-up">
              <p className="text-xs uppercase tracking-[0.32em] font-bold text-[#9F1239]">
                Palace Glimpses · शाही झलक
              </p>
              <h2 className="mt-2 font-display font-black text-4xl sm:text-6xl text-[#2C100B]">
                Lanterns, Chandeliers &amp;{" "}
                <span className="font-editorial italic font-semibold text-[#881337]">
                  Sacred Vows
                </span>
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              {ROYAL_GALLERY.map((item, idx) => {
                const span =
                  idx === 0
                    ? "md:col-span-7"
                    : idx === 1
                    ? "md:col-span-5 md:mt-10"
                    : idx === 2
                    ? "md:col-span-4"
                    : idx === 3
                    ? "md:col-span-4 md:-mt-6"
                    : "md:col-span-4 md:mt-6";

                return (
                  <figure key={item.src} className={`${span} group reveal-up`}>
                    <button
                      type="button"
                      onClick={() => setLightbox(item)}
                      className="w-full text-left cursor-pointer focus:outline-none"
                    >
                      <div className="relative h-72 sm:h-80 w-full jharokha-arch overflow-hidden ring-2 ring-[#D4AF37]/45 group-hover:ring-[#881337] shadow-[0_22px_55px_rgba(74,9,22,0.18)] transition-all">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <figcaption className="mt-3.5 flex items-baseline justify-between gap-3 px-1">
                        <span className="font-display font-bold text-xl text-[#2C100B] group-hover:text-[#881337] transition-colors">
                          {item.caption}
                        </span>
                        <span className="font-editorial italic text-base text-[#B45309]">
                          {item.sub}
                        </span>
                      </figcaption>
                    </button>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        <RoyalArchDivider topColor="#FBF2E3" bottomColor="#4A0916" />

        {/* ================= 7. ROYAL RSVP & ASHIRWAD SCROLL ================= */}
        <section
          id="rsvp"
          className="surface-palace-burgundy text-[#FFF8EB] pt-20 pb-14 px-5 sm:px-10"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center reveal-up">
              <RoyalPeacockCrest className="w-32 h-14 mx-auto mb-2" />
              <p className="font-devanagari text-lg text-[#FDE68A]">
                ॥ शाही निमंत्रण व आशीर्वाद ॥
              </p>
              <h2 className="mt-1 font-display font-black text-4xl sm:text-6xl">
                Royal RSVP &amp; Blessings
              </h2>
              <p className="mt-3 font-editorial italic text-xl sm:text-2xl text-[#FDE68A]/90">
                Kindly confirm your presence by 15 October 2027 for palace suite &amp; welcome arrangements.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-12 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="royal-name"
                    className="block text-xs uppercase tracking-[0.24em] font-bold text-[#FDE68A]"
                  >
                    Honored Guest Name *
                  </label>
                  <input
                    id="royal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Thakur & Thakurani Singh"
                    className="mt-2 w-full bg-transparent border-b-2 border-[#D4AF37]/45 focus:border-[#FDE68A] py-3 text-lg text-[#FFF8EB] placeholder:text-[#FFF8EB]/40 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="royal-rel"
                    className="block text-xs uppercase tracking-[0.24em] font-bold text-[#FDE68A]"
                  >
                    City / House / Relation
                  </label>
                  <input
                    id="royal-rel"
                    type="text"
                    value={relation}
                    onChange={(e) => setRelation(e.target.value)}
                    placeholder="e.g. Friends · Jaipur"
                    className="mt-2 w-full bg-transparent border-b-2 border-[#D4AF37]/45 focus:border-[#FDE68A] py-3 text-lg text-[#FFF8EB] placeholder:text-[#FFF8EB]/40 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
                <div className="sm:col-span-8">
                  <span className="block text-xs uppercase tracking-[0.24em] font-bold text-[#FDE68A] mb-3">
                    Your Royal Presence
                  </span>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setAttending("yes")}
                      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                        attending === "yes"
                          ? "bg-[#FDE68A] text-[#2C100B] shadow-lg"
                          : "border border-[#D4AF37]/50 text-[#FFF8EB]"
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      Joyfully Attending
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending("no")}
                      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                        attending === "no"
                          ? "bg-[#FDE68A] text-[#2C100B] shadow-lg"
                          : "border border-[#D4AF37]/50 text-[#FFF8EB]"
                      }`}
                    >
                      <Heart className="w-4 h-4" />
                      Blessings from Afar
                    </button>
                  </div>
                </div>

                {attending === "yes" && (
                  <div className="sm:col-span-4">
                    <label
                      htmlFor="royal-guests"
                      className="block text-xs uppercase tracking-[0.24em] font-bold text-[#FDE68A]"
                    >
                      Party Size
                    </label>
                    <select
                      id="royal-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-2 w-full bg-[#3E0712] border-b-2 border-[#D4AF37]/55 py-3 px-2 text-base text-[#FFF8EB] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {attending === "yes" && (
                <div>
                  <span className="block text-xs uppercase tracking-[0.24em] font-bold text-[#FDE68A] mb-3">
                    Functions Attending
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {ROYAL_EVENTS.map((ev) => {
                      const active = selectedEvents.includes(ev.title);
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => toggleEvent(ev.title)}
                          className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                            active
                              ? "bg-[#0D3B2E] text-[#FDE68A] ring-2 ring-[#D4AF37]"
                              : "border border-[#D4AF37]/40 text-[#FFF8EB]/80"
                          }`}
                        >
                          {active ? "✦ " : ""}
                          {ev.title}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="royal-blessing"
                  className="block text-xs uppercase tracking-[0.24em] font-bold text-[#FDE68A]"
                >
                  Your Blessing for Rhea &amp; Veer
                </label>
                <textarea
                  id="royal-blessing"
                  rows={3}
                  value={blessingText}
                  onChange={(e) => setBlessingText(e.target.value)}
                  placeholder="Write a warm toast, blessing, or Sufi song wish..."
                  className="mt-2 w-full bg-transparent border-b-2 border-[#D4AF37]/45 focus:border-[#FDE68A] py-3 text-lg text-[#FFF8EB] placeholder:text-[#FFF8EB]/40 focus:outline-none resize-none"
                />
              </div>

              {errorMsg && (
                <p className="text-sm font-semibold text-[#FDE68A]">{errorMsg}</p>
              )}

              {submittedEntry && (
                <div className="py-4 border-y border-[#D4AF37]/60 text-center">
                  <p className="font-display font-bold text-2xl text-[#FDE68A]">
                    Khamma Ghani, {submittedEntry.name}!
                  </p>
                  <p className="font-editorial italic text-lg text-[#FFF8EB]">
                    Your royal RSVP and blessing are enshrined in our scroll below.
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#FDE68A] via-[#D4AF37] to-[#B45309] px-10 py-4 text-xs sm:text-sm font-black uppercase tracking-[0.22em] text-[#2C100B] shadow-lg cursor-pointer disabled:opacity-60 hover:scale-[1.03] transition-transform"
              >
                <Send className="w-4 h-4" />
                {submitting ? "Inscribing..." : "Send Royal RSVP & Blessings"}
              </button>
            </form>

            {/* Open Blessings Wall (Zero Cards) */}
            <div className="mt-20 pt-10 border-t border-[#D4AF37]/30 divide-y divide-[#D4AF37]/25">
              {blessings.map((b) => (
                <article
                  key={b.id}
                  className="py-7 flex flex-col sm:flex-row justify-between gap-4 sm:gap-10"
                >
                  <div className="sm:w-1/3 shrink-0">
                    <p className="font-display font-bold text-xl text-[#FFF8EB]">
                      {b.name}
                    </p>
                    <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#FDE68A] mt-1">
                      {b.relation}
                    </p>
                    <p className="text-xs text-[#FFF8EB]/70 mt-1.5">
                      {b.attending === "yes"
                        ? `Attending · ${b.guests} Guests`
                        : "Blessings from Afar"}{" "}
                      · {b.createdAt}
                    </p>
                  </div>
                  <p className="sm:w-2/3 font-editorial italic text-xl sm:text-2xl text-[#FFF8EB]/95 leading-relaxed">
                    &ldquo;{b.blessing}&rdquo;
                  </p>
                </article>
              ))}
            </div>

            <footer className="mt-16 pt-10 border-t border-[#D4AF37]/30 text-center">
              <p className="font-display font-black text-3xl sm:text-5xl text-[#FDE68A]">
                {ROYAL_COUPLE.bride} &amp; {ROYAL_COUPLE.groom}
              </p>
              <p className="mt-2 font-editorial italic text-xl text-[#FFF8EB]/85">
                {ROYAL_COUPLE.weddingDates} · {ROYAL_COUPLE.venueName} ·{" "}
                {ROYAL_COUPLE.hashtag}
              </p>
            </footer>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-[#1B0207]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close photo"
              className="absolute -top-12 right-0 text-[#FFF8EB] hover:text-[#FDE68A] p-2 cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>
            <div className="relative w-full h-[76vh]">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                sizes="100vw"
                className="object-contain rounded-3xl"
              />
            </div>
            <p className="mt-4 font-display font-bold text-2xl text-[#FDE68A]">
              {lightbox.caption}
            </p>
            <p className="font-editorial italic text-lg text-[#FFF8EB]/85">
              {lightbox.sub}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
