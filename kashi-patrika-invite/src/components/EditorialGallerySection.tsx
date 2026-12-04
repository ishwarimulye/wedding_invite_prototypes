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
      className="relative bg-[#080D16] text-[#F6F0E4] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="reveal-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-[#C59B4E]/20">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#C59B4E] mb-3">
              The Royal Lookbook · स्मृति दीर्घा
            </p>
            <h2 className="font-royal text-4xl sm:text-6xl leading-[1.02]">
              Portraits &amp;{" "}
              <span className="font-serif-editorial italic font-normal text-[#E5CA8E]">
                Heirloom Details
              </span>
            </h2>
          </div>
          <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#CFC4B2] max-w-md">
            Tap any photograph or palace study to inspect it full-screen.
          </p>
        </div>

        {/* Clean Asymmetric Luxury Magazine Lookbook (Zero Arch Masks, Zero Cards) */}
        <div className="pt-14 grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8 items-start">
          {/* 1. Tall Royal Portrait (5 cols) */}
          <figure className="reveal-up md:col-span-5 group">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="relative block w-full aspect-[3/4] overflow-hidden bg-[#0E1624] cursor-pointer focus:outline-none"
            >
              <Image
                src={GALLERY_FRAMES[0].image}
                alt={GALLERY_FRAMES[0].title}
                fill
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </button>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4">
              <span className="font-serif-editorial italic text-2xl text-[#E5CA8E]">
                {GALLERY_FRAMES[0].title}
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A9080]">
                {GALLERY_FRAMES[0].location}
              </span>
            </figcaption>
          </figure>

          {/* Right 7 Cols: Staggered Editorial Stack */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 md:pt-12">
            {/* 2. Threads of Zardozi */}
            <figure className="reveal-up group">
              <button
                type="button"
                onClick={() => setLightboxIdx(1)}
                className="relative block w-full aspect-[4/5] overflow-hidden bg-[#0E1624] cursor-pointer focus:outline-none"
              >
                <Image
                  src={GALLERY_FRAMES[1].image}
                  alt={GALLERY_FRAMES[1].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                <span className="font-serif-editorial italic text-xl text-[#F6F0E4]">
                  {GALLERY_FRAMES[1].title}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A9080]">
                  {GALLERY_FRAMES[1].location}
                </span>
              </figcaption>
            </figure>

            {/* 3. Kundan & Polki Heirloom */}
            <figure className="reveal-up sm:pt-10 group">
              <button
                type="button"
                onClick={() => setLightboxIdx(3)}
                className="relative block w-full aspect-[4/3] overflow-hidden bg-[#0E1624] cursor-pointer focus:outline-none"
              >
                <Image
                  src={GALLERY_FRAMES[3].image}
                  alt={GALLERY_FRAMES[3].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                <span className="font-serif-editorial italic text-xl text-[#F6F0E4]">
                  {GALLERY_FRAMES[3].title}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A9080]">
                  {GALLERY_FRAMES[3].location}
                </span>
              </figcaption>
            </figure>

            {/* 4. Wide Horizon Riverfront Study spanning 2 cols */}
            <figure className="reveal-up sm:col-span-2 group">
              <button
                type="button"
                onClick={() => setLightboxIdx(5)}
                className="relative block w-full aspect-[16/9] overflow-hidden bg-[#0E1624] cursor-pointer focus:outline-none"
              >
                <Image
                  src={GALLERY_FRAMES[5].image}
                  alt={GALLERY_FRAMES[5].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                <span className="font-serif-editorial italic text-2xl text-[#E5CA8E]">
                  {GALLERY_FRAMES[5].title}
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A9080]">
                  {GALLERY_FRAMES[5].location}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeFrame && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05080F]/95 backdrop-blur-md p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close gallery view"
            className="absolute top-5 right-5 rounded-full border border-[#C59B4E]/45 bg-[#080D16] p-2.5 text-[#F6F0E4] hover:bg-[#3E0B16] transition cursor-pointer"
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
            aria-label="Previous image"
            className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full border border-[#C59B4E]/40 text-[#E5CA8E] hover:bg-[#3E0B16] transition mr-4 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-w-4xl w-full space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
              <Image
                src={activeFrame.image}
                alt={activeFrame.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 text-[#F6F0E4]">
              <div>
                <h3 className="font-royal text-2xl sm:text-3xl text-[#E5CA8E]">
                  {activeFrame.title}
                </h3>
                <p className="font-serif-editorial italic text-lg text-[#D8CEBE]">
                  {activeFrame.caption}
                </p>
              </div>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#C59B4E]">
                {activeFrame.location}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setLightboxIdx((lightboxIdx + 1) % GALLERY_FRAMES.length)
            }
            aria-label="Next image"
            className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full border border-[#C59B4E]/40 text-[#E5CA8E] hover:bg-[#3E0B16] transition ml-4 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
