"use client";

import Image from "next/image";
import { useState } from "react";
import { DonationForm } from "@/components/donation/DonationForm";
import { sewaContent } from "./sewa-content";
import styles from "./sewa.module.css";

export default function SewaLanding({ initiative }: { initiative: keyof typeof sewaContent }) {
  const data = sewaContent[initiative];
  const [shareStatus, setShareStatus] = useState("");
  const [shareFallback, setShareFallback] = useState("");
  const assets = `/images/${data.slug}`;
  const heroImage = initiative === "gau" ? `${assets}/support-2.webp` : `${assets}/hero.webp`;
  const visionImage = initiative === "health" ? `${assets}/support-1.webp` : `${assets}/vision.webp`;
  const email = (subject: string, body: string) => `mailto:info@sciencedivine.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const volunteer = email(`Volunteering for ${data.name}`, `Hello Science Divine Foundation,\n\nI would like to volunteer for ${data.name}. Please share the available opportunities and how I can get involved.\n\nThank you.`);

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
    <section className={`${styles.hero} ${initiative === "gau" ? styles.gauHero : ""}`} style={{ backgroundImage: `url('${heroImage}')` }}>
      <div className={styles.heroInner}>
        <p className={styles.eyebrow}>A SCIENCE DIVINE FOUNDATION INITIATIVE</p>
        <h1><span lang="hi" className={styles.hindi}>{data.hindi}</span><span>{data.name}</span></h1>
        <p className={styles.tagline}>{data.tagline}</p>
        <p className={styles.intro}>{data.intro}</p>
        <a className={styles.goldButton} href="#contribution">Donate Now</a>
      </div>
      <div className={styles.heroMobileMedia}>
        <Image src={heroImage} alt={initiative === "gau" ? "A veterinarian caring for a cow" : data.name} width={1600} height={960} priority sizes="100vw" />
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
        <a className={styles.actionCard} href={volunteer}><h3>Volunteer Your Time</h3><p>Ask the Foundation about volunteering opportunities.</p></a>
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
  </div>;
}
