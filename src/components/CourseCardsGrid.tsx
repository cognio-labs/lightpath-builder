import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const COURSES_DATA = [
  {
    slug: "design-your-destiny-course",
    title: "Design Your Destiny",
    category: "Mastery Course",
    tagline: "Manifest your dreams & unlock your full potential",
    desc: "Embark on a profound journey of self-discovery and empowerment with 'Design Your Destiny'. This transformative course empowers you to manifest your dreams, unlock your full potential, and create a life of success, fulfilment, and lasting happiness through powerful teachings and practical strategies.",
    price: 1099,
    originalPrice: 5100,
    image: "/images/courses/design-your-destiny.jpg",
    objectPosition: "center 25%",
    features: ["Manifest Dreams", "Emotional Balance", "Unlock Potential", "Daily Habits"],
  },
  {
    slug: "science-of-joyful-living-course",
    title: "Science of Joyful Living",
    category: "Life Transformation",
    tagline: "Discover tools for joy, purpose, and well-being",
    desc: "Experience the transformative impact of the 'Science of Joyful Living course'. Discover tools for joy, purpose, and well-being, empowering you to live a fulfilling, balanced, and deeply meaningful life.",
    price: 1099,
    originalPrice: 5100,
    image: "/images/courses/science-of-joyful-living.jpg",
    objectPosition: "center 25%",
    features: ["Emotion Regulation", "Positive Mindset", "Lasting Happiness", "Self-Discovery"],
  },
] as const;

export function CourseCardsGrid() {
  return (
    <div className="grid lg:grid-cols-2 gap-8 xl:gap-10 items-stretch">
      {COURSES_DATA.map((c) => (
        <div
          key={c.slug}
          className="group rounded-3xl bg-[#FFFDF9] border-2 border-[#E8C969]/40 hover:border-[#D4AF37] shadow-[0_10px_30px_rgba(82,22,35,0.06)] hover:shadow-[0_20px_45px_rgba(212,175,55,0.18)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col md:flex-row items-stretch h-full min-h-[320px]"
        >
          {/* Left Column: Portrait-style image wrapper filling 100% height */}
          <div className="relative shrink-0 w-full aspect-[3/4] sm:aspect-[4/4.5] md:aspect-auto md:w-[38%] md:min-w-[170px] self-stretch overflow-hidden">
            <img
              src={c.image}
              alt={c.title}
              style={{ objectPosition: c.objectPosition }}
              className="absolute inset-0 h-full w-full object-cover md:object-cover transition-transform duration-700 group-hover:scale-105"
              loading="eager"
            />
          </div>

          {/* Right Column: Course Details */}
          <div className="flex-1 min-w-0 p-6 sm:p-7 flex flex-col justify-between self-stretch">
            <div>
              {/* Category Label */}
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#B8860B] block mb-1">
                {c.category}
              </span>

              {/* Course Title */}
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#521623] group-hover:text-[#B8860B] transition-colors leading-snug mb-1">
                {c.title}
              </h3>

              {/* Tagline */}
              <p className="text-xs sm:text-sm font-semibold italic text-[#B8860B] mb-2.5">
                {c.tagline}
              </p>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed line-clamp-3 mb-4">
                {c.desc}
              </p>

              {/* Feature Tags with wrapping */}
              <div className="flex flex-wrap gap-2 mb-5">
                {c.features.map((feat, fi) => (
                  <span
                    key={fi}
                    className="inline-block px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#FFF8E7] text-[#8B6914] border border-[#E8C969]/60 shadow-2xs whitespace-normal"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Pricing & CTA Row */}
            <div className="pt-3.5 border-t border-amber-100/90 flex flex-col gap-3">
              {/* Price Section */}
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#521623] leading-none whitespace-nowrap">
                  ₹{c.price.toLocaleString("en-IN")}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/${c.slug}` as string}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-amber-200 text-[#521623] hover:bg-amber-50 font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap"
                >
                  Details
                </Link>
                <Link
                  href={`/${c.slug}` as string}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D7A316] to-[#C48F0A] hover:from-[#C48F0A] hover:to-[#B8860B] text-[#521623] font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all active:scale-95 whitespace-nowrap"
                >
                  Review course details <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
