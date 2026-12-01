"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Anchor,
  CalendarPlus,
  Check,
  GlassWater,
  MapPin,
  Share2,
} from "lucide-react";
import CoupleTriviaWidget from "./CoupleTriviaWidget";
import BotanicalPassCard from "./BotanicalPassCard";
import {
  BotanicalGathering,
  CONSERVATORY_INFO,
  GATHERINGS,
  INITIAL_RSVPS,
  RsvpEntry,
} from "@/data/conservatoryData";

function computeCountdown(iso: string) {
  const diff = Math.max(0, new Date(iso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

function downloadGatheringIcs(g: BotanicalGathering) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Saanj & Devansh Alibaug Wedding//EN",
    "BEGIN:VEVENT",
    `UID:${g.num}-saanj-devansh@alibaug`,
    `DTSTART:${g.isoStart}`,
    `DTEND:${g.isoEnd}`,
    `SUMMARY:${g.title} — Saanj & Devansh`,
    `LOCATION:${g.spot}, ${CONSERVATORY_INFO.venue}, ${CONSERVATORY_INFO.city}`,
    `DESCRIPTION:${g.summary} Attire: ${g.attire}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `saanj-devansh-gathering-${g.num}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}

const ATTIRE_SWATCHES = [
  { name: "Sea Sage", hex: "#9CAF9C" },
  { name: "Copper Rose", hex: "#B85C44" },
  { name: "Raw Chanderi", hex: "#EFE8D8" },
  { name: "Pine Cedar", hex: "#1E3A2F" },
];

export default function ConservatoryInviteView({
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
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedShare, setCopiedShare] = useState(false);

  const [entries, setEntries] = useState<RsvpEntry[]>(INITIAL_RSVPS);
  const [name, setName] = useState(
    guestName === "Dear Friend" ? "" : guestName
  );
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [ferrySlot, setFerrySlot] = useState("Fri 4:00 PM Jetty");
  const [dietary, setDietary] = useState("Pure Vegetarian");
  const [blessing, setBlessing] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const t0 = window.setTimeout(
      () => setCountdown(computeCountdown(CONSERVATORY_INFO.targetISO)),
      0
    );
    const interval = window.setInterval(
      () => setCountdown(computeCountdown(CONSERVATORY_INFO.targetISO)),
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

  const currentGathering = GATHERINGS[activeIdx];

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
          ferrySlot,
          dietary,
          blessing: blessing.trim(),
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
    <div className="bg-conservatory-linen text-moss-ink">
      {/* Airy Top Minimalist Navigation */}
      <header className="mx-auto max-w-6xl px-5 sm:px-8 py-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cedar/15 pb-4">
          <span className="font-serif text-lg italic text-cedar">
            Saanj &amp; Devansh · Alibaug
          </span>
          <nav className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.22em] text-eucalyptus">
            <a href="#gatherings" className="hover:text-cedar transition">
              Weekend
            </a>
            <a href="#gazette" className="hover:text-cedar transition">
              Gazette
            </a>
            <a href="#stay" className="hover:text-cedar transition">
              Travel
            </a>
            <a
              href="#rsvp"
              className="rounded-full bg-cedar px-4 py-1.5 text-porcelain hover:bg-copper-rose transition"
            >
              RSVP
            </a>
          </nav>
        </div>
      </header>

      {/* Section 1: Full-Width Conservatory Hero Panorama + Floating Invitation Plaque */}
      <section className="px-4 sm:px-8 pb-14">
        <div className="mx-auto max-w-6xl">
          {/* Wide Panoramic Glasshouse Image */}
          <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden rounded-[2rem] border border-cedar/15 shadow-[0_24px_65px_rgba(30,58,47,0.14)]">
            <Image
              src="/images/glasshouse-hero.jpg"
              alt="Sunlit coastal glasshouse conservatory decorated with olive branches and white jasmine in Alibaug"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1152px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cedar-deep/65 via-transparent to-transparent" />
            <p className="absolute top-5 left-6 rounded-full bg-porcelain/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-cedar backdrop-blur-sm">
              {CONSERVATORY_INFO.dates} · {CONSERVATORY_INFO.city}
            </p>
          </div>

          {/* Floating Overlapping Botanical Title Sheet */}
          <div className="relative z-10 mx-auto -mt-12 sm:-mt-20 max-w-4xl rounded-3xl border border-cedar/20 bg-porcelain/96 px-6 py-9 sm:px-12 sm:py-11 text-center shadow-[0_24px_70px_rgba(30,58,47,0.12)] backdrop-blur-md">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-copper-rose">
              {CONSERVATORY_INFO.invocation}
            </p>

            <p className="mt-2 font-note text-3xl text-eucalyptus">
              For {guestName} — come celebrate by the sea
            </p>

            <h1 className="mt-2 font-serif text-5xl sm:text-7xl font-normal tracking-tight text-cedar">
              {CONSERVATORY_INFO.brideFirst}{" "}
              <span className="italic text-copper-rose">&amp;</span>{" "}
              {CONSERVATORY_INFO.groomFirst}
            </h1>

            {/* Highlighted Family Attribution Row */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 rounded-2xl bg-sage-mist/75 px-5 py-4 border border-cedar/10 text-center">
              <div>
                <p className="font-serif text-base font-medium text-cedar">
                  {CONSERVATORY_INFO.brideFull}
                </p>
                <p className="mt-0.5 text-xs text-moss-ink">
                  {CONSERVATORY_INFO.brideRelation}
                </p>
                <p className="text-[11px] italic text-eucalyptus">
                  {CONSERVATORY_INFO.brideHome}
                </p>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-cedar/15 pt-3 sm:pt-0 sm:pl-4">
                <p className="font-serif text-base font-medium text-cedar">
                  {CONSERVATORY_INFO.groomFull}
                </p>
                <p className="mt-0.5 text-xs text-moss-ink">
                  {CONSERVATORY_INFO.groomRelation}
                </p>
                <p className="text-[11px] italic text-eucalyptus">
                  {CONSERVATORY_INFO.groomHome}
                </p>
              </div>
            </div>

            <p className="mt-5 mx-auto max-w-xl text-sm leading-relaxed text-eucalyptus">
              {CONSERVATORY_INFO.letterIntro}
            </p>

            {/* Dotted Linen Wedding Ledger Countdown */}
            <div className="mt-7 mx-auto grid max-w-md grid-cols-4 divide-x divide-dashed divide-cedar/25 border-y border-dashed border-cedar/25 py-3">
              {[
                { label: "Days", value: String(countdown.days) },
                { label: "Hrs", value: String(countdown.hours).padStart(2, "0") },
                { label: "Min", value: String(countdown.mins).padStart(2, "0") },
                { label: "Sec", value: String(countdown.secs).padStart(2, "0") },
              ].map((u) => (
                <div key={u.label}>
                  <span className="block font-serif text-2xl sm:text-3xl text-cedar tabular-nums">
                    {u.value}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-copper-rose font-semibold">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#gatherings"
                className="rounded-full bg-cedar px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain transition hover:bg-cedar-deep"
              >
                Explore the Weekend
              </a>
              <a
                href="#rsvp"
                className="rounded-full border border-cedar/35 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-cedar transition hover:bg-sage-mist"
              >
                RSVP Online
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive 3-Chapter Weekend Itinerary in Deep Cedar Green */}
      <section id="gatherings" className="bg-cedar px-4 sm:px-8 py-14 text-porcelain">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-porcelain/15 pb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-copper-soft">
                {CONSERVATORY_INFO.venue}
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-5xl font-normal">
                Three Botanical Gatherings
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {GATHERINGS.map((g, idx) => (
                <button
                  key={g.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.18em] border transition ${
                    idx === activeIdx
                      ? "border-porcelain bg-porcelain text-cedar font-semibold"
                      : "border-porcelain/25 text-porcelain/85 hover:border-porcelain"
                  }`}
                >
                  {g.num} · {g.timeOfDay}
                </button>
              ))}
            </div>
          </div>

          <div
            key={currentGathering.num}
            className="grid items-center gap-8 rounded-3xl bg-porcelain p-6 sm:p-9 text-moss-ink lg:grid-cols-12 shadow-xl"
          >
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-cedar/15">
                <Image
                  src={currentGathering.image}
                  alt={currentGathering.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.2em] text-copper-rose font-semibold">
                <span>
                  {currentGathering.day} · {currentGathering.time}
                </span>
                <span>{currentGathering.spot}</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-cedar">
                {currentGathering.title}
              </h3>

              <p className="text-sm leading-relaxed text-eucalyptus">
                {currentGathering.summary}
              </p>

              <div className="space-y-2 rounded-2xl bg-sage-mist/70 p-4 text-xs">
                <p>
                  <span className="font-semibold uppercase tracking-wider text-cedar">
                    Attire:
                  </span>{" "}
                  {currentGathering.attire}
                </p>
                <p className="flex items-center gap-1.5 text-copper-rose font-medium">
                  <GlassWater className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    <strong className="uppercase tracking-wider">Pouring:</strong>{" "}
                    {currentGathering.signatureDrink}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => downloadGatheringIcs(currentGathering)}
                className="inline-flex items-center gap-2 rounded-full border border-cedar px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cedar transition hover:bg-cedar hover:text-porcelain"
              >
                <CalendarPlus className="h-3.5 w-3.5" />
                Save Event to Calendar
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Three-Column Conservatory Gazette (Couple Photo · Palette · Trivia) */}
      <section id="gazette" className="px-4 sm:px-8 py-14">
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.26em] text-copper-rose font-semibold">
              Notes &amp; Moments
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-5xl font-normal text-cedar">
              The Alibaug Conservatory Gazette
            </h2>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-12 items-stretch">
            {/* Column 1: Candid Couple Portrait */}
            <div className="lg:col-span-5 rounded-2xl border border-cedar/15 bg-porcelain p-5 flex flex-col justify-between shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/coastal-couple.jpg"
                  alt="Saanj and Devansh walking hand in hand along a palm-lined path in Alibaug"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="pt-4">
                <p className="font-note text-2xl text-copper-rose">
                  Between Cubbon Park &amp; Mandwa Sea
                </p>
                <p className="mt-1 text-xs leading-relaxed text-eucalyptus">
                  What began over a shared architecture book in Bengaluru quickly
                  turned into coastal ferry weekends and building a life
                  together surrounded by nature.
                </p>
              </div>
            </div>

            {/* Column 2: Moodboard Palette & Footwear Note */}
            <div className="lg:col-span-3 rounded-2xl border border-cedar/15 bg-porcelain p-6 flex flex-col justify-between shadow-sm">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-copper-rose font-semibold">
                  Coastal Wardrobe
                </p>
                <h3 className="mt-2 font-serif text-2xl font-normal text-cedar">
                  Palette &amp; Notes
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-eucalyptus">
                  Breathable handloom silks, linens, and organzas feel best in
                  January&apos;s 27°C ocean breeze. All lawns are grassy — block
                  heels or kolhapuri flats are ideal.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {ATTIRE_SWATCHES.map((s) => (
                    <div key={s.name} className="space-y-1.5">
                      <div
                        className="h-10 w-full rounded-lg border border-cedar/15"
                        style={{ backgroundColor: s.hex }}
                      />
                      <span className="block text-[10px] uppercase tracking-wider text-eucalyptus">
                        {s.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 border-t border-cedar/15 pt-3 text-[11px] italic text-cedar">
                Pack a light shawl for ocean evenings after sundown.
              </p>
            </div>

            {/* Column 3: Interactive Couple Trivia Quiz */}
            <div className="lg:col-span-4">
              <CoupleTriviaWidget />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Ferry & Travel + Linen RSVP & Keepsake Wall */}
      <section id="stay" className="px-4 sm:px-8 pb-16">
        <div className="mx-auto max-w-6xl space-y-10">
          {/* Travel & Ferry Bar */}
          <div className="rounded-3xl border border-cedar/15 bg-sage-mist/75 p-7 sm:p-10 grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-2">
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-copper-rose font-semibold">
                <Anchor className="h-3.5 w-3.5" />
                Getting to Alibaug
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-cedar">
                {CONSERVATORY_INFO.venue}
              </h2>
              <p className="text-sm text-eucalyptus">
                {CONSERVATORY_INFO.address} · {CONSERVATORY_INFO.stayWindow}
              </p>
              <p className="text-xs leading-relaxed text-moss-ink pt-1">
                {CONSERVATORY_INFO.ferryNote}
              </p>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <a
                href={CONSERVATORY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cedar px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain transition hover:bg-copper-rose"
              >
                <MapPin className="h-4 w-4" />
                Open Jetty &amp; Villa Map
              </a>
            </div>
          </div>

          {/* RSVP Card */}
          <div
            id="rsvp"
            className="rounded-3xl border border-cedar/20 bg-porcelain p-6 sm:p-12 shadow-[0_22px_65px_rgba(30,58,47,0.08)]"
          >
            {saved ? (
              <div className="py-4 text-center">
                <p className="font-note text-4xl sm:text-5xl text-cedar">
                  Thank you, {name}
                </p>
                <p className="mt-1 text-sm text-eucalyptus">
                  Your RSVP &amp; ferry preference have been noted. Download
                  your keepsake pass below.
                </p>

                <BotanicalPassCard
                  guestName={name.trim() || guestName}
                  guests={guests}
                  attending={attending}
                  ferrySlot={attending === "yes" ? ferrySlot : undefined}
                  dietary={attending === "yes" ? dietary : undefined}
                />

                <button
                  type="button"
                  onClick={() => setSaved(false)}
                  className="mt-6 rounded-full border border-cedar/30 px-6 py-2 text-xs uppercase tracking-[0.2em] text-cedar hover:bg-sage-mist"
                >
                  Edit Response
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleRsvp}
                className="mx-auto max-w-3xl space-y-6"
              >
                <div className="text-center">
                  <p className="text-xs uppercase tracking-[0.24em] text-copper-rose font-semibold">
                    Kindly reply by 15 December 2027
                  </p>
                  <h2 className="mt-1 font-serif text-4xl sm:text-5xl font-normal text-cedar">
                    RSVP &amp; Ferry Notes
                  </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="lg:col-span-2">
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-eucalyptus">
                      Guest / Family Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan & Meera Hegde"
                      className="mt-1.5 w-full border-b border-cedar/30 bg-transparent py-2.5 text-sm outline-none focus:border-copper-rose"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-eucalyptus">
                      Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-1.5 w-full border-b border-cedar/30 bg-transparent py-2.5 text-sm outline-none focus:border-copper-rose"
                    >
                      <option value={1}>1 Guest</option>
                      <option value={2}>2 Guests</option>
                      <option value={3}>3 Guests</option>
                      <option value={4}>4 Guests</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-eucalyptus">
                      Mandwa Ferry Slot
                    </label>
                    <select
                      value={ferrySlot}
                      onChange={(e) => setFerrySlot(e.target.value)}
                      className="mt-1.5 w-full border-b border-cedar/30 bg-transparent py-2.5 text-sm outline-none focus:border-copper-rose"
                    >
                      <option>Fri 4:00 PM Jetty</option>
                      <option>Sat 9:00 AM Ferry</option>
                      <option>Driving via Expressway</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3 items-end">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-eucalyptus">
                      Dining
                    </label>
                    <select
                      value={dietary}
                      onChange={(e) => setDietary(e.target.value)}
                      className="mt-1.5 w-full border-b border-cedar/30 bg-transparent py-2.5 text-sm outline-none focus:border-copper-rose"
                    >
                      <option>Pure Vegetarian</option>
                      <option>Coastal Veg &amp; Vegan</option>
                      <option>Jain Meal</option>
                      <option>Standard Coastal Menu</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`rounded-full border py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                      attending === "yes"
                        ? "border-cedar bg-cedar text-porcelain"
                        : "border-cedar/25 text-cedar hover:bg-sage-mist"
                    }`}
                  >
                    Attending in Alibaug
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("no")}
                    className={`rounded-full border py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                      attending === "no"
                        ? "border-copper-rose bg-copper-rose text-porcelain"
                        : "border-cedar/25 text-cedar hover:bg-sage-mist"
                    }`}
                  >
                    Sending Wishes
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-eucalyptus">
                    Leave a Warm Note for Saanj &amp; Devansh
                  </label>
                  <input
                    type="text"
                    value={blessing}
                    onChange={(e) => setBlessing(e.target.value)}
                    placeholder="Share a favorite memory, blessing, or travel note"
                    className="mt-1.5 w-full border-b border-cedar/30 bg-transparent py-2.5 text-sm outline-none focus:border-copper-rose"
                  />
                </div>

                <div className="text-center pt-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-full bg-copper-rose px-10 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-porcelain shadow-md transition hover:bg-cedar disabled:opacity-60"
                  >
                    {saving ? "Recording..." : "Confirm RSVP & Receive Pass"}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Guest Blessings Wall */}
          <div className="grid gap-5 md:grid-cols-2">
            {entries.slice(0, 4).map((entry) => (
              <div
                key={entry.id}
                className="rounded-2xl border border-cedar/15 bg-porcelain p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-xl text-cedar">
                    {entry.name}
                  </span>
                  <span className="rounded-full bg-sage-mist px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-copper-rose">
                    {entry.attending === "yes"
                      ? `${entry.guests} Attending`
                      : "Wishes Sent"}
                  </span>
                </div>
                <p className="mt-2 text-sm italic leading-relaxed text-eucalyptus">
                  &ldquo;{entry.blessing}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calm Forest Cedar Footer */}
      <footer className="bg-cedar py-12 px-4 text-center text-porcelain">
        <p className="font-note text-4xl text-copper-soft">With love,</p>
        <p className="mt-1 font-serif text-3xl font-normal">
          The Verma &amp; Rao Families
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex items-center gap-2 rounded-full border border-porcelain/35 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-porcelain transition hover:bg-porcelain/10"
          >
            {copiedShare ? (
              <Check className="h-3.5 w-3.5 text-copper-soft" />
            ) : (
              <Share2 className="h-3.5 w-3.5 text-copper-soft" />
            )}
            {copiedShare ? "Link Copied" : "Share Invitation"}
          </button>
        </div>

        <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-sage-mist/75">
          {CONSERVATORY_INFO.brideFirst} &amp; {CONSERVATORY_INFO.groomFirst} ·{" "}
          {CONSERVATORY_INFO.dates} · {CONSERVATORY_INFO.city}
        </p>
      </footer>
    </div>
  );
}
