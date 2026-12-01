"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CalendarPlus, Check, MapPin, Share2 } from "lucide-react";
import BinduBlessingStudio from "./BinduBlessingStudio";
import GalleryPrintPass from "./GalleryPrintPass";
import { FolkLotusRosette, KalamkariPanel } from "./KalamkariMotifs";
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
    "PRODID:-//Tara & Raghav Jaipur Wedding//EN",
    "BEGIN:VEVENT",
    `UID:${p.plateNo}-tara-raghav@jaipur`,
    `DTSTART:${p.isoStart}`,
    `DTEND:${p.isoEnd}`,
    `SUMMARY:${p.title} — Tara & Raghav`,
    `LOCATION:${p.courtyard}, ${ART_WEDDING_INFO.venue}, ${ART_WEDDING_INFO.city}`,
    `DESCRIPTION:${p.curatorialNote} Attire: ${p.attirePalette}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `tara-raghav-${p.plateNo.replace(/\s+/g, "-").toLowerCase()}.ics`;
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
      {/* Deep Indigo Top Header Bar */}
      <header className="sticky top-0 z-30 border-b-2 border-ochre bg-cobalt px-4 sm:px-8 py-3.5 text-khadi shadow-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <span className="font-gallery text-lg sm:text-xl italic text-ochre">
            Tara &amp; Raghav · Jaipur
          </span>
          <nav className="flex flex-wrap items-center gap-5 text-[11px] font-bold uppercase tracking-[0.2em]">
            <a href="#plates" className="hover:text-ochre transition">
              Celebrations
            </a>
            <a href="#bindu" className="hover:text-ochre transition">
              Mandala Studio
            </a>
            <a href="#jaipur" className="hover:text-ochre transition">
              Venue
            </a>
            <a
              href="#rsvp"
              className="rounded-full bg-ochre px-4 py-1.5 text-cobalt hover:bg-vermilion hover:text-khadi transition"
            >
              RSVP
            </a>
          </nav>
        </div>
      </header>

      {/* Section 1: Dual-Panel Hero (Real Editorial Couple Portrait Framed by Kalamkari Borders + Royal Indigo Card) */}
      <section className="px-4 sm:px-8 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Left Panel: Real Editorial Couple Photograph Inside Kalamkari Border */}
          <div className="lg:col-span-6 flex">
            <KalamkariPanel darkIndigo={false} className="w-full flex flex-col justify-center">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border-2 border-ochre/75">
                <Image
                  src="/images/couple-hero.jpg"
                  alt="Tara and Raghav wedding portrait in Jaipur"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cobalt/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 inset-x-4 text-center text-khadi">
                  <p className="font-gallery text-2xl italic text-ochre">
                    Shubh Vivah
                  </p>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em]">
                    {ART_WEDDING_INFO.dates} · {ART_WEDDING_INFO.city}
                  </p>
                </div>
              </div>
            </KalamkariPanel>
          </div>

          {/* Right Panel: Royal Indigo Kalamkari Invitation Card */}
          <div className="lg:col-span-6 flex">
            <KalamkariPanel darkIndigo className="w-full flex flex-col justify-center">
              <div className="text-center space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-ochre">
                  {ART_WEDDING_INFO.invocation}
                </p>

                <p className="font-gallery text-xl italic text-khadi/90">
                  Dear {guestName}, Smt. Nandita &amp; Shri Debashis Sengupta
                  request the pleasure of your company at the wedding of
                </p>

                <div className="py-2">
                  <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-wider text-ochre">
                    {ART_WEDDING_INFO.brideFirst}
                  </h1>
                  <p className="mt-1 text-xs text-khadi/85">
                    {ART_WEDDING_INFO.brideParents} ({ART_WEDDING_INFO.brideCity})
                  </p>

                  <p className="my-2 font-gallery text-3xl italic text-khadi">
                    with
                  </p>

                  <p className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-wider text-ochre">
                    {ART_WEDDING_INFO.groomFirst}
                  </p>
                  <p className="mt-1 text-xs text-khadi/85">
                    {ART_WEDDING_INFO.groomParents} ({ART_WEDDING_INFO.groomCity})
                  </p>
                </div>

                <p className="font-gallery text-2xl italic text-ochre pt-2">
                  {ART_WEDDING_INFO.dates} · Sunset Muhurat 5:15 PM
                </p>

                <p className="text-xs uppercase tracking-[0.2em] text-khadi/85">
                  {ART_WEDDING_INFO.venue} · {ART_WEDDING_INFO.city}
                </p>

                {/* Crisp Inline Gold Countdown */}
                <div className="pt-2 flex justify-center gap-6 border-t border-ochre/30">
                  {[
                    { label: "D", value: String(countdown.days) },
                    {
                      label: "H",
                      value: String(countdown.hours).padStart(2, "0"),
                    },
                    {
                      label: "M",
                      value: String(countdown.mins).padStart(2, "0"),
                    },
                    {
                      label: "S",
                      value: String(countdown.secs).padStart(2, "0"),
                    },
                  ].map((item) => (
                    <div key={item.label} className="pt-3 text-center">
                      <span className="font-display text-2xl font-bold text-ochre tabular-nums">
                        {item.value}
                      </span>
                      <span className="ml-0.5 text-[10px] font-bold text-khadi/80">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 flex flex-wrap justify-center gap-3">
                  <a
                    href="#plates"
                    className="rounded-full bg-ochre px-6 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-cobalt transition hover:bg-khadi"
                  >
                    Celebrations
                  </a>
                  <a
                    href="#rsvp"
                    className="rounded-full border border-ochre px-6 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-ochre transition hover:bg-vermilion hover:text-khadi hover:border-vermilion"
                  >
                    RSVP
                  </a>
                </div>
              </div>
            </KalamkariPanel>
          </div>
        </div>
      </section>

      {/* Section 2: Herringbone Chevron Framed Wedding Celebrations with Real Ceremony Photos */}
      <section id="plates" className="px-4 sm:px-8 py-12">
        <div className="mx-auto max-w-6xl rounded-3xl chevron-ochre-mat p-5 sm:p-10 shadow-[0_24px_65px_rgba(34,22,20,0.12)] border border-ochre-matte/45">
          <div className="relative rounded-2xl bg-khadi/96 px-6 py-9 sm:px-11 sm:py-11 border border-ochre/50">
            <FolkLotusRosette className="hidden sm:block absolute top-4 left-4 w-7 h-7" />
            <FolkLotusRosette className="hidden sm:block absolute top-4 right-4 w-7 h-7" />

            {/* Chapter Selector Pills */}
            <div className="flex flex-wrap justify-center gap-2.5 mb-8">
              {ART_PLATES.map((p, idx) => (
                <button
                  key={p.plateNo}
                  type="button"
                  onClick={() => setActivePlateIdx(idx)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider border transition ${
                    idx === activePlateIdx
                      ? "border-vermilion bg-vermilion text-khadi shadow-sm"
                      : "border-ink/20 text-ink hover:border-cobalt hover:text-cobalt"
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>

            <div
              key={currentPlate.plateNo}
              className="grid items-center gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-ochre/70 shadow-md">
                  <Image
                    src={currentPlate.image}
                    alt={currentPlate.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-cobalt">
                  {currentPlate.plateNo} · {currentPlate.courtyard}
                </p>

                <h2 className="font-gallery text-4xl sm:text-5xl font-bold italic text-ochre-matte">
                  {currentPlate.title}
                </h2>

                <p className="font-gallery text-xl font-semibold text-ink">
                  {currentPlate.day} · {currentPlate.time}
                </p>

                <p className="text-sm leading-relaxed text-ash">
                  {currentPlate.curatorialNote}
                </p>

                <p className="text-xs font-semibold uppercase tracking-wider text-vermilion">
                  Palette: {currentPlate.attirePalette}
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => downloadPlateIcs(currentPlate)}
                    className="inline-flex items-center gap-2 rounded-full border border-cobalt/40 px-5 py-2 text-xs font-bold uppercase tracking-wider text-cobalt transition hover:bg-cobalt hover:text-khadi"
                  >
                    <CalendarPlus className="h-4 w-4" />
                    Add to Calendar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Kalamkari Mandala + Couple Golden-Hour Photo */}
      <section id="bindu" className="px-4 sm:px-8 py-14">
        <div className="mx-auto max-w-6xl space-y-16">
          <BinduBlessingStudio />

          {/* Couple Photograph & Mandap Framed cleanly with Kalamkari Indigo & Crimson Mat */}
          <div className="grid gap-8 md:grid-cols-2 border-t border-ink/15 pt-12">
            <div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-ochre/75 shadow-md">
                <Image
                  src="/images/couple-courtyard.jpg"
                  alt="Tara and Raghav walking together in warm golden sunlight"
                  fill
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-center font-gallery text-2xl italic text-vermilion">
                Tara &amp; Raghav — Golden Hour in the Courtyard
              </p>
            </div>

            <div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-ochre/75 shadow-md">
                <Image
                  src="/images/ceremony-mandap.jpg"
                  alt="Sunset Rajasthani wedding mandap decorated with marigolds and brass lamps"
                  fill
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-center font-gallery text-2xl italic text-cobalt">
                The Kalamkari Mandap — Jaipur Venue
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Jaipur Venue & Hospitality */}
      <section id="jaipur" className="px-4 sm:px-8 pb-14">
        <div className="mx-auto max-w-5xl border-y border-ink/20 py-10 grid gap-8 md:grid-cols-12 items-center">
          <div className="md:col-span-7 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-forest">
              DESTINATION &amp; HOSPITALITY
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
              {ART_WEDDING_INFO.venue}
            </h2>
            <p className="text-sm text-ash">{ART_WEDDING_INFO.address}</p>
            <p className="text-sm text-ink pt-2">
              {ART_WEDDING_INFO.stayWindow}
            </p>
            <p className="text-xs text-ash">{ART_WEDDING_INFO.travelNote}</p>
          </div>

          <div className="md:col-span-5 flex md:justify-end">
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
        </div>
      </section>

      {/* Section 5: RSVP & Blessings */}
      <section id="rsvp" className="px-4 sm:px-8 pb-16">
        <div className="mx-auto max-w-4xl space-y-12">
          {saved ? (
            <div className="py-4 text-center">
              <p className="font-gallery text-4xl sm:text-5xl italic text-vermilion">
                Thank you, {name}
              </p>
              <p className="mt-2 text-sm text-ash">
                Your RSVP is saved. Download your Kalamkari keepsake print pass
                below.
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
                <h2 className="mt-1 font-display text-4xl sm:text-5xl font-bold text-ink">
                  RSVP &amp; Blessings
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
                  Arrival Details or Blessing for Tara &amp; Raghav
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
                  className="rounded-full bg-cobalt px-10 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-khadi transition hover:bg-vermilion disabled:opacity-60"
                >
                  {saving ? "Recording..." : "Confirm & Generate Print Pass"}
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-8 sm:grid-cols-2 border-t border-ink/15 pt-10">
            {entries.slice(0, 4).map((entry) => (
              <div key={entry.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold text-ink">
                    {entry.name}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cobalt">
                    {entry.attending === "yes"
                      ? `${entry.guests} Attending`
                      : "Sending Wishes"}
                  </span>
                </div>
                <p className="font-gallery text-lg italic leading-relaxed text-ash">
                  &ldquo;{entry.note}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Indigo & Kalamkari Patterned Footer */}
      <footer className="bg-kalamkari-indigo py-12 px-4 text-center text-khadi border-t-4 border-ochre">
        <p className="font-gallery text-3xl italic text-ochre">
          With warm regards from both families,
        </p>
        <p className="mt-1 font-display text-3xl font-bold">
          Sengupta &amp; Sharma Families
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex items-center gap-2 rounded-full border border-ochre/70 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-ochre transition hover:bg-ochre hover:text-cobalt"
          >
            {copiedShare ? (
              <Check className="h-4 w-4" />
            ) : (
              <Share2 className="h-4 w-4" />
            )}
            {copiedShare ? "Link Copied" : "Share Invitation"}
          </button>
        </div>

        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-khadi/75">
          {ART_WEDDING_INFO.brideFirst} &amp; {ART_WEDDING_INFO.groomFirst} ·{" "}
          {ART_WEDDING_INFO.dates} · {ART_WEDDING_INFO.city}
        </p>
      </footer>
    </div>
  );
}
