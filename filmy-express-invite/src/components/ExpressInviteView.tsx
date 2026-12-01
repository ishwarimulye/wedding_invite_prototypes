"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Film, MapPin, Share2, Ticket } from "lucide-react";
import TrainRouteTimeline from "./TrainRouteTimeline";
import VinylJukebox from "./VinylJukebox";
import CinemaTicketPass from "./CinemaTicketPass";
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
  const [dietary, setDietary] = useState("Pure Veg Express");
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
      {/* Top 35mm Film Strip & Marquee Bar */}
      <div className="film-sprockets h-4 w-full opacity-90" />
      <header className="sticky top-0 z-30 border-b border-marquee-gold/50 bg-midnight-reel/95 px-4 sm:px-8 py-3 text-cinema-cream backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Film className="h-4 w-4 text-marquee-gold" />
            <span className="font-ticket text-xs font-bold tracking-wider text-marquee-gold">
              {EXPRESS_INFO.routeHeader}
            </span>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-[11px] font-ticket uppercase">
            <a href="#route" className="hover:text-marquee-gold transition">
              Stations
            </a>
            <a href="#soundtrack" className="hover:text-marquee-gold transition">
              Vinyl
            </a>
            <a href="#terminus" className="hover:text-marquee-gold transition">
              Venue
            </a>
            <a
              href="#ticket-booth"
              className="rounded-full bg-marquee-gold px-4 py-1 font-bold text-midnight-reel hover:bg-poster-red hover:text-cinema-cream transition"
            >
              RSVP
            </a>
          </nav>
        </div>
      </header>

      {/* Section 1: Vintage Wedding Cinema Poster Hero */}
      <section className="px-4 sm:px-8 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl rounded-[36px] border-2 border-marquee-gold/75 bg-cinema-cream p-6 sm:p-11 lg:p-14 poster-card-shadow relative overflow-hidden">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Poster Typography & Billing */}
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-poster-red/40 bg-poster-red/10 px-4 py-1.5 font-ticket text-[11px] font-bold uppercase tracking-wider text-poster-red">
                <Ticket className="h-3.5 w-3.5" />
                Save The Date · {EXPRESS_INFO.dates}
              </div>

              <p className="font-ticket text-xs uppercase tracking-[0.2em] text-rail-mint font-bold">
                Warmly Welcoming {guestName}
              </p>

              <h1 className="font-poster text-6xl sm:text-7xl lg:text-8xl leading-[0.94] text-midnight-reel">
                {EXPRESS_INFO.brideFirst}
                <span className="mx-3 text-poster-red">&amp;</span>
                {EXPRESS_INFO.groomFirst}
              </h1>

              {/* Highlighted Parentage Film-Credit Billing */}
              <div className="rounded-2xl border border-marquee-gold/50 bg-ticket-buff/80 p-4 text-left space-y-2">
                <p className="text-xs sm:text-sm text-midnight-reel">
                  <span className="font-ticket font-bold text-poster-red">
                    {EXPRESS_INFO.brideFull}
                  </span>{" "}
                  —{" "}
                  <span className="font-medium text-reel-muted">
                    {EXPRESS_INFO.brideParents}
                  </span>
                </p>
                <div className="h-[1px] bg-marquee-gold/35" />
                <p className="text-xs sm:text-sm text-midnight-reel">
                  <span className="font-ticket font-bold text-rail-mint">
                    {EXPRESS_INFO.groomFull}
                  </span>{" "}
                  —{" "}
                  <span className="font-medium text-reel-muted">
                    {EXPRESS_INFO.groomParents}
                  </span>
                </p>
              </div>

              <p className="text-sm leading-relaxed text-reel-muted max-w-lg mx-auto lg:mx-0">
                {EXPRESS_INFO.logline}
              </p>

              {/* Split-Flap Station Countdown */}
              <div>
                <p className="font-ticket text-[10px] font-bold uppercase tracking-[0.22em] text-rail-mint mb-2">
                  MOHABBAT EXPRESS DEPARTS IN
                </p>
                <div className="grid grid-cols-4 gap-2.5 max-w-sm mx-auto lg:mx-0">
                  {flaps.map((f) => (
                    <div
                      key={f.label}
                      className="rounded-xl bg-midnight-reel px-2 py-3 text-center text-marquee-gold shadow-sm"
                    >
                      <span className="block font-ticket text-2xl sm:text-3xl font-bold tabular-nums leading-none">
                        {f.value}
                      </span>
                      <span className="mt-1 block font-ticket text-[9px] uppercase tracking-widest text-cinema-cream/75">
                        {f.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href="#route"
                  className="rounded-full bg-poster-red px-7 py-3.5 font-ticket text-xs font-bold uppercase tracking-wider text-cinema-cream shadow-md transition hover:bg-poster-red-deep"
                >
                  Explore Stations
                </a>
                <a
                  href="#ticket-booth"
                  className="rounded-full border border-midnight-reel px-7 py-3.5 font-ticket text-xs font-bold uppercase tracking-wider text-midnight-reel transition hover:bg-midnight-reel hover:text-marquee-gold"
                >
                  Reserve Seat (RSVP)
                </a>
              </div>
            </div>

            {/* Right Bespoke Storybook Illustrated Train Poster */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-md rounded-[28px] border-2 border-marquee-gold/80 bg-midnight-reel p-3 shadow-[0_26px_65px_rgba(20,24,36,0.22)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/hero-train-poster.jpg"
                    alt="Painterly illustration of Naina and Aditya on the Mohabbat Express wedding train at golden sunset"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 448px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-reel/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-cinema-cream font-ticket text-[10px]">
                    <span className="uppercase tracking-widest text-marquee-gold">
                      18–19 DEC 2027
                    </span>
                    <span className="uppercase tracking-widest">
                      UDAIPUR PALACE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Mohabbat Express Train Route Showcase */}
      <section
        id="route"
        className="bg-midnight-reel px-4 sm:px-8 py-14 text-cinema-cream"
      >
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-ticket text-xs font-bold uppercase tracking-[0.26em] text-marquee-gold">
              FOUR STOPS ON THE WEDDING TRACK
            </p>
            <h2 className="mt-2 font-poster text-4xl sm:text-6xl text-cinema-cream">
              The Celebration Route
            </h2>
          </div>

          <TrainRouteTimeline />
        </div>
      </section>

      {/* Section 3: Collector's Vinyl Soundtrack & Dialogues */}
      <section id="soundtrack" className="px-4 sm:px-8 py-14">
        <div className="mx-auto max-w-6xl">
          <VinylJukebox />
        </div>
      </section>

      {/* Section 4: Venue Timetable & Opening Credits Billing */}
      <section id="terminus" className="px-4 sm:px-8 pb-14">
        <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-12">
          {/* Station Arrival & Venue Details */}
          <div className="lg:col-span-7 rounded-[32px] border border-marquee-gold/55 bg-cinema-cream p-7 sm:p-10 poster-card-shadow space-y-5">
            <div>
              <p className="font-ticket text-xs font-bold uppercase tracking-widest text-rail-mint">
                TERMINUS ARRIVAL &amp; STAY
              </p>
              <h2 className="mt-1 font-poster text-3xl sm:text-4xl text-midnight-reel">
                {EXPRESS_INFO.venue}
              </h2>
              <p className="mt-1 text-sm text-reel-muted">
                {EXPRESS_INFO.address}
              </p>
            </div>

            <div className="space-y-3 rounded-2xl bg-ticket-buff/80 p-5 text-sm border border-marquee-gold/30">
              <p>
                <span className="font-ticket text-xs font-bold uppercase text-poster-red">
                  Check-In:
                </span>{" "}
                {EXPRESS_INFO.stayWindow}
              </p>
              <p>
                <span className="font-ticket text-xs font-bold uppercase text-rail-mint">
                  Transfers:
                </span>{" "}
                {EXPRESS_INFO.transferNote}
              </p>
            </div>

            <a
              href={EXPRESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-rail-mint px-6 py-3 font-ticket text-xs font-bold uppercase text-cinema-cream transition hover:bg-midnight-reel"
            >
              <MapPin className="h-4 w-4 text-marquee-gold" />
              View Udaipur Route Map
            </a>
          </div>

          {/* Closing Cast & Family Credits */}
          <div className="lg:col-span-5 rounded-[32px] border border-marquee-gold/50 bg-midnight-reel p-7 sm:p-10 text-cinema-cream flex flex-col justify-between">
            <div>
              <p className="font-ticket text-xs font-bold uppercase tracking-[0.22em] text-marquee-gold">
                TALKIES CAST &amp; CREW
              </p>
              <h3 className="mt-2 font-poster text-3xl text-cinema-cream">
                Presented By
              </h3>
            </div>

            <dl className="mt-6 space-y-4 border-t border-marquee-gold/25 pt-5">
              {FILM_CREDITS.map((credit) => (
                <div key={credit.role}>
                  <dt className="font-ticket text-[10px] uppercase tracking-wider text-marquee-gold">
                    {credit.role}
                  </dt>
                  <dd className="text-sm font-medium text-cinema-cream mt-0.5">
                    {credit.names}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Section 5: Ticket Office RSVP + Guest Dialogue Ledger */}
      <section id="ticket-booth" className="px-4 sm:px-8 pb-16">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="rounded-[34px] border-2 border-marquee-gold/70 bg-cinema-cream p-6 sm:p-11 poster-card-shadow">
            {saved ? (
              <div className="py-4 text-center">
                <p className="font-poster text-4xl text-poster-red">
                  Seat Confirmed, {name}!
                </p>
                <p className="mt-1 text-sm text-reel-muted">
                  Your First-Class boarding pass for the Mohabbat Express is
                  ready below.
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
                  className="mt-6 rounded-full border border-midnight-reel/40 px-6 py-2 font-ticket text-xs font-bold uppercase text-midnight-reel hover:bg-ticket-buff"
                >
                  Modify Reservation
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleRsvp}
                className="mx-auto max-w-3xl space-y-6"
              >
                <div className="text-center">
                  <p className="font-ticket text-xs font-bold uppercase tracking-[0.22em] text-rail-mint">
                    RESERVE YOUR BERTH BY 15 NOV 2027
                  </p>
                  <h2 className="mt-1 font-poster text-4xl sm:text-5xl text-midnight-reel">
                    Ticket Counter &amp; RSVP
                  </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className="block font-ticket text-[10px] font-bold uppercase tracking-wider text-reel-muted">
                      Passenger Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan & Simran Verma"
                      className="mt-1.5 w-full rounded-xl border border-midnight-reel/25 bg-ticket-buff/45 px-4 py-2.5 text-sm outline-none focus:border-poster-red"
                    />
                  </div>
                  <div>
                    <label className="block font-ticket text-[10px] font-bold uppercase tracking-wider text-reel-muted">
                      Seats Needed
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-xl border border-midnight-reel/25 bg-ticket-buff/45 px-4 py-2.5 text-sm outline-none focus:border-poster-red"
                    >
                      <option value={1}>1 Guest</option>
                      <option value={2}>2 Guests</option>
                      <option value={3}>3 Guests</option>
                      <option value={4}>4 Guests</option>
                      <option value={5}>5+ Family Berth</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-ticket text-[10px] font-bold uppercase tracking-wider text-reel-muted">
                      Pantry Catering
                    </label>
                    <select
                      value={dietary}
                      onChange={(e) => setDietary(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-midnight-reel/25 bg-ticket-buff/45 px-4 py-2.5 text-sm outline-none focus:border-poster-red"
                    >
                      <option>Pure Veg Express</option>
                      <option>Jain / Veg</option>
                      <option>Standard Dining</option>
                      <option>Vegan / Gluten-Free</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`rounded-full border py-3 font-ticket text-xs font-bold uppercase tracking-wider transition ${
                      attending === "yes"
                        ? "border-poster-red bg-poster-red text-cinema-cream"
                        : "border-midnight-reel/30 text-midnight-reel hover:bg-ticket-buff"
                    }`}
                  >
                    Boarding the Express (Attending)
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("no")}
                    className={`rounded-full border py-3 font-ticket text-xs font-bold uppercase tracking-wider transition ${
                      attending === "no"
                        ? "border-rail-mint bg-rail-mint text-cinema-cream"
                        : "border-midnight-reel/30 text-midnight-reel hover:bg-ticket-buff"
                    }`}
                  >
                    Waving From Platform (Can&apos;t Make It)
                  </button>
                </div>

                <div>
                  <label className="block font-ticket text-[10px] font-bold uppercase tracking-wider text-reel-muted">
                    Leave a Wish or Favorite Bollywood Line
                  </label>
                  <input
                    type="text"
                    value={dialogue}
                    onChange={(e) => setDialogue(e.target.value)}
                    placeholder="“Tussi ja rahe ho?” or arrival timing details"
                    className="mt-1.5 w-full rounded-xl border border-midnight-reel/25 bg-ticket-buff/45 px-4 py-2.5 text-sm outline-none focus:border-poster-red"
                  />
                </div>

                <div className="text-center pt-1">
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-full bg-midnight-reel px-10 py-3.5 font-ticket text-xs font-bold uppercase tracking-widest text-marquee-gold shadow-md transition hover:bg-poster-red hover:text-cinema-cream disabled:opacity-60"
                  >
                    {saving ? "Printing Ticket..." : "Confirm & Print Ticket"}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Passenger Dialogue Ledger */}
          <div className="grid gap-5 md:grid-cols-2">
            {entries.slice(0, 4).map((entry) => (
              <div
                key={entry.id}
                className="rounded-3xl border border-marquee-gold/45 bg-ticket-buff/75 p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-poster text-xl text-midnight-reel">
                    {entry.name}
                  </span>
                  <span className="rounded-full bg-cinema-cream px-3 py-1 font-ticket text-[10px] font-bold uppercase text-rail-mint">
                    {entry.attending === "yes"
                      ? `${entry.guests} Boarded`
                      : "Platform Wishes"}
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

      {/* Cinema Footer */}
      <footer className="bg-midnight-reel py-12 px-4 text-center text-cinema-cream">
        <p className="font-ticket text-xs uppercase tracking-[0.26em] text-marquee-gold">
          ALL ABOARD THE MOHABBAT EXPRESS
        </p>
        <p className="mt-2 font-poster text-3xl sm:text-4xl">
          The Kapoor &amp; Khurana Families
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex items-center gap-2 rounded-full border border-marquee-gold/70 bg-marquee-gold/10 px-6 py-2.5 font-ticket text-xs font-bold uppercase text-marquee-gold transition hover:bg-marquee-gold hover:text-midnight-reel"
          >
            {copiedShare ? (
              <Check className="h-4 w-4" />
            ) : (
              <Share2 className="h-4 w-4" />
            )}
            {copiedShare ? "Ticket Link Copied" : "Share Wedding Ticket"}
          </button>
        </div>

        <p className="mt-6 font-ticket text-[10px] uppercase tracking-[0.22em] text-cinema-cream/65">
          {EXPRESS_INFO.brideFirst} &amp; {EXPRESS_INFO.groomFirst} ·{" "}
          {EXPRESS_INFO.dates} · {EXPRESS_INFO.city}
        </p>
      </footer>
      <div className="film-sprockets h-4 w-full opacity-90" />
    </div>
  );
}
