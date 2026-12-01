"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CalendarPlus, Check, MapPin, Share2 } from "lucide-react";
import BinduBlessingStudio from "./BinduBlessingStudio";
import GalleryPrintPass from "./GalleryPrintPass";
import {
  ART_PLATES,
  ART_WEDDING_INFO,
  ArtExhibitionPlate,
  INITIAL_RSVPS,
  RsvpEntry,
} from "@/data/indianArtWeddingData";

function computeCountdown(iso: string) {
  const diff = Math.max(0, new Date(iso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

function downloadPlateIcs(p: ArtExhibitionPlate) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Tara & Neel Jaipur Wedding//EN",
    "BEGIN:VEVENT",
    `UID:${p.plateNo}-tara-neel@jaipur`,
    `DTSTART:${p.isoStart}`,
    `DTEND:${p.isoEnd}`,
    `SUMMARY:${p.title} — Tara & Neel`,
    `LOCATION:${p.courtyard}, ${ART_WEDDING_INFO.venue}, ${ART_WEDDING_INFO.city}`,
    `DESCRIPTION:${p.curatorialNote} Attire: ${p.attirePalette}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `tara-neel-${p.plateNo.replace(/\s+/g, "-").toLowerCase()}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function ContemporaryArtInvite({
  guestName,
}: {
  guestName: string;
}) {
  const [countdown, setCountdown] = useState({
    days: 418,
    hours: 12,
    mins: 30,
    secs: 0,
  });
  const [activePlateIdx, setActivePlateIdx] = useState(0);
  const [copiedShare, setCopiedShare] = useState(false);

  const [entries, setEntries] = useState<RsvpEntry[]>(INITIAL_RSVPS);
  const [name, setName] = useState(
    guestName === "Honored Guest" ? "" : guestName
  );
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [dietary, setDietary] = useState("Pure Vegetarian");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const t0 = window.setTimeout(
      () => setCountdown(computeCountdown(ART_WEDDING_INFO.targetISO)),
      0
    );
    const interval = window.setInterval(
      () => setCountdown(computeCountdown(ART_WEDDING_INFO.targetISO)),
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
        if (mounted && Array.isArray(data?.entries)) {
          setEntries(data.entries);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const currentPlate = ART_PLATES[activePlateIdx];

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

  return (
    <div className="min-h-screen w-full bg-khadi-continuous text-ink">
      {/* Gallery Header Directly on Continuous Khadi Surface */}
      <header className="sticky top-0 z-30 border-b border-ink/15 bg-khadi/90 px-4 sm:px-8 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="h-3 w-3 rounded-full bg-vermilion" />
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-ink">
              Tara &amp; Neel · Jaipur
            </span>
          </div>
          <nav className="flex flex-wrap items-center gap-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ash">
            <a href="#plates" className="hover:text-vermilion transition">
              Ceremonies
            </a>
            <a href="#bindu" className="hover:text-vermilion transition">
              Bindu Studio
            </a>
            <a href="#jaipur" className="hover:text-vermilion transition">
              Jaipur
            </a>
            <a
              href="#rsvp"
              className="rounded-full bg-cobalt px-4 py-1.5 text-khadi hover:bg-vermilion transition"
            >
              RSVP
            </a>
          </nav>
        </div>
      </header>

      {/* Section 1: Continuous Asymmetric Contemporary Art Hero */}
      <section className="px-4 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-6xl grid items-center gap-12 lg:grid-cols-12">
          {/* Left Exhibition Typography (Borderless on Khadi Canvas) */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-cobalt">
              {ART_WEDDING_INFO.invocation}
            </p>

            <p className="font-editorial text-2xl sm:text-3xl italic text-vermilion">
              Cordially inviting {guestName} to the wedding of
            </p>

            <h1 className="font-gallery text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-ink leading-[0.94]">
              {ART_WEDDING_INFO.brideFirst}{" "}
              <span className="font-editorial italic font-normal text-vermilion">
                &amp;
              </span>{" "}
              {ART_WEDDING_INFO.groomFirst}
            </h1>

            {/* Highlighted Family Attribution Without Box Clutter */}
            <div className="grid gap-5 sm:grid-cols-2 border-y border-ink/20 py-5">
              <div>
                <p className="font-gallery text-sm font-bold text-vermilion">
                  {ART_WEDDING_INFO.brideFull}
                </p>
                <p className="mt-1 text-xs sm:text-sm leading-snug text-ink">
                  {ART_WEDDING_INFO.brideParents}
                </p>
                <p className="mt-0.5 text-xs italic text-ash">
                  {ART_WEDDING_INFO.brideCity}
                </p>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-ink/20 pt-4 sm:pt-0 sm:pl-5">
                <p className="font-gallery text-sm font-bold text-cobalt">
                  {ART_WEDDING_INFO.groomFull}
                </p>
                <p className="mt-1 text-xs sm:text-sm leading-snug text-ink">
                  {ART_WEDDING_INFO.groomParents}
                </p>
                <p className="mt-0.5 text-xs italic text-ash">
                  {ART_WEDDING_INFO.groomCity}
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-ash max-w-lg mx-auto lg:mx-0">
              {ART_WEDDING_INFO.manifesto}
            </p>

            {/* Minimalist Pigment Dot Countdown & Pill Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-7 pt-1">
              <div className="flex items-baseline gap-5">
                {[
                  { label: "D", value: String(countdown.days) },
                  {
                    label: "H",
                    value: String(countdown.hours).padStart(2, "0"),
                  },
                  { label: "M", value: String(countdown.mins).padStart(2, "0") },
                  { label: "S", value: String(countdown.secs).padStart(2, "0") },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <span className="font-gallery text-3xl font-bold text-ink tabular-nums">
                      {item.value}
                    </span>
                    <span className="ml-0.5 text-xs font-bold text-vermilion">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#plates"
                  className="rounded-full bg-vermilion px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-khadi transition hover:bg-cobalt"
                >
                  Celebrations
                </a>
                <a
                  href="#rsvp"
                  className="rounded-full border border-ink px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-ink transition hover:bg-ink hover:text-khadi"
                >
                  RSVP
                </a>
              </div>
            </div>
          </div>

          {/* Right: Jamini-Roy & Gond Modernist Couple Portrait */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[0_26px_65px_rgba(30,63,145,0.18)]">
                <Image
                  src="/images/gond-couple-art.jpg"
                  alt="Contemporary Indian modernist folk painting of Tara and Neel in festive silk inside a sun halo"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 512px"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-ash">
                <span>Fig. 01 · Tara &amp; Neel</span>
                <span>{ART_WEDDING_INFO.dates}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="h-[1px] bg-ink/15" />
      </div>

      {/* Section 2: Exhibition Plates (4 Wedding Ceremonies Seamlessly Presented) */}
      <section id="plates" className="px-4 sm:px-8 py-16">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt">
                CURATORIAL PROGRAMME
              </p>
              <h2 className="mt-1 font-gallery text-4xl sm:text-6xl font-bold text-ink">
                Four Celebrations in Pigment
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {ART_PLATES.map((p, idx) => (
                <button
                  key={p.plateNo}
                  type="button"
                  onClick={() => setActivePlateIdx(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider border transition ${
                    idx === activePlateIdx
                      ? "border-vermilion bg-vermilion text-khadi"
                      : "border-ink/25 text-ink hover:border-ink"
                  }`}
                >
                  {p.plateNo}
                </button>
              ))}
            </div>
          </div>

          <div
            key={currentPlate.plateNo}
            className="grid items-center gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-[0_22px_55px_rgba(28,25,23,0.16)]">
                <Image
                  src={currentPlate.image}
                  alt={currentPlate.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cobalt">
                {currentPlate.plateNo} · {currentPlate.mediumTag}
              </p>

              <h3 className="font-gallery text-3xl sm:text-5xl font-bold text-ink">
                {currentPlate.title}
              </h3>

              <p className="font-editorial text-xl italic text-vermilion">
                {currentPlate.day} · {currentPlate.time} ·{" "}
                {currentPlate.courtyard}
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-ash">
                {currentPlate.curatorialNote}
              </p>

              <p className="border-l-2 border-ochre pl-4 text-xs sm:text-sm text-ink">
                <strong className="uppercase tracking-wider text-forest">
                  Palette &amp; Attire:
                </strong>{" "}
                {currentPlate.attirePalette}
              </p>

              <button
                type="button"
                onClick={() => downloadPlateIcs(currentPlate)}
                className="inline-flex items-center gap-2 rounded-full border border-ink/35 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-ink hover:text-khadi"
              >
                <CalendarPlus className="h-4 w-4 text-vermilion" />
                Save Event to Calendar
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="h-[1px] bg-ink/15" />
      </div>

      {/* Section 3: Interactive Raza-Style Bindu Mandala Blessing Studio */}
      <section id="bindu" className="px-4 sm:px-8 py-16">
        <div className="mx-auto max-w-6xl">
          <BinduBlessingStudio />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="h-[1px] bg-ink/15" />
      </div>

      {/* Section 4: Jaipur Art Venue + Mandap Painting */}
      <section id="jaipur" className="px-4 sm:px-8 py-16">
        <div className="mx-auto max-w-6xl grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-forest">
              THE EXHIBITION GROUNDS
            </p>
            <h2 className="font-gallery text-3xl sm:text-5xl font-bold text-ink">
              {ART_WEDDING_INFO.venue}
            </h2>
            <p className="text-sm text-ash leading-relaxed">
              {ART_WEDDING_INFO.address}
            </p>
            <div className="space-y-2 border-l-2 border-cobalt/65 pl-4 text-sm">
              <p>{ART_WEDDING_INFO.stayWindow}</p>
              <p className="text-ash">{ART_WEDDING_INFO.travelNote}</p>
            </div>
            <a
              href={ART_WEDDING_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-bold uppercase tracking-wider text-khadi transition hover:bg-cobalt"
            >
              <MapPin className="h-4 w-4 text-ochre" />
              Open Jaipur Directions
            </a>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-[0_22px_55px_rgba(201,58,43,0.16)]">
              <Image
                src="/images/mandap-bindu-art.jpg"
                alt="Contemporary Indian wedding mandap painting in cobalt, vermilion and ochre on raw khadi"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-right text-[11px] uppercase tracking-[0.2em] text-ash">
              Fig. 02 · Nine-Square Mandap Study, Jaipur
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="h-[1px] bg-ink/15" />
      </div>

      {/* Section 5: Continuous Borderless Gallery RSVP + Collector's Wall */}
      <section id="rsvp" className="px-4 sm:px-8 py-16">
        <div className="mx-auto max-w-4xl space-y-14">
          {saved ? (
            <div className="py-4 text-center">
              <p className="font-editorial text-4xl sm:text-5xl italic text-vermilion">
                Thank you, {name}
              </p>
              <p className="mt-2 text-sm text-ash">
                Your attendance and note are recorded. Save your exhibition
                wedding print pass below.
              </p>

              <GalleryPrintPass
                guestName={name.trim() || guestName}
                guests={guests}
                attending={attending}
                dietary={attending === "yes" ? dietary : undefined}
              />

              <button
                type="button"
                onClick={() => setSaved(false)}
                className="mt-6 rounded-full border border-ink/30 px-6 py-2 text-xs font-semibold uppercase tracking-wider text-ink hover:bg-khadi-warm"
              >
                Edit Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleRsvp} className="space-y-7">
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt">
                  KINDLY REPLY BY 10 DECEMBER 2027
                </p>
                <h2 className="mt-1 font-gallery text-4xl sm:text-5xl font-bold text-ink">
                  RSVP &amp; Guest Ledger
                </h2>
              </div>

              <div className="grid gap-6 sm:grid-cols-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-ash">
                    Guest / Family Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Devika & Arjun Sen"
                    className="mt-1.5 w-full border-b border-ink/35 bg-transparent py-2.5 text-sm outline-none focus:border-vermilion"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-ash">
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="mt-1.5 w-full border-b border-ink/35 bg-transparent py-2.5 text-sm outline-none focus:border-vermilion"
                  >
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4 Guests</option>
                    <option value={5}>5+ Family</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-ash">
                    Dining Note
                  </label>
                  <select
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="mt-1.5 w-full border-b border-ink/35 bg-transparent py-2.5 text-sm outline-none focus:border-vermilion"
                  >
                    <option>Pure Vegetarian</option>
                    <option>Jain / Sattvik</option>
                    <option>Bengali &amp; North Indian Feast</option>
                    <option>Vegan / Gluten-Free</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => setAttending("yes")}
                  className={`rounded-full border py-3 text-xs font-bold uppercase tracking-wider transition ${
                    attending === "yes"
                      ? "border-vermilion bg-vermilion text-khadi"
                      : "border-ink/25 text-ink hover:border-ink"
                  }`}
                >
                  Joyfully Attending in Jaipur
                </button>
                <button
                  type="button"
                  onClick={() => setAttending("no")}
                  className={`rounded-full border py-3 text-xs font-bold uppercase tracking-wider transition ${
                    attending === "no"
                      ? "border-cobalt bg-cobalt text-khadi"
                      : "border-ink/25 text-ink hover:border-ink"
                  }`}
                >
                  Sending Warm Wishes
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-ash">
                  Arrival Details or Blessing for Tara &amp; Neel
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Optional flight details or message for both families"
                  className="mt-1.5 w-full border-b border-ink/35 bg-transparent py-2.5 text-sm outline-none focus:border-vermilion"
                />
              </div>

              <div className="text-center pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-ink px-10 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-khadi transition hover:bg-vermilion disabled:opacity-60"
                >
                  {saving ? "Recording..." : "Confirm & Generate Print Pass"}
                </button>
              </div>
            </form>
          )}

          {/* Open Collector Wishes Notes */}
          <div className="grid gap-8 sm:grid-cols-2 border-t border-ink/15 pt-10">
            {entries.slice(0, 4).map((entry) => (
              <div key={entry.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-gallery text-lg font-bold text-ink">
                    {entry.name}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cobalt">
                    {entry.attending === "yes"
                      ? `${entry.guests} Attending`
                      : "Sending Wishes"}
                  </span>
                </div>
                <p className="font-editorial text-lg italic leading-relaxed text-ash">
                  &ldquo;{entry.note}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Exhibition Footer */}
      <footer className="border-t border-ink/20 py-14 px-4 text-center">
        <p className="font-editorial text-3xl italic text-vermilion">
          With warm regards from both families,
        </p>
        <p className="mt-1 font-gallery text-3xl sm:text-4xl font-bold text-ink">
          Sengupta &amp; Malhotra Families
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex items-center gap-2 rounded-full border border-ink/30 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-cobalt hover:text-khadi hover:border-cobalt"
          >
            {copiedShare ? (
              <Check className="h-4 w-4 text-ochre" />
            ) : (
              <Share2 className="h-4 w-4 text-vermilion" />
            )}
            {copiedShare ? "Exhibition Link Copied" : "Share Invitation"}
          </button>
        </div>

        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-ash">
          {ART_WEDDING_INFO.brideFirst} &amp; {ART_WEDDING_INFO.groomFirst} ·{" "}
          {ART_WEDDING_INFO.dates} · {ART_WEDDING_INFO.city}
        </p>
      </footer>
    </div>
  );
}
