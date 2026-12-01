"use client";

import React, { useState, useSyncExternalStore } from "react";
import VellumWrapGate from "@/components/VellumWrapGate";
import ConservatoryInviteView from "@/components/ConservatoryInviteView";

const emptySubscribe = () => () => {};

function getGuestFromLocation(): string {
  if (typeof window === "undefined") return "Dear Friend";
  const raw = new URLSearchParams(window.location.search).get("guest");
  if (!raw || !raw.trim()) return "Dear Friend";
  return raw
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function Home() {
  const [vellumLifted, setVellumLifted] = useState(false);
  const guestName = useSyncExternalStore(
    emptySubscribe,
    getGuestFromLocation,
    () => "Dear Friend"
  );

  return (
    <main>
      <VellumWrapGate
        guestName={guestName}
        isLifted={vellumLifted}
        onLift={() => setVellumLifted(true)}
      />
      <ConservatoryInviteView guestName={guestName} />
    </main>
  );
}
