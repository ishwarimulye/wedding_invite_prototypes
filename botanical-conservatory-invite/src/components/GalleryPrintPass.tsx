"use client";

import React from "react";
import { Download } from "lucide-react";
import { ART_WEDDING_INFO } from "@/data/indianArtWeddingData";

export default function GalleryPrintPass({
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
  const handleDownload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 680;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#F7EEDB";
    ctx.fillRect(0, 0, 1200, 680);

    ctx.strokeStyle = "#B8252A";
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 1152, 632);

    ctx.fillStyle = "#222266";
    ctx.fillRect(42, 42, 310, 596);

    ctx.strokeStyle = "#DDA027";
    ctx.lineWidth = 3;
    ctx.strokeRect(52, 52, 290, 576);

    ctx.fillStyle = "#DDA027";
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("KALAMKARI EDITION", 197, 130);

    ctx.fillStyle = "#F7EEDB";
    ctx.font = "bold 46px Georgia, serif";
    ctx.fillText("T & R", 197, 346);

    ctx.fillStyle = "#DDA027";
    ctx.font = "bold 15px sans-serif";
    ctx.fillText(ART_WEDDING_INFO.dates.toUpperCase(), 197, 535);
    ctx.fillText("JAIPUR, INDIA", 197, 565);

    ctx.textAlign = "left";
    ctx.fillStyle = "#222266";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("SHUBH VIVAH INVITATION PASS", 410, 122);

    ctx.fillStyle = "#221614";
    ctx.font = "bold 52px Georgia, serif";
    ctx.fillText(
      `${ART_WEDDING_INFO.brideFirst} & ${ART_WEDDING_INFO.groomFirst}`,
      410,
      195
    );

    ctx.strokeStyle = "#DDA027";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(410, 228);
    ctx.lineTo(1090, 228);
    ctx.stroke();

    ctx.fillStyle = "#635147";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("HONORED GUEST", 410, 276);

    ctx.fillStyle = "#B8252A";
    ctx.font = "bold 40px Georgia, serif";
    ctx.fillText(guestName, 410, 328);

    ctx.fillStyle = "#1A695E";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(
      attending === "yes"
        ? `${guests} ${guests === 1 ? "GUEST" : "GUESTS"}${dietary ? ` · ${dietary.toUpperCase()}` : ""}`
        : "SENDING WARM WISHES",
      410,
      382
    );

    ctx.fillStyle = "#635147";
    ctx.font = "500 18px Georgia, serif";
    ctx.fillText(ART_WEDDING_INFO.venue, 410, 488);
    ctx.fillText(ART_WEDDING_INFO.address, 410, 518);
    ctx.fillText(ART_WEDDING_INFO.stayWindow, 410, 548);

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `${guestName.replace(/[^a-z0-9]+/gi, "-")}-Tara-Raghav-Invite.png`;
    link.click();
  };

  return (
    <div className="mx-auto mt-6 max-w-xl border-y-2 border-ochre/65 py-6 text-left">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-vermilion">
            Kalamkari Keepsake Pass
          </p>
          <h4 className="mt-1 font-display text-2xl font-bold text-ink">
            {guestName}
          </h4>
          <p className="mt-1 text-xs font-medium text-cobalt">
            {attending === "yes"
              ? `${guests} ${guests === 1 ? "Guest" : "Guests"}${dietary ? ` · ${dietary}` : ""}`
              : "Warm Wishes Recorded"}
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-2 rounded-full bg-cobalt px-6 py-3 text-xs font-bold uppercase tracking-wider text-khadi shadow transition hover:bg-vermilion"
        >
          <Download className="h-4 w-4 text-ochre" />
          Download Print Pass
        </button>
      </div>
    </div>
  );
}
