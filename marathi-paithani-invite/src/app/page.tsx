"use client";

import React, { useState, useSyncExternalStore } from "react";
import WadaPatrikaCover from "@/components/WadaPatrikaCover";
import MarathiInviteView from "@/components/MarathiInviteView";

const emptySubscribe = () => () => {};

function getGuestFromLocation(): string {
  if (typeof window === "undefined") return "Respected Guest";
  const raw = new URLSearchParams(window.location.search).get("guest");
  if (!raw || !raw.trim()) return "Respected Guest";
  return raw
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function Home() {
  const [coverOpened, setCoverOpened] = useState(false);
  const guestName = useSyncExternalStore(
    emptySubscribe,
    getGuestFromLocation,
    () => "Respected Guest"
  );

  return (
    <main>
      <WadaPatrikaCover
        guestName={guestName}
        isOpen={coverOpened}
        onOpen={() => setCoverOpened(true)}
      />
      <MarathiInviteView guestName={guestName} />
    </main>
  );
}
