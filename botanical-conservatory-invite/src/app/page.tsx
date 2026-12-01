"use client";

import React, { useState, useSyncExternalStore } from "react";
import GalleryFolioCover from "@/components/GalleryFolioCover";
import ContemporaryArtInvite from "@/components/ContemporaryArtInvite";

const emptySubscribe = () => () => {};

function getGuestFromLocation(): string {
  if (typeof window === "undefined") return "Honored Guest";
  const raw = new URLSearchParams(window.location.search).get("guest");
  if (!raw || !raw.trim()) return "Honored Guest";
  return raw
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const guestName = useSyncExternalStore(
    emptySubscribe,
    getGuestFromLocation,
    () => "Honored Guest"
  );

  return (
    <main>
      <GalleryFolioCover
        guestName={guestName}
        isOpen={opened}
        onOpen={() => setOpened(true)}
      />
      <ContemporaryArtInvite guestName={guestName} />
    </main>
  );
}
