"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const PETALS = [
  { left: "7%", duration: "17s", delay: "0s", size: 10, opacity: 0.45 },
  { left: "21%", duration: "21s", delay: "3.5s", size: 8, opacity: 0.35 },
  { left: "39%", duration: "19s", delay: "6s", size: 11, opacity: 0.4 },
  { left: "64%", duration: "23s", delay: "1.8s", size: 9, opacity: 0.38 },
  { left: "83%", duration: "18s", delay: "4.8s", size: 10, opacity: 0.42 },
  { left: "93%", duration: "22s", delay: "8s", size: 8, opacity: 0.32 },
];

const NAV_LINKS = [
  { href: "#darshan", label: "Darshan" },
  { href: "#couple", label: "Couple" },
  { href: "#story", label: "Story" },
  { href: "#celebrations", label: "Celebrations" },
  { href: "#palace", label: "Palace" },
  { href: "#gallery", label: "Gallery" },
  { href: "#rsvp", label: "RSVP" },
];

export default function AmbientEffects() {
  const [playing, setPlaying] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscRefs = useRef<OscillatorNode[]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => {
      oscRefs.current.forEach((osc) => {
        try {
          osc.stop();
        } catch {
          // ignore
        }
      });
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleRaagDrone = () => {
    if (playing) {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 0.6
        );
      }
      setPlaying(false);
      return;
    }

    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtxRef.current) {
      const ctx = new AudioContextClass();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);

      // Gentle Raag Yaman tanpura fifth/octave drone (Sa - Pa - Sa')
      const freqs = [146.83, 220.0, 293.66];
      const oscs = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        const subGain = ctx.createGain();
        osc.type = idx === 1 ? "triangle" : "sine";
        osc.frequency.value = freq;
        subGain.gain.value = idx === 0 ? 0.36 : 0.22;
        osc.connect(subGain);
        subGain.connect(master);
        osc.start();
        return osc;
      });

      audioCtxRef.current = ctx;
      gainRef.current = master;
      oscRefs.current = oscs;
    }

    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.exponentialRampToValueAtTime(
        0.045,
        audioCtxRef.current.currentTime + 1.1
      );
    }
    setPlaying(true);
  };

  return (
    <>
      {/* Subtle Rose-Petal Drift */}
      <div
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
        aria-hidden="true"
      >
        {PETALS.map((petal, idx) => (
          <span
            key={idx}
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 1.35}px`,
              opacity: petal.opacity,
              animationDuration: petal.duration,
              animationDelay: petal.delay,
            }}
            className="animate-petal-drift absolute -top-6 rounded-tl-full rounded-br-full bg-gradient-to-br from-[#c94a5e] via-[#9e1f33] to-[#5b0e1a] blur-[0.3px]"
          />
        ))}
      </div>

      {/* Floating Editorial Navigation Ribbon (appears after hero scroll) */}
      <nav
        aria-label="Invitation sections"
        className={`fixed top-4 left-1/2 z-40 -translate-x-1/2 transition-all duration-500 ${
          scrolled
            ? "translate-y-0 opacity-100"
            : "-translate-y-6 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-1 sm:gap-2 rounded-full border border-gold/30 bg-crimson-deep/85 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-ivory shadow-[0_18px_45px_rgba(20,4,8,0.45)] backdrop-blur-md">
          <span className="hidden md:inline-block pl-2 pr-3 font-crest text-xs text-gold-bright border-r border-gold/25">
            A &amp; R
          </span>
          <div className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto max-w-[78vw] sm:max-w-none no-scrollbar">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] sm:text-[11px] text-ivory/85 transition hover:bg-ivory/10 hover:text-gold-bright"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Discreet Tanpura Drone Toggle */}
      <button
        type="button"
        onClick={toggleRaagDrone}
        aria-label={playing ? "Mute ambient Raag tanpura" : "Play ambient Raag tanpura"}
        title={playing ? "Pause Raag Yaman Drone" : "Play Raag Yaman Tanpura"}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-gold/35 bg-crimson-deep/85 px-3.5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-gold-bright shadow-[0_12px_32px_rgba(0,0,0,0.38)] backdrop-blur-md transition hover:scale-105 hover:bg-crimson"
      >
        {playing ? (
          <>
            <Volume2 className="h-3.5 w-3.5 animate-pulse" />
            <span className="hidden sm:inline">Raag On</span>
          </>
        ) : (
          <>
            <VolumeX className="h-3.5 w-3.5 opacity-80" />
            <span className="hidden sm:inline">Raag Yaman</span>
          </>
        )}
      </button>
    </>
  );
}
