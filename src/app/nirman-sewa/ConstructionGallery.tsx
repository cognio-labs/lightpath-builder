"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, X } from "lucide-react";
import styles from "./nirman-sewa.module.css";

const photos = [
  { src: "/images/nirman-sewa/gallery/construction-1.webp", alt: "Construction site glowing at sunset" },
  { src: "/images/nirman-sewa/gallery/construction-4.webp", alt: "Workers building new structures" },
  { src: "/images/nirman-sewa/gallery/construction-2.webp", alt: "Crane silhouette against a golden sunset" },
  { src: "/images/nirman-sewa/gallery/construction-5.webp", alt: "Worker bending steel rebar for the foundation" },
  { src: "/images/nirman-sewa/gallery/construction-3.webp", alt: "Buildings rising under a cloudy sunset sky" },
  { src: "/images/nirman-sewa/gallery/construction-7.webp", alt: "Architect reviewing blueprints on site" },
  { src: "/images/nirman-sewa/gallery/construction-6.webp", alt: "Workers carrying tools to the construction site" },
  { src: "/images/nirman-sewa/gallery/construction-8.webp", alt: "Cranes working across a large construction site" },
  { src: "/images/nirman-sewa/gallery/construction-9.webp", alt: "Structures under construction against a blue sky" },
  { src: "/images/nirman-sewa/gallery/construction-10.webp", alt: "Construction worker standing at height" },
];

export function ConstructionGallery() {
  const [active, setActive] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? photos : photos.slice(0, 4);

  const step = useCallback((dir: number) => {
    setActive((i) => (i === null ? null : (i + dir + photos.length) % photos.length));
  }, []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, step]);

  return (
    <section className={styles.gallerySection} aria-labelledby="gallery-title">
      <div className={styles.centerHeading}>
        <p className={styles.kicker}>GALLERY</p>
        <h2 id="gallery-title">Glimpses of Construction</h2>
        <p>Every brick laid is a step towards a sacred space for seekers. A look at the spirit of building that Nirman Sewa stands for.</p>
      </div>

      <div className={styles.galleryGrid}>
        {visible.map((p, i) => (
          <button
            type="button"
            key={p.src}
            className={styles.galleryItem}
            onClick={() => setActive(i)}
            aria-label={`Open photo: ${p.alt}`}
          >
            <Image src={p.src} alt={p.alt} fill sizes="(max-width: 680px) 50vw, (max-width: 1100px) 33vw, 25vw" />
            <span className={styles.galleryShade} aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className={styles.galleryMoreWrap}>
        <button type="button" className={styles.galleryMore} onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
          {expanded ? <>Show Less <ChevronUp size={16} aria-hidden="true" /></> : <>View More Photos <ChevronDown size={16} aria-hidden="true" /></>}
        </button>
      </div>

      {active !== null && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={photos[active].alt} onClick={() => setActive(null)}>
          <button type="button" className={styles.lightboxClose} onClick={() => setActive(null)} aria-label="Close gallery"><X size={22} /></button>
          <button type="button" className={`${styles.lightboxNav} ${styles.lightboxPrev}`} onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo"><ChevronLeft size={28} /></button>
          <figure className={styles.lightboxFigure} onClick={(e) => e.stopPropagation()}>
            <Image src={photos[active].src} alt={photos[active].alt} width={1600} height={1067} sizes="92vw" priority />
            <figcaption>{photos[active].alt} · {active + 1} / {photos.length}</figcaption>
          </figure>
          <button type="button" className={`${styles.lightboxNav} ${styles.lightboxNext}`} onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo"><ChevronRight size={28} /></button>
        </div>
      )}
    </section>
  );
}
