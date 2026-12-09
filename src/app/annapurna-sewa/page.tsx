"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Heart, MapPin, Megaphone, Soup, UsersRound, Wallet, Handshake, X, ZoomIn } from "lucide-react";
import { DonationForm } from "@/components/donation/DonationForm";
import styles from "./annapurna.module.css";

const pillars = [
  { icon: Soup, title: "Nutritious Meals", body: "for underprivileged children" },
  { icon: UsersRound, title: "Support Slum Communities", body: "in cities and villages" },
  { icon: Heart, title: "Better Health & Learning", body: "through proper nutrition" },
  { icon: BookOpen, title: "Inspired by Gita Values", body: "of compassion and selfless service" },
];
const support = [
  {
    icon: Soup,
    titleEn: "Nutritious Meals",
    body: "Fresh, wholesome and nutritious meals for underprivileged children, helping them grow healthier and stronger every day.",
    img: "/images/annapurna-sewa/support-card-1.png",
  },
  {
    icon: UsersRound,
    titleEn: "No Child Goes Hungry",
    body: "Bringing warm meals and hope to children living in jhuggi-jhopdi and underserved communities.",
    img: "/images/annapurna-sewa/support-card-2.png",
  },
  {
    icon: BookOpen,
    titleEn: "Better Health & Learning",
    body: "Proper nutrition supports children's health, concentration and ability to participate actively in school.",
    img: "/images/annapurna-sewa/support-card-3.png",
  },
  {
    icon: Heart,
    titleEn: "A Brighter Tomorrow",
    body: "Every meal is an act of care that gives children more strength, dignity and hope for a brighter future.",
    img: "/images/annapurna-sewa/support-card-4.png",
  },
];
const stats = [
  { icon: Soup, target: 500000, number: "5,00,000+", label: "Meals Served" },
  { icon: UsersRound, target: 10000, number: "10,000+", label: "Children Benefited" },
  { icon: MapPin, target: 50, number: "50+", label: "Locations" },
  { icon: Heart, target: 100, number: "100+", label: "Dedicated Volunteers" },
];

function AnimatedCountUp({ target, fallback }: { target: number; fallback: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let startTime: number | null = null;
    let frameId: number;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          startTime = null;
          const duration = 2200;
          const step = (ts: number) => {
            if (!startTime) startTime = ts;
            const progress = Math.min((ts - startTime) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(ease * target));
            if (progress < 1) {
              frameId = requestAnimationFrame(step);
            } else {
              setCount(target);
            }
          };
          frameId = requestAnimationFrame(step);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [target]);

  return (
    <span ref={ref}>
      {count > 0 ? `${count.toLocaleString("en-IN")}+` : fallback}
    </span>
  );
}
const stories = [
  {
    quote: "The meals help me stay healthy and give me energy to study. I want to become a teacher one day.",
    by: "A Young Beneficiary",
    img: "/images/annapurna-sewa/story-child-1.jpg",
  },
  {
    quote: "Earlier I used to skip meals often. Now I get good food and can focus on my studies. Thank you for supporting us.",
    by: "A Student from Slum Community",
    img: "/images/annapurna-sewa/story-child-2.jpg",
  },
  {
    quote: "These meals not only fill our stomachs but also give us hope for a better future.",
    by: "A Young Beneficiary",
    img: "/images/annapurna-sewa/story-child-3.jpg",
  },
];
const help = [
  { icon: Wallet, title: "Make a Donation", body: "Contribute to serve more meals.", href: "#make-contribution" },
  { icon: UsersRound, title: "Sponsor a Meal Program", body: "Support regular food distribution for children in slums.", href: "#make-contribution" },
  { icon: Handshake, title: "Volunteer with Us", body: "Offer your time and service.", href: "/volunteer" },
  { icon: Megaphone, title: "Spread the Word", body: "Help us reach more children and supporters.", href: "/contact" },
];
const sewaGallery = [
  { src: "/images/annapurna-sewa/gallery/sewa-1.jpg", alt: "Sadguru Sakshi Shree lovingly serving hot meals to school children" },
  { src: "/images/annapurna-sewa/gallery/sewa-3.jpg", alt: "Volunteers distributing hot food to children in school uniform" },
  { src: "/images/annapurna-sewa/gallery/sewa-4.jpg", alt: "Serving warm dal and rice to school girls sitting in a row" },
  { src: "/images/annapurna-sewa/gallery/sewa-7.jpg", alt: "Volunteers serving hot food across rows of community guests" },
  { src: "/images/annapurna-sewa/gallery/sewa-8.jpg", alt: "Large community meal gathering under Annapurna Sewa" },
  { src: "/images/annapurna-sewa/gallery/sewa-9.jpg", alt: "Community members and children sharing warm meals together in rows" },
];

export default function AnnapurnaSewaPage() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const [mobileSlide, setMobileSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const goToDonation = () => document.getElementById("make-contribution")?.scrollIntoView({ behavior: "smooth", block: "center" });

  useEffect(() => {
    if (activeImageIndex !== null) return;
    const timer = window.setInterval(() => {
      setMobileSlide((prev) => (prev + 1) % sewaGallery.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [activeImageIndex]);

  useEffect(() => {
    if (activeImageIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveImageIndex(null);
      if (e.key === "ArrowRight") setActiveImageIndex((i) => (i === null ? null : (i + 1) % sewaGallery.length));
      if (e.key === "ArrowLeft") setActiveImageIndex((i) => (i === null ? null : (i - 1 + sewaGallery.length) % sewaGallery.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeImageIndex]);

  return <div className={`annapurna-redesign ${styles.page}`}>
    {/* ══════════════════════════════════════════════════════
        HERO SECTION, Seamlessly Blended with Background
    ══════════════════════════════════════════════════════ */}
    <section
      id="hero"
      className="relative w-full overflow-hidden text-white bg-[#34070D] md:min-h-[500px] lg:min-h-[600px] xl:min-h-[620px] md:flex md:items-center"
      aria-label="Annapurna Sewa Banner"
    >
      {/* Desktop Right-side Photo — flush to top/right/bottom and feathered into #34070D */}
      <div className="hidden md:block absolute inset-y-0 right-0 w-[58%] lg:w-[60%] z-0">
        <img
          src="/images/annapurna-sewa/annapurna-hero-real-serving.jpg"
          alt="Sadguru Sakshi Shree serving nutritious meals to school children during Annapurna Sewa"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "82% 60%" }}
          className="block"
        />
        <div
          className="absolute inset-y-0 left-0 w-[26%] pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, #34070D 0%, rgba(52,7,13,0.82) 35%, rgba(52,7,13,0.28) 72%, transparent 100%)",
          }}
        />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
        <div className="w-full md:w-[44%] lg:w-[42%] flex flex-col items-center md:items-start text-center md:text-left space-y-3.5">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.08] tracking-wide text-white uppercase">
            ANNAPURNA <span className="text-[#F5C75A]">SEWA</span>
          </h1>

          <p className="text-xs sm:text-[13px] font-bold tracking-[0.2em] text-[#E8B86D] uppercase">
            A MEAL TODAY, A BRIGHTER TOMORROW
          </p>

          <p className="text-sm sm:text-base lg:text-[17px] text-white/95 leading-[1.65] font-normal max-w-[500px] pt-1">
            Let us come together to ensure that{" "}
            <strong className="text-[#F5C75A] font-semibold">no child goes to bed hungry</strong>, your support today is a priceless contribution towards a healthier, brighter future for underprivileged children.
          </p>

          <div className="pt-2 flex flex-col items-center md:items-start gap-2.5">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <button
              type="button"
              onClick={goToDonation}
              className="inline-flex items-center gap-2.5 px-8 py-3 rounded-full bg-gradient-to-b from-[#FFD452] to-[#F2AD24] hover:from-[#F7C63E] hover:to-[#E09B16] text-[#3B0910] font-extrabold text-sm tracking-wide shadow-lg shadow-amber-950/40 transition-all duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-[#7B1120] text-[#7B1120]" aria-hidden="true" />
              <span>DONATE NOW</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href="/volunteer"
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm font-semibold text-sm tracking-wide shadow-md transition-all duration-200 active:scale-95"
            >
              <Handshake className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>Join Our Volunteer</span>
            </a>
            </div>

            <p className="text-xs sm:text-[13px] text-[#FBE6B2] font-medium tracking-wide flex items-center gap-2">
              <Soup className="w-4 h-4 text-[#F5C75A] shrink-0" aria-hidden="true" />
              <span>10,000+ meals served • Direct nutrition for school &amp; community children</span>
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Image — attached seamlessly below text */}
      <div className="w-full md:hidden relative z-10">
        <div
          className="absolute inset-x-0 top-0 h-12 pointer-events-none z-10"
          style={{
            background: "linear-gradient(to bottom, #34070D 0%, transparent 100%)",
          }}
        />
        <img
          src="/images/annapurna-sewa/annapurna-hero-real-serving.jpg"
          alt="Sadguru Sakshi Shree serving nutritious meals to school children during Annapurna Sewa"
          className="w-full h-auto object-cover block"
        />
      </div>
    </section>

    <section className={styles.pillars} aria-label="Annapurna Sewa values"><h2 className="sr-only">Our values</h2>{pillars.map(({icon: Icon, title, body}) => <div className={styles.pillar} key={title}><Icon aria-hidden size={31}/><h3>{title}</h3><p>{body}</p></div>)}</section>

    <section className={styles.intro} id="why-annapurna">
      {/* Combined Card 1: Text + Photo together in Landscape format */}
      <article className={styles.whyAnnapurnaCard}>
        <div className={styles.introText}>
          <h2>WHY<br/>ANNAPURNA SEWA?</h2>
          <p>Every child deserves a nutritious meal. Through Annapurna Sewa, we provide wholesome and balanced food to children living in jhuggi jhopdi (slums) and other underserved communities.</p>
          <p>A simple meal brings health, happiness and the strength to study, learn and build a better future.</p>
          <blockquote>
            <span>“</span>
            <p>When a child is well nourished, their mind can learn, their heart can dream and their future can be brighter.</p>
            <cite>- Sadguru Sakshi Shree</cite>
          </blockquote>
        </div>
        <div
          className={styles.introPhoto}
          style={{
            backgroundImage: "url('/images/initiatives/annapurna-sewa-serving.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center 25%",
          }}
          role="img"
          aria-label="Children enjoying nourishing meals together"
        />
      </article>

      {/* Card 2: Donation Form in the same section line */}
      <div className={styles.contribution}>
        <DonationForm
          id="make-contribution"
          title="Make a Contribution"
          subtitle="Help us serve nutritious meals to underprivileged children."
          sewa="annapurna"
          trustMessage="Support a Child's Future"
        />
      </div>
    </section>

    {/* ══════════════════════════════════════════════════════
        GLIMPSES OF ANNAPURNA SEWA, Clickable Photo Gallery
    ══════════════════════════════════════════════════════ */}
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#FFFDF8] border-y border-[#EBDCC5]" id="seva-gallery">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-2">
          <p className="text-xs font-bold tracking-[0.22em] text-[#B07640] uppercase">
            MOMENTS OF COMPASSION
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#741E23] tracking-wide uppercase">
            SHARING WARM MEALS, SPREADING SMILES
          </h2>
          <p className="mx-auto text-center text-xs sm:text-sm md:text-[15px] text-[#66554E] font-serif leading-relaxed">
            Glimpses from our Annapurna Sewa drives, serving freshly cooked, nutritious meals to school children and communities with love and dignity.
          </p>
        </div>

        {/* Mobile: Single-Line Auto-Advancing Carousel */}
        <div
          className="md:hidden"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff = touchStartX.current - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 40) {
              setMobileSlide((prev) =>
                diff > 0 ? (prev + 1) % sewaGallery.length : (prev - 1 + sewaGallery.length) % sewaGallery.length
              );
            }
            touchStartX.current = null;
          }}
        >
          <div className="overflow-hidden rounded-2xl border border-[#EBDCC5] bg-[#2E060E] shadow-[0_6px_20px_rgba(110,42,20,0.1)]">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${mobileSlide * 100}%)` }}
            >
              {sewaGallery.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View photo: ${item.alt}`}
                  className="relative w-full shrink-0 aspect-[4/3] overflow-hidden cursor-pointer focus:outline-none"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center" }}
                    className="block"
                  />
                  <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 text-white text-[11px] font-medium px-2.5 py-1">
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-4">
            {sewaGallery.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setMobileSlide(idx)}
                aria-label={`Show slide ${idx + 1}`}
                style={{
                  width: mobileSlide === idx ? "10px" : "8px",
                  height: mobileSlide === idx ? "10px" : "8px",
                  minWidth: 0,
                  minHeight: 0,
                  padding: 0,
                  border: "none",
                }}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  mobileSlide === idx ? "bg-[#741E23]" : "bg-[#D8C3A5]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: Balanced 3x2 Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-5">
          {sewaGallery.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveImageIndex(idx)}
              aria-label={`View photo: ${item.alt}`}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#EBDCC5] bg-[#2E060E] shadow-[0_4px_16px_rgba(110,42,20,0.08)] hover:shadow-[0_10px_28px_rgba(110,42,20,0.18)] transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D47024]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center" }}
                className="transition-transform duration-500 group-hover:scale-105 block"
              />
              <span className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-end justify-end p-2.5">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1 rounded-full bg-black/70 text-white text-[11px] font-medium px-2.5 py-1">
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>

    {/* ══════════════════════════════════════════════════════
        WHAT YOUR SUPPORT PROVIDES, Exact 1:1 Replicate of User's Image 2
    ══════════════════════════════════════════════════════ */}
    <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#FFF9EE]" id="what-we-provide">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#741E23] tracking-wide uppercase">
            WHAT YOUR SUPPORT PROVIDES
          </h2>
          <p className="mx-auto text-center text-xs sm:text-sm md:text-[15px] text-[#66554E] font-serif leading-relaxed">
            Your contribution helps us provide daily nutritious meals to children in jhuggi jhopdi and underserved communities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {support.map(({ icon: Icon, titleEn, body, img }) => (
            <article
              key={titleEn}
              className="bg-white rounded-2xl overflow-hidden border border-[#EBDCC5] shadow-[0_4px_16px_rgba(110,42,20,0.06)] hover:shadow-[0_8px_24px_rgba(110,42,20,0.12)] transition-all duration-300 flex flex-col group"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#FFF5E6] relative">
                <img
                  src={img}
                  alt={titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col items-center text-center flex-1">
                <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#D47024] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <Icon size={20} strokeWidth={2.2} className="text-white" />
                </span>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <h3 className="font-serif font-bold text-sm sm:text-[15px] text-[#741E23] leading-snug">
                    {titleEn}
                  </h3>
                  <p className="text-xs sm:text-[12.5px] text-[#5A4842] leading-relaxed font-sans font-normal">
                    {body}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className={styles.impact} id="our-impact">
      <div className={styles.sectionHeading}>
        <h2>OUR IMPACT SO FAR</h2>
        <p>With your support, we are bringing nutrition, smiles and hope to thousands of children.</p>
      </div>
      <div className={styles.stats}>
        {stats.map(({ icon: Icon, target, number, label }) => (
          <div className={styles.stat} key={label}>
            <Icon size={37} />
            <strong>
              <AnimatedCountUp target={target} fallback={number} />
            </strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
    <section className={styles.stories} id="stories">
      <div className={styles.sectionHeading}>
        <h2>STORIES OF HOPE</h2>
        <p>Real children. Real smiles. Real change.</p>
      </div>
      <div className={styles.storyGrid}>
        {stories.map(({ quote, by, img }, index) => (
          <blockquote className={styles.story} key={index}>
            <div
              className={styles.storyPhoto}
              style={{
                backgroundImage: `url('${img}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              role="img"
              aria-label={`Smiling child - ${by}`}
            />
            <div>
              <span className={styles.quoteMark}>“</span>
              <p>“{quote}”</p>
              <cite>- {by}</cite>
            </div>
          </blockquote>
        ))}
      </div>
    </section>
    <section className={styles.help} id="how-to-help"><div className={styles.sectionHeading}><h2>HOW YOU CAN HELP</h2><p>There are many ways to be a part of Annapurna Sewa.</p></div><div className={styles.helpGrid}>{help.map(({icon: Icon, title, body, href}) => <a className={styles.helpCard} href={href} key={title}><Icon size={34}/><h3>{title}</h3><p>{body}</p></a>)}</div></section>
    <section className={styles.finalCta} style={{ backgroundImage: "linear-gradient(180deg, rgba(43,8,10,0.72), rgba(54,11,16,0.82) 55%, rgba(43,8,10,0.88)), url('/images/initiatives/annapurna-final-cta.jpg')", backgroundSize: "cover", backgroundPosition: "center 35%" }}><div className={styles.finalText}><h2>LET’S FILL PLATES. LET’S FILL FUTURES.</h2><p>Your support to Annapurna Sewa can bring nutrition, hope and opportunities to thousands of children living in jhuggi jhopdi communities.</p><button className={styles.goldButton} onClick={goToDonation}>DONATE NOW <ArrowRight size={18}/></button></div></section>

    {/* Safe Image Lightbox Modal */}
    {activeImageIndex !== null && (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={sewaGallery[activeImageIndex].alt}
        onClick={() => setActiveImageIndex(null)}
        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      >
        <button
          type="button"
          onClick={() => setActiveImageIndex(null)}
          aria-label="Close image viewer"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setActiveImageIndex((activeImageIndex - 1 + sewaGallery.length) % sewaGallery.length);
          }}
          aria-label="Previous photo"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-5xl w-full flex flex-col items-center gap-3"
        >
          <img
            src={sewaGallery[activeImageIndex].src}
            alt={sewaGallery[activeImageIndex].alt}
            style={{ width: "auto", height: "auto", maxHeight: "80vh", maxWidth: "100%" }}
            className="rounded-xl shadow-2xl object-contain block"
          />
          <p className="text-xs sm:text-sm text-white/90 text-center px-4">
            {sewaGallery[activeImageIndex].alt} ({activeImageIndex + 1} / {sewaGallery.length})
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setActiveImageIndex((activeImageIndex + 1) % sewaGallery.length);
          }}
          aria-label="Next photo"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    )}
  </div>;
}
