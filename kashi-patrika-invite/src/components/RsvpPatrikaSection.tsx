"use client";

import React, { useState } from "react";
import { Check, Send, Sparkles } from "lucide-react";
import { CEREMONIES, KashiBlessing } from "@/data/kashiData";
import { KashiMonogramCrest } from "./KashiArtworks";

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
      setErrorMsg("Kindly share your name so we may welcome you on the ghat.");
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
        setErrorMsg(data?.error || "Unable to record your RSVP right now.");
      } else {
        if (Array.isArray(data.entries)) {
          onBlessingsUpdate(data.entries);
        }
        setSubmittedEntry(data.entry ?? null);
        setName("");
        setBlessing("");
      }
    } catch {
      setErrorMsg("Network error while recording your Ashirwad. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="rsvp"
      className="relative bg-[#071E24] text-[#FAF0E1] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="zari-loom-trim w-full absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10">
        <div className="text-center space-y-4 mb-12">
          <p className="text-xs uppercase tracking-[0.34em] text-[#F0CA86]">
            Chapter VIII · आशीर्वाद एवं उपस्थिति
          </p>
          <h2 className="font-bodoni text-4xl sm:text-6xl leading-[0.95]">
            Return Your{" "}
            <span className="font-instrument italic font-normal text-[#F0CA86]">
              Kashi Patrika
            </span>
          </h2>
          <p className="font-instrument italic text-xl sm:text-2xl text-[#D4E1E3] max-w-xl mx-auto">
            Kindly confirm your Bajra boat seats and share a blessing for Nandini &amp; Agastya before 15 January 2027.
          </p>
        </div>

        {/* Tactile Heirloom Patrika RSVP Card (Cards permitted ONLY for RSVP section) */}
        <div className="relative rounded-2xl bg-[#F5EAD8] text-[#1D1410] p-6 sm:p-10 lg:p-12 shadow-[0_32px_80px_rgba(0,0,0,0.55)] ring-2 ring-[#D4A359]/75">
          {/* Inner Zari Hairline */}
          <div className="border border-[#9E221B]/25 rounded-xl p-5 sm:p-8 lg:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#C9A87C]/60">
              <div className="flex items-center gap-4">
                <KashiMonogramCrest className="w-12 h-12 shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#9E221B] font-semibold">
                    Official Wedding Response Card
                  </p>
                  <p className="font-bodoni text-2xl sm:text-3xl text-[#0B2E36]">
                    Patrika &amp; Ashirwad
                  </p>
                </div>
              </div>
              <span className="font-devanagari text-lg text-[#9E221B]">
                शुभम् भवतु
              </span>
            </div>

            {submittedEntry ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#133A2E] text-[#FAF0E1] flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-bodoni text-3xl sm:text-4xl text-[#0B2E36]">
                  Dhanyavaad, {submittedEntry.name}
                </h3>
                <p className="font-instrument italic text-2xl text-[#5A463A] max-w-md mx-auto">
                  {submittedEntry.attending === "yes"
                    ? `Your ${submittedEntry.guests} seat(s) are lovingly reserved by Darbhanga Ghat.`
                    : "Your warm blessings have been woven into our Patrika scroll."}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedEntry(null)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#9E221B]/50 px-6 py-2.5 text-xs uppercase tracking-[0.22em] text-[#9E221B] hover:bg-[#9E221B] hover:text-[#FAF0E1] transition cursor-pointer"
                >
                  Submit Another Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pt-7 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-[11px] uppercase tracking-[0.22em] text-[#5A463A] mb-2"
                    >
                      Guest / Family Name *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Smt. & Shri Kulkarni"
                      className="w-full bg-[#FBF5EB] border border-[#C9A87C] rounded-lg px-4 py-3 text-sm text-[#1D1410] placeholder:text-[#9A8474] focus:outline-none focus:border-[#9E221B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-side"
                      className="block text-[11px] uppercase tracking-[0.22em] text-[#5A463A] mb-2"
                    >
                      Side / Parivar
                    </label>
                    <select
                      id="rsvp-side"
                      value={side}
                      onChange={(e) =>
                        setSide(e.target.value as KashiBlessing["side"])
                      }
                      className="w-full bg-[#FBF5EB] border border-[#C9A87C] rounded-lg px-4 py-3 text-sm text-[#1D1410] focus:outline-none focus:border-[#9E221B]"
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.22em] text-[#5A463A] mb-2">
                      Will You Join Us in Varanasi?
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setAttending("yes")}
                        className={`py-2.5 px-3 rounded-lg border text-xs uppercase tracking-[0.16em] transition cursor-pointer ${
                          attending === "yes"
                            ? "bg-[#0B2E36] text-[#FAF0E1] border-[#0B2E36]"
                            : "bg-[#FBF5EB] text-[#5A463A] border-[#C9A87C]"
                        }`}
                      >
                        Joyfully Attending
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttending("no")}
                        className={`py-2.5 px-3 rounded-lg border text-xs uppercase tracking-[0.16em] transition cursor-pointer ${
                          attending === "no"
                            ? "bg-[#9E221B] text-[#FAF0E1] border-[#9E221B]"
                            : "bg-[#FBF5EB] text-[#5A463A] border-[#C9A87C]"
                        }`}
                      >
                        Bless From Afar
                      </button>
                    </div>
                  </div>

                  {attending === "yes" && (
                    <div>
                      <label
                        htmlFor="rsvp-guests"
                        className="block text-[11px] uppercase tracking-[0.22em] text-[#5A463A] mb-2"
                      >
                        Number of Guests (for Bajra Boat)
                      </label>
                      <select
                        id="rsvp-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full bg-[#FBF5EB] border border-[#C9A87C] rounded-lg px-4 py-3 text-sm text-[#1D1410] focus:outline-none focus:border-[#9E221B]"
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

                {/* Ceremonies Selection */}
                {attending === "yes" && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.22em] text-[#5A463A] mb-2.5">
                      Ceremonies Attending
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
                                ? "bg-[#9E221B] text-[#FAF0E1] border-[#9E221B]"
                                : "bg-[#FBF5EB] text-[#46362C] border-[#C9A87C]"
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

                {/* Blessing Message */}
                <div>
                  <label
                    htmlFor="rsvp-blessing"
                    className="block text-[11px] uppercase tracking-[0.22em] text-[#5A463A] mb-2"
                  >
                    Personal Ashirwad / Flight or Arrival Note
                  </label>
                  <textarea
                    id="rsvp-blessing"
                    rows={3}
                    value={blessing}
                    onChange={(e) => setBlessing(e.target.value)}
                    placeholder="Write a blessing for the couple or share your Varanasi arrival details..."
                    className="w-full bg-[#FBF5EB] border border-[#C9A87C] rounded-lg px-4 py-3 text-sm text-[#1D1410] placeholder:text-[#9A8474] focus:outline-none focus:border-[#9E221B]"
                  />
                </div>

                {errorMsg && (
                  <p className="text-sm text-[#9E221B] font-medium">{errorMsg}</p>
                )}

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#9E221B] text-[#FAF0E1] px-8 py-3.5 text-xs uppercase tracking-[0.24em] hover:bg-[#7A1816] transition shadow-lg disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-[#F0CA86]" />
                    {submitting ? "Sealing Patrika..." : "Seal & Send Ashirwad"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Open Borderless Ashirwad Stream below the RSVP Card */}
        <div className="mt-16 pt-12 border-t border-[#D4A359]/25">
          <div className="flex items-center gap-3 mb-8 text-xs uppercase tracking-[0.28em] text-[#F0CA86]">
            <Sparkles className="w-4 h-4" />
            <span>Recent Blessings From Loved Ones ({blessings.length})</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blessings.slice(0, 6).map((item) => (
              <blockquote
                key={item.id}
                className="border-t border-[#D4A359]/35 pt-4 space-y-2.5"
              >
                <p className="font-instrument italic text-xl text-[#FAF0E1] leading-snug">
                  “
                  {item.blessing ||
                    "Sending endless warmth and auspicious blessings from afar."}
                  ”
                </p>
                <footer className="text-xs uppercase tracking-[0.18em] text-[#D4A359]">
                  {item.name} ·{" "}
                  <span className="text-[#8DA9AF]">{item.side}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
