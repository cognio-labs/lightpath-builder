"use client";

import * as React from "react";
import Image from "next/image";
import { ImageLightbox } from "@/components/ImageLightbox";
import type { Photo } from "@/data/event-pages";
import styles from "./events.module.css";

export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = React.useState<number | null>(null);

  return (
    <>
      <div className={styles.bento}>
        {photos.map((p, i) => (
          <button key={p.src} type="button" onClick={() => setActive(i)} aria-label={`View photo: ${p.alt}`}>
            <Image src={p.src} alt={p.alt} fill sizes="(max-width: 700px) 100vw, 600px" />
          </button>
        ))}
      </div>
      <ImageLightbox
        items={photos.map((p) => ({ src: p.src, alt: p.alt, title: p.alt }))}
        activeIndex={active}
        onClose={() => setActive(null)}
        onSelectIndex={setActive}
      />
    </>
  );
}
