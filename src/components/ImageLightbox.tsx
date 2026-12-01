"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImageItem {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  width?: number;
  height?: number;
}

interface ImageLightboxProps {
  items: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: ImageLightboxProps) {
  const [mounted, setMounted] = React.useState(false);
  const closeBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const hasMultiple = items.length > 1;

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const showPrev = React.useCallback(() => {
    if (activeIndex === null || !hasMultiple) return;
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, hasMultiple, items.length, onSelectIndex]);

  const showNext = React.useCallback(() => {
    if (activeIndex === null || !hasMultiple) return;
    onSelectIndex((activeIndex + 1) % items.length);
  }, [activeIndex, hasMultiple, items.length, onSelectIndex]);

  React.useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft" && hasMultiple) {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight" && hasMultiple) {
        e.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, hasMultiple, onClose, showNext, showPrev]);

  if (!mounted || activeIndex === null) return null;
  const activeItem = items[activeIndex];
  if (!activeItem) return null;

  const dialogLabel = activeItem.title
    ? activeItem.subtitle
      ? `${activeItem.title} (${activeItem.subtitle})`
      : activeItem.title
    : activeItem.alt;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={dialogLabel}
      onClick={onClose}
      className="fixed inset-0 z-[10000] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      {/* Close Button */}
      <button
        ref={closeBtnRef}
        type="button"
        onClick={onClose}
        aria-label="Close full image"
        className="fixed top-4 right-4 z-[10002] w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 flex items-center justify-center cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Previous Button */}
      {hasMultiple && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            showPrev();
          }}
          aria-label="Previous image"
          className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-[10002] w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/25 flex items-center justify-center cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Next Button */}
      {hasMultiple && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            showNext();
          }}
          aria-label="Next image"
          className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-[10002] w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/25 flex items-center justify-center cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Modal Content Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-[92vw] max-h-[92vh] flex flex-col items-center gap-3"
      >
        <div className="relative bg-white rounded-xl p-1.5 sm:p-2 shadow-2xl border border-amber-300/40 overflow-hidden flex items-center justify-center">
          <Image
            src={activeItem.src}
            alt={activeItem.alt}
            width={activeItem.width ?? 1600}
            height={activeItem.height ?? 1200}
            unoptimized
            priority
            style={
              activeItem.width && activeItem.height
                ? { aspectRatio: `${activeItem.width} / ${activeItem.height}` }
                : undefined
            }
            className="w-auto h-auto max-w-[88vw] max-h-[78vh] object-contain rounded-lg select-none bg-[#FAF7F2]"
          />
        </div>

        {(activeItem.title || activeItem.subtitle || hasMultiple) && (
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-white/90 text-xs sm:text-sm px-4">
            {activeItem.title && (
              <span className="font-semibold text-amber-300">{activeItem.title}</span>
            )}
            {activeItem.title && activeItem.subtitle && (
              <span aria-hidden="true" className="text-white/40">•</span>
            )}
            {activeItem.subtitle && (
              <span className="text-white/80">{activeItem.subtitle}</span>
            )}
            {hasMultiple && (activeItem.title || activeItem.subtitle) && (
              <span aria-hidden="true" className="text-white/40">•</span>
            )}
            {hasMultiple && (
              <span className="text-white/70">
                {activeIndex + 1} / {items.length}
              </span>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
