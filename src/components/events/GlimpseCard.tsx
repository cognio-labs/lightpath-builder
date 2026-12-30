"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ImageLightbox } from "@/components/ImageLightbox";

/** Three thumbnails and a button; either opens the full set in the lightbox. */
export function GlimpseCard({ photos, className }: { photos: { src: string; alt: string }[]; className?: string }) {
  const [active, setActive] = React.useState<number | null>(null);
  return (
    <div className={className}>
      <h2>
        A Glimpse of
        <br />
        Divine Celebration
      </h2>
      <p>From our past gatherings</p>
      <div>
        {photos.slice(0, 3).map((p, i) => (
          <button key={p.src} type="button" onClick={() => setActive(i)} aria-label={`View photo: ${p.alt}`}>
            <Image src={p.src} alt={p.alt} fill sizes="130px" />
          </button>
        ))}
      </div>
      <button type="button" onClick={() => setActive(0)}>
        View Gallery <ArrowRight size={15} />
      </button>
      <ImageLightbox
        items={photos.map((p) => ({ src: p.src, alt: p.alt, title: p.alt }))}
        activeIndex={active}
        onClose={() => setActive(null)}
        onSelectIndex={setActive}
      />
    </div>
  );
}
