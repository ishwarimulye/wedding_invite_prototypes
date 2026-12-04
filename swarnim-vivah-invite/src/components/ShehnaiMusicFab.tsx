"use client";

import React, { useEffect, useRef } from "react";

interface Props {
  playing: boolean;
  onToggle: () => void;
  visible: boolean;
}

/**
 * Self-contained Raag Yaman (auspicious evening Hindu wedding raga) chime synthesizer.
 */
export default function ShehnaiMusicFab({ playing, onToggle, visible }: Props) {
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    if (!playing) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (gainRef.current && ctxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, ctxRef.current.currentTime, 0.25);
      }
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    if (!gainRef.current) {
      const master = ctx.createGain();
      master.gain.value = 0.075;
      master.connect(ctx.destination);
      gainRef.current = master;
    } else {
      gainRef.current.gain.setTargetAtTime(0.075, ctx.currentTime, 0.35);
    }

    // Raag Yaman ascending/descending notes (Ni Re Ga Ma# Dha Ni Sa')
    const notes = [246.94, 293.66, 329.63, 369.99, 440.0, 493.88, 523.25];
    const sequence = [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];
    let idx = 0;

    const chime = () => {
      if (!ctxRef.current || !gainRef.current) return;
      const now = ctxRef.current.currentTime;
      const osc = ctxRef.current.createOscillator();
      const noteGain = ctxRef.current.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(notes[sequence[idx % sequence.length]], now);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.32, now + 0.12);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 1.65);

      osc.connect(noteGain);
      noteGain.connect(gainRef.current);
      osc.start(now);
      osc.stop(now + 1.7);
      idx += 1;
    };

    chime();
    timerRef.current = setInterval(chime, 1100);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [playing]);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? "Pause Raag Yaman chimes" : "Play Raag Yaman chimes"}
      aria-pressed={playing}
      className={`royal-music-fab ${playing ? "playing" : ""} ${
        visible ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"
      }`}
    >
      <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
        <span
          className={`w-0.5 rounded-full bg-[#F7DC84] transition-all ${
            playing ? "h-3 animate-pulse" : "h-1.5"
          }`}
        />
        <span
          className={`w-0.5 rounded-full bg-[#F7DC84] transition-all ${
            playing ? "h-2 animate-pulse" : "h-2.5"
          }`}
        />
        <span
          className={`w-0.5 rounded-full bg-[#F7DC84] transition-all ${
            playing ? "h-3.5 animate-pulse" : "h-1.5"
          }`}
        />
      </span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFF0B8]">
        {playing ? "Raag Yaman On" : "Raag Yaman"}
      </span>
    </button>
  );
}
