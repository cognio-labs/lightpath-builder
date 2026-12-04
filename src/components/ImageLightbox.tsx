"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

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

const EXIT_DURATION_MS = 220;

function isSafeImageSrc(src: string): boolean {
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: ImageLightboxProps) {
  const [mounted, setMounted] = React.useState(false);
  const [renderedIndex, setRenderedIndex] = React.useState<number | null>(null);
  const [isVisible, setIsVisible] = React.useState(false);
  const [loadedSrc, setLoadedSrc] = React.useState<string | null>(null);
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null);
  const [zoomedForSrc, setZoomedForSrc] = React.useState<string | null>(null);

  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const backdropPointerDownRef = React.useRef(false);

  const hasMultiple = items.length > 1;
  const isOpen = activeIndex !== null && items.length > 0;

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (activeIndex !== null && items.length > 0) {
      const clamped = Math.min(Math.max(0, activeIndex), items.length - 1);
      setRenderedIndex(clamped);

      let frame2 = 0;
      const frame1 = requestAnimationFrame(() => {
        frame2 = requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });

      return () => {
        cancelAnimationFrame(frame1);
        if (frame2) cancelAnimationFrame(frame2);
      };
    }

    setIsVisible(false);
    setZoomedForSrc(null);
    const timeoutId = window.setTimeout(() => {
      setRenderedIndex(null);
    }, EXIT_DURATION_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [activeIndex, items.length]);

  const displayIndex =
    activeIndex !== null && items.length > 0
      ? Math.min(Math.max(0, activeIndex), items.length - 1)
      : renderedIndex;

  const showPrev = React.useCallback(() => {
    if (!isOpen || displayIndex === null || !hasMultiple) return;
    setZoomedForSrc(null);
    onSelectIndex((displayIndex - 1 + items.length) % items.length);
  }, [displayIndex, hasMultiple, isOpen, items.length, onSelectIndex]);

  const showNext = React.useCallback(() => {
    if (!isOpen || displayIndex === null || !hasMultiple) return;
    setZoomedForSrc(null);
    onSelectIndex((displayIndex + 1) % items.length);
  }, [displayIndex, hasMultiple, isOpen, items.length, onSelectIndex]);

  // Preload adjacent images for instant, smooth Prev/Next transitions.
  React.useEffect(() => {
    if (!isOpen || displayIndex === null || !hasMultiple) return;
    const neighbors = [
      items[(displayIndex + 1) % items.length]?.src,
      items[(displayIndex - 1 + items.length) % items.length]?.src,
    ];
    for (const src of neighbors) {
      if (src && isSafeImageSrc(src)) {
        const img = new window.Image();
        img.src = src;
      }
    }
  }, [displayIndex, hasMultiple, isOpen, items]);

  React.useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });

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
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [hasMultiple, isOpen, onClose, showNext, showPrev]);

  if (!mounted || displayIndex === null || typeof document === "undefined") {
    return null;
  }

  const activeItem = items[displayIndex];
  if (!activeItem) return null;

  const isSafe = isSafeImageSrc(activeItem.src);
  const isFailed = !isSafe || failedSrc === activeItem.src;
  const isLoaded = loadedSrc === activeItem.src;
  const isZoomed = zoomedForSrc === activeItem.src && !isFailed;

  const dialogLabel = activeItem.title
    ? activeItem.subtitle
      ? `${activeItem.title} (${activeItem.subtitle})`
      : activeItem.title
    : activeItem.alt;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={dialogLabel}
      onPointerDown={(e) => {
        backdropPointerDownRef.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (backdropPointerDownRef.current && e.target === e.currentTarget) {
          onClose();
        }
        backdropPointerDownRef.current = false;
      }}
      className={`fixed inset-0 z-[10000] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 transition-opacity duration-200 ease-out motion-reduce:transition-none ${
        isVisible ? "opacity-100" : "opacity-0"
      } ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      {/* Top-right Controls (Zoom + Close) */}
      <div className="fixed top-4 right-4 z-[10002] flex items-center gap-2">
        {!isFailed && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomedForSrc(isZoomed ? null : activeItem.src);
            }}
            aria-label={isZoomed ? "Zoom out image" : "Zoom in image"}
            aria-pressed={isZoomed}
            className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 flex items-center justify-center cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            {isZoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
          </button>
        )}

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close full image"
          className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 flex items-center justify-center cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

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
        className={`relative max-w-[92vw] max-h-[92vh] flex flex-col items-center gap-3 transition-all duration-200 ease-out motion-reduce:transition-none ${
          isVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2"
        }`}
      >
        <div
          className={`relative bg-white rounded-xl p-1.5 sm:p-2 shadow-2xl border border-amber-300/40 ${
            isZoomed
              ? "max-w-[90vw] max-h-[78vh] overflow-auto overscroll-contain"
              : "overflow-hidden flex items-center justify-center"
          }`}
        >
          {isFailed ? (
            <div className="min-w-[260px] min-h-[180px] px-6 py-8 flex flex-col items-center justify-center text-center bg-[#FAF7F2] rounded-lg text-[#521623]">
              <p className="font-semibold text-sm">Unable to open this image safely.</p>
              <p className="text-xs text-gray-600 mt-1">Please try another item or close this viewer.</p>
            </div>
          ) : (
            <div className="relative flex items-center justify-center">
              {!isLoaded && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-lg bg-[#FAF7F2] animate-pulse"
                />
              )}
              <Image
                key={activeItem.src}
                ref={(img) => {
                  if (img && img.complete && img.naturalWidth > 0 && loadedSrc !== activeItem.src) {
                    const currentSrc = activeItem.src;
                    queueMicrotask(() => {
                      setLoadedSrc((prev) => (prev === currentSrc ? prev : currentSrc));
                    });
                  }
                }}
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width ?? 1600}
                height={activeItem.height ?? 1200}
                unoptimized
                priority
                onLoad={() => setLoadedSrc(activeItem.src)}
                onError={() => setFailedSrc(activeItem.src)}
                onClick={() => setZoomedForSrc(isZoomed ? null : activeItem.src)}
                title={isZoomed ? "Click to fit screen" : "Click to zoom in"}
                style={
                  activeItem.width && activeItem.height
                    ? { aspectRatio: `${activeItem.width} / ${activeItem.height}` }
                    : undefined
                }
                className={`rounded-lg select-none bg-[#FAF7F2] transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                  isLoaded ? "opacity-100" : "opacity-0"
                } ${
                  isZoomed
                    ? "w-[160vw] sm:w-[1200px] md:w-[1360px] max-w-none h-auto cursor-zoom-out"
                    : "w-auto h-auto max-w-[88vw] max-h-[78vh] object-contain cursor-zoom-in"
                }`}
              />
            </div>
          )}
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
                {displayIndex + 1} / {items.length}
              </span>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
