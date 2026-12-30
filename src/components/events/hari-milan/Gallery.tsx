"use client";

import * as React from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY } from "./content";

export function Gallery() {
  const [active, setActive] = React.useState<number | null>(null);
  const open = active !== null;
  const move = (by: number) => setActive((i) => (i === null ? null : (i + by + GALLERY.length) % GALLERY.length));

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const photo = active === null ? null : GALLERY[active];
  const arrow = "inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/25 text-[#FAF8F4] hover:bg-white/15 transition-colors cursor-pointer";

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FAF8F4] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#8F4F08] mb-3">From our past gatherings</p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] text-[#1F1B16]">A Glimpse of Divine Celebration</h2>
          </div>
          <button type="button" onClick={() => setActive(0)} className="self-start sm:self-auto px-6 py-2.5 text-sm font-medium rounded-md border border-[#1F1B16] text-[#1F1B16] hover:bg-[#1F1B16] hover:text-[#FAF8F4] transition-colors whitespace-nowrap shrink-0 cursor-pointer">
            View Gallery
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {GALLERY.slice(0, 3).map((item, i) => (
            <button key={item.image} type="button" onClick={() => setActive(i)} className="group text-left flex flex-col rounded-lg overflow-hidden cursor-pointer">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#E9E1D3]">
                <Image src={item.image} alt={item.caption} fill sizes="(max-width: 768px) 100vw, 380px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
              </div>
              <p className="mt-3 text-sm font-medium text-[#1F1B16] group-hover:text-[#8F4F08] transition-colors">{item.label}</p>
              <p className="mt-0.5 text-xs text-[#6B6256] leading-relaxed">{item.caption}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Portal to <body> so the viewer sits above the sticky site navbar. */}
      {photo && active !== null &&
        createPortal(
          <div role="dialog" aria-modal="true" aria-label="Gallery image viewer" className="fixed inset-0 z-[200] bg-[#140E09]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8" onClick={() => setActive(null)}>
            <div className="relative w-full max-w-4xl flex flex-col" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between text-[#FAF8F4] mb-4">
                <p className="text-sm tabular-nums text-[#E5D7C0]">
                  {String(active + 1).padStart(2, "0")} / {String(GALLERY.length).padStart(2, "0")}
                  <span aria-hidden="true" className="mx-2 text-[#9E8C72]">·</span>
                  {photo.label}
                </p>
                <button type="button" onClick={() => setActive(null)} aria-label="Close gallery" className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#FAF8F4] hover:bg-white/15 transition-colors cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#1F1710]">
                <Image src={photo.image} alt={photo.caption} fill sizes="(max-width: 960px) 100vw, 900px" className="object-cover" />
              </div>
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm sm:text-base text-[#EFE6D8] leading-relaxed max-w-2xl">{photo.caption}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className={arrow}><ChevronLeft className="w-5 h-5" /></button>
                  <button type="button" onClick={() => move(1)} aria-label="Next photo" className={arrow}><ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
