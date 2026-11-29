"use client";

import React from "react";
import { Download } from "lucide-react";
import { MARATHI_INVITE } from "@/data/marathiWeddingData";

export default function AkshataPassCard({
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
  const handleDownloadPass = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 680;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FBF4E4";
    ctx.fillRect(0, 0, 1200, 680);

    ctx.strokeStyle = "#17543E";
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 1152, 632);

    ctx.strokeStyle = "#C68D28";
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, 1120, 600);

    ctx.fillStyle = "#17543E";
    ctx.fillRect(40, 40, 310, 600);

    ctx.fillStyle = "#F0BE5E";
    ctx.font = "600 17px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("SHUBHMANGAL", 195, 130);

    ctx.fillStyle = "#FBF4E4";
    ctx.font = "italic 54px Georgia, serif";
    ctx.fillText("S & A", 195, 335);

    ctx.fillStyle = "#F6E4C4";
    ctx.font = "600 16px sans-serif";
    ctx.fillText(MARATHI_INVITE.dates.toUpperCase(), 195, 515);
    ctx.fillText("MULSHI, PUNE", 195, 545);

    ctx.textAlign = "left";
    ctx.fillStyle = "#A6241C";
    ctx.font = "600 16px sans-serif";
    ctx.fillText("SASNEH NIMANTRAN PASS", 410, 120);

    ctx.fillStyle = "#17543E";
    ctx.font = "600 50px Georgia, serif";
    ctx.fillText(
      `${MARATHI_INVITE.brideFirst} & ${MARATHI_INVITE.groomFirst}`,
      410,
      190
    );

    ctx.strokeStyle = "#C68D28";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(410, 222);
    ctx.lineTo(1090, 222);
    ctx.stroke();

    ctx.fillStyle = "#6C4D3C";
    ctx.font = "600 14px sans-serif";
    ctx.fillText("HONORED GUEST", 410, 274);

    ctx.fillStyle = "#2C1810";
    ctx.font = "600 40px Georgia, serif";
    ctx.fillText(guestName, 410, 326);

    ctx.fillStyle = "#A6241C";
    ctx.font = "600 18px sans-serif";
    ctx.fillText(
      attending === "yes"
        ? `${guests} ${guests === 1 ? "GUEST" : "GUESTS"}${dietary ? ` · ${dietary.toUpperCase()}` : ""}`
        : "BLESSINGS RECORDED",
      410,
      380
    );

    ctx.fillStyle = "#6C4D3C";
    ctx.font = "500 18px Georgia, serif";
    ctx.fillText(MARATHI_INVITE.venue, 410, 488);
    ctx.fillText(MARATHI_INVITE.address, 410, 518);
    ctx.fillText(MARATHI_INVITE.muhuratNote, 410, 548);

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `${guestName.replace(/[^a-z0-9]+/gi, "-")}-Lagna-Pass.png`;
    link.click();
  };

  return (
    <div className="mx-auto mt-6 max-w-xl overflow-hidden rounded-3xl border-2 border-zari-gold/70 bg-halad-cream text-left shadow-md">
      <div className="grid sm:grid-cols-12">
        <div className="sm:col-span-4 bg-paithani-emerald-card p-6 text-halad-cream flex flex-col justify-between">
          <span className="text-[10px] uppercase tracking-[0.24em] text-kesari-mist/90">
            Patrika Pass
          </span>
          <p className="my-4 font-display text-3xl italic text-zari-gold">
            S &amp; A
          </p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-kesari-mist/85">
            {MARATHI_INVITE.dates}
          </p>
        </div>

        <div className="sm:col-span-8 p-6 flex flex-col justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-kunkum font-semibold">
              Warmly Welcoming
            </p>
            <h4 className="mt-1 font-display text-2xl font-semibold text-paithani-emerald">
              {guestName}
            </h4>
            <p className="mt-1 text-xs uppercase tracking-wider text-wada-muted">
              {attending === "yes"
                ? `${guests} ${guests === 1 ? "Guest" : "Guests"}${dietary ? ` · ${dietary}` : ""}`
                : "Warm Blessings Shared"}
            </p>
            <p className="mt-2 text-xs text-wada-muted">
              {MARATHI_INVITE.venue} · {MARATHI_INVITE.city}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadPass}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-paithani-emerald bg-paithani-emerald px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-halad-cream transition hover:bg-paithani-deep"
          >
            <Download className="h-3.5 w-3.5 text-zari-gold" />
            Download Invitation Pass
          </button>
        </div>
      </div>
    </div>
  );
}
