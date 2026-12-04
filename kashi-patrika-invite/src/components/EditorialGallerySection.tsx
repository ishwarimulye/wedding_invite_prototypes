"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_FRAMES, GalleryFrame } from "@/data/kashiData";

export default function EditorialGallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const activeFrame: GalleryFrame | null =
    lightboxIdx !== null ? GALLERY_FRAMES[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="relative kagzi-grain bg-[#F5EAD8] text-[#1D1410] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="reveal-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[#C9A87C]/55">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[#9E221B] font-semibold mb-2">
              Chapter VII · काशी झरोखा दीर्घा
            </p>
            <h2 className="font-bodoni text-4xl sm:text-6xl leading-[0.95] text-[#0B2E36]">
              Atelier &amp;{" "}
              <span className="font-instrument italic font-normal text-[#9E221B]">
                Painted Glimpses
              </span>
            </h2>
          </div>
          <p className="font-instrument italic text-xl sm:text-2xl text-[#5A463A] max-w-md">
            Tap any architectural arch or folio study to inspect the full painting in gallery view.
          </p>
        </div>

        {/* Unconventional Staggered Editorial Masonry (No Cards, Custom Architectural Silhouettes) */}
        <div className="pt-14 grid grid-cols-1 md:grid-cols-12 gap-y-14 md:gap-x-10 items-center">
          {/* 1. Wide Horizon Study (7 cols) */}
          <figure className="reveal-up md:col-span-7 group">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="relative block w-full aspect-[16/10] overflow-hidden shadow-[0_24px_55px_rgba(29,20,16,0.16)] cursor-pointer focus:outline-none"
            >
              <Image
                src={GALLERY_FRAMES[0].image}
                alt={GALLERY_FRAMES[0].title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-[#C9A87C]/40 pb-2">
              <span className="font-bodoni text-xl text-[#0B2E36]">
                {GALLERY_FRAMES[0].title}
              </span>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#6D5647]">
                {GALLERY_FRAMES[0].location}
              </span>
            </figcaption>
          </figure>

          {/* 2. Tall Cusped Jharokha Arch (5 cols, offset upward slightly) */}
          <figure className="reveal-up md:col-span-5 md:-mt-10 group">
            <button
              type="button"
              onClick={() => setLightboxIdx(1)}
              className="relative block w-4/5 mx-auto aspect-[3/4] jharokha-arch overflow-hidden shadow-[0_24px_55px_rgba(29,20,16,0.18)] ring-1 ring-[#D4A359]/50 cursor-pointer focus:outline-none"
            >
              <Image
                src={GALLERY_FRAMES[1].image}
                alt={GALLERY_FRAMES[1].title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>
            <figcaption className="mt-3 w-4/5 mx-auto flex items-baseline justify-between gap-4 border-b border-[#C9A87C]/40 pb-2">
              <span className="font-bodoni text-xl text-[#0B2E36]">
                {GALLERY_FRAMES[1].title}
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#6D5647]">
                {GALLERY_FRAMES[1].location}
              </span>
            </figcaption>
          </figure>

          {/* 3. Circular Mirror Frame (4 cols) */}
          <figure className="reveal-up md:col-span-4 group">
            <button
              type="button"
              onClick={() => setLightboxIdx(2)}
              className="relative block w-64 sm:w-72 md:w-full max-w-[300px] mx-auto aspect-square rounded-full overflow-hidden shadow-[0_24px_55px_rgba(29,20,16,0.16)] ring-2 ring-[#D4A359]/60 cursor-pointer focus:outline-none"
            >
              <Image
                src={GALLERY_FRAMES[2].image}
                alt={GALLERY_FRAMES[2].title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>
            <figcaption className="mt-4 text-center">
              <span className="font-bodoni text-xl text-[#0B2E36] block">
                {GALLERY_FRAMES[2].title}
              </span>
              <span className="font-instrument italic text-lg text-[#6D5647]">
                {GALLERY_FRAMES[2].caption}
              </span>
            </figcaption>
          </figure>

          {/* 4. Tall Courtyard Study (4 cols) */}
          <figure className="reveal-up md:col-span-4 group">
            <button
              type="button"
              onClick={() => setLightboxIdx(3)}
              className="relative block w-full aspect-[4/5] dome-arch overflow-hidden shadow-[0_24px_55px_rgba(29,20,16,0.18)] cursor-pointer focus:outline-none"
            >
              <Image
                src={GALLERY_FRAMES[3].image}
                alt={GALLERY_FRAMES[3].title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-[#C9A87C]/40 pb-2">
              <span className="font-bodoni text-xl text-[#0B2E36]">
                {GALLERY_FRAMES[3].title}
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#6D5647]">
                {GALLERY_FRAMES[3].location}
              </span>
            </figcaption>
          </figure>

          {/* 5. Sitar Veranda Vignette (4 cols) */}
          <figure className="reveal-up md:col-span-4 group">
            <button
              type="button"
              onClick={() => setLightboxIdx(5)}
              className="relative block w-full aspect-[4/3] overflow-hidden shadow-[0_24px_55px_rgba(29,20,16,0.18)] cursor-pointer focus:outline-none"
            >
              <Image
                src={GALLERY_FRAMES[5].image}
                alt={GALLERY_FRAMES[5].title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-[#C9A87C]/40 pb-2">
              <span className="font-bodoni text-xl text-[#0B2E36]">
                {GALLERY_FRAMES[5].title}
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#6D5647]">
                {GALLERY_FRAMES[5].location}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeFrame && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061A20]/94 backdrop-blur-md p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close gallery view"
            className="absolute top-5 right-5 rounded-full border border-[#D4A359]/50 bg-[#0B2E36] p-2.5 text-[#FAF0E1] hover:bg-[#9E221B] transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIdx(
                (lightboxIdx - 1 + GALLERY_FRAMES.length) % GALLERY_FRAMES.length
              )
            }
            aria-label="Previous artwork"
            className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full border border-[#D4A359]/45 text-[#F0CA86] hover:bg-[#9E221B] hover:text-[#FAF0E1] transition mr-4 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-w-4xl w-full space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden ring-1 ring-[#D4A359]/50 shadow-2xl">
              <Image
                src={activeFrame.image}
                alt={activeFrame.title}
                fill
                className="object-contain bg-[#041216]"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 text-[#FAF0E1]">
              <div>
                <h3 className="font-bodoni text-2xl sm:text-3xl text-[#F0CA86]">
                  {activeFrame.title}
                </h3>
                <p className="font-instrument italic text-lg text-[#EADBC8]">
                  {activeFrame.caption}
                </p>
              </div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#D4A359]">
                {activeFrame.location}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setLightboxIdx((lightboxIdx + 1) % GALLERY_FRAMES.length)
            }
            aria-label="Next artwork"
            className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full border border-[#D4A359]/45 text-[#F0CA86] hover:bg-[#9E221B] hover:text-[#FAF0E1] transition ml-4 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
