"use client";

import React from "react";
import { Download } from "lucide-react";
import { CONSERVATORY_INFO } from "@/data/conservatoryData";

export default function BotanicalPassCard({
  guestName,
  guests,
  attending,
  ferrySlot,
  dietary,
}: {
  guestName: string;
  guests: number;
  attending: "yes" | "no";
  ferrySlot?: string;
  dietary?: string;
}) {
  const handleDownload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 680;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#F7F8F4";
    ctx.fillRect(0, 0, 1200, 680);

    ctx.strokeStyle = "#1E3A2F";
    ctx.lineWidth = 8;
    ctx.strokeRect(24, 24, 1152, 632);

    ctx.strokeStyle = "#B4935A";
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, 1116, 596);

    ctx.fillStyle = "#1E3A2F";
    ctx.fillRect(42, 42, 320, 596);

    ctx.fillStyle = "#D98D76";
    ctx.font = "600 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("ALIBAUG CONSERVATORY", 202, 130);

    ctx.fillStyle = "#F7F8F4";
    ctx.font = "italic 54px Georgia, serif";
    ctx.fillText("S & D", 202, 340);

    ctx.fillStyle = "#EAECE3";
    ctx.font = "600 15px sans-serif";
    ctx.fillText(CONSERVATORY_INFO.dates.toUpperCase(), 202, 520);
    ctx.fillText("MANDWA COAST", 202, 550);

    ctx.textAlign = "left";
    ctx.fillStyle = "#B85C44";
    ctx.font = "600 15px sans-serif";
    ctx.fillText("COASTAL GARDEN INVITATION PASS", 412, 120);

    ctx.fillStyle = "#1E3A2F";
    ctx.font = "500 50px Georgia, serif";
    ctx.fillText(
      `${CONSERVATORY_INFO.brideFirst} & ${CONSERVATORY_INFO.groomFirst}`,
      412,
      192
    );

    ctx.strokeStyle = "#B4935A";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(412, 224);
    ctx.lineTo(1090, 224);
    ctx.stroke();

    ctx.fillStyle = "#54665C";
    ctx.font = "600 14px sans-serif";
    ctx.fillText("GUEST", 412, 274);

    ctx.fillStyle = "#1D2A24";
    ctx.font = "500 40px Georgia, serif";
    ctx.fillText(guestName, 412, 326);

    ctx.fillStyle = "#B85C44";
    ctx.font = "600 17px sans-serif";
    ctx.fillText(
      attending === "yes"
        ? `${guests} ${guests === 1 ? "GUEST" : "GUESTS"}${ferrySlot ? ` · ${ferrySlot.toUpperCase()}` : ""}${dietary ? ` · ${dietary.toUpperCase()}` : ""}`
        : "WARM WISHES RECORDED",
      412,
      382
    );

    ctx.fillStyle = "#54665C";
    ctx.font = "500 18px Georgia, serif";
    ctx.fillText(CONSERVATORY_INFO.venue, 412, 488);
    ctx.fillText(CONSERVATORY_INFO.address, 412, 518);
    ctx.fillText(CONSERVATORY_INFO.stayWindow, 412, 548);

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `${guestName.replace(/[^a-z0-9]+/gi, "-")}-Alibaug-Pass.png`;
    link.click();
  };

  return (
    <div className="mx-auto mt-6 max-w-xl overflow-hidden rounded-2xl border border-cedar/25 bg-porcelain text-left shadow-sm">
      <div className="grid sm:grid-cols-12">
        <div className="sm:col-span-4 bg-cedar p-6 text-porcelain flex flex-col justify-between">
          <span className="text-[10px] uppercase tracking-[0.22em] text-copper-soft">
            Keepsake Card
          </span>
          <p className="my-4 font-serif text-4xl italic">S &amp; D</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-sage-mist/85">
            {CONSERVATORY_INFO.dates}
          </p>
        </div>

        <div className="sm:col-span-8 p-6 flex flex-col justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-copper-rose font-semibold">
              With Warmest Welcome
            </p>
            <h4 className="mt-1 font-serif text-2xl font-medium text-cedar">
              {guestName}
            </h4>
            <p className="mt-1 text-xs text-eucalyptus">
              {attending === "yes"
                ? `${guests} ${guests === 1 ? "Guest" : "Guests"}${ferrySlot ? ` · ${ferrySlot}` : ""}`
                : "Warm Blessings Sent"}
            </p>
            <p className="mt-2 text-xs text-eucalyptus">
              {CONSERVATORY_INFO.venue}, Alibaug
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownload}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-cedar bg-cedar px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain transition hover:bg-copper-rose hover:border-copper-rose"
          >
            <Download className="h-3.5 w-3.5" />
            Download Keepsake Pass
          </button>
        </div>
      </div>
    </div>
  );
}
