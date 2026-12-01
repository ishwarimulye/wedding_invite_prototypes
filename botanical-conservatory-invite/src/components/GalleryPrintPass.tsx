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

    ctx.fillStyle = "#F7EFE1";
    ctx.fillRect(0, 0, 1200, 680);

    ctx.strokeStyle = "#1E3F91";
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 1152, 632);

    ctx.fillStyle = "#C93A2B";
    ctx.fillRect(40, 40, 310, 600);

    // Concentric Bindu circle art inside left block
    ctx.strokeStyle = "#DDA027";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(195, 340, 82, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#1C1917";
    ctx.beginPath();
    ctx.arc(195, 340, 44, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#F7EFE1";
    ctx.font = "bold 28px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("T & N", 195, 350);

    ctx.fillStyle = "#F7EFE1";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("MONOGRAPH NO. 01", 195, 130);
    ctx.fillText(ART_WEDDING_INFO.dates.toUpperCase(), 195, 535);
    ctx.fillText("JAIPUR, INDIA", 195, 565);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1E3F91";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("EXHIBITION WEDDING PASS", 410, 122);

    ctx.fillStyle = "#1C1917";
    ctx.font = "bold 54px Georgia, serif";
    ctx.fillText(
      `${ART_WEDDING_INFO.brideFirst} & ${ART_WEDDING_INFO.groomFirst}`,
      410,
      195
    );

    ctx.strokeStyle = "#DDA027";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(410, 228);
    ctx.lineTo(1090, 228);
    ctx.stroke();

    ctx.fillStyle = "#61544D";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("COLLECTOR / GUEST", 410, 276);

    ctx.fillStyle = "#C93A2B";
    ctx.font = "bold 40px Georgia, serif";
    ctx.fillText(guestName, 410, 328);

    ctx.fillStyle = "#1F5C43";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(
      attending === "yes"
        ? `${guests} ${guests === 1 ? "GUEST" : "GUESTS"}${dietary ? ` · ${dietary.toUpperCase()}` : ""}`
        : "SENDING WARM WISHES",
      410,
      382
    );

    ctx.fillStyle = "#61544D";
    ctx.font = "500 18px Georgia, serif";
    ctx.fillText(ART_WEDDING_INFO.venue, 410, 488);
    ctx.fillText(ART_WEDDING_INFO.address, 410, 518);
    ctx.fillText(ART_WEDDING_INFO.stayWindow, 410, 548);

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `${guestName.replace(/[^a-z0-9]+/gi, "-")}-Tara-Neel-Edition.png`;
    link.click();
  };

  return (
    <div className="mx-auto mt-6 max-w-xl border-y-2 border-ink/25 py-6 text-left">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-vermilion">
            Edition Keepsake Print
          </p>
          <h4 className="mt-1 font-gallery text-2xl font-bold text-ink">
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
