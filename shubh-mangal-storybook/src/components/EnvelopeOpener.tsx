"use client";

import React, { useState } from "react";
import Image from "next/image";
import { STORYBOOK_COUPLE } from "@/data/storybookData";
import { GaneshaLineIcon } from "./StorybookSvg";

interface Props {
  onOpened: () => void;
}

export default function EnvelopeOpener({ onOpened }: Props) {
  const [phase, setPhase] = useState<"closed" | "opening" | "opened" | "gone">("closed");

  function handleOpen() {
    if (phase !== "closed") return;
    setPhase("opening");
    setTimeout(() => setPhase("opened"), 550);
    setTimeout(() => {
      setPhase("gone");
      onOpened();
    }, 1550);
  }

  return (
    <div
      className={`opener-overlay ${phase === "opening" ? "opening" : ""} ${
        phase === "opened" ? "opening opened" : ""
      } ${phase === "gone" ? "gone" : ""}`}
      aria-label="Sealed wedding invitation"
      aria-hidden={phase === "gone"}
    >
      <div className="opener-stage paper-grain">
        {/* Painted Floral Flat-Lay Backdrop */}
        <div className="absolute inset-0">
          <Image
            src="/images/01-envelope-scene.jpg"
            alt="Painted marigold and jasmine floral backdrop"
            fill
            priority
            sizes="500px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#F6E5CC]/18" />
        </div>

        {/* 3D Folded Parchment & Crimson Envelope */}
        <div className="env-wrap">
          <div className="envelope">
            <div className="env-back" />

            {/* Sliding Inner Invitation Slip */}
            <div className="env-slip">
              <span className="caps text-[10px] text-[#754A3C]">
                The wedding of
              </span>
              <span className="script text-[#881337] mt-2 text-[clamp(26px,7vw,34px)] leading-[1.12]">
                {STORYBOOK_COUPLE.groom}
                <br />
                &amp; {STORYBOOK_COUPLE.bride}
              </span>
              <span className="caps text-[11px] text-[#4A241B] tracking-[0.24em] mt-3">
                {STORYBOOK_COUPLE.dateShort}
              </span>
              <div className="mt-5 flex flex-col items-center gap-1.5 text-[#B98B3E]">
                <GaneshaLineIcon className="w-9 h-9" />
                <span className="caps text-[8px] text-[#754A3C] tracking-[0.2em]">
                  Shree Ganesh
                </span>
              </div>
            </div>

            <div className="env-pocket" />

            <div className="env-flap">
              <div className="face">
                <span className="caps text-[9.5px] text-[#754A3C] tracking-[0.26em]">
                  A Royal Celebration
                </span>
                <p className="script text-[#4A241B] mt-2 px-6 text-[clamp(17px,4.5vw,21px)] leading-snug">
                  From our hearts to yours
                </p>
                <svg
                  className="w-6 h-4 text-[#B98B3E] mt-2"
                  viewBox="0 0 40 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M20 3c-4 5-4 11 0 17 4-6 4-12 0-17zM20 20c-6-1-11-5-13-11 6 0 10 4 13 11zM20 20c6-1 11-5 13-11-6 0-10 4-13 11z" />
                </svg>
              </div>
              <div className="backface" />
            </div>

            {/* Wax Seal Button with Golden Tassel */}
            <button
              type="button"
              onClick={handleOpen}
              aria-label="Tap wax seal to open wedding invitation"
              className="wax-seal-btn"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_6px_8px_rgba(70,10,20,0.45)]">
                <defs>
                  <radialGradient id="waxCrimson" cx="38%" cy="32%" r="65%">
                    <stop offset="0%" stopColor="#BE123C" />
                    <stop offset="55%" stopColor="#881337" />
                    <stop offset="100%" stopColor="#4C0519" />
                  </radialGradient>
                </defs>
                {/* Organic Scalloped Wax Perimeter */}
                <path
                  d="M50 4 C60 6 68 4 76 11 C84 16 90 22 92 32 C97 41 96 51 94 60 C95 70 89 79 81 85 C74 93 64 95 54 96 C44 97 34 93 26 88 C17 83 10 75 8 65 C4 55 5 45 7 35 C8 25 14 16 23 11 C31 5 40 5 50 4 Z"
                  fill="url(#waxCrimson)"
                  stroke="#E2BE76"
                  strokeWidth="1.6"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="31"
                  fill="none"
                  stroke="#FDE68A"
                  strokeOpacity="0.65"
                  strokeWidth="1.2"
                />
                <text
                  x="50"
                  y="56"
                  textAnchor="middle"
                  fontFamily="Cormorant Garamond, serif"
                  fontStyle="italic"
                  fontWeight="600"
                  fontSize="21"
                  fill="#FDE68A"
                >
                  A&amp;S
                </text>
                <ellipse
                  cx="38"
                  cy="30"
                  rx="10"
                  ry="5"
                  fill="#fff"
                  opacity=".14"
                  transform="rotate(-30 38 30)"
                />
              </svg>

              {/* Golden Silk Tassel */}
              <svg className="wax-tassel" viewBox="0 0 30 80" aria-hidden="true">
                <path d="M15 0v26" stroke="#C9A050" strokeWidth="2" />
                <circle cx="15" cy="28" r="4.5" fill="#D9B571" stroke="#9C7631" />
                <path d="M10 32h10l3 40c-5 4-11 4-16 0z" fill="#E4C88E" />
                <path d="M12 34l-2 38M15 34v40M18 34l2 38" stroke="#B99044" strokeWidth=".8" />
                <rect x="9" y="32" width="12" height="4" rx="1.5" fill="#B98B3E" />
              </svg>
            </button>
          </div>
        </div>

        {/* Tap Prompt */}
        <div className="env-tap-hint z-[6] whitespace-nowrap text-center text-[#754A3C] absolute bottom-[10%] left-1/2 -translate-x-1/2 transition-opacity duration-500">
          <span className="caps text-[10px] tracking-[0.32em] block">Tap the seal</span>
          <button
            type="button"
            onClick={handleOpen}
            className="script text-[#881337] text-[26px] inline-flex items-center gap-1.5 leading-none mt-1 cursor-pointer bg-transparent border-0"
          >
            to open
            <svg width="24" height="20" viewBox="0 0 26 22" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M13 20C4 13 1 9 2 5.5 3 2 7.5 1 10 3.5L13 6.5 16 3.5C18.5 1 23 2 24 5.5 25 9 22 13 13 20z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
