"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, Heart, MapPin, Send } from "lucide-react";
import {
  INITIAL_STORYBOOK_BLESSINGS,
  STORYBOOK_COUPLE,
  STORYBOOK_EVENTS,
  StorybookBlessing,
  StorybookEvent,
} from "@/data/storybookData";
import EnvelopeOpener from "./EnvelopeOpener";
import AmbientMusicButton from "./AmbientMusicButton";
import {
  CeremonyMedallionIcon,
  CoupleCrestMonogram,
  LotusEmblem,
  LotusRule,
  StorybookPetals,
} from "./StorybookSvg";

function getCountdown(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function downloadCalendarIcs(ev: StorybookEvent) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AaravAndSwanandi//ShubhVivah//EN",
    "BEGIN:VEVENT",
    `UID:${ev.id}@aaravswanandi.in`,
    "DTSTAMP:20261202T073000Z",
    `DTSTART:${ev.startIso}`,
    `DTEND:${ev.endIso}`,
    `SUMMARY:${ev.title} — ${STORYBOOK_COUPLE.groom} & ${STORYBOOK_COUPLE.bride}`,
    `LOCATION:${ev.venueArea}, ${STORYBOOK_COUPLE.venueName}, ${STORYBOOK_COUPLE.venueCity}`,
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

export default function StorybookPage() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [countdown, setCountdown] = useState<ReturnType<typeof getCountdown> | null>(null);

  const [blessings, setBlessings] = useState<StorybookBlessing[]>(
    INITIAL_STORYBOOK_BLESSINGS
  );
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [blessingText, setBlessingText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const kolamBandRef = useRef<HTMLDivElement | null>(null);
  const mandapBandRef = useRef<HTMLDivElement | null>(null);

  // Lock body scroll while sealed envelope is closed
  useEffect(() => {
    if (!opened) {
      document.body.classList.add("locked");
    } else {
      document.body.classList.remove("locked");
    }
    return () => document.body.classList.remove("locked");
  }, [opened]);

  // Countdown tick
  useEffect(() => {
    const startTimer = setTimeout(() => {
      setCountdown(getCountdown(STORYBOOK_COUPLE.muhurthamIso));
    }, 0);
    const interval = setInterval(() => {
      setCountdown(getCountdown(STORYBOOK_COUPLE.muhurthamIso));
    }, 1000);
    return () => {
      clearTimeout(startTimer);
      clearInterval(interval);
    };
  }, []);

  // Scroll Reveal Observer & Smooth Parallax on Illustrated Bands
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
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));

    const onScroll = () => {
      [
        { el: kolamBandRef.current, speed: 0.16 },
        { el: mandapBandRef.current, speed: 0.16 },
      ].forEach(({ el, speed }) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const offset = (window.innerHeight / 2 - (rect.top + rect.height / 2)) * speed;
        const img = el.querySelector<HTMLElement>("[data-parallax]");
        if (img) {
          img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.12)`;
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [opened]);

  // Fetch initial blessings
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

  async function handleRsvpSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim()) {
      setErrorMsg("Please enter your name to weave your blessing.");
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
          blessing: blessingText,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || "Unable to save right now.");
      } else {
        if (Array.isArray(data.entries)) {
          setBlessings(data.entries);
        }
        setSubmittedName(data.entry?.name || name);
        setName("");
        setRelation("");
        setBlessingText("");
      }
    } catch {
      setErrorMsg("Network pause — please try once more.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <EnvelopeOpener
        onOpened={() => {
          setOpened(true);
          setMusicOn(true);
        }}
      />

      <StorybookPetals active={opened} />

      <AmbientMusicButton
        visible={opened}
        playing={musicOn}
        onToggle={() => setMusicOn((v) => !v)}
      />

      <main className="storybook-page" id="top">
        {/* ================= 1. TOGETHER HERO ================= */}
        <section id="hero" className="relative paper-grain pb-10">
          {/* Top-anchored Storybook Couple Arch Illustration */}
          <div className="relative w-full aspect-[3/4]">
            <Image
              src="/images/02-hero-couple-arch.jpg"
              alt="Illustrated Marathi bride and groom beneath marigold toran arch"
              fill
              priority
              sizes="500px"
              className="object-cover object-top"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(246,229,204,0) 0%, #F6E5CC 92%)",
              }}
            />
          </div>

          <div className="relative z-[3] -mt-12 px-7 text-center">
            <LotusEmblem />
            <h1 className="caps text-[clamp(40px,11.5vw,56px)] font-semibold tracking-[0.14em] text-[#4A241B] mt-3 leading-none">
              Together
            </h1>
            <p className="caps text-[10.5px] tracking-[0.34em] text-[#754A3C] mt-3">
              A beautiful beginning
            </p>
            <p className="script text-[17px] text-[#EA580C] mt-2">
              with love and joy
            </p>

            <p className="script text-[clamp(48px,13vw,64px)] text-[#881337] leading-[1.02] mt-3">
              {STORYBOOK_COUPLE.groom}
              <span className="block text-[0.52em] text-[#D97706] my-0.5 not-italic font-display">
                &amp;
              </span>
              {STORYBOOK_COUPLE.bride}
            </p>

            <p className="caps text-[11px] tracking-[0.3em] text-[#754A3C] mt-5">
              {STORYBOOK_COUPLE.dateShort} · {STORYBOOK_COUPLE.city}
            </p>

            {/* Unboxed Inline Countdown */}
            <div className="mt-7 pt-5 border-t border-[#B98B3E]/30 flex items-center justify-center gap-6">
              {[
                { k: "Days", v: countdown ? String(countdown.days).padStart(2, "0") : "--" },
                { k: "Hrs", v: countdown ? String(countdown.hours).padStart(2, "0") : "--" },
                { k: "Min", v: countdown ? String(countdown.minutes).padStart(2, "0") : "--" },
                { k: "Sec", v: countdown ? String(countdown.seconds).padStart(2, "0") : "--" },
              ].map((u) => (
                <div key={u.k} className="text-center">
                  <span className="font-display font-bold text-2xl sm:text-3xl text-[#881337] tabular-nums block leading-none">
                    {u.v}
                  </span>
                  <span className="caps text-[8.5px] text-[#754A3C] tracking-[0.22em] mt-1 block">
                    {u.k}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 2. BLESSINGS & FAMILIES ================= */}
        <section id="blessings" className="relative paper-grain pt-10 pb-36">
          {/* Botanical Right/Bottom Border Illustration (scaled slightly to crop outer edge cleanly) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Image
              src="/images/03-blessings-border.jpg"
              alt="Marigold, mango leaf and diya floral border"
              fill
              sizes="500px"
              className="object-cover object-bottom scale-[1.09]"
            />
            <div
              className="absolute inset-x-0 top-0 h-28"
              style={{
                background:
                  "linear-gradient(180deg, #F6E5CC 0%, rgba(246,229,204,0) 100%)",
              }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-16"
              style={{
                background:
                  "linear-gradient(0deg, #F6E5CC 0%, rgba(246,229,204,0) 100%)",
              }}
            />
          </div>

          <div className="relative z-[3] pl-6 pr-[20%] text-center">
            <p className="font-devanagari text-lg text-[#EA580C] reveal-up">
              ॥ श्री गणेशाय नमः ॥
            </p>
            <p className="script text-[32px] text-[#881337] leading-none mt-1 reveal-up">
              Shree Ganesh
            </p>
            <LotusRule className="my-4 reveal-up" />

            <p className="caps text-[10px] tracking-[0.28em] text-[#754A3C] leading-relaxed reveal-up">
              With the blessings of our families
            </p>
            <p className="script text-[28px] text-[#881337] mt-1.5 reveal-up">
              {STORYBOOK_COUPLE.families}
            </p>
            <p className="caps text-[10px] tracking-[0.26em] text-[#754A3C] leading-relaxed mt-3 reveal-up">
              invite you to grace our
              <br />
              auspicious wedding celebrations
            </p>

            <div className="mt-7 reveal-up">
              <p className="script text-[44px] text-[#4A241B] leading-[1.05]">
                {STORYBOOK_COUPLE.groom}
              </p>
              <p className="italic text-[16px] text-[#754A3C]">son of</p>
              <p className="font-display text-[13.5px] tracking-[0.07em] text-[#4A241B] mt-1 leading-snug">
                {STORYBOOK_COUPLE.groomParents}
              </p>
            </div>

            <p className="caps text-[10px] tracking-[0.4em] text-[#B98B3E] mt-5 reveal-up">
              with
            </p>

            <div className="mt-3 reveal-up">
              <p className="script text-[44px] text-[#4A241B] leading-[1.05]">
                {STORYBOOK_COUPLE.bride}
              </p>
              <p className="italic text-[16px] text-[#754A3C]">daughter of</p>
              <p className="font-display text-[13.5px] tracking-[0.07em] text-[#4A241B] mt-1 leading-snug">
                {STORYBOOK_COUPLE.brideParents}
              </p>
            </div>
          </div>
        </section>

        {/* ================= 3. KOLAM & DIYA RITUAL PARALLAX BAND ================= */}
        <section ref={kolamBandRef} className="illus-band">
          <div data-parallax className="absolute inset-0 scale-[1.12]">
            <Image
              src="/images/04-kolam-ritual.jpg"
              alt="Vibrant rangoli kolam and brass diyas wedding ritual illustration"
              fill
              sizes="500px"
              className="object-cover object-center"
            />
          </div>
          <div className="fade-top" />
          <div className="fade-bottom" />
        </section>

        {/* ================= 4. SHUBH VIVAH MUHURTHAM ================= */}
        <section id="wedding" className="relative paper-grain py-8 px-7 text-center">
          <LotusEmblem className="w-7 h-5 mx-auto text-[#881337] reveal-up" />
          <p className="script text-[clamp(54px,15vw,74px)] text-[#4A241B] leading-none mt-2 reveal-up">
            Shubh Vivah
          </p>
          <p className="font-display text-[15px] tracking-[0.14em] text-[#4A241B] mt-4 reveal-up">
            {STORYBOOK_COUPLE.dateLong}
          </p>
          <p className="italic text-[21px] text-[#881337] font-semibold mt-1 reveal-up">
            {STORYBOOK_COUPLE.timeLong}
          </p>
          <LotusRule className="mt-4 reveal-up" />
          <p className="font-display text-[13px] tracking-[0.2em] text-[#4A241B] leading-relaxed mt-4 reveal-up">
            {STORYBOOK_COUPLE.venueName}
            <br />
            {STORYBOOK_COUPLE.venueCity}
          </p>
          <p className="italic text-[19px] text-[#754A3C] max-w-[340px] mx-auto mt-6 leading-relaxed reveal-up">
            {STORYBOOK_COUPLE.quote}
          </p>
        </section>

        {/* ================= 5. MANDAP SUNSET PHERAS PARALLAX BAND ================= */}
        <section ref={mandapBandRef} className="illus-band-tall">
          <div data-parallax className="absolute inset-0 scale-[1.12]">
            <Image
              src="/images/05-mandap-sunset.jpg"
              alt="Bride and groom taking Saptapadi pheras beneath sunset marigold mandapam"
              fill
              sizes="500px"
              className="object-cover object-center"
            />
          </div>
          <div className="fade-top" />
          <div className="fade-bottom" />
        </section>

        {/* ================= 6. CELEBRATIONS (CARDLESS) ================= */}
        <section id="celebrations" className="relative paper-grain pt-10 pb-44">
          {/* Floral Margin Background with Ganesha Vignette */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Image
              src="/images/06-celebrations-floral.jpg"
              alt="Haldi, marigold and mango leaf floral celebration borders"
              fill
              sizes="500px"
              className="object-cover object-bottom scale-[1.04]"
            />
            <div
              className="absolute inset-x-0 top-0 h-24"
              style={{
                background:
                  "linear-gradient(180deg, #F6E5CC 0%, rgba(246,229,204,0) 100%)",
              }}
            />
            {/* Soft parchment halo behind center text for effortless legibility */}
            <div
              className="absolute inset-y-8 inset-x-10"
              style={{
                background:
                  "radial-gradient(65% 50%, rgba(246,229,204,0.88), rgba(246,229,204,0) 80%)",
              }}
            />
          </div>

          <div className="relative z-[3] px-[13%] text-center">
            <p className="script text-[28px] text-[#881337] leading-none reveal-up">
              Our
            </p>
            <p className="script text-[clamp(44px,12vw,60px)] text-[#4A241B] leading-[1.02] mt-1 reveal-up">
              Shubh Vivah
            </p>
            <p className="caps text-[14px] tracking-[0.34em] text-[#754A3C] mt-1 reveal-up">
              Celebrations
            </p>
            <LotusRule className="mt-4 reveal-up" />

            {/* Open Alternating Ceremony Rows — ZERO CARDS */}
            <div className="mt-8 space-y-6">
              {STORYBOOK_EVENTS.map((ev, idx) => (
                <React.Fragment key={ev.id}>
                  <div
                    className={`flex items-center gap-4 max-w-[370px] mx-auto reveal-up ${
                      idx % 2 === 1 ? "flex-row-reverse text-right" : "text-left"
                    }`}
                  >
                    <CeremonyMedallionIcon motif={ev.motif} color={ev.accentColor} />
                    <div className="min-w-0 flex-1">
                      <p
                        className="font-devanagari text-xs font-bold"
                        style={{ color: ev.accentColor }}
                      >
                        {ev.marathiTag}
                      </p>
                      <h3 className="script text-[29px] text-[#4A241B] leading-[1.06]">
                        {ev.title}
                      </h3>
                      <p className="font-display text-[11px] tracking-[0.12em] text-[#4A241B] mt-1">
                        {ev.dateLabel}
                      </p>
                      <p className="italic text-[16px] text-[#881337]">
                        {ev.timeLabel}
                      </p>
                      <button
                        type="button"
                        onClick={() => downloadCalendarIcs(ev)}
                        className="caps text-[9.5px] tracking-[0.22em] text-[#B98B3E] border-b border-[#B98B3E]/55 pb-0.5 mt-1.5 cursor-pointer bg-transparent hover:text-[#881337] transition-colors"
                      >
                        + Save to Calendar
                      </button>
                    </div>
                  </div>
                  {idx < STORYBOOK_EVENTS.length - 1 && (
                    <LotusEmblem className="w-5 h-3.5 mx-auto text-[#B98B3E]/70" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 7. VENUE ================= */}
        <section id="venue" className="relative paper-grain pt-8 pb-[78%]">
          <div className="absolute inset-x-0 bottom-0 h-[86%] overflow-hidden pointer-events-none">
            <Image
              src="/images/07-venue-lawns.jpg"
              alt="Twilight heritage courtyard lawn with fairy lights and marigold archway"
              fill
              sizes="500px"
              className="object-cover object-bottom"
            />
            <div
              className="absolute inset-x-0 top-0 h-28"
              style={{
                background:
                  "linear-gradient(180deg, #F6E5CC 0%, rgba(246,229,204,0) 100%)",
              }}
            />
          </div>

          <div className="relative z-[3] px-7 text-center">
            <LotusEmblem className="reveal-up" />
            <p className="caps text-[15px] tracking-[0.44em] text-[#754A3C] mt-2.5 reveal-up">
              Venue
            </p>
            <LotusRule className="mt-2.5 reveal-up" />
            <h2 className="font-display text-[clamp(30px,8.5vw,40px)] font-medium tracking-[0.06em] text-[#4A241B] leading-[1.15] mt-4 reveal-up">
              {STORYBOOK_COUPLE.venueName}
            </h2>
            <p className="italic text-[18px] text-[#754A3C] mt-2 reveal-up">
              {STORYBOOK_COUPLE.venueCity}
            </p>
            <p className="text-[18px] text-[#4A241B] max-w-[330px] mx-auto mt-4 leading-relaxed reveal-up">
              {STORYBOOK_COUPLE.venueNote}
            </p>
            <a
              href={STORYBOOK_COUPLE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="caps inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 mt-6 text-[11px] tracking-[0.22em] text-[#F9E7CD] shadow-[0_14px_26px_-12px_rgba(107,15,38,0.8)] hover:scale-[1.03] transition-transform reveal-up"
              style={{
                background: "linear-gradient(180deg, #9F1239, #6B0F26)",
                boxShadow:
                  "0 14px 26px -12px rgba(107,15,38,0.85), inset 0 0 0 1px rgba(226,190,118,0.5)",
              }}
            >
              <MapPin className="w-4 h-4" />
              Click for location
            </a>
          </div>
        </section>

        {/* ================= 8. ASHIRWAD & RSVP (BORDERLESS) ================= */}
        <section id="rsvp" className="relative paper-grain bg-[#F6E5CC] pt-12 pb-8 px-7 text-center">
          <LotusEmblem className="reveal-up" />
          <p className="caps text-[13px] tracking-[0.34em] text-[#754A3C] mt-2 reveal-up">
            Ashirwad &amp; RSVP
          </p>
          <h3 className="script text-[36px] text-[#881337] mt-1 reveal-up">
            Share Your Blessings
          </h3>

          <form onSubmit={handleRsvpSubmit} className="mt-7 space-y-5 text-left max-w-[380px] mx-auto">
            <div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Full Name *"
                className="w-full bg-transparent border-b border-[#B98B3E]/60 focus:border-[#881337] py-2.5 text-[18px] text-[#4A241B] placeholder:text-[#754A3C]/55 focus:outline-none"
              />
            </div>
            <div>
              <input
                type="text"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder="Family / City (e.g. Deshmukh Family · Pune)"
                className="w-full bg-transparent border-b border-[#B98B3E]/60 focus:border-[#881337] py-2.5 text-[17px] text-[#4A241B] placeholder:text-[#754A3C]/55 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAttending("yes")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                    attending === "yes"
                      ? "bg-[#15803D] text-[#FFF9EE]"
                      : "border border-[#B98B3E]/60 text-[#4A241B]"
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  Attending
                </button>
                <button
                  type="button"
                  onClick={() => setAttending("no")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                    attending === "no"
                      ? "bg-[#881337] text-[#FFF9EE]"
                      : "border border-[#B98B3E]/60 text-[#4A241B]"
                  }`}
                >
                  <Heart className="w-3.5 h-3.5" />
                  Blessings
                </button>
              </div>

              {attending === "yes" && (
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  aria-label="Number of guests"
                  className="bg-transparent border-b border-[#B98B3E]/60 py-1.5 text-sm text-[#4A241B] focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <textarea
                rows={2}
                value={blessingText}
                onChange={(e) => setBlessingText(e.target.value)}
                placeholder="Write a warm blessing for Aarav & Swanandi..."
                className="w-full bg-transparent border-b border-[#B98B3E]/60 focus:border-[#881337] py-2 text-[17px] text-[#4A241B] placeholder:text-[#754A3C]/55 focus:outline-none resize-none"
              />
            </div>

            {errorMsg && <p className="text-sm text-[#9F1239]">{errorMsg}</p>}
            {submittedName && (
              <p className="italic text-[17px] text-[#15803D] text-center">
                Dhanyawad, {submittedName}! Your Ashirwad is added below.
              </p>
            )}

            <div className="text-center pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="caps inline-flex items-center gap-2 rounded-full px-7 py-3 text-[11px] tracking-[0.22em] text-[#F9E7CD] cursor-pointer disabled:opacity-60 hover:scale-[1.03] transition-transform"
                style={{
                  background: "linear-gradient(180deg, #D97706, #B45309)",
                  boxShadow: "0 10px 22px -10px rgba(180,83,9,0.7)",
                }}
              >
                <Send className="w-3.5 h-3.5" />
                {submitting ? "Sending..." : "Send Ashirwad"}
              </button>
            </div>
          </form>

          {/* Open Blessing Notes (NO CARDS) */}
          <div className="mt-12 max-w-[380px] mx-auto divide-y divide-[#B98B3E]/30 text-center">
            {blessings.map((item) => (
              <div key={item.id} className="py-4">
                <p className="italic text-[18px] text-[#4A241B] leading-snug">
                  &ldquo;{item.blessing}&rdquo;
                </p>
                <p className="caps text-[9.5px] tracking-[0.2em] text-[#881337] mt-1.5">
                  — {item.name} · {item.relation}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 9. CLOSING MONOGRAM ================= */}
        <section id="closing" className="relative paper-grain bg-[#F6E5CC] pt-10 pb-12 px-7 text-center">
          <CoupleCrestMonogram />
          <p className="caps text-[10.5px] tracking-[0.3em] text-[#754A3C] mt-5">
            See you there
          </p>
          <p className="italic text-[27px] text-[#4A241B] leading-[1.3] mt-3">
            We can&rsquo;t wait to
            <br />
            celebrate with you.
          </p>
          <p className="script text-[clamp(38px,10.5vw,52px)] text-[#881337] leading-[1.1] mt-3">
            {STORYBOOK_COUPLE.groom} &amp; {STORYBOOK_COUPLE.bride}
          </p>
          <p className="italic text-[18px] text-[#754A3C] mt-2">
            Your presence is the blessing we cherish most.
          </p>
          <p className="caps text-[11px] tracking-[0.26em] text-[#754A3C] leading-relaxed mt-5">
            With love,
            <br />
            the {STORYBOOK_COUPLE.families} families
          </p>
        </section>

        <footer className="bg-[#F6E5CC] border-t border-[#B98B3E]/35 py-7 px-5 text-center">
          <p className="text-[14px] text-[#754A3C]">
            Crafted with <span className="text-[#C81E32]">♥</span> · Shubh Vivah{" "}
            <span className="font-devanagari text-[#881337]">॥ शुभमस्तु ॥</span>
          </p>
        </footer>
      </main>
    </>
  );
}
