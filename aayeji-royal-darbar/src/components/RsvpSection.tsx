"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Feather, Send } from "lucide-react";
import { CEREMONY_CHAPTERS, RsvpBlessing } from "@/data/royalWeddingData";

const SIDES: RsvpBlessing["side"][] = [
  "Bride · Singhania",
  "Groom · Rathore",
  "Dear Friends",
];

export default function RsvpSection() {
  const [blessings, setBlessings] = useState<RsvpBlessing[]>([]);
  const [name, setName] = useState("");
  const [side, setSide] = useState<RsvpBlessing["side"]>("Dear Friends");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [selectedCeremonies, setSelectedCeremonies] = useState<string[]>(
    CEREMONY_CHAPTERS.map((c) => c.title)
  );
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [errorNote, setErrorNote] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/rsvp")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.entries)) {
          setBlessings(data.entries);
        }
      })
      .catch(() => {});
  }, []);

  const toggleCeremony = (title: string) => {
    setSelectedCeremonies((prev) =>
      prev.includes(title) ? prev.filter((c) => c !== title) : [...prev, title]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorNote(null);
    setStatusNote(null);

    if (!name.trim()) {
      setErrorNote("Kindly enter your name or family name before sending.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          side,
          attending,
          guests: attending === "yes" ? guests : 0,
          ceremonies: attending === "yes" ? selectedCeremonies : [],
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorNote(data?.error || "Unable to save your response.");
      } else {
        if (Array.isArray(data?.entries)) {
          setBlessings(data.entries);
        }
        setStatusNote(
          attending === "yes"
            ? "With gratitude—your royal seat by Lake Pichola is reserved."
            : "Your warm blessings are recorded with love."
        );
        setName("");
        setMessage("");
      }
    } catch {
      setErrorNote("Network issue while sending your response. Please retry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-crimson-deep py-24 sm:py-32 text-ivory"
    >
      {/* Rich Crimson & Gold Silk Brocade Atmosphere */}
      <div className="pointer-events-none absolute inset-0 opacity-25" aria-hidden="true">
        <Image
          src="/images/royal-wedding/crimson-gold-brocade.webp"
          alt=""
          fill
          className="object-cover"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(91,14,26,0.68) 0%, rgba(36,5,10,0.96) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Physical Royal Patrika RSVP Card (Only intentional card in the site) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl bg-parchment p-7 sm:p-11 text-ink shadow-[0_38px_100px_rgba(0,0,0,0.6)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ink/10 pb-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson">
                    Shahi Pratisad · RSVP
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl text-ink">
                    Grace Us With Your Presence
                  </h2>
                  <p className="mt-1 font-editorial text-lg italic text-ink/70">
                    Kindly respond before 15 January 2027
                  </p>
                </div>
                <div className="relative h-20 w-24 shrink-0 self-start sm:self-center">
                  <Image
                    src="/images/royal-wedding/monogram-ivory-arch.webp"
                    alt="A & R crest"
                    fill
                    className="object-contain mix-blend-multiply"
                  />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-7 space-y-6">
                {/* Name & Side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/70"
                    >
                      Guest / Family Name
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Kunwar Aditya & Family"
                      className="mt-2 w-full rounded-xl border border-ink/15 bg-ivory/70 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-crimson focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rsvp-side"
                      className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/70"
                    >
                      Blessings From
                    </label>
                    <select
                      id="rsvp-side"
                      value={side}
                      onChange={(e) =>
                        setSide(e.target.value as RsvpBlessing["side"])
                      }
                      className="mt-2 w-full rounded-xl border border-ink/15 bg-ivory/70 px-4 py-3 text-sm text-ink focus:border-crimson focus:outline-none"
                    >
                      {SIDES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Attendance & Guest Count */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
                  <div className="sm:col-span-8">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/70">
                      Attendance
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setAttending("yes")}
                        className={`rounded-xl border px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                          attending === "yes"
                            ? "border-crimson bg-crimson text-ivory"
                            : "border-ink/15 bg-ivory/50 text-ink/75 hover:border-crimson"
                        }`}
                      >
                        Joyfully Attending
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttending("no")}
                        className={`rounded-xl border px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                          attending === "no"
                            ? "border-crimson bg-crimson text-ivory"
                            : "border-ink/15 bg-ivory/50 text-ink/75 hover:border-crimson"
                        }`}
                      >
                        Sending Blessings
                      </button>
                    </div>
                  </div>

                  {attending === "yes" && (
                    <div className="sm:col-span-4">
                      <label
                        htmlFor="rsvp-guests"
                        className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/70"
                      >
                        Guests
                      </label>
                      <select
                        id="rsvp-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-2 w-full rounded-xl border border-ink/15 bg-ivory/70 px-4 py-3 text-sm text-ink focus:border-crimson focus:outline-none"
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

                {/* Ceremonies */}
                {attending === "yes" && (
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/70">
                      Ceremonies Attending
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {CEREMONY_CHAPTERS.map((ceremony) => {
                        const checked = selectedCeremonies.includes(
                          ceremony.title
                        );
                        return (
                          <button
                            key={ceremony.id}
                            type="button"
                            onClick={() => toggleCeremony(ceremony.title)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs transition ${
                              checked
                                ? "border-crimson bg-crimson/10 text-crimson font-medium"
                                : "border-ink/15 text-ink/65 hover:border-ink/35"
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" />}
                            <span>{ceremony.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Blessing / Note */}
                <div>
                  <label
                    htmlFor="rsvp-note"
                    className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/70"
                  >
                    Blessings, Travel or Dietary Note
                  </label>
                  <textarea
                    id="rsvp-note"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a heartfelt blessing for Aarohi & Raghav..."
                    className="mt-2 w-full rounded-xl border border-ink/15 bg-ivory/70 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-crimson focus:outline-none"
                  />
                </div>

                {errorNote && (
                  <p className="text-sm font-medium text-crimson">
                    {errorNote}
                  </p>
                )}
                {statusNote && (
                  <p className="rounded-xl bg-emerald-royal/10 px-4 py-3 text-sm font-medium text-emerald-royal">
                    {statusNote}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-crimson px-8 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-ivory transition hover:bg-crimson-deep disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {submitting ? "Recording Response..." : "Send Royal RSVP"}
                  </span>
                </button>
              </form>
            </div>
          </div>

          {/* Right: Editorial Ashirwad & Guest Blessings Ledger (Unboxed Typographic Wall) */}
          <div className="lg:col-span-5 lg:pt-4">
            <div className="flex items-center gap-3 text-gold-bright">
              <Feather className="h-4 w-4" />
              <p className="text-[11px] uppercase tracking-[0.32em]">
                Ashirwad Ledger
              </p>
            </div>
            <h3 className="mt-3 font-display text-3xl text-ivory">
              Warm Blessings Received
            </h3>
            <p className="mt-2 font-editorial text-lg italic text-ivory/75">
              Words of love from family and friends gathering in Udaipur.
            </p>

            <div className="mt-8 divide-y divide-ivory/15">
              {blessings.slice(0, 5).map((item) => (
                <div key={item.id} className="py-5 first:pt-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-display text-xl text-gold-bright">
                      {item.name}
                    </p>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-ivory/60 shrink-0">
                      {item.attending === "yes"
                        ? `${item.guests} Attending`
                        : "With Love"}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-ivory/55">
                    {item.side}
                  </p>
                  {item.message && (
                    <p className="mt-2.5 font-editorial text-lg italic leading-relaxed text-ivory/90">
                      &ldquo;{item.message}&rdquo;
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
