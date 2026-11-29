"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CalendarPlus, Check, MapPin, Share2, Utensils } from "lucide-react";
import RevealBlock from "./RevealBlock";
import AkshataPassCard from "./AkshataPassCard";
import {
  BrassTamhanAkshata,
  MangalKalashDivider,
  MundavalyaToran,
  PaithaniCrest,
  PaithaniZariCorner,
  WadaArchFrame,
} from "./MarathiMotifs";
import {
  INITIAL_RSVPS,
  MARATHI_INVITE,
  MARATHI_RITUALS,
  MarathiRitual,
  PANGAT_MENU,
  RsvpEntry,
} from "@/data/marathiWeddingData";

function computeCountdown(iso: string) {
  const diff = Math.max(0, new Date(iso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

function downloadRitualIcs(r: MarathiRitual) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Saee & Atharva Marathi Wedding//EN",
    "BEGIN:VEVENT",
    `UID:${r.code}-saee-atharva@pune`,
    `DTSTART:${r.isoStart}`,
    `DTEND:${r.isoEnd}`,
    `SUMMARY:${r.title} — Saee & Atharva`,
    `LOCATION:${r.location}, ${MARATHI_INVITE.venue}, ${MARATHI_INVITE.city}`,
    `DESCRIPTION:${r.description} Attire: ${r.attire}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `saee-atharva-${r.code}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function MarathiInviteView({
  guestName,
}: {
  guestName: string;
}) {
  const [countdown, setCountdown] = useState({
    days: 378,
    hours: 8,
    mins: 15,
    secs: 0,
  });
  const [activeCode, setActiveCode] = useState(MARATHI_RITUALS[0].code);
  const [copiedShare, setCopiedShare] = useState(false);

  const [akshataOffered, setAkshataOffered] = useState(false);
  const [akshataCount, setAkshataCount] = useState(151);

  const [entries, setEntries] = useState<RsvpEntry[]>(INITIAL_RSVPS);
  const [name, setName] = useState(
    guestName === "Respected Guest" ? "" : guestName
  );
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [dietary, setDietary] = useState("Traditional Pure Veg");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const t0 = window.setTimeout(
      () => setCountdown(computeCountdown(MARATHI_INVITE.targetISO)),
      0
    );
    const interval = window.setInterval(
      () => setCountdown(computeCountdown(MARATHI_INVITE.targetISO)),
      1000
    );
    return () => {
      window.clearTimeout(t0);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    fetch("/api/rsvp")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!mounted || !data) return;
        if (Array.isArray(data.entries)) setEntries(data.entries);
        if (typeof data.akshataCount === "number") {
          setAkshataCount(data.akshataCount);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const activeRitual =
    MARATHI_RITUALS.find((r) => r.code === activeCode) ?? MARATHI_RITUALS[0];

  const handleOfferAkshata = async () => {
    if (akshataOffered) return;
    setAkshataOffered(true);
    setAkshataCount((c) => c + 1);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "akshata" }),
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.akshataCount === "number") {
          setAkshataCount(data.akshataCount);
        }
      }
    } catch {
      // Optimistic count already updated
    }
  };

  const handleRsvp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || !name.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          attending,
          guests,
          dietary,
          note: note.trim(),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.entries)) setEntries(data.entries);
      }
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  const countdownUnits = [
    { label: "Days", value: String(countdown.days) },
    { label: "Hours", value: String(countdown.hours).padStart(2, "0") },
    { label: "Mins", value: String(countdown.mins).padStart(2, "0") },
    { label: "Secs", value: String(countdown.secs).padStart(2, "0") },
  ];

  return (
    <div className="bg-paithani-silk text-wada-ink">
      {/* Top Lagna Patrika Header Bar */}
      <header className="mx-auto max-w-6xl px-5 sm:px-8 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zari-gold/55 pb-3.5 text-[11px] uppercase tracking-[0.24em] text-kunkum">
          <span className="font-devanagari font-semibold normal-case text-xs sm:text-sm tracking-normal">
            {MARATHI_INVITE.invocation}
          </span>
          <span className="font-devanagari text-xs sm:text-sm font-medium text-paithani-emerald tracking-wide">
            {MARATHI_INVITE.marathiBanner}
          </span>
          <span className="text-wada-muted font-medium">
            {MARATHI_INVITE.dates}
          </span>
        </div>
      </header>

      {/* Section 1: Lagna Patrika Hero & Wada Archway */}
      <section className="px-4 sm:px-8 pt-7 pb-10">
        <div className="relative mx-auto max-w-6xl rounded-[34px] border-2 border-zari-gold/75 bg-halad-cream shadow-[0_24px_75px_rgba(44,24,16,0.14)] overflow-hidden">
          <div className="pointer-events-none absolute inset-3.5 rounded-[26px] border border-zari-gold/35 z-10" />

          <PaithaniZariCorner
            position="top-left"
            className="absolute top-3 left-3 w-16 h-16 sm:w-20 sm:h-20 z-10"
          />
          <PaithaniZariCorner
            position="top-right"
            className="absolute top-3 right-3 w-16 h-16 sm:w-20 sm:h-20 z-10"
          />
          <PaithaniZariCorner
            position="bottom-left"
            className="absolute bottom-3 left-3 w-16 h-16 sm:w-20 sm:h-20 z-10"
          />
          <PaithaniZariCorner
            position="bottom-right"
            className="absolute bottom-3 right-3 w-16 h-16 sm:w-20 sm:h-20 z-10"
          />

          <div className="relative z-10 px-8 sm:px-14 pt-4">
            <MundavalyaToran />
          </div>

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 px-7 pb-10 pt-4 sm:px-12 sm:pb-12 lg:px-14">
            <div className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-zari-gold" />
                <p className="text-xs uppercase tracking-[0.24em] text-paithani-emerald font-semibold">
                  Lagna Patrika · Dear {guestName}
                </p>
                <span className="h-[1px] w-7 bg-zari-gold" />
              </div>

              <h1 className="mt-4 font-display text-5xl sm:text-7xl font-semibold leading-[1.02] text-kunkum">
                {MARATHI_INVITE.brideFirst}
                <span className="mx-3 font-script text-5xl sm:text-6xl text-zari-shimmer font-normal">
                  &amp;
                </span>
                {MARATHI_INVITE.groomFirst}
              </h1>

              {/* Highlighted Parents Lineage Card */}
              <div className="mt-4 w-full max-w-md rounded-2xl border border-zari-gold/55 bg-kesari-mist/70 px-4 py-3 text-center lg:text-left space-y-1.5">
                <p className="text-xs sm:text-sm text-wada-ink">
                  <span className="font-semibold text-kunkum">
                    {MARATHI_INVITE.brideFirst}
                  </span>
                  {" — "}
                  <span className="font-medium text-paithani-emerald">
                    {MARATHI_INVITE.brideParents}
                  </span>
                </p>
                <div className="h-[1px] w-full bg-zari-gold/30" />
                <p className="text-xs sm:text-sm text-wada-ink">
                  <span className="font-semibold text-kunkum">
                    {MARATHI_INVITE.groomFirst}
                  </span>
                  {" — "}
                  <span className="font-medium text-paithani-emerald">
                    {MARATHI_INVITE.groomParents}
                  </span>
                </p>
              </div>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-wada-muted max-w-md">
                {MARATHI_INVITE.familiesLine}
              </p>

              <p className="mt-4 inline-block rounded-full border border-zari-gold/50 bg-terracotta-blush/55 px-5 py-1.5 text-xs uppercase tracking-[0.18em] text-kunkum font-semibold">
                {MARATHI_INVITE.muhuratNote}
              </p>

              {/* Arched Goraj Muhurat Countdown */}
              <div className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-3.5 w-full max-w-sm">
                {countdownUnits.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-t-full rounded-b-2xl border border-zari-gold/65 bg-kesari-mist/85 px-2 pt-4 pb-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]"
                  >
                    <span className="block font-display text-2xl sm:text-3xl font-semibold text-kunkum tabular-nums leading-none">
                      {item.value}
                    </span>
                    <span className="mt-1.5 block text-[9px] uppercase tracking-[0.22em] text-paithani-emerald font-semibold">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="#sohala"
                  className="rounded-full border border-kunkum bg-kunkum px-7 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-halad-cream transition hover:bg-kunkum-deep"
                >
                  Lagna Sohala
                </a>
                <a
                  href="#rsvp"
                  className="rounded-full border border-paithani-emerald bg-paithani-emerald/10 px-7 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-paithani-emerald transition hover:bg-paithani-emerald hover:text-halad-cream"
                >
                  RSVP &amp; Pass
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-md">
                <WadaArchFrame>
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src="/images/wada-hero.jpg"
                      alt="Carved Maharashtrian Heritage Wada archway adorned with marigold and mogra garlands"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 448px"
                      className="object-cover"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 text-center px-4">
                      <p className="text-[10px] uppercase tracking-[0.28em] text-kesari-mist">
                        {MARATHI_INVITE.venue}
                      </p>
                      <p className="font-display text-xl italic text-halad-cream">
                        Mulshi Valley, Pune
                      </p>
                    </div>
                  </div>
                </WadaArchFrame>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MangalKalashDivider />

      {/* Section 2: Marathi Lagna Sohala (5 Signature Rituals in Paithani Emerald) */}
      <section id="sohala" className="px-4 sm:px-8 py-6">
        <RevealBlock className="relative mx-auto max-w-6xl rounded-[34px] border-2 border-zari-gold/60 bg-paithani-emerald-card p-6 sm:p-11 text-halad-cream shadow-[0_26px_75px_rgba(14,56,41,0.28)] overflow-hidden">
          <PaithaniZariCorner
            position="top-left"
            light
            className="absolute top-3 left-3 w-14 h-14 opacity-60"
          />
          <PaithaniZariCorner
            position="top-right"
            light
            className="absolute top-3 right-3 w-14 h-14 opacity-60"
          />
          <PaithaniZariCorner
            position="bottom-left"
            light
            className="absolute bottom-3 left-3 w-14 h-14 opacity-60"
          />
          <PaithaniZariCorner
            position="bottom-right"
            light
            className="absolute bottom-3 right-3 w-14 h-14 opacity-60"
          />

          <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 border-b border-zari-gold/35 pb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-zari-gold font-semibold">
                {MARATHI_INVITE.venue} · Wedding Programme
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold">
                लग्न सोहळा · Five Sacred Ceremonies
              </h2>
            </div>

            <p className="text-xs uppercase tracking-[0.2em] text-kesari-mist/85">
              Select a ceremony for timings &amp; attire
            </p>
          </div>

          <div className="relative z-10 mt-8 grid items-start gap-8 lg:grid-cols-12">
            {/* Left Selector Column */}
            <div className="lg:col-span-5 space-y-3">
              {MARATHI_RITUALS.map((r) => {
                const isSelected = r.code === activeRitual.code;
                return (
                  <button
                    key={r.code}
                    type="button"
                    onClick={() => setActiveCode(r.code)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      isSelected
                        ? "border-zari-gold bg-halad-cream text-wada-ink shadow-md"
                        : "border-halad-cream/25 bg-paithani-deep/40 text-halad-cream hover:border-zari-gold/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] uppercase tracking-[0.22em] font-semibold ${
                          isSelected ? "text-kunkum" : "text-zari-gold"
                        }`}
                      >
                        {r.code} · {r.day}
                      </span>
                      <span
                        className={`font-devanagari text-xs ${
                          isSelected ? "text-paithani-emerald" : "text-kesari-mist/85"
                        }`}
                      >
                        {r.marathiTitle}
                      </span>
                    </div>
                    <p
                      className={`mt-1 font-display text-xl font-semibold ${
                        isSelected ? "text-paithani-emerald" : "text-halad-cream"
                      }`}
                    >
                      {r.title}
                    </p>
                    <p
                      className={`mt-0.5 text-xs ${
                        isSelected ? "text-wada-muted" : "text-kesari-mist/75"
                      }`}
                    >
                      {r.time}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Active Ceremony Showcase */}
            <div
              key={activeRitual.code}
              className="lg:col-span-7 animate-panel-fade rounded-3xl border border-zari-gold/65 bg-halad-cream p-6 sm:p-8 text-wada-ink shadow-lg"
            >
              <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-t-[40px] rounded-b-2xl border border-zari-gold/55">
                <Image
                  src={activeRitual.image}
                  alt={activeRitual.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
                <span className="font-devanagari absolute top-3.5 left-4 rounded-full border border-zari-gold/75 bg-halad-cream/95 px-4 py-1 text-xs font-semibold text-kunkum shadow-sm">
                  {activeRitual.marathiTitle}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.2em] text-paithani-emerald font-semibold">
                <span>
                  {activeRitual.day} · {activeRitual.time}
                </span>
                <span>{activeRitual.location}</span>
              </div>

              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-kunkum">
                {activeRitual.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-wada-muted">
                {activeRitual.description}
              </p>

              <div className="mt-5 border-t border-zari-gold/35 pt-4">
                <p className="text-xs text-wada-ink">
                  <span className="uppercase tracking-[0.18em] text-paithani-emerald font-semibold">
                    Attire &amp; Palette:
                  </span>{" "}
                  {activeRitual.attire}
                </p>
                <div className="mt-3 flex flex-wrap gap-4">
                  {activeRitual.swatches.map((sw) => (
                    <div key={sw.name} className="flex items-center gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-wada-ink/25"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <span className="text-xs text-wada-muted">{sw.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-zari-gold/35 pt-4">
                <button
                  type="button"
                  onClick={() => downloadRitualIcs(activeRitual)}
                  className="inline-flex items-center gap-2 rounded-full border border-paithani-emerald/45 bg-kesari-mist/75 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-paithani-emerald transition hover:bg-paithani-emerald hover:text-halad-cream"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  Save to Calendar
                </button>
                <span className="text-xs text-wada-muted font-medium">
                  Ritual {activeRitual.code} of 05
                </span>
              </div>
            </div>
          </div>
        </RevealBlock>
      </section>

      <MangalKalashDivider />

      {/* Section 3: Akshata Arpan (Offer Saffron Rice) & Lagnachi Pangat Menu */}
      <section className="px-4 sm:px-8 py-6">
        <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-12">
          {/* Interactive Brass Tamhan Akshata Blessing */}
          <RevealBlock className="relative lg:col-span-5 rounded-[32px] border-2 border-zari-gold/70 bg-halad-cream p-7 sm:p-9 text-center shadow-[0_18px_50px_rgba(44,24,16,0.08)] flex flex-col items-center justify-between">
            <div className="pointer-events-none absolute inset-3 rounded-[24px] border border-zari-gold/30" />

            <div className="relative z-10 flex flex-col items-center">
              <p className="font-devanagari text-xs font-semibold tracking-wider text-paithani-emerald">
                अक्षता अर्पण · Sacred Blessing
              </p>
              <h3 className="mt-1 font-display text-3xl font-semibold text-kunkum">
                Offer Akshata
              </h3>
              <p className="mt-2 text-sm text-wada-muted leading-relaxed">
                Shower your symbolic saffron-turmeric Akshata grains upon Saee
                and Atharva as the Mangalashtak begins.
              </p>

              <div
                className={`my-6 flex items-center justify-center rounded-full border p-5 transition duration-500 ${
                  akshataOffered
                    ? "border-zari-gold bg-kesari-mist shadow-[0_0_40px_rgba(217,113,24,0.3)]"
                    : "border-zari-gold/45 bg-halad-cream"
                }`}
              >
                <BrassTamhanAkshata offered={akshataOffered} />
              </div>

              <p className="text-xs uppercase tracking-[0.22em] text-paithani-emerald font-semibold">
                {akshataCount} Akshata Blessings Offered
              </p>
            </div>

            <button
              type="button"
              onClick={handleOfferAkshata}
              disabled={akshataOffered}
              className={`relative z-10 mt-6 rounded-full border px-8 py-3 text-xs font-semibold uppercase tracking-[0.22em] transition ${
                akshataOffered
                  ? "border-zari-gold bg-kesari-mist text-kunkum cursor-default"
                  : "border-kunkum bg-kunkum text-halad-cream hover:bg-kunkum-deep"
              }`}
            >
              {akshataOffered
                ? "Akshata Offered · शुभमंगलम्"
                : "Offer Akshata & Blessings"}
            </button>
          </RevealBlock>

          {/* Traditional Lagnachi Pangat Menu Preview */}
          <RevealBlock className="relative lg:col-span-7 rounded-[32px] border-2 border-zari-gold/70 bg-halad-cream p-7 sm:p-9 shadow-[0_18px_50px_rgba(44,24,16,0.08)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zari-gold/35 pb-4">
              <div>
                <p className="font-devanagari text-xs font-semibold tracking-wider text-paithani-emerald">
                  लग्नाची पंगत · Sunday Evening Feast
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-kunkum">
                  Traditional Silver-Thali Pangat
                </h3>
              </div>
              <Utensils className="h-5 w-5 text-zari-gold" />
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {PANGAT_MENU.map((dish) => (
                <div
                  key={dish.name}
                  className="rounded-2xl border border-zari-gold/40 bg-kesari-mist/55 p-4"
                >
                  <p className="font-devanagari text-[11px] font-semibold text-kunkum">
                    {dish.marathi}
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold text-paithani-emerald">
                    {dish.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-wada-muted">
                    {dish.detail}
                  </p>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      <MangalKalashDivider />

      {/* Section 4: Couple Portrait & Wada Hospitality */}
      <section id="venue" className="px-4 sm:px-8 py-6">
        <RevealBlock className="mx-auto max-w-6xl rounded-[32px] border-2 border-zari-gold/70 bg-halad-cream p-6 sm:p-11 shadow-[0_18px_50px_rgba(44,24,16,0.08)]">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative rounded-t-[110px] rounded-b-3xl border border-zari-gold/70 bg-kesari-mist p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[98px] rounded-b-2xl">
                  <Image
                    src="/images/marathi-couple.jpg"
                    alt="Saee & Atharva in traditional Marathi wedding attire inside a sunlit Pune Wada"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.26em] text-paithani-emerald font-semibold">
                Hospitality &amp; Travel
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-kunkum">
                {MARATHI_INVITE.venue}
              </h2>

              <dl className="mt-5 divide-y divide-zari-gold/35 border-y border-zari-gold/35 text-sm">
                <div className="grid sm:grid-cols-3 gap-2 py-3.5">
                  <dt className="text-xs uppercase tracking-[0.18em] text-wada-muted font-medium">
                    Location
                  </dt>
                  <dd className="sm:col-span-2 text-wada-ink">
                    {MARATHI_INVITE.address}
                  </dd>
                </div>
                <div className="grid sm:grid-cols-3 gap-2 py-3.5">
                  <dt className="text-xs uppercase tracking-[0.18em] text-wada-muted font-medium">
                    Stay Dates
                  </dt>
                  <dd className="sm:col-span-2 text-wada-ink">
                    {MARATHI_INVITE.checkInWindow}
                  </dd>
                </div>
                <div className="grid sm:grid-cols-3 gap-2 py-3.5">
                  <dt className="text-xs uppercase tracking-[0.18em] text-wada-muted font-medium">
                    Transfers
                  </dt>
                  <dd className="sm:col-span-2 text-wada-ink">
                    {MARATHI_INVITE.travelNote}
                  </dd>
                </div>
                <div className="grid sm:grid-cols-3 gap-2 py-3.5">
                  <dt className="text-xs uppercase tracking-[0.18em] text-wada-muted font-medium">
                    December Weather
                  </dt>
                  <dd className="sm:col-span-2 text-wada-ink">
                    Pleasant 25°C days &amp; crisp 14°C valley evenings — pack a
                    shawl for evening Pheras.
                  </dd>
                </div>
              </dl>

              <a
                href={MARATHI_INVITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-kunkum px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-kunkum transition hover:bg-kunkum hover:text-halad-cream"
              >
                <MapPin className="h-3.5 w-3.5 text-zari-gold" />
                Open Wada Directions
              </a>
            </div>
          </div>
        </RevealBlock>
      </section>

      <MangalKalashDivider />

      {/* Section 5: RSVP & Keepsake Pass */}
      <section id="rsvp" className="px-4 sm:px-8 pt-6 pb-16">
        <div className="mx-auto max-w-6xl space-y-10">
          <RevealBlock className="relative rounded-[34px] border-2 border-zari-gold/75 bg-halad-cream p-6 sm:p-11 shadow-[0_20px_60px_rgba(44,24,16,0.1)]">
            <div className="pointer-events-none absolute inset-3.5 rounded-[26px] border border-zari-gold/30" />

            <PaithaniZariCorner
              position="top-left"
              className="absolute top-3 left-3 w-14 h-14"
            />
            <PaithaniZariCorner
              position="top-right"
              className="absolute top-3 right-3 w-14 h-14"
            />

            {saved ? (
              <div className="relative z-10 py-6 text-center animate-panel-fade">
                <p className="font-script text-4xl text-kunkum">
                  Dhanyavaad, {name}
                </p>
                <p className="mt-1 text-sm text-wada-muted">
                  We have saved your response. Download your keepsake invitation
                  pass below.
                </p>

                <AkshataPassCard
                  guestName={name.trim() || guestName}
                  guests={guests}
                  attending={attending}
                  dietary={attending === "yes" ? dietary : undefined}
                />

                <button
                  type="button"
                  onClick={() => setSaved(false)}
                  className="mt-6 rounded-full border border-paithani-emerald/45 px-6 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-paithani-emerald hover:bg-kesari-mist"
                >
                  Edit Response
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleRsvp}
                className="relative z-10 mx-auto max-w-3xl space-y-6"
              >
                <div className="text-center">
                  <p className="text-xs uppercase tracking-[0.26em] text-paithani-emerald font-semibold">
                    Kindly reply by 15 November 2027
                  </p>
                  <h2 className="mt-1 font-display text-4xl sm:text-5xl font-semibold text-kunkum">
                    RSVP &amp; Ashirwad
                  </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-wada-muted">
                      Name / Family
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan & Pallavi Kulkarni"
                      className="mt-1.5 w-full border-b border-zari-gold/65 bg-transparent py-2.5 text-sm outline-none focus:border-kunkum"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-wada-muted">
                      Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-1.5 w-full border-b border-zari-gold/65 bg-transparent py-2.5 text-sm outline-none focus:border-kunkum"
                    >
                      <option value={1}>1 Guest</option>
                      <option value={2}>2 Guests</option>
                      <option value={3}>3 Guests</option>
                      <option value={4}>4 Guests</option>
                      <option value={5}>5+ Family</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-wada-muted">
                      Pangat Preference
                    </label>
                    <select
                      value={dietary}
                      onChange={(e) => setDietary(e.target.value)}
                      className="mt-1.5 w-full border-b border-zari-gold/65 bg-transparent py-2.5 text-sm outline-none focus:border-kunkum"
                    >
                      <option>Traditional Pure Veg</option>
                      <option>Jain Meal</option>
                      <option>Sattvik (No Onion/Garlic)</option>
                      <option>Vegan / Gluten-Free</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`rounded-full border px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                      attending === "yes"
                        ? "border-kunkum bg-kunkum text-halad-cream"
                        : "border-zari-gold/60 text-kunkum hover:bg-kesari-mist"
                    }`}
                  >
                    Attending the Celebration
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("no")}
                    className={`rounded-full border px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                      attending === "no"
                        ? "border-paithani-emerald bg-paithani-emerald text-halad-cream"
                        : "border-zari-gold/60 text-kunkum hover:bg-kesari-mist"
                    }`}
                  >
                    Sending Warm Wishes
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-wada-muted">
                    Arrival Note or Blessing
                  </label>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional travel details, Ukhana, or blessings for Saee & Atharva"
                    className="mt-1.5 w-full border-b border-zari-gold/65 bg-transparent py-2.5 text-sm outline-none focus:border-kunkum"
                  />
                </div>

                <div className="text-center pt-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-full border border-paithani-emerald bg-paithani-emerald px-10 py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-halad-cream transition hover:bg-paithani-deep disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Confirm & Receive Patrika Pass"}
                  </button>
                </div>
              </form>
            )}
          </RevealBlock>

          {/* Family Blessings Ledger */}
          <div className="grid gap-5 md:grid-cols-2">
            {entries.slice(0, 4).map((entry) => (
              <div
                key={entry.id}
                className="rounded-3xl border border-zari-gold/55 bg-halad-cream p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2 border-b border-zari-gold/25 pb-2.5">
                  <span className="font-display text-xl font-semibold text-kunkum">
                    {entry.name}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-paithani-emerald font-medium">
                    {entry.attending === "yes"
                      ? `${entry.guests} Attending`
                      : "Sending Blessings"}
                  </span>
                </div>
                <p className="mt-3 text-sm italic leading-relaxed text-wada-muted">
                  &ldquo;{entry.note}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-paithani-emerald-card py-14 px-4 text-center text-halad-cream overflow-hidden">
        <PaithaniZariCorner
          position="top-left"
          light
          className="absolute top-3 left-3 w-14 h-14 opacity-50"
        />
        <PaithaniZariCorner
          position="top-right"
          light
          className="absolute top-3 right-3 w-14 h-14 opacity-50"
        />

        <div className="relative z-10 flex flex-col items-center">
          <PaithaniCrest monogram="S & A" light />
          <p className="mt-4 font-script text-4xl text-kesari-mist">
            Sasneh Nimantran
          </p>
          <p className="mt-1 font-display text-2xl font-medium">
            The Deshpande &amp; Kulkarni Families
          </p>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handleCopyInvite}
              className="inline-flex items-center gap-2 rounded-full border border-zari-gold/75 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-halad-cream transition hover:bg-halad-cream/10"
            >
              {copiedShare ? (
                <Check className="h-3.5 w-3.5 text-zari-gold" />
              ) : (
                <Share2 className="h-3.5 w-3.5 text-zari-gold" />
              )}
              {copiedShare ? "Invitation Link Copied" : "Share Patrika Link"}
            </button>
          </div>

          <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-kesari-mist/75">
            {MARATHI_INVITE.brideFirst} &amp; {MARATHI_INVITE.groomFirst} ·{" "}
            {MARATHI_INVITE.dates} · {MARATHI_INVITE.city}
          </p>
        </div>
      </footer>
    </div>
  );
}
