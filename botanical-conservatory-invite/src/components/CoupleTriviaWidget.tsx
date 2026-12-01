"use client";

import React, { useState } from "react";
import { CheckCircle2, HelpCircle } from "lucide-react";
import { COUPLE_TRIVIA } from "@/data/conservatoryData";

export default function CoupleTriviaWidget() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const item = COUPLE_TRIVIA[step];

  const handleChoose = (idx: number) => {
    setPicked(idx);
  };

  const handleNext = () => {
    setPicked(null);
    setStep((s) => (s + 1) % COUPLE_TRIVIA.length);
  };

  return (
    <div className="rounded-2xl border border-cedar/15 bg-sage-mist/65 p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-copper-rose font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <HelpCircle className="h-3.5 w-3.5" />
            Couple Quiz
          </span>
          <span>
            0{step + 1} / 0{COUPLE_TRIVIA.length}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-cedar">
          {item.question}
        </h3>

        <div className="mt-4 space-y-2">
          {item.options.map((opt, idx) => {
            const isCorrect = idx === item.answerIdx;
            const isPicked = idx === picked;
            let stateClasses =
              "border-cedar/20 bg-porcelain text-moss-ink hover:border-cedar";
            if (picked !== null) {
              if (isCorrect) {
                stateClasses =
                  "border-cedar bg-cedar text-porcelain font-medium";
              } else if (isPicked) {
                stateClasses =
                  "border-copper-rose/70 bg-copper-soft/20 text-copper-rose";
              } else {
                stateClasses = "border-cedar/10 bg-porcelain/60 text-eucalyptus";
              }
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleChoose(idx)}
                className={`w-full rounded-xl border px-4 py-2.5 text-left text-xs transition flex items-center justify-between ${stateClasses}`}
              >
                <span>{opt}</span>
                {picked !== null && isCorrect && (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <p className="mt-3 text-xs italic leading-relaxed text-eucalyptus">
            {item.note}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={handleNext}
        className="mt-5 self-start text-[11px] font-semibold uppercase tracking-[0.2em] text-copper-rose border-b border-copper-rose/40 pb-0.5 hover:text-cedar hover:border-cedar transition"
      >
        Next Question →
      </button>
    </div>
  );
}
