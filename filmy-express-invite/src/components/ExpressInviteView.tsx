"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Heart, MapPin, Share2 } from "lucide-react";
import TrainRouteTimeline from "./TrainRouteTimeline";
import VinylJukebox from "./VinylJukebox";
import CinemaTicketPass from "./CinemaTicketPass";
import {
  MarigoldFestoonTrim,
  WeddingFlourishDivider,
} from "./WeddingGarlands";
import {
  EXPRESS_INFO,
  FILM_CREDITS,
  INITIAL_RSVPS,
  RsvpEntry,
} from "@/data/filmyWeddingData";

function computeCountdown(iso: string) {
  const diff = Math.max(0, new Date(iso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

export default function ExpressInviteView({
  guestName,
}: {
  guestName: string;
}) {
  const [countdown, setCountdown] = useState({
    days: 382,
    hours: 6,
    mins: 18,
    secs: 0,
  });
  const [copiedShare, setCopiedShare] = useState(false);

  const [entries, setEntries] = useState<RsvpEntry[]>(INITIAL_RSVPS);
  const [name, setName] = useState(
    guestName === "Honored Passenger" ? "" : guestName
  );
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [dietary, setDietary] = useState("Pure Veg Feast");
  const [dialogue, setDialogue] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const t0 = window.setTimeout(
      () => setCountdown(computeCountdown(EXPRESS_INFO.departureISO)),
      0
    );
    const interval = window.setInterval(
      () => setCountdown(computeCountdown(EXPRESS_INFO.departureISO)),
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
          dialogue: dialogue.trim(),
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

  const flaps = [
    { label: "Days", value: String(countdown.days) },
    { label: "Hrs", value: String(countdown.hours).padStart(2, "0") },
    { label: "Min", value: String(countdown.mins).padStart(2, "0") },
    { label: "Sec", value: String(countdown.secs).padStart(2, "0") },
  ];

  return (
    <div className="bg-ticket-paper text-reel-ink">
      {/* Top Wedding Garland Color Ribbon & Soft Velvet Navigation */}
      <div className="wedding-ribbon-trim h-2 w-full" />
      <header className="sticky top-0 z-30 border-b border-marquee-gold/45 bg-velvet-plum/95 px-4 sm:px-8 py-3 text-cinema-cream backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4 text-marquee-gold fill-marquee-gold/25" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-marquee-gold">
              {EXPRESS_INFO.routeHeader}
            </span>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-[11px] font-semibold uppercase tracking-wider">
            <a href="#route" className="hover:text-marquee-gold transition">
              Celebrations
            </a>
            <a href="#soundtrack" className="hover:text-marquee-gold transition">
              Soundtrack
            </a>
            <a href="#terminus" className="hover:text-marquee-gold transition">
              Venue
            </a>
            <a
              href="#ticket-booth"
              className="rounded-full bg-marquee-gold px-4 py-1 text-midnight-reel hover:bg-poster-red hover:text-cinema-cream transition"
            >
              RSVP
            </a>
          </nav>
        </div>
      </header>

      {/* Section 1: Wedding Invitation Centerpiece + Train Storybook Visual */}
      <section className="px-4 sm:px-8 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl rounded-[36px] border-2 border-marquee-gold/80 bg-cinema-cream px-6 pb-10 pt-4 sm:px-11 sm:pb-12 lg:px-14 lg:pb-14 poster-card-shadow">
          {/* Festive Marigold Garland Trim Across Top */}
          <MarigoldFestoonTrim />

          {/* Full-Width Top Wedding Title Block */}
          <div className="mt-4 text-center max-w-4xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-rail-mint">
              {EXPRESS_INFO.invocation}
            </p>

            <p className="mt-3 font-script text-4xl sm:text-5xl text-poster-red">
              With Joy We Invite You, {guestName}
            </p>

            <h1 className="mt-2 font-poster text-5xl sm:text-7xl lg:text-[5.5rem] leading-[1.02] text-midnight-reel">
              {EXPRESS_INFO.brideFirst}{" "}
              <span className="font-script text-6xl sm:text-8xl font-normal text-poster-red align-middle">
                &amp;
              </span>{" "}
              {EXPRESS_INFO.groomFirst}
            </h1>

            <p className="mt-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-marquee-gold">
              Save The Date · {EXPRESS_INFO.dates} · {EXPRESS_INFO.city}
            </p>

            {/* Symmetrical Two-Column Family Arrangement */}
            <div className="mt-6 mx-auto max-w-3xl rounded-3xl border border-marquee-gold/55 bg-ticket-buff/85 px-5 py-5 sm:px-8">
              <div className="grid gap-5 sm:grid-cols-2 sm:divide-x divide-marquee-gold/45">
                <div className="sm:pr-4 text-center">
                  <p className="font-poster text-xl text-poster-red">
                    {EXPRESS_INFO.brideFull}
                  </p>
                  <p className="mt-1 text-sm sm:text-[15px] leading-relaxed text-midnight-reel">
                    {EXPRESS_INFO.brideRelation}
                  </p>
                  <p className="mt-0.5 text-xs italic text-reel-muted">
                    {EXPRESS_INFO.brideCity}
                  </p>
                </div>

                <div className="border-t sm:border-t-0 border-marquee-gold/35 pt-4 sm:pt-0 sm:pl-4 text-center">
                  <p className="font-poster text-xl text-rail-mint">
                    {EXPRESS_INFO.groomFull}
                  </p>
                  <p className="mt-1 text-sm sm:text-[15px] leading-relaxed text-midnight-reel">
                    {EXPRESS_INFO.groomRelation}
                  </p>
                  <p className="mt-0.5 text-xs italic text-reel-muted">
                    {EXPRESS_INFO.groomCity}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Lower 2-Column Spread: Invitation Note + Wedding Countdown | Illustrated Train */}
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 border-t border-marquee-gold/35 pt-10">
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <p className="text-base sm:text-lg leading-relaxed text-reel-muted max-w-lg mx-auto lg:mx-0">
                {EXPRESS_INFO.logline}
              </p>

              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-rail-mint font-semibold mb-2.5">
                  Countdown to Baraat &amp; Varmala
                </p>
                <div className="grid grid-cols-4 gap-2.5 max-w-sm mx-auto lg:mx-0">
                  {flaps.map((f) => (
                    <div
                      key={f.label}
                      className="rounded-2xl border border-marquee-gold/70 bg-velvet-plum px-2 py-3 text-center text-marquee-gold shadow-sm"
                    >
                      <span className="block font-ticket text-2xl sm:text-3xl font-bold tabular-nums leading-none">
                        {f.value}
                      </span>
                      <span className="mt-1 block font-ticket text-[9px] uppercase tracking-widest text-cinema-cream/85">
                        {f.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href="#route"
                  className="rounded-full bg-poster-red px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-cinema-cream shadow-md transition hover:bg-poster-red-deep"
                >
                  Wedding Events
                </a>
                <a
                  href="#ticket-booth"
                  className="rounded-full border border-poster-red/60 bg-ticket-buff/60 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-midnight-reel transition hover:bg-poster-red hover:text-cinema-cream"
                >
                  RSVP &amp; Pass
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-md rounded-[30px] border-2 border-marquee-gold/85 bg-ticket-buff p-3 shadow-[0_24px_60px_rgba(66,18,35,0.18)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-marquee-gold/45">
                  <Image
                    src="/images/hero-train-poster.jpg"
                    alt="Painterly illustration of Naina and Aditya on the Mohabbat Express wedding train at golden sunset"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 448px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-reel/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 inset-x-4 text-center text-cinema-cream">
                    <p className="font-script text-3xl text-marquee-gold">
                      Mohabbat Express
                    </p>
                    <p className="font-ticket text-[10px] uppercase tracking-[0.22em]">
                      18–19 Dec 2027 · Udaipur
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Celebration Route */}
      <section
        id="route"
        className="bg-velvet-plum px-4 sm:px-8 py-14 text-cinema-cream"
      >
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-script text-4xl text-marquee-gold">
              Two Days of Love &amp; Festivities
            </p>
            <h2 className="mt-1 font-poster text-4xl sm:text-6xl text-cinema-cream">
              The Wedding Celebrations
            </h2>
            <WeddingFlourishDivider light />
          </div>

          <TrainRouteTimeline />
        </div>
      </section>

      {/* Section 3: Vinyl Wedding Songs & Stories */}
      <section id="soundtrack" className="px-4 sm:px-8 py-14">
        <div className="mx-auto max-w-6xl">
          <VinylJukebox />
        </div>
      </section>

      {/* Section 4: Couple Portrait + Destination Timetable & Family Hosts */}
      <section id="terminus" className="px-4 sm:px-8 pb-14">
        <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Couple Portrait Illustration */}
          <div className="lg:col-span-5 rounded-[32px] border border-marquee-gold/70 bg-cinema-cream p-4 sm:p-5 poster-card-shadow flex flex-col justify-between">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-marquee-gold/50">
              <Image
                src="/images/couple-portrait.jpg"
                alt="Naina and Aditya smiling together in traditional bridal attire under marigold garlands"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="px-2 pt-4 pb-1 text-center">
              <p className="font-script text-3xl text-poster-red">
                Together Forever
              </p>
              <p className="font-poster text-2xl text-midnight-reel">
                {EXPRESS_INFO.brideFirst} &amp; {EXPRESS_INFO.groomFirst}
              </p>
              <p className="mt-1 text-sm italic text-reel-muted">
                From a chance train journey to a lifetime by Lake Fateh Sagar.
              </p>
            </div>
          </div>

          {/* Venue Details */}
          <div className="lg:col-span-4 rounded-[32px] border border-marquee-gold/55 bg-cinema-cream p-6 sm:p-8 poster-card-shadow flex flex-col justify-between space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-rail-mint">
                The Wedding Palace
              </p>
              <h2 className="mt-1 font-poster text-3xl text-midnight-reel">
                {EXPRESS_INFO.venue}
              </h2>
              <p className="mt-1 text-sm text-reel-muted">
                {EXPRESS_INFO.address}
              </p>

              <div className="mt-4 space-y-3 rounded-2xl bg-ticket-buff/80 p-4 text-sm leading-relaxed border border-marquee-gold/30">
                <p>
                  <span className="font-semibold text-poster-red">
                    Hospitality:
                  </span>{" "}
                  {EXPRESS_INFO.stayWindow}
                </p>
                <p>
                  <span className="font-semibold text-rail-mint">
                    Arrivals:
                  </span>{" "}
                  {EXPRESS_INFO.transferNote}
                </p>
              </div>
            </div>

            <a
              href={EXPRESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-rail-mint px-6 py-3 text-xs font-semibold uppercase tracking-wider text-cinema-cream transition hover:bg-midnight-reel"
            >
              <MapPin className="h-4 w-4 text-marquee-gold" />
              View Palace Map
            </a>
          </div>

          {/* Family Hosts */}
          <div className="lg:col-span-3 rounded-[32px] border border-marquee-gold/55 bg-velvet-plum p-6 sm:p-8 text-cinema-cream flex flex-col justify-between">
            <div>
              <p className="font-script text-3xl text-marquee-gold">
                Warmly Welcoming You
              </p>
              <h3 className="mt-1 font-poster text-3xl text-cinema-cream">
                Our Families
              </h3>
            </div>

            <dl className="mt-5 space-y-4 border-t border-marquee-gold/30 pt-5">
              {FILM_CREDITS.map((credit) => (
                <div key={credit.role}>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-marquee-gold">
                    {credit.role}
                  </dt>
                  <dd className="text-sm text-cinema-cream mt-0.5 leading-snug">
                    {credit.names}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Section 5: RSVP & Keepsake Wedding Pass */}
      <section id="ticket-booth" className="px-4 sm:px-8 pb-16">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="rounded-[34px] border-2 border-marquee-gold/75 bg-cinema-cream p-6 sm:p-11 poster-card-shadow">
            {saved ? (
              <div className="py-4 text-center">
                <p className="font-script text-5xl text-poster-red">
                  With Gratitude, {name}
                </p>
                <p className="mt-1 text-base text-reel-muted">
                  Your RSVP is saved. Download your personalized wedding pass
                  below.
                </p>

                <CinemaTicketPass
                  guestName={name.trim() || guestName}
                  guests={guests}
                  attending={attending}
                  dietary={attending === "yes" ? dietary : undefined}
                />

                <button
                  type="button"
                  onClick={() => setSaved(false)}
                  className="mt-6 rounded-full border border-midnight-reel/40 px-6 py-2 text-xs font-semibold uppercase tracking-wider text-midnight-reel hover:bg-ticket-buff"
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
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rail-mint">
                    Kindly reply by 15 November 2027
                  </p>
                  <h2 className="mt-1 font-poster text-4xl sm:text-5xl text-midnight-reel">
                    RSVP &amp; Warm Wishes
                  </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-reel-muted">
                      Guest / Family Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan & Simran Verma"
                      className="mt-1.5 w-full rounded-xl border border-marquee-gold/55 bg-ticket-buff/45 px-4 py-2.5 text-sm outline-none focus:border-poster-red"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-reel-muted">
                      Number of Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-xl border border-marquee-gold/55 bg-ticket-buff/45 px-4 py-2.5 text-sm outline-none focus:border-poster-red"
                    >
                      <option value={1}>1 Guest</option>
                      <option value={2}>2 Guests</option>
                      <option value={3}>3 Guests</option>
                      <option value={4}>4 Guests</option>
                      <option value={5}>5+ Family</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-reel-muted">
                      Feast Preference
                    </label>
                    <select
                      value={dietary}
                      onChange={(e) => setDietary(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-marquee-gold/55 bg-ticket-buff/45 px-4 py-2.5 text-sm outline-none focus:border-poster-red"
                    >
                      <option>Pure Veg Feast</option>
                      <option>Jain / Sattvik</option>
                      <option>Standard Dining</option>
                      <option>Vegan / Gluten-Free</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`rounded-full border py-3 text-xs font-semibold uppercase tracking-wider transition ${
                      attending === "yes"
                        ? "border-poster-red bg-poster-red text-cinema-cream"
                        : "border-marquee-gold/60 text-midnight-reel hover:bg-ticket-buff"
                    }`}
                  >
                    Joyfully Attending
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("no")}
                    className={`rounded-full border py-3 text-xs font-semibold uppercase tracking-wider transition ${
                      attending === "no"
                        ? "border-rail-mint bg-rail-mint text-cinema-cream"
                        : "border-marquee-gold/60 text-midnight-reel hover:bg-ticket-buff"
                    }`}
                  >
                    Sending Love From Afar
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-medium text-reel-muted">
                    Arrival Timing or Blessing for the Couple
                  </label>
                  <input
                    type="text"
                    value={dialogue}
                    onChange={(e) => setDialogue(e.target.value)}
                    placeholder="Share a favorite memory, song request note, or arrival details"
                    className="mt-1.5 w-full rounded-xl border border-marquee-gold/55 bg-ticket-buff/45 px-4 py-2.5 text-sm outline-none focus:border-poster-red"
                  />
                </div>

                <div className="text-center pt-1">
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-full bg-poster-red px-10 py-3.5 text-xs font-semibold uppercase tracking-widest text-cinema-cream shadow-md transition hover:bg-midnight-reel hover:text-marquee-gold disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Confirm RSVP & Get Keepsake Pass"}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Guest Blessings Cards */}
          <div className="grid gap-5 md:grid-cols-2">
            {entries.slice(0, 4).map((entry) => (
              <div
                key={entry.id}
                className="rounded-3xl border border-marquee-gold/50 bg-ticket-buff/80 p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-poster text-xl text-midnight-reel">
                    {entry.name}
                  </span>
                  <span className="rounded-full bg-cinema-cream px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-rail-mint">
                    {entry.attending === "yes"
                      ? `${entry.guests} Attending`
                      : "Blessings Sent"}
                  </span>
                </div>
                <p className="mt-2.5 text-sm italic text-reel-muted leading-relaxed">
                  {entry.dialogue}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Velvet Wine & Marigold Wedding Footer */}
      <footer className="bg-velvet-plum py-12 px-4 text-center text-cinema-cream">
        <p className="font-script text-4xl text-marquee-gold">
          With Warmth &amp; Love
        </p>
        <p className="mt-1 font-poster text-3xl sm:text-4xl">
          The Kapoor &amp; Khurana Families
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex items-center gap-2 rounded-full border border-marquee-gold/75 bg-marquee-gold/10 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-marquee-gold transition hover:bg-marquee-gold hover:text-midnight-reel"
          >
            {copiedShare ? (
              <Check className="h-4 w-4" />
            ) : (
              <Share2 className="h-4 w-4" />
            )}
            {copiedShare ? "Invitation Link Copied" : "Share Invitation"}
          </button>
        </div>

        <p className="mt-6 text-xs uppercase tracking-[0.22em] text-cinema-cream/75">
          {EXPRESS_INFO.brideFirst} &amp; {EXPRESS_INFO.groomFirst} ·{" "}
          {EXPRESS_INFO.dates} · {EXPRESS_INFO.city}
        </p>
      </footer>
      <div className="wedding-ribbon-trim h-2 w-full" />
    </div>
  );
}
