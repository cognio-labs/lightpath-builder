"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { DonationForm } from "@/components/donation/DonationForm";
import { sewaContent } from "./sewa-content";
import { sewaGalleries } from "./sewa-gallery";
import styles from "./sewa.module.css";

export default function SewaLanding({ initiative }: { initiative: keyof typeof sewaContent }) {
  const data = sewaContent[initiative];
  const [shareStatus, setShareStatus] = useState("");
  const [shareFallback, setShareFallback] = useState("");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const gallery = sewaGalleries[initiative];
  const galleryTotal = gallery ? gallery.items.length : 0;
  const GALLERY_PREVIEW = 6;
  const visibleItems = gallery ? (showAll ? gallery.items : gallery.items.slice(0, GALLERY_PREVIEW)) : [];
  const hiddenCount = Math.max(0, galleryTotal - GALLERY_PREVIEW);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") setLightbox(current => current === null ? null : (current + 1) % galleryTotal);
      if (event.key === "ArrowLeft") setLightbox(current => current === null ? null : (current - 1 + galleryTotal) % galleryTotal);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, galleryTotal]);
  const assets = `/images/${data.slug}`;
  const heroImage = initiative === "gau" ? `${assets}/hero-vet.webp` : `${assets}/hero.webp`;
  const visionImage = initiative === "health" ? `${assets}/vision-care.jpg` : `${assets}/vision.webp`;

  async function share() {
    const url = `${window.location.origin}/${data.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setShareStatus("Page link copied!");
      setShareFallback("");
    } catch {
      setShareStatus("Copy this link to share the initiative.");
      setShareFallback(url);
    }
  }

  return <div className={`${styles.page} sewa-page`}>
    <section className={styles.hero}>
      <div className={`${styles.heroMedia} ${initiative === "gau" ? styles.heroMediaGau : ""}`} aria-hidden="true">
        <Image src={heroImage} alt="" fill priority sizes="58vw" />
        <div className={styles.heroFade} />
      </div>
      <div className={styles.heroInner}>
        <p className={styles.eyebrow}>A SCIENCE DIVINE FOUNDATION INITIATIVE</p>
        <h1>{data.hindi ? <span lang="hi" className={styles.hindi}>{data.hindi}</span> : null}{data.name.split(" ").slice(0, -1).join(" ")} <span className={styles.accent}>{data.name.split(" ").slice(-1)[0]}</span></h1>
        <p className={styles.tagline}>{data.tagline}</p>
        <p className={styles.intro}>{data.intro}</p>
        <div className={styles.heroActions}>
          <a className={styles.heroDonate} href="#contribution">Donate Now <span aria-hidden="true">→</span></a>
          <Link className={styles.heroVolunteer} href="/volunteer">Join Our Volunteer</Link>
        </div>
      </div>
      <div className={styles.heroMobileMedia}>
        <Image src={heroImage} alt={data.name} width={1600} height={960} priority sizes="100vw" />
      </div>
    </section>

    <div className={styles.pillars}>{data.pillars.map(pillar => <span key={pillar}>{pillar}</span>)}</div>

    <section className={styles.visionSection} aria-label="Our vision and contribution">
        <div className={`${styles.visionCard} ${initiative === "health" ? styles.healthVisionCard : ""}`}>
        <div className={styles.visionCopy}><p className={styles.eyebrow}>OUR VISION</p><h2>{data.visionTitle}</h2><p>{data.vision}</p><a href="#support">See what your support can provide</a></div>
        <div className={`${styles.visionImage} ${initiative === "health" ? styles.healthVisionImage : ""}`}><Image src={visionImage} alt={data.visionAlt} fill sizes="(max-width: 650px) 100vw, 45vw" /></div>
      </div>
      <DonationForm
        id="contribution"
        sewa={initiative === "gau" ? "gau" : "swasthya"}
        subtitle="Choose an amount or enter your own."
        trustMessage={data.name}
      />
    </section>

    <section id="support" className={styles.support}>
      <div className={styles.container}><div className={styles.centerEyebrow}><p className={styles.eyebrow}>WHERE YOUR SUPPORT GOES</p></div><h2>What your contribution can provide</h2>
        <div className={styles.cards}>{data.support.map((card, index) => <article key={card.title} className={styles.supportCard}>
          <Image src={`${assets}/support-${index + 1}.webp`} width={467} height={238} alt={card.alt} sizes="(max-width: 650px) 100vw, 33vw" />
          <div><h3>{card.title}</h3><p>{card.text}</p></div>
        </article>)}</div>
      </div>
    </section>

    <section className={styles.involved}><div className={styles.container}><div className={styles.centerEyebrow}><p className={styles.eyebrow}>GET INVOLVED</p></div><h2>Three ways to support {data.name}</h2>
      <div className={styles.cards}>
        <a className={styles.actionCard} href="#contribution"><h3>Make a Contribution</h3><p>{data.contribution}</p></a>
        <Link className={styles.actionCard} href="/volunteer"><h3>Volunteer Your Time</h3><p>Ask the Foundation about volunteering opportunities.</p></Link>
        <button type="button" className={styles.actionCard} onClick={share}><h3>Share the Initiative</h3><p>{data.share}</p></button>
      </div>
      <p role="status" className={styles.shareStatus}>{shareStatus}</p>
      {shareFallback && <input className={styles.shareLink} aria-label="Page link to copy" readOnly value={shareFallback} onFocus={event => event.target.select()} />}
    </div></section>

    <section className={styles.faq}><div className={styles.container}><h2>Frequently Asked Questions</h2><div className={styles.faqGrid}>
      {[ 
        [`What is ${data.name}?`, data.faqIntro],
        ["Can I choose my contribution amount?", "Yes. Select a suggested amount or enter a custom amount, then complete your donation through the secure Razorpay checkout."],
        [data.faqQuestion, data.faqAnswer],
        ["How can I volunteer?", "Use the volunteer link above to contact the Foundation and ask about available opportunities."],
      ].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    </div></div></section>

    <section
      className={`${styles.closing} ${initiative === "health" ? styles.healthClosing : ""}`}
      style={{
        backgroundImage: initiative === "health"
          ? `linear-gradient(rgba(65, 11, 20, .68), rgba(65, 11, 20, .68)), url('${assets}/hero.webp')`
          : `url('${assets}/footer.webp')`,
        backgroundPosition: initiative === "health" ? "center 30%" : undefined,
      }}
    >
      <h2>{data.closing}</h2>
      <a className={styles.goldButton} href="#contribution">Support {data.name}</a>
    </section>

    {gallery && <section className={styles.gallerySection} aria-labelledby="sewa-gallery-title">
      <div className={styles.galleryHead}>
        <p className={styles.eyebrow}>{gallery.eyebrow}</p>
        <h2 id="sewa-gallery-title">{gallery.titleLead} <span>{gallery.titleAccent}</span></h2>
        <p>{gallery.subtitle}</p>
      </div>
      <div className={styles.galleryGrid}>
        {visibleItems.map((item, index) => <button key={item.src} type="button" className={styles.galleryItem} onClick={() => setLightbox(index)} aria-label={`Open photo: ${item.caption}`}>
          <Image src={item.src} alt={item.alt} width={1000} height={700} sizes="(max-width: 899px) 50vw, 33vw" />
          <span>{item.caption}</span>
        </button>)}
      </div>
      {hiddenCount > 0 && <div className={styles.galleryMore}>
        <button type="button" className={styles.galleryMoreButton} onClick={() => setShowAll(value => !value)} aria-expanded={showAll}>
          {showAll ? "Show Less" : `View More Photos (+${hiddenCount})`}
        </button>
      </div>}
      {lightbox !== null && <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setLightbox(null)}>
        <button type="button" className={styles.lightboxClose} aria-label="Close photo" onClick={() => setLightbox(null)}>&times;</button>
        <button type="button" className={`${styles.lightboxNav} ${styles.lightboxPrev}`} aria-label="Previous photo" onClick={event => { event.stopPropagation(); setLightbox((lightbox - 1 + galleryTotal) % galleryTotal); }}>&lsaquo;</button>
        <button type="button" className={`${styles.lightboxNav} ${styles.lightboxNext}`} aria-label="Next photo" onClick={event => { event.stopPropagation(); setLightbox((lightbox + 1) % galleryTotal); }}>&rsaquo;</button>
        <figure onClick={event => event.stopPropagation()}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={gallery.items[lightbox].src} alt={gallery.items[lightbox].alt} />
          <figcaption>{gallery.items[lightbox].caption} <small>{lightbox + 1} / {galleryTotal}</small></figcaption>
        </figure>
      </div>}
    </section>}
  </div>;
}
