"use client";

import React, { useState } from "react";
import { CONSERVATORY_INFO } from "@/data/conservatoryData";

export default function VellumWrapGate({
  guestName,
  isLifted,
  onLift,
}: {
  guestName: string;
  isLifted: boolean;
  onLift: () => void;
}) {
  const [lifting, setLifting] = useState(false);

  if (isLifted) return null;

  const handleLift = () => {
    if (lifting) return;
    setLifting(true);
    window.setTimeout(onLift, 700);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center px-4 py-6 transition-all duration-700 ${
        lifting
          ? "opacity-0 -translate-y-8 pointer-events-none"
          : "opacity-100 translate-y-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Translucent Vellum Wedding Invitation Cover"
    >
      {/* Translucent Frosted Vellum Paper Over Live Hero Image */}
      <div className="absolute inset-0 bg-porcelain/78 backdrop-blur-lg" />

      <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-cedar/20 bg-porcelain/90 p-7 sm:p-12 text-center shadow-[0_30px_90px_rgba(30,58,47,0.14)]">
        {/* Monochrome Pressed Olive Botanical Sprig Line Art */}
        <svg
          width="52"
          height="32"
          viewBox="0 0 52 32"
          fill="none"
          className="mx-auto text-cedar/75"
          aria-hidden="true"
        >
          <path
            d="M4 24 C16 20 30 14 48 6"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M16 19 C13 13 16 8 22 9 C21 15 19 18 16 19 Z"
            stroke="currentColor"
            strokeWidth="1.1"
            fill="#EAECE3"
          />
          <path
            d="M29 14 C31 8 36 6 40 9 C36 13 33 14 29 14 Z"
            stroke="currentColor"
            strokeWidth="1.1"
            fill="#EAECE3"
          />
          <path
            d="M23 16 C28 19 31 24 27 28 C23 25 22 20 23 16 Z"
            stroke="#B85C44"
            strokeWidth="1.1"
            fill="#F7F8F4"
          />
        </svg>

        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-copper-rose">
          {CONSERVATORY_INFO.invocation}
        </p>

        <p className="mt-3 font-note text-3xl sm:text-4xl text-eucalyptus">
          Dearest {guestName}, we saved you a seat under the palms...
        </p>

        {/* Clean Symmetrical Wedding Billing */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 border-y border-cedar/15 py-6 text-center">
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-cedar">
              {CONSERVATORY_INFO.brideFirst}
            </h1>
            <p className="mt-1.5 text-xs font-medium text-moss-ink">
              {CONSERVATORY_INFO.brideRelation}
            </p>
            <p className="text-[11px] italic text-eucalyptus">
              {CONSERVATORY_INFO.brideHome}
            </p>
          </div>

          <div className="border-t sm:border-t-0 sm:border-l border-cedar/15 pt-4 sm:pt-0 sm:pl-4">
            <p className="font-serif text-4xl sm:text-5xl font-normal text-cedar">
              {CONSERVATORY_INFO.groomFirst}
            </p>
            <p className="mt-1.5 text-xs font-medium text-moss-ink">
              {CONSERVATORY_INFO.groomRelation}
            </p>
            <p className="text-[11px] italic text-eucalyptus">
              {CONSERVATORY_INFO.groomHome}
            </p>
          </div>
        </div>

        <p className="mt-5 text-xs uppercase tracking-[0.24em] text-eucalyptus font-medium">
          {CONSERVATORY_INFO.dates} · {CONSERVATORY_INFO.city}
        </p>

        <button
          type="button"
          onClick={handleLift}
          className="mt-7 inline-flex items-center justify-center rounded-full border border-cedar bg-cedar px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-porcelain shadow-md transition hover:bg-copper-rose hover:border-copper-rose"
        >
          Open Linen Folio
        </button>
      </div>
    </div>
  );
}
