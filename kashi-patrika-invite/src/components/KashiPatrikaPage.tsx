"use client";

import React, { useEffect, useState } from "react";
import {
  CHAPTER_RAIL,
  COUPLE_DETAILS,
  INITIAL_BLESSINGS,
  KashiBlessing,
} from "@/data/kashiData";
import DeepamOpeningOverlay from "./DeepamOpeningOverlay";
import GhatChapterRail from "./GhatChapterRail";
import BansuriAudioButton from "./BansuriAudioButton";
import HeroSection from "./HeroSection";
import CoupleEditorialSection from "./CoupleEditorialSection";
import StoryTapestrySection from "./StoryTapestrySection";
import CeremoniesCalendarSection from "./CeremoniesCalendarSection";
import SacredRitualsWheel from "./SacredRitualsWheel";
import VenueAtlasSection from "./VenueAtlasSection";
import EditorialGallerySection from "./EditorialGallerySection";
import RsvpPatrikaSection from "./RsvpPatrikaSection";
import ClosingSection from "./ClosingSection";

function getCountdown(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function KashiPatrikaPage() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [countdown, setCountdown] = useState<ReturnType<typeof getCountdown> | null>(
    null
  );
  const [blessings, setBlessings] = useState<KashiBlessing[]>(INITIAL_BLESSINGS);

  useEffect(() => {
    if (!opened) {
      document.body.classList.add("locked");
    } else {
      document.body.classList.remove("locked");
    }
    return () => document.body.classList.remove("locked");
  }, [opened]);

  useEffect(() => {
    const t = setTimeout(() => {
      setCountdown(getCountdown(COUPLE_DETAILS.muhurthamIso));
    }, 0);
    const interval = setInterval(() => {
      setCountdown(getCountdown(COUPLE_DETAILS.muhurthamIso));
    }, 1000);
    return () => {
      clearTimeout(t);
      clearInterval(interval);
    };
  }, []);

  // Scroll Reveal Observer
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal-up"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [opened]);

  // Active Chapter Rail Tracker
  useEffect(() => {
    const sectionIds = CHAPTER_RAIL.map((c) => c.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px" }
      );
      io.observe(el);
      observers.push(io);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [opened]);

  // Load persisted RSVP blessings
  useEffect(() => {
    let active = true;
    fetch("/api/rsvp")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.entries)) {
          setBlessings(data.entries);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      <DeepamOpeningOverlay
        opened={opened}
        onOpen={() => {
          setOpened(true);
        }}
      />

      {opened && (
        <>
          <GhatChapterRail activeSection={activeSection} />
          <BansuriAudioButton
            playing={musicOn}
            onToggle={() => setMusicOn((prev) => !prev)}
          />
        </>
      )}

      <main>
        <HeroSection countdown={countdown} />
        <CoupleEditorialSection />
        <StoryTapestrySection />
        <CeremoniesCalendarSection />
        <SacredRitualsWheel />
        <VenueAtlasSection />
        <EditorialGallerySection />
        <RsvpPatrikaSection
          blessings={blessings}
          onBlessingsUpdate={setBlessings}
        />
      </main>

      <ClosingSection />
    </div>
  );
}
