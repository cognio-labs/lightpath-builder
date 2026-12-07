"use client";
import Link from "next/link";
import { Sparkles, Star, ArrowRight } from "lucide-react";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { CourseCardsGrid, COURSES_DATA } from "@/components/CourseCardsGrid";

const TESTIMONIALS = [
  { id: "QLmL230dApk", name: "Swaparna Testimonial" },
  { id: "EiFMTSo8Yws", name: "Helen Testimonial" },
  { id: "6bkJdkmAt20", name: "Pooja Pagaddinnimath Testimonial" },
  { id: "5KmsxqJXACM", name: "Patty Testimonial" },
];

export default function Page() {
  return (
    <div className="bg-[#FFFDF9] text-[#521623] min-h-screen">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden py-10 sm:py-12 px-4 sm:px-6 bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EE] to-[#FFFDF9] border-b border-[#E8C969]/40">
        {/* Soft Ambient Radial Glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] pointer-events-none rounded-full blur-[130px] opacity-35"
          style={{
            background: "radial-gradient(circle, rgba(212, 175, 55, 0.3) 0%, rgba(255, 244, 207, 0.6) 60%, transparent 80%)",
          }}
        />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4CF] border border-[#D4AF37]/50 shadow-xs">
            <Sparkles size={14} className="text-[#B8860B]" />
            <span className="text-[11px] uppercase font-bold tracking-[0.25em] text-[#521623]">
              Transformative Growth Courses
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#521623] tracking-tight leading-[1.12]">
            Explore Our Courses for{" "}
            <span className="bg-gradient-to-r from-[#D7A316] via-[#B8860B] to-[#D7A316] bg-clip-text text-transparent block sm:inline">
              Personal Growth &amp; Wellness
            </span>
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
            Discover life-changing courses designed to enhance personal growth, promote physical vitality, dissolve stress, and empower you on your journey towards an enlightened and blissful life.
          </p>
        </div>
      </section>

      {/* ── Courses Cards Grid Section ── */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 bg-[#FAF8F5]">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Subtitle */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-[#E8C969]/30">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8860B] block mb-1">
                Curated Transformational Programs
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#521623]">
                Available Courses ({COURSES_DATA.length})
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Course format and access details available on request
            </p>
          </div>

          {/* 2-Column Equal Height Grid */}
          <CourseCardsGrid />
        </div>
      </section>

      {/* ── Testimonials Section ── */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 bg-[#FFFDF9] border-t border-[#E8C969]/30">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8860B] block">
              Graduates Speak
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#521623]">
              10,000+ Lives Transformed
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Real stories from real seekers whose life, mindset, and health shifted after taking a Science Divine course.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="bg-[#FFFDF9] rounded-2xl overflow-hidden border-2 border-[#E8C969]/35 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative pt-[56.25%] bg-slate-900">
                  <YouTubeEmbed id={t.id} title={t.name} className="absolute inset-0" />
                </div>
                <div className="p-4 space-y-1.5">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star key={si} size={13} fill="#D7A316" className="text-[#D7A316]" />
                    ))}
                  </div>
                  <h3 className="font-serif font-bold text-[#521623] text-sm leading-tight">
                    {t.name}
                  </h3>
                  <p className="text-slate-500 text-xs font-medium">
                    Science Divine Seeker
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://sciencedivine.org/latest-testimonials-videos/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D7A316] to-[#C48F0A] hover:from-[#C48F0A] hover:to-[#B8860B] text-[#521623] font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all transform hover:scale-105 active:scale-95"
            >
              Watch All Video Testimonials <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
