"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Heart,
  ArrowRight,
  Eye,
  GraduationCap,
  Users,
  Flower2,
  Home as HomeIcon,
  Briefcase,
  HeartPulse,
  BookOpen,
  Award,
  Phone,
  Mail,
  Globe,
  MapPin,
} from "lucide-react";
import { DonationForm } from "@/components/donation/DonationForm";

/* ─────────────────────────────────────────────
   DATA & CONSTANTS
───────────────────────────────────────────── */
const CHALLENGES = [
  {
    icon: GraduationCap,
    title: "One in four children never sees the inside of a classroom",
  },
  {
    icon: Briefcase,
    title: "7.8 million children are trapped in child labor",
  },
  {
    icon: HomeIcon,
    title: "52 million children live in poverty",
  },
  {
    icon: HeartPulse,
    title: "Without intervention, potential is forever lost",
  },
];

const ACHIEVEMENTS = [
  {
    icon: Flower2,
    number: "300+",
    label: "Meditation workshops conducted",
  },
  {
    icon: Users,
    number: "3+ Lakh",
    label: "People benefited from meditation",
  },
  {
    icon: BookOpen,
    number: "150,000+",
    label: "Teaching hours",
  },
  {
    icon: Award,
    number: "Thousands",
    label: "of children already on the path to transformation",
  },
];

/* ─────────────────────────────────────────────
   LOTUS LOGO ICON (Gold)
───────────────────────────────────────────── */
function LotusLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 6C24 6 18 16 18 25C18 30.5 20.7 35 24 37C27.3 35 30 30.5 30 25C30 16 24 6 24 6Z"
        fill="url(#lotus-gold-1)"
      />
      <path
        d="M23 14C23 14 11 19 8 28C6.5 32.5 8.5 36.5 12 37.5C16.5 38.8 21.5 34.5 23 31C23.6 29.5 23 14 23 14Z"
        fill="url(#lotus-gold-2)"
        opacity="0.95"
      />
      <path
        d="M25 14C25 14 37 19 40 28C41.5 32.5 39.5 36.5 36 37.5C31.5 38.8 26.5 34.5 25 31C24.4 29.5 25 14 25 14Z"
        fill="url(#lotus-gold-2)"
        opacity="0.95"
      />
      <path
        d="M17 25C17 25 5 28 4 35C3.3 39.5 7 42 11 41C16 39.7 19 35 19 32C19 32 17 25 17 25Z"
        fill="url(#lotus-gold-3)"
        opacity="0.85"
      />
      <path
        d="M31 25C31 25 43 28 44 35C44.7 39.5 41 42 37 41C32 39.7 29 35 29 32C29 32 31 25 31 25Z"
        fill="url(#lotus-gold-3)"
        opacity="0.85"
      />
      <defs>
        <linearGradient id="lotus-gold-1" x1="24" y1="6" x2="24" y2="37" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="0.5" stopColor="#EAB308" />
          <stop offset="1" stopColor="#CA8A04" />
        </linearGradient>
        <linearGradient id="lotus-gold-2" x1="8" y1="14" x2="24" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FCD34D" />
          <stop offset="1" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id="lotus-gold-3" x1="4" y1="25" x2="19" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="1" stopColor="#92400E" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ─────────────────────────────────────────────
   PILLAR LOTUS ICON (Exact match to card design)
───────────────────────────────────────────── */
function PillarLotusIcon({ className = "w-8 h-8 text-[#54121E]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Central petal */}
      <path d="M18 7C15 13 14 18 14 22C14 25.5 15.8 28 18 29C20.2 28 22 25.5 22 22C22 18 21 13 18 7Z" />
      {/* Left petal */}
      <path d="M14.5 15.5C11 18 7.5 22 8 26C8.5 28.5 11.5 29 14.5 26" />
      {/* Right petal */}
      <path d="M21.5 15.5C25 18 28.5 22 28 26C27.5 28.5 24.5 29 21.5 26" />
      {/* Left lower petal */}
      <path d="M11 24.5C7.5 25 5 27 5.5 29C6 31 10 30 13.5 28.5" />
      {/* Right lower petal */}
      <path d="M25 24.5C28.5 25 31 27 30.5 29C30 31 26 30 22.5 28.5" />
      {/* Bottom base connecting curves */}
      <path d="M12.5 30.5C15 32 21 32 23.5 30.5" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   MAIN SHIKSHA SEWA PAGE
───────────────────────────────────────────── */
const galleryItems = [
  {
    src: "/images/shiksha-sewa/gallery/gallery-1.webp",
    alt: "Children and volunteers celebrating together at a Science Divine event",
    caption: "Celebrating learning together",
    span: "col-span-2 lg:col-start-2 lg:row-start-1",
    position: "center 40%",
  },
  {
    src: "/images/shiksha-sewa/gallery/gallery-2.webp",
    alt: "Children learning together during a Teach and Learn session",
    caption: "Teach and Learn, together",
    span: "col-span-1 row-span-2 lg:col-start-1 lg:row-start-1",
    position: "center 68%",
  },
  {
    src: "/images/shiksha-sewa/gallery/gallery-3.webp",
    alt: "Schoolchildren with school bags standing together",
    caption: "Every child, every school day",
    span: "col-span-1 lg:col-start-4 lg:row-start-1",
    position: "center 45%",
  },
  {
    src: "/images/shiksha-sewa/gallery/gallery-4.webp",
    alt: "Children holding saplings during a plantation activity",
    caption: "Growing together",
    span: "col-span-1 lg:col-start-4 lg:row-start-2",
    position: "center 40%",
  },
  {
    src: "/images/shiksha-sewa/gallery/gallery-5.webp",
    alt: "Students listening to a speaker during an awareness session",
    caption: "Learning beyond the classroom",
    span: "col-span-2 lg:col-start-2 lg:row-start-2",
    position: "center 35%",
  },
];

export default function ShikshaSewaPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#FFFDF9] text-[#2C1810] font-sans selection:bg-[#E8B86D] selection:text-[#4A0E17]">

      {/* ══════════════════════════════════════════════════════
          2. HERO SECTION, Mobile: Heading then Image; Desktop: Side-by-side
      ══════════════════════════════════════════════════════ */}
      <section
        id="hero"
        className="relative overflow-hidden text-white md:min-h-[500px] md:flex md:items-center"
        style={{
          background: "#5C1421",
        }}
      >
        {/* Desktop only: Right-side blended image */}
        <div
          className="hidden md:block absolute top-0 right-0 h-full w-[54%] lg:w-[58%]"
          style={{ zIndex: 0 }}
        >
          <img
            src="/images/shiksha-sewa/hero-small-steps.webp"
            alt="Small Steps, Big Changes - Shiksha Sewa"
            className="h-full w-full object-cover object-left-top"
            style={{ display: "block", WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 30%)", maskImage: "linear-gradient(to right, transparent 0%, #000 30%)" }}
          />
          {/* Smooth left fade */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #5C1421 0%, rgba(92,20,33,0.92) 12%, rgba(92,20,33,0.75) 24%, rgba(92,20,33,0.5) 38%, rgba(92,20,33,0.25) 52%, rgba(92,20,33,0.08) 68%, transparent 85%)",
            }}
          />
        </div>

        {/* Content Layer: Heading on mobile */}
        <div
          className="relative w-full max-w-none mx-auto px-5 pr-14 sm:pr-8 sm:px-8 md:pl-[clamp(24px,6vw,100px)] py-8 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8"
          style={{ zIndex: 4 }}
        >
          {/* Top on mobile, Left on desktop: Heading & Description */}
          <div className="w-full md:max-w-[50%] lg:max-w-[46%] space-y-3.5 sm:space-y-5 text-left">
            {/* Main Title */}
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.08] tracking-wide text-white uppercase">
              Shiksha <span className="text-[#F5C75A]">Sewa</span>
            </h1>

            {/* Subheading */}
            <p className="text-[11px] sm:text-[13px] font-bold tracking-[0.2em] text-[#E8B86D] uppercase">
              Education for Every Child, A Better India
            </p>

            {/* Paragraph */}
            <p className="text-xs sm:text-sm lg:text-[15px] text-white/90 leading-relaxed font-normal max-w-md">
              Shiksha Sewa is a non-profit organization dedicated to providing education, vocational training and meditation for a brighter, more compassionate and self-reliant society.
            </p>

            {/* Action Buttons */}
            <div className="pt-1.5 sm:pt-2 flex flex-wrap items-center gap-3 sm:gap-3.5">
              <a
                href="#shiksha-contribution"
                className="inline-flex items-center gap-2 sm:gap-2.5 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#EBA528] hover:bg-[#D9941C] text-[#3B0910] font-bold text-xs sm:text-sm shadow-lg shadow-amber-900/40 transition-all duration-200 active:scale-95 hover:scale-105"
              >
                <Heart className="w-4 h-4 fill-current text-red-700" />
                <span>Donate Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm font-semibold text-xs sm:text-sm shadow-md transition-all duration-200 active:scale-95 hover:border-white/40"
              >
                <Heart className="w-4 h-4 text-amber-300" />
                <span>Join Our Volunteer</span>
                <ArrowRight className="w-4 h-4 text-white/80" />
              </Link>
            </div>
          </div>
        </div>

        {/* Below on mobile: FULL-WIDTH edge-to-edge image without left/right space */}
        <div className="w-full md:hidden relative z-10 pt-2 pb-0">
          <img
            src="/images/shiksha-sewa/hero-small-steps.webp"
            alt="Small Steps, Big Changes - Shiksha Sewa"
            className="w-full h-auto object-cover block"
            style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 24%)", maskImage: "linear-gradient(to bottom, transparent 0%, #000 24%)" }}
          />
        </div>

      </section>

      {/* ══════════════════════════════════════════════════════
          3. OUR VISION SECTION
      ══════════════════════════════════════════════════════ */}
      <section id="vision" className="py-10 sm:py-12 bg-[#FFFDF9] relative">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Left Text */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              {/* Vision Badge & Eyebrow */}
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#5E1522] text-amber-200 flex items-center justify-center shadow-md">
                  <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#5E1522] uppercase">
                  OUR VISION
                </span>
              </div>

              {/* Heading */}
              <h2 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-bold text-[#4A0E17] leading-[1.2]">
                A Society Where Every Child Has the Right to Learn
              </h2>

              {/* Description */}
              <p className="text-sm sm:text-lg text-[#554347] leading-relaxed">
                Through this mission, we aim to bring education and meditation to every corner of India, reaching all districts across the nation. In the coming years we will transform the lives of countless children trapped in the cycle of poverty.
              </p>

              {/* Button */}
              <div className="pt-1 sm:pt-2">
                <button
                  onClick={() => scrollTo("approach")}
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full border-[1.5px] border-[#4A0E17] text-[#4A0E17] font-semibold text-xs sm:text-sm hover:bg-[#4A0E17] hover:text-white transition-all duration-200"
                >
                  <span>Know More About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Image — frameless, clean margins */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <img
                src="/images/shiksha-sewa/vision-daydream.webp"
                alt="Young girl daydreaming in classroom"
                className="w-full max-w-[500px] lg:max-w-[620px] h-auto object-contain"
                style={{ display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          4. OUR APPROACH SECTION
      ══════════════════════════════════════════════════════ */}
      <section id="approach" className="py-10 sm:py-12 bg-[#FAF6F0] relative">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-2.5 sm:space-y-3">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="w-8 sm:w-10 h-[1.5px] bg-[#B07640]" />
              <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#B07640] uppercase">
                OUR APPROACH
              </span>
              <span className="w-8 sm:w-10 h-[1.5px] bg-[#B07640]" />
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-bold text-[#4A0E17] tracking-tight">
              Holistic Development for a Brighter Future
            </h2>
          </div>

          {/* 3 Pillars Cards — Selectable Text + Copyable Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">

            {/* Card 1: EDUCATION */}
            <article className="group rounded-3xl overflow-hidden shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 bg-gradient-to-b from-[#5A111F] to-[#3B0812] text-white border border-[#E8B86D]/25 flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#2E060E]">
                <img
                  src="/images/shiksha-sewa/education-card-photo.jpg"
                  alt="Smiling school children learning together with books in a classroom"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center" }}
                  className="transition-transform duration-500 group-hover:scale-105 block"
                />
              </div>
              <div className="relative z-10 px-6 pt-5 pb-7 flex-1 flex flex-col items-center text-center select-text">
                <div className="w-14 h-14 -mt-12 mb-3 rounded-full bg-[#FFF8EC] text-[#5A111F] flex items-center justify-center shadow-lg border-2 border-[#E8B86D]">
                  <GraduationCap className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-bold tracking-wider text-[#F7DFB0] uppercase">
                  EDUCATION
                </h3>
                <div className="w-16 h-[1.5px] bg-[#E8B86D]/60 my-3" />
                <p className="text-sm text-white/90 leading-relaxed font-normal">
                  Providing access to quality schools, transportation and learning materials for life, especially to those children who live in Jhuggi Jhopadi&apos;s and never see the inside of a classroom.
                </p>
              </div>
            </article>

            {/* Card 2: VOCATION */}
            <article className="group rounded-3xl overflow-hidden shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 bg-gradient-to-b from-[#FDF4E1] to-[#F3DEB8] text-[#3B1D0A] border border-[#D49A42]/35 flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EBD3A7]">
                <img
                  src="/images/shiksha-sewa/boy-computer.jpg"
                  alt="Smiling boy learning computer and vocational skills"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center" }}
                  className="transition-transform duration-500 group-hover:scale-105 block"
                />
              </div>
              <div className="relative z-10 px-6 pt-5 pb-7 flex-1 flex flex-col items-center text-center select-text">
                <div className="w-14 h-14 -mt-12 mb-3 rounded-full bg-[#FFFDF8] text-[#6B3410] flex items-center justify-center shadow-lg border-2 border-[#D49A42]">
                  <Users className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-bold tracking-wider text-[#4A0E17] uppercase">
                  VOCATION
                </h3>
                <div className="w-16 h-[1.5px] bg-[#B07640]/50 my-3" />
                <p className="text-sm text-[#4B3222] leading-relaxed font-normal">
                  Age-appropriate skills development preparing children for self-reliance and dignified livelihoods.
                </p>
              </div>
            </article>

            {/* Card 3: MEDITATION */}
            <article className="group rounded-3xl overflow-hidden shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 bg-gradient-to-b from-[#5A111F] to-[#3B0812] text-white border border-[#E8B86D]/25 flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#2E060E]">
                <img
                  src="/images/shiksha-sewa/meditation-card-photo.jpg"
                  alt="Children practicing peaceful meditation together in morning sunlight"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center" }}
                  className="transition-transform duration-500 group-hover:scale-105 block"
                />
              </div>
              <div className="relative z-10 px-6 pt-5 pb-7 flex-1 flex flex-col items-center text-center select-text">
                <div className="w-14 h-14 -mt-12 mb-3 rounded-full bg-[#FFF8EC] text-[#5A111F] flex items-center justify-center shadow-lg border-2 border-[#E8B86D]">
                  <Flower2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-bold tracking-wider text-[#F7DFB0] uppercase">
                  MEDITATION
                </h3>
                <div className="w-16 h-[1.5px] bg-[#E8B86D]/60 my-3" />
                <p className="text-sm text-white/90 leading-relaxed font-normal">
                  Mind power techniques that develop focus, emotional resilience, and inner strength.
                </p>
              </div>
            </article>

          </div>

          {/* Centered Donate Now Button Below Cards */}
          <div className="flex justify-center mt-10 sm:mt-12">
            <a
              href="#donate"
              className="inline-flex items-center justify-center gap-2.5 px-8 sm:px-11 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#52121E] via-[#6E1828] to-[#52121E] text-[#FFF8E8] font-bold text-sm sm:text-base tracking-wide uppercase shadow-[0_10px_25px_rgba(82,18,30,0.32)] hover:shadow-[0_14px_34px_rgba(82,18,30,0.45)] hover:scale-105 active:scale-95 border border-amber-400/40 transition-all duration-300 group cursor-pointer"
            >
              <Heart className="w-5 h-5 text-amber-300 fill-amber-300 group-hover:scale-110 transition-transform" />
              <span>Donate Now</span>
              <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════
          5. THE CHALLENGE SECTION
      ══════════════════════════════════════════════════════ */}
      <section className="py-10 sm:py-12 bg-[#FFFDF9] relative">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            {/* Column 1: The Challenge List (Left) */}
            <div className="lg:col-span-4 space-y-5 sm:space-y-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#5E1522] tracking-tight mb-6 sm:mb-8 uppercase text-center sm:text-left">
                THE CHALLENGE
              </h2>

              <div className="space-y-4 sm:space-y-6">
                {CHALLENGES.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <div key={idx} className="flex items-center gap-3.5 sm:gap-4 group">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#5E1522] text-amber-200 flex-shrink-0 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                        <IconComp className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <p className="text-xs sm:text-base font-medium text-[#3E2B2E] leading-snug">
                        {item.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Center Image */}
            <div className="lg:col-span-4 flex justify-center my-2 lg:my-0">
              <div className="relative w-full max-w-[320px] sm:max-w-[380px] rounded-2xl overflow-hidden shadow-xl transition-transform hover:scale-[1.01] duration-300">
                <img
                  src="/images/shiksha-sewa/challenge-children.webp"
                  alt="Children in need of education"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Column 3: Sakshi Shree's Pledge (Right) */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl p-6 sm:p-10 bg-gradient-to-b from-[#FFF9F0] to-[#FBF0DE] border border-amber-300/50 shadow-xl relative text-center">
                <h3 className="font-serif text-lg sm:text-2xl font-bold text-[#4A0E17] mb-4 sm:mb-6">
                  Sakshi Shree’s Pledge
                </h3>

                {/* Decorative Quotes */}
                <div className="text-[#D4AF37] font-serif text-4xl sm:text-5xl leading-none -mb-2 sm:-mb-3">
                  “
                </div>

                <p className="font-serif italic text-sm sm:text-lg text-[#472E32] leading-relaxed px-1 sm:px-2">
                  Through the twin powers of education and meditation, we pledge to create a new generation of smiling conscious humans.
                </p>

                <div className="text-[#D4AF37] font-serif text-4xl sm:text-5xl leading-none mt-1 sm:mt-2">
                  ”
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          6. OUR ACHIEVEMENTS SECTION
      ══════════════════════════════════════════════════════ */}
      <section id="achievements" className="py-10 sm:py-12 bg-[#FAF6F0] relative">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-14">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="w-8 sm:w-10 h-[1.5px] bg-[#B07640]" />
              <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#B07640] uppercase">
                OUR ACHIEVEMENTS
              </span>
              <span className="w-8 sm:w-10 h-[1.5px] bg-[#B07640]" />
            </div>
          </div>

          {/* 4 Clean Stats Cards — 2x2 grid on mobile for compactness, 4 cols on desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {ACHIEVEMENTS.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <div
                  key={idx}
                  className="rounded-xl bg-white p-4 sm:p-7 text-center border border-amber-200/70 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-amber-50 text-[#C06A3E] flex items-center justify-center mb-2.5 sm:mb-4">
                    <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="font-serif text-2xl sm:text-4xl font-extrabold text-[#4A0E17] mb-1 sm:mb-2 tracking-tight">
                    {stat.number}
                  </div>
                  <p className="text-[11px] sm:text-sm text-[#6C565A] font-medium leading-snug">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          7. JOIN OUR MOVEMENT / DONATION SECTION
      ══════════════════════════════════════════════════════ */}
      <section id="donate" className="py-6 sm:py-8 bg-[#FAF6F0] relative">
        <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8">
          {/* Main Deep Maroon Banner Card */}
          <div className="rounded-[28px] bg-[#4E0E18] text-white shadow-2xl relative overflow-hidden border border-amber-900/30 p-3.5 sm:p-5">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-4 lg:gap-5 relative z-10">

              {/* Left Column: New HTML/CSS Impact Card (Copyable Text + Downloadable Boy Photo) */}
              <div className="lg:col-span-7 flex flex-col justify-between rounded-[22px] overflow-hidden bg-gradient-to-br from-[#FFF9EE] via-[#FBF0DA] to-[#F4DDB6] text-[#2C1810] border border-[#E5B85B]/80 shadow-xl">
                {/* Top: Schoolboy Photo + Heading & Subtitle */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 sm:p-5 pb-3">
                  <div className="sm:col-span-5">
                    <img
                      src="/images/shiksha-sewa/donation-schoolboy.png"
                      alt="Smiling schoolboy ready for a brighter future"
                      className="w-full h-[185px] sm:h-[210px] object-cover object-top rounded-2xl shadow-md border border-[#E5B85B]/50"
                    />
                  </div>

                  <div className="sm:col-span-7 space-y-2 text-center sm:text-left">
                    <h2 className="font-serif tracking-tight">
                      <span className="block text-lg sm:text-xl font-bold text-[#2C1810] leading-snug">
                        Together for a
                      </span>
                      <span className="block text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#7B1120] leading-[1.06] mt-0.5">
                        Brighter Future
                      </span>
                    </h2>

                    {/* Decorative Maroon Brush Stroke */}
                    <svg
                      viewBox="0 0 220 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-36 sm:w-44 h-2.5 mx-auto sm:mx-0 text-[#7B1120]"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 10C58 2 145 2 217 8"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </svg>

                    <p className="text-xs sm:text-sm text-[#3D2520] font-medium leading-relaxed max-w-sm mx-auto sm:mx-0">
                      Let&apos;s empower children with education, skills and hope.
                    </p>
                  </div>
                </div>

                {/* Middle: 4 Feature Highlights in Maroon Gold-Bordered Card */}
                <div className="px-4 sm:px-5">
                  <div className="rounded-2xl bg-gradient-to-br from-[#7B1120] to-[#580B16] border-[1.5px] border-[#E8B86D] p-3 sm:p-4 shadow-lg text-white">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-[#FDF3DC] text-[#6B101D] flex items-center justify-center shrink-0 shadow-sm">
                          <BookOpen className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="font-serif text-xs sm:text-sm font-semibold leading-snug">
                          Quality Education
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-[#FDF3DC] text-[#6B101D] flex items-center justify-center shrink-0 shadow-sm">
                          <Users className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="font-serif text-xs sm:text-sm font-semibold leading-snug">
                          Life Skills Development
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-[#FDF3DC] text-[#6B101D] flex items-center justify-center shrink-0 shadow-sm">
                          <GraduationCap className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="font-serif text-xs sm:text-sm font-semibold leading-snug">
                          Better Opportunities
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-[#FDF3DC] text-[#6B101D] flex items-center justify-center shrink-0 shadow-sm">
                          <Heart className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="font-serif text-xs sm:text-sm font-semibold leading-snug">
                          Brighter Futures
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom: Warm Cream/Gold Wave Accent */}
                <div className="mt-3 px-4 sm:px-5 py-2.5 bg-gradient-to-r from-[#F9E7C4]/70 via-[#FBEFD8] to-[#F3D7A5] border-t border-[#E5B85B]/40 flex items-center justify-center sm:justify-end gap-2">
                  <p className="font-serif italic font-bold text-base sm:text-lg text-[#7B1120] tracking-tight">
                    Small Support, Big Change
                  </p>
                  <Heart className="w-4 h-4 text-[#7B1120] fill-[#7B1120]/15 shrink-0" aria-hidden="true" />
                </div>
              </div>

              {/* Right Column: White/Cream Donation Form Card */}
              <div className="lg:col-span-5 flex items-stretch">
                <DonationForm
                  id="shiksha-contribution"
                  title="Make a Contribution"
                  subtitle="Help give children access to quality education, life skills and a brighter future."
                  sewa="shiksha"
                  trustMessage="Support a Child's Future"
                />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          GALLERY: Glimpses of Shiksha Sewa
      ══════════════════════════════════════════════════════ */}
      <section
        id="shiksha-gallery"
        aria-labelledby="shiksha-gallery-title"
        className="relative bg-gradient-to-b from-[#FFFDF8] via-[#FFF7E8] to-[#FFFDF8] py-12 sm:py-16"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.25em] text-[#A76C12] uppercase">
              Moments That Matter
            </p>
            <h2
              id="shiksha-gallery-title"
              className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#521623] uppercase tracking-wide"
            >
              Glimpses of <span className="text-[#C9861A]">Shiksha Sewa</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6E5B57] leading-relaxed">
              Smiling faces, curious minds and the everyday joy of learning, made possible by people like you.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[150px] sm:auto-rows-[200px] lg:auto-rows-[230px] gap-3 sm:gap-4">
            {galleryItems.map((item, i) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`Open photo: ${item.caption}`}
                className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-amber-200/80 bg-[#F5E9D3] shadow-md hover:shadow-xl transition-shadow cursor-zoom-in focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 ${item.span}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: item.position }}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3D0A12]/90 via-[#3D0A12]/50 to-transparent px-3 sm:px-4 pt-10 pb-3 text-left">
                  <p className="font-serif text-xs sm:text-sm lg:text-base font-bold text-white leading-snug">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {lightbox !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 sm:p-8"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              aria-label="Close photo"
              onClick={() => setLightbox(null)}
              className="absolute top-3 right-3 sm:top-5 sm:right-5 h-10 w-10 rounded-full bg-white/15 hover:bg-white/30 text-white text-2xl leading-none flex items-center justify-center cursor-pointer"
            >
              &times;
            </button>
            <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <img
                src={galleryItems[lightbox].src}
                alt={galleryItems[lightbox].alt}
                className="max-h-[80vh] w-auto max-w-full rounded-xl mx-auto"
              />
              <figcaption className="mt-3 text-center font-serif text-sm sm:text-base text-white/90">
                {galleryItems[lightbox].caption}
              </figcaption>
            </figure>
          </div>
        )}
      </section>

    </div>
  );
}
