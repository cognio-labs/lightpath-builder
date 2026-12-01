"use client";

import * as React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { LEADERS } from "@/data/content";
import { ImageLightbox, type LightboxImageItem } from "@/components/ImageLightbox";

const LEADER_LIGHTBOX_ITEMS: LightboxImageItem[] = LEADERS.map((l) => ({
  src: l.image,
  alt: `${l.name}, ${l.title}`,
  title: l.name,
  subtitle: l.title,
  width: 1920,
  height: 1280,
}));

export function LeadersSection() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);

  const handleClose = React.useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {LEADERS.map((l, idx) => (
          <div key={l.name} className="card-premium rounded-2xl overflow-hidden group">
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActiveIndex(idx);
              }}
              aria-label={`View full photo of ${l.name}`}
              className="relative block w-full aspect-[4/3] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B]"
            >
              <Image
                src={l.image}
                alt={l.name}
                width={1600}
                height={1200}
                unoptimized={l.image.startsWith("http") && !l.image.includes("sciencedivine.org")}
                quality={85}
                sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 46vw, 31vw"
                className="h-full w-full object-cover rounded-t-2xl transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/70 text-white px-2.5 py-1 text-[11px] font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 shadow-sm"
              >
                <Maximize2 className="w-3 h-3" />
                View
              </span>
            </button>
            <div className="p-5 border-t" style={{ borderColor: "rgba(212,175,55,0.2)" }}>
              <h3 className="font-display font-bold text-gray-900 text-sm leading-tight mb-1">
                {l.name}
              </h3>
              <p className="text-xs text-gray-500">{l.title}</p>
            </div>
          </div>
        ))}
      </div>

      <ImageLightbox
        items={LEADER_LIGHTBOX_ITEMS}
        activeIndex={activeIndex}
        onClose={handleClose}
        onSelectIndex={setActiveIndex}
      />
    </>
  );
}
