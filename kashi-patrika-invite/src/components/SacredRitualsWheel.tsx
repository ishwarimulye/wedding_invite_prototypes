"use client";

import React, { useState } from "react";
import { VEDIC_RITUALS } from "@/data/kashiData";
import { ChunarArchDivider } from "./KashiArtworks";

export default function SacredRitualsWheel() {
  const [activeStep, setActiveStep] = useState(0);
  const current = VEDIC_RITUALS[activeStep];
  const needleAngle = (activeStep * 360) / VEDIC_RITUALS.length;

  return (
    <section
      id="rituals"
      className="relative kagzi-grain bg-[#FBF5EB] text-[#1D1410] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="reveal-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[#C9A87C]/50">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[#9E221B] font-semibold mb-2">
              Chapter V · वैदिक विवाह संस्कार
            </p>
            <h2 className="font-bodoni text-4xl sm:text-6xl leading-[0.95] text-[#0B2E36]">
              Seven Sacred{" "}
              <span className="font-instrument italic font-normal text-[#9E221B]">
                Vedic Vows
              </span>
            </h2>
          </div>
          <p className="font-instrument italic text-xl sm:text-2xl text-[#5A463A] max-w-md">
            Tap any petal of the Banarasi Agni Mandala to trace each ceremony from Kashi Yatra to Sindoor Daan.
          </p>
        </div>

        {/* Asymmetric Mandala + Open Mantra Commentary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-12 sm:pt-16">
          {/* Interactive 7-Petal Lotus Mandala */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[400px] aspect-square">
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full select-none"
                role="img"
                aria-label="Interactive Seven Sacred Vedic Rituals Mandala"
              >
                <defs>
                  <radialGradient id="agniCore" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFEFA8" />
                    <stop offset="55%" stopColor="#E09124" />
                    <stop offset="100%" stopColor="#9E221B" />
                  </radialGradient>
                </defs>

                {/* Outer Geometric Rings */}
                <circle
                  cx="200"
                  cy="200"
                  r="182"
                  fill="none"
                  stroke="#D4A359"
                  strokeWidth="1"
                  strokeDasharray="4 5"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="142"
                  fill="none"
                  stroke="#0B2E36"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />

                {/* Rotating Brass Pointer */}
                <g
                  style={{
                    transform: `rotate(${needleAngle}deg)`,
                    transformOrigin: "200px 200px",
                    transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <line
                    x1="200"
                    y1="200"
                    x2="200"
                    y2="72"
                    stroke="#9E221B"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="200" cy="72" r="5" fill="#9E221B" />
                </g>

                {/* 7 Interactive Ritual Petals */}
                {VEDIC_RITUALS.map((ritual, idx) => {
                  const angleDeg = (idx * 360) / VEDIC_RITUALS.length - 90;
                  const rad = (angleDeg * Math.PI) / 180;
                  const px = 200 + Math.cos(rad) * 134;
                  const py = 200 + Math.sin(rad) * 134;
                  const isActive = idx === activeStep;

                  return (
                    <g
                      key={ritual.step}
                      onClick={() => setActiveStep(idx)}
                      className="cursor-pointer group"
                    >
                      {/* Lotus Petal Shape pointing outward */}
                      <g
                        transform={`translate(${px}, ${py}) rotate(${angleDeg + 90})`}
                      >
                        <path
                          d="M0 -34 C22 -14 26 14 0 32 C-26 14 -22 -14 0 -34 Z"
                          fill={isActive ? "#9E221B" : "#F5EAD8"}
                          stroke={isActive ? "#F0CA86" : "#C9A87C"}
                          strokeWidth={isActive ? "2.4" : "1.4"}
                          className="transition-all duration-300"
                        />
                      </g>
                      <text
                        x={px}
                        y={py + 5}
                        textAnchor="middle"
                        fill={isActive ? "#FAF0E1" : "#0B2E36"}
                        fontSize="16"
                        fontFamily="var(--font-bodoni), Georgia, serif"
                        fontWeight="700"
                        className="pointer-events-none"
                      >
                        {ritual.step}
                      </text>
                    </g>
                  );
                })}

                {/* Sacred Agni Center Core */}
                <circle
                  cx="200"
                  cy="200"
                  r="56"
                  fill="url(#agniCore)"
                  stroke="#F0CA86"
                  strokeWidth="2.5"
                />
                <text
                  x="200"
                  y="196"
                  textAnchor="middle"
                  fill="#FFFBEB"
                  fontSize="18"
                  fontFamily="var(--font-devanagari), Georgia, serif"
                  fontWeight="600"
                >
                  अग्नि
                </text>
                <text
                  x="200"
                  y="216"
                  textAnchor="middle"
                  fill="#FFE7BA"
                  fontSize="10"
                  letterSpacing="2.4"
                >
                  STEP 0{current.step}
                </text>
              </svg>
            </div>
          </div>

          {/* Open Editorial Commentary & Mantra */}
          <div className="lg:col-span-6 space-y-6">
            {/* Step Quick Pills */}
            <div className="flex flex-wrap gap-2">
              {VEDIC_RITUALS.map((r, idx) => (
                <button
                  key={r.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs uppercase tracking-[0.18em] transition cursor-pointer ${
                    idx === activeStep
                      ? "bg-[#0B2E36] text-[#FAF0E1]"
                      : "bg-[#EADBC8]/70 text-[#5A463A] hover:bg-[#DFCCB0]"
                  }`}
                >
                  {r.step}. {r.title}
                </button>
              ))}
            </div>

            <div className="pt-2 space-y-4">
              <p className="font-devanagari text-2xl sm:text-3xl text-[#9E221B]">
                {current.sanskrit}
              </p>
              <h3 className="font-bodoni text-4xl sm:text-5xl text-[#0B2E36]">
                {current.title}
              </h3>

              <blockquote className="border-l-2 border-[#D4A359] pl-5 py-1 space-y-1.5">
                <p className="font-devanagari text-xl sm:text-2xl text-[#1D1410]">
                  “{current.mantra}”
                </p>
                <p className="font-instrument italic text-xl text-[#9E221B]">
                  {current.translation}
                </p>
              </blockquote>

              <p className="text-base sm:text-lg leading-relaxed text-[#46362C]">
                {current.meaning}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <ChunarArchDivider color="#D4A359" />
        </div>
      </div>
    </section>
  );
}
