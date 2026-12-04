"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_PIECES, GalleryPiece } from "@/data/royalWeddingData";

const CATEGORIES: Array<"All" | GalleryPiece["category"]> = [
  "All",
  "The Couple",
  "Palace Architecture",
  "Sacred Details",
];

export default function GallerySection() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePieces =
    filter === "All"
      ? GALLERY_PIECES
      : GALLERY_PIECES.filter((item) => item.category === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePieces.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePieces.length) % visiblePieces.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, visiblePieces.length]);

  const activePiece =
    activeIndex !== null ? visiblePieces[activeIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="relative bg-sandstone py-24 sm:py-32 text-ink"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-crimson">
              Royal Lookbook
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal">
              Frames of Heritage &amp;{" "}
              <span className="italic text-crimson">Devotion</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition ${
                  filter === cat
                    ? "bg-crimson text-ivory"
                    : "border border-ink/15 text-ink/75 hover:border-crimson hover:text-crimson"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Editorial Masonry */}
        <div className="mt-14 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visiblePieces.map((piece, idx) => (
            <button
              key={piece.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl text-left shadow-[0_18px_50px_rgba(36,18,21,0.12)] focus:outline-none"
            >
              <div
                className={`relative w-full overflow-hidden ${
                  piece.aspect === "tall"
                    ? "aspect-[3/4]"
                    : piece.aspect === "square"
                    ? "aspect-square"
                    : "aspect-[16/11]"
                }`}
              >
                <Image
                  src={piece.src}
                  alt={piece.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-crimson-deep/85 via-crimson-deep/10 to-transparent opacity-80 sm:opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute top-3.5 right-3.5 rounded-full bg-ivory/85 p-2 text-crimson opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5 text-ivory sm:translate-y-2 sm:opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-gold-bright">
                    {piece.category}
                  </p>
                  <p className="mt-1 font-display text-xl">{piece.title}</p>
                  <p className="mt-0.5 text-xs text-ivory/80">
                    {piece.subtitle}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activePiece && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePiece.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-crimson-deep/95 p-4 sm:p-8 backdrop-blur-md"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setActiveIndex(null)}
            className="absolute top-5 right-5 rounded-full border border-ivory/25 p-2.5 text-ivory transition hover:bg-ivory/15"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + visiblePieces.length) % visiblePieces.length
              );
            }}
            className="hidden sm:flex absolute left-6 rounded-full border border-ivory/25 p-3 text-ivory transition hover:bg-ivory/15"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src={activePiece.src}
                alt={activePiece.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-ivory">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold-bright">
                  {activePiece.category}
                </p>
                <h3 className="mt-1 font-display text-2xl">
                  {activePiece.title}
                </h3>
                <p className="text-sm text-ivory/75">{activePiece.subtitle}</p>
              </div>
              <p className="text-xs tracking-[0.2em] text-ivory/60">
                {activeIndex + 1} / {visiblePieces.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % visiblePieces.length);
            }}
            className="hidden sm:flex absolute right-6 rounded-full border border-ivory/25 p-3 text-ivory transition hover:bg-ivory/15"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
