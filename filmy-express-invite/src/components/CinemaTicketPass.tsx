"use client";

import React from "react";
import { Download } from "lucide-react";
import { EXPRESS_INFO } from "@/data/filmyWeddingData";

export default function CinemaTicketPass({
  guestName,
  guests,
  attending,
  dietary,
}: {
  guestName: string;
  guests: number;
  attending: "yes" | "no";
  dietary?: string;
}) {
  const handleDownloadTicket = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 680;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#F5EFE2";
    ctx.fillRect(0, 0, 1200, 680);

    ctx.strokeStyle = "#141824";
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 1152, 632);

    ctx.strokeStyle = "#F2B705";
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, 1116, 596);

    ctx.fillStyle = "#141824";
    ctx.fillRect(42, 42, 320, 596);

    ctx.fillStyle = "#F2B705";
    ctx.font = "bold 18px monospace";
    ctx.textAlign = "center";
    ctx.fillText(EXPRESS_INFO.trainNo, 202, 130);

    ctx.fillStyle = "#F5EFE2";
    ctx.font = "bold 54px Georgia, serif";
    ctx.fillText("N & A", 202, 340);

    ctx.fillStyle = "#F2B705";
    ctx.font = "bold 16px monospace";
    ctx.fillText("18 - 19 DEC 2027", 202, 520);
    ctx.fillText("UDAIPUR JUNCTION", 202, 552);

    ctx.textAlign = "left";
    ctx.fillStyle = "#D63230";
    ctx.font = "bold 17px monospace";
    ctx.fillText("FIRST CLASS WEDDING BOARDING PASS", 412, 118);

    ctx.fillStyle = "#141824";
    ctx.font = "bold 52px Georgia, serif";
    ctx.fillText(
      `${EXPRESS_INFO.brideFirst} & ${EXPRESS_INFO.groomFirst}`,
      412,
      192
    );

    ctx.strokeStyle = "#1F6E6C";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(412, 224);
    ctx.lineTo(1090, 224);
    ctx.stroke();

    ctx.fillStyle = "#5C5146";
    ctx.font = "bold 15px monospace";
    ctx.fillText("PASSENGER / HONORED GUEST", 412, 274);

    ctx.fillStyle = "#1B1714";
    ctx.font = "bold 40px Georgia, serif";
    ctx.fillText(guestName, 412, 326);

    ctx.fillStyle = "#1F6E6C";
    ctx.font = "bold 18px monospace";
    ctx.fillText(
      attending === "yes"
        ? `${guests} ${guests === 1 ? "SEAT" : "SEATS"} RESERVED${dietary ? ` · ${dietary.toUpperCase()}` : ""}`
        : "SENDING WISHES FROM THE PLATFORM",
      412,
      382
    );

    ctx.fillStyle = "#5C5146";
    ctx.font = "500 18px Georgia, serif";
    ctx.fillText(EXPRESS_INFO.venue, 412, 488);
    ctx.fillText(EXPRESS_INFO.address, 412, 518);
    ctx.fillText(EXPRESS_INFO.stayWindow, 412, 548);

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `${guestName.replace(/[^a-z0-9]+/gi, "-")}-Mohabbat-Express-Pass.png`;
    link.click();
  };

  return (
    <div className="mx-auto mt-6 max-w-xl overflow-hidden rounded-3xl border border-marquee-gold/65 bg-cinema-cream text-left shadow-md">
      <div className="grid sm:grid-cols-12">
        <div className="sm:col-span-4 bg-midnight-reel p-6 text-cinema-cream flex flex-col justify-between">
          <span className="font-ticket text-[10px] font-bold uppercase tracking-widest text-marquee-gold">
            {EXPRESS_INFO.trainNo}
          </span>
          <p className="my-4 font-poster text-3xl text-marquee-gold">N &amp; A</p>
          <p className="font-ticket text-[10px] uppercase text-cinema-cream/80">
            {EXPRESS_INFO.dates}
          </p>
        </div>

        <div className="sm:col-span-8 p-6 flex flex-col justify-between">
          <div>
            <p className="font-ticket text-[10px] font-bold uppercase tracking-wider text-poster-red">
              1st Class Wedding Berth
            </p>
            <h4 className="mt-1 font-poster text-2xl text-midnight-reel">
              {guestName}
            </h4>
            <p className="mt-1 font-ticket text-xs text-rail-mint font-bold">
              {attending === "yes"
                ? `${guests} ${guests === 1 ? "Guest" : "Guests"}${dietary ? ` · ${dietary}` : ""}`
                : "Warm Wishes Recorded"}
            </p>
            <p className="mt-2 text-xs text-reel-muted">
              {EXPRESS_INFO.venue}, {EXPRESS_INFO.city}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadTicket}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-poster-red px-6 py-2.5 font-ticket text-xs font-bold uppercase text-cinema-cream shadow-sm transition hover:bg-poster-red-deep"
          >
            <Download className="h-3.5 w-3.5 text-marquee-gold" />
            Download Boarding Pass
          </button>
        </div>
      </div>
    </div>
  );
}
