"use client";

import React, { useState } from "react";
import { Check, Send } from "lucide-react";
import { CEREMONIES, KashiBlessing } from "@/data/kashiData";
import { RoyalMonogramCrest } from "./KashiArtworks";

interface RsvpPatrikaSectionProps {
  blessings: KashiBlessing[];
  onBlessingsUpdate: (next: KashiBlessing[]) => void;
}

const SIDES: KashiBlessing["side"][] = [
  "Bride · Upadhyay",
  "Groom · Mishra",
  "Friends & Guests",
];

export default function RsvpPatrikaSection({
  blessings,
  onBlessingsUpdate,
}: RsvpPatrikaSectionProps) {
  const [name, setName] = useState("");
  const [side, setSide] = useState<KashiBlessing["side"]>("Bride · Upadhyay");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [selectedCeremonies, setSelectedCeremonies] = useState<string[]>([
    CEREMONIES[0].title,
    CEREMONIES[2].title,
    CEREMONIES[3].title,
  ]);
  const [blessing, setBlessing] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedEntry, setSubmittedEntry] = useState<KashiBlessing | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState("");

  function toggleCeremony(title: string) {
    setSelectedCeremonies((prev) =>
      prev.includes(title) ? prev.filter((c) => c !== title) : [...prev, title]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim()) {
      setErrorMsg("Kindly enter your name to record your royal RSVP.");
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
          blessing: blessing.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || "Unable to save your response right now.");
      } else {
        if (Array.isArray(data.entries)) {
          onBlessingsUpdate(data.entries);
        }
        setSubmittedEntry(data.entry ?? null);
        setName("");
        setBlessing("");
      }
    } catch {
      setErrorMsg("Network error while sending your RSVP. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="rsvp"
      className="relative bg-[#F6F0E4] text-[#1A1412] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-10">
        <div className="text-center space-y-4 mb-12">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#3E0B16]">
            Royal Hospitality · उपस्थिति एवं आशीर्वाद
          </p>
          <h2 className="font-royal text-4xl sm:text-6xl text-[#1A1412]">
            Kindly{" "}
            <span className="font-serif-editorial italic font-normal text-[#3E0B16]">
              Reply
            </span>
          </h2>
          <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#5C5048] max-w-xl mx-auto">
            Please confirm your attendance and royal Bajra transfer preferences before 15 January 2027.
          </p>
        </div>

        {/* Single Refined Royal RSVP Card (Cards permitted ONLY for RSVP section) */}
        <div className="rounded-xl bg-[#FFFFFF] text-[#1A1412] p-6 sm:p-10 lg:p-12 shadow-[0_28px_70px_rgba(26,20,18,0.12)] border border-[#C59B4E]/45">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1A1412]/12">
            <div className="flex items-center gap-4">
              <RoyalMonogramCrest
                color="#3E0B16"
                textColor="#1A1412"
                className="w-12 h-12 shrink-0"
              />
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#3E0B16] font-semibold">
                  Royal Palace Response Card
                </p>
                <p className="font-royal text-xl sm:text-2xl text-[#1A1412]">
                  Nandini &amp; Agastya
                </p>
              </div>
            </div>
            <span className="font-devanagari text-lg text-[#3E0B16]">
              शुभम् भवतु
            </span>
          </div>

          {submittedEntry ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto w-11 h-11 rounded-full bg-[#0A261F] text-[#F6F0E4] flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="font-royal text-2xl sm:text-3xl text-[#1A1412]">
                With Gratitude, {submittedEntry.name}
              </h3>
              <p className="font-serif-editorial italic text-2xl text-[#5C5048] max-w-md mx-auto">
                {submittedEntry.attending === "yes"
                  ? `We look forward to welcoming your party of ${submittedEntry.guests} at BrijRama Palace.`
                  : "Your warm blessings have been lovingly received by both families."}
              </p>
              <button
                type="button"
                onClick={() => setSubmittedEntry(null)}
                className="inline-flex items-center gap-2 rounded-full border border-[#3E0B16]/40 px-6 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#3E0B16] hover:bg-[#3E0B16] hover:text-[#F6F0E4] transition cursor-pointer"
              >
                Add Another Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="pt-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-[10px] uppercase tracking-[0.24em] text-[#5C5048] mb-2"
                  >
                    Guest / Family Name *
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Smt. & Shri Kulkarni"
                    className="w-full bg-[#FAF7F2] border border-[#D4C7B4] rounded-lg px-4 py-3 text-sm text-[#1A1412] placeholder:text-[#9A8E7F] focus:outline-none focus:border-[#3E0B16]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rsvp-side"
                    className="block text-[10px] uppercase tracking-[0.24em] text-[#5C5048] mb-2"
                  >
                    Family / Side
                  </label>
                  <select
                    id="rsvp-side"
                    value={side}
                    onChange={(e) =>
                      setSide(e.target.value as KashiBlessing["side"])
                    }
                    className="w-full bg-[#FAF7F2] border border-[#D4C7B4] rounded-lg px-4 py-3 text-sm text-[#1A1412] focus:outline-none focus:border-[#3E0B16]"
                  >
                    {SIDES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.24em] text-[#5C5048] mb-2">
                    Attendance
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttending("yes")}
                      className={`py-2.5 px-3 rounded-lg border text-[11px] uppercase tracking-[0.16em] transition cursor-pointer ${
                        attending === "yes"
                          ? "bg-[#080D16] text-[#F6F0E4] border-[#080D16]"
                          : "bg-[#FAF7F2] text-[#5C5048] border-[#D4C7B4]"
                      }`}
                    >
                      Joyfully Accepts
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending("no")}
                      className={`py-2.5 px-3 rounded-lg border text-[11px] uppercase tracking-[0.16em] transition cursor-pointer ${
                        attending === "no"
                          ? "bg-[#3E0B16] text-[#F6F0E4] border-[#3E0B16]"
                          : "bg-[#FAF7F2] text-[#5C5048] border-[#D4C7B4]"
                      }`}
                    >
                      Sends Blessings
                    </button>
                  </div>
                </div>

                {attending === "yes" && (
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block text-[10px] uppercase tracking-[0.24em] text-[#5C5048] mb-2"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="rsvp-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-[#FAF7F2] border border-[#D4C7B4] rounded-lg px-4 py-3 text-sm text-[#1A1412] focus:outline-none focus:border-[#3E0B16]"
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
                  <span className="block text-[10px] uppercase tracking-[0.24em] text-[#5C5048] mb-2.5">
                    Celebrations Attending
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {CEREMONIES.map((ev) => {
                      const checked = selectedCeremonies.includes(ev.title);
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => toggleCeremony(ev.title)}
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs transition cursor-pointer ${
                            checked
                              ? "bg-[#3E0B16] text-[#F6F0E4] border-[#3E0B16]"
                              : "bg-[#FAF7F2] text-[#463B34] border-[#D4C7B4]"
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" />}
                          <span>{ev.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="rsvp-blessing"
                  className="block text-[10px] uppercase tracking-[0.24em] text-[#5C5048] mb-2"
                >
                  Blessing or Travel Note
                </label>
                <textarea
                  id="rsvp-blessing"
                  rows={3}
                  value={blessing}
                  onChange={(e) => setBlessing(e.target.value)}
                  placeholder="Write a personal note for Nandini & Agastya or share your Varanasi arrival details..."
                  className="w-full bg-[#FAF7F2] border border-[#D4C7B4] rounded-lg px-4 py-3 text-sm text-[#1A1412] placeholder:text-[#9A8E7F] focus:outline-none focus:border-[#3E0B16]"
                />
              </div>

              {errorMsg && (
                <p className="text-sm text-[#3E0B16] font-medium">{errorMsg}</p>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#3E0B16] text-[#F6F0E4] px-8 py-3.5 text-[11px] uppercase tracking-[0.26em] hover:bg-[#53101F] transition disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#E5CA8E]" />
                  {submitting ? "Recording..." : "Confirm Royal RSVP"}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Understated Open Blessings Stream */}
        <div className="mt-16 pt-12 border-t border-[#1A1412]/15">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#3E0B16] mb-8">
            Guest Blessings ({blessings.length})
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blessings.slice(0, 6).map((item) => (
              <blockquote
                key={item.id}
                className="border-t border-[#1A1412]/15 pt-4 space-y-2"
              >
                <p className="font-serif-editorial italic text-xl text-[#1A1412] leading-snug">
                  “
                  {item.blessing ||
                    "Wishing you both a lifetime of harmony and devotion."}
                  ”
                </p>
                <footer className="text-[11px] uppercase tracking-[0.2em] text-[#5C5048]">
                  {item.name}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
