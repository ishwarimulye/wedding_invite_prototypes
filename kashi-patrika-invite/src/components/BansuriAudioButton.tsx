"use client";

import React, { useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface BansuriAudioButtonProps {
  playing: boolean;
  onToggle: () => void;
}

/**
 * Pure Web Audio API meditative Raag Yaman / Bansuri ambient drone + soft water bell harmonics.
 */
export default function BansuriAudioButton({
  playing,
  onToggle,
}: BansuriAudioButtonProps) {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (masterGainRef.current && ctxRef.current) {
        masterGainRef.current.gain.setTargetAtTime(
          0.0001,
          ctxRef.current.currentTime,
          0.35
        );
      }
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);

      // Gentle Tanpura drone: Sa (C#3 = 138.59 Hz) & Pa (G#3 = 207.65 Hz)
      [138.59, 207.65].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        g.gain.value = idx === 0 ? 0.09 : 0.06;
        osc.connect(g);
        g.connect(master);
        osc.start();
      });

      ctxRef.current = ctx;
      masterGainRef.current = master;
    }

    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    if (masterGainRef.current) {
      masterGainRef.current.gain.setTargetAtTime(0.28, ctx.currentTime, 0.7);
    }

    // Soft Bansuri / Jal Tarang Raag Yaman phrases (Sa, Re, Ga, Ma#, Pa, Dha, Ni)
    const yamanNotes = [277.18, 311.13, 349.23, 392.0, 415.3, 466.16, 523.25];
    let step = 0;

    const playNote = () => {
      const c = ctxRef.current;
      const m = masterGainRef.current;
      if (!c || !m) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const env = c.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(
        yamanNotes[(step * 2 + (step % 3)) % yamanNotes.length],
        now
      );
      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(0.06, now + 0.45);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
      osc.connect(env);
      env.connect(m);
      osc.start(now);
      osc.stop(now + 2.9);
      step += 1;
    };

    playNote();
    timerRef.current = window.setInterval(playNote, 2600);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [playing]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? "Mute ambient Raag Yaman music" : "Play ambient Raag Yaman music"}
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#C59B4E]/50 bg-[#080D16]/88 backdrop-blur-md px-4 py-2.5 text-[10px] uppercase tracking-[0.22em] text-[#F6F0E4] shadow-lg transition hover:border-[#E5CA8E] hover:bg-[#3E0B16] cursor-pointer"
    >
      {playing ? (
        <Volume2 className="w-3.5 h-3.5 text-[#E5CA8E]" />
      ) : (
        <VolumeX className="w-3.5 h-3.5 text-[#C59B4E]" />
      )}
      <span className="hidden sm:inline">
        {playing ? "Raag Yaman · On" : "Bansuri Sound"}
      </span>
    </button>
  );
}
