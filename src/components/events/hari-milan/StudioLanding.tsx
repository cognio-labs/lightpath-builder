// The Google AI Studio design for Holi Milan Samaroh 2027. The studio page's own
// header and footer are left out: the site's SiteNav and SiteFooter wrap it instead.
import localFont from "next/font/local";
import Image from "next/image";
import { ArrowDownRight, Phone } from "lucide-react";
import { PHONES } from "@/components/events/ContactLocation";
import { cormorantGaramond } from "@/app/fonts";
import { ABOUT_IMAGE, EVENT, HERO_IMAGE, HIGHLIGHTS, REASONS } from "./content";
import { Countdown } from "./Countdown";
import { Gallery } from "./Gallery";
import { Lotus } from "./Lotus";
import { Registration } from "./Registration";

const dmSans = localFont({ src: "../../../assets/fonts/DMSans-Variable.woff2", weight: "400 700", display: "swap", variable: "--font-dmsans" });
const devanagari = localFont({ src: "../../../assets/fonts/NotoSerifDevanagari-Variable.woff2", weight: "400 700", display: "swap", variable: "--font-deva" });

// Point the site's display/body font variables at the studio fonts, for this page only.
const fontOverrides = { "--font-playfair": "var(--font-cormorant)", "--font-inter": "var(--font-dmsans)" } as React.CSSProperties;

// "Print Entry Pass" prints the pass alone, without the site chrome around it.
const printCss = `@media print {
  body:has(.print-pass) * { visibility: hidden; }
  body:has(.print-pass) .print-pass, body:has(.print-pass) .print-pass * { visibility: visible; }
  body:has(.print-pass) .print-pass { position: absolute; left: 0; top: 0; width: 100%; }
  .print-pass .no-print { display: none !important; }
}`;

const heading = "font-display font-semibold leading-[1.12]";

export function StudioLanding() {
  return (
    <div className={`${cormorantGaramond.variable} ${dmSans.variable} ${devanagari.variable} hms-root font-sans leading-normal bg-[#FAF8F4] text-[#1F1B16]`} style={fontOverrides}>
      <style>{printCss}</style>

      <section className="relative bg-[#1B140E]">
        <div className="relative min-h-[82vh] max-h-[820px] flex items-end overflow-hidden">
          <Image src={HERO_IMAGE} alt="Serene sacred ashram courtyard and lotus pavilion illuminated by morning diyas at sunrise" fill preload sizes="100vw" className="object-cover object-center" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#16100A]/92 via-[#1C140C]/55 to-[#16100A]/30" />
          <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-12 sm:pb-16 lg:pb-20">
            <div className="max-w-3xl">
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-base font-medium tracking-[0.03em] text-[#F2D3A0] mb-4">
                <span className="whitespace-nowrap">{EVENT.guru}</span>
                <span aria-hidden="true" className="text-[#D8B478]">·</span>
                <span className="whitespace-nowrap">{EVENT.foundation}</span>
              </p>
              <h1 className="text-[#FAF8F4]">
                <span lang="hi" className="block [font-family:var(--font-deva),serif] font-semibold leading-[1.18] text-[clamp(2.6rem,6vw,4.5rem)]">
                  होली मिलन <span className="block sm:inline">समारोह</span>
                </span>
                <span className="block font-display font-medium italic lining-nums text-[#F7EAD2] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.15] mt-2">{EVENT.title}</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#ECE4D8] leading-relaxed max-w-2xl">{EVENT.tagline}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm sm:text-base text-[#FAF8F4]/95 font-medium tabular-nums">
                <span>{EVENT.dateLabel}</span>
                <span aria-hidden="true" className="text-[#E5B873]">·</span>
                <span>{EVENT.timeLabel}</span>
                <span aria-hidden="true" className="text-[#E5B873] hidden sm:inline">·</span>
                <span className="text-[#E8DCC8] font-normal">{EVENT.venueName}, Ghaziabad</span>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a href="#register" className="inline-flex items-center justify-center px-7 py-3.5 text-sm sm:text-base font-medium rounded-md bg-[#B86B14] text-white hover:bg-[#9E590D] transition-colors whitespace-nowrap">Register Now</a>
                <a href="#about" className="inline-flex items-center gap-1.5 py-2 text-sm sm:text-base font-medium text-[#FAF8F4] border-b border-[#FAF8F4]/50 hover:border-[#F2D3A0] hover:text-[#F2D3A0] transition-colors whitespace-nowrap">
                  Explore Event <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#F2EDE3] border-b border-[#DDD2BE]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <div>
                <p className="text-xs text-[#6B6256] mb-0.5">Date</p>
                <p className="text-base font-semibold text-[#1F1B16] tabular-nums">{EVENT.dateLabel}</p>
              </div>
              <div className="hidden sm:block h-7 w-px bg-[#D8CCB6]" aria-hidden="true" />
              <div>
                <p className="text-xs text-[#6B6256] mb-0.5">Timing</p>
                <p className="text-base font-semibold text-[#1F1B16] tabular-nums">{EVENT.timeLabel}</p>
              </div>
            </div>
            <div className="md:col-span-7 md:flex md:justify-end">
              <Countdown />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 sm:py-28 bg-[#FAF8F4] scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#8F4F08] mb-3">About the Event</p>
            <h2 className={`${heading} text-[clamp(2rem,3.6vw,3rem)] text-[#1F1B16]`}>Celebrate the Power of Devotion and Divine Togetherness</h2>
            <div className="mt-7 space-y-5 text-base sm:text-[1.0625rem] leading-[1.7] text-[#4A433A] max-w-[60ch]">
              <p>Join us for a spiritually enriching gathering in the divine presence of Sadguru Sakshi Shree. Let’s come together in devotion, spiritual reflection, meditation and satsang.</p>
              <p>Experience the divine blessings and the warmth of spiritual fellowship with family and loved ones.</p>
              <p className="font-medium text-[#1F1B16]">Together, let’s move towards a more peaceful and positive life.</p>
            </div>
            <div className="mt-9 pt-7 border-t border-[#E4DAC8] flex items-center gap-4">
              <Lotus className="w-9 h-7 text-[#B86B14] shrink-0" />
              <p className="text-sm text-[#5A5247]">Open to families, seekers, and devotees wishing to welcome inner serenity.</p>
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] overflow-hidden rounded-lg bg-[#EAE2D3]">
              <Image src={ABOUT_IMAGE} alt="Devotees receiving Gurudev’s blessings at a past gathering" fill sizes="(max-width: 1024px) 100vw, 580px" className="object-cover object-center" />
            </div>
            <p className="mt-3 text-xs sm:text-sm text-[#6B6256]">Devotees receiving Gurudev’s blessings at a past gathering</p>
          </div>
        </div>
      </section>

      <section id="highlights" className="py-20 sm:py-28 bg-[#F2EDE3] border-y border-[#E2D7C5] scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-[#8F4F08] mb-3">Event Highlights</p>
            <h2 className={`${heading} text-[clamp(2rem,3.6vw,3rem)] text-[#1F1B16]`}>Experience a Beautiful Gathering of Spirituality &amp; Togetherness</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
            {HIGHLIGHTS.map((h) => (
              <article key={h.index} className={`group flex flex-col bg-[#FAF8F4] rounded-lg overflow-hidden border border-[#E2D7C5] ${h.featured ? "md:col-span-7" : "md:col-span-5"}`}>
                <div className="relative h-[260px] sm:h-[300px] lg:h-[320px] w-full overflow-hidden bg-[#E5DBCA]">
                  <Image src={h.image} alt={h.alt} fill sizes="(max-width: 768px) 100vw, 680px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                </div>
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <span className="text-xs font-medium text-[#8F4F08] tabular-nums mb-2">{h.index}</span>
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold leading-tight text-[#1F1B16]">{h.title}</h3>
                  <p className="mt-3 text-[0.975rem] leading-relaxed text-[#524A40] max-w-[46ch]">{h.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#8F4F08] mb-3">Why Join Us?</p>
            <h2 className={`${heading} text-[clamp(2rem,3.4vw,2.75rem)] text-[#1F1B16]`}>Welcome New Beginnings</h2>
            <p className="mt-5 font-display italic text-2xl text-[#6A4A27] leading-snug">Let the beauty of devotion inspire your life!</p>
            <a href="#register" className="mt-8 inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-md border border-[#1F1B16] text-[#1F1B16] hover:bg-[#1F1B16] hover:text-[#FAF8F4] transition-colors whitespace-nowrap">Reserve Your Presence</a>
          </div>
          <ol className="lg:col-span-7 divide-y divide-[#E2D7C5] border-y border-[#E2D7C5]">
            {REASONS.map((reason, i) => (
              <li key={reason} className="py-5 sm:py-6 flex items-baseline gap-6 text-[#1F1B16]">
                <span className="font-display text-xl font-semibold text-[#B86B14] tabular-nums shrink-0 w-7">{String(i + 1).padStart(2, "0")}.</span>
                <span className="text-base sm:text-lg leading-relaxed text-[#2F2922]">{reason}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Registration />
      <Gallery />

      <section id="contact" className="py-20 sm:py-28 bg-[#4A1C19] text-[#FAF8F4]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <Lotus className="w-12 h-9 text-[#E5B873] mx-auto mb-6" />
          <p className="text-sm sm:text-base text-[#EED9B5] font-medium mb-1.5">With the Divine Blessings of</p>
          <p className="font-display text-2xl sm:text-3xl font-medium italic text-[#FAF8F4]">{EVENT.guru}</p>
          <div aria-hidden="true" className="w-16 h-px bg-[#C79B59]/60 mx-auto my-8" />
          <h2 className={`${heading} text-[clamp(2.1rem,4vw,3.25rem)] !text-[#FAF8F4]`}>Come Together in Divine Grace</h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#EFE6D8] max-w-2xl mx-auto">Let this Holi Milan Samaroh be an opportunity to embrace positivity, discover inner peace and experience the beauty of spiritual togetherness.</p>
          <p className="mt-6 font-display italic text-xl sm:text-2xl text-[#F2D3A0]">Your Presence Will Make This Celebration More Special!</p>
          <a href="#register" className="mt-10 inline-flex items-center justify-center px-8 py-3.5 text-sm sm:text-base font-medium rounded-md bg-[#FAF8F4] text-[#351210] hover:bg-[#F5EBD9] transition-colors whitespace-nowrap">Register Now</a>
          {/* These numbers lived in the studio page's own footer. */}
          <p className="mt-10 text-sm text-[#CFC2B0]">For Registration &amp; Event Enquiries:</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {PHONES.map((p) => (
              <li key={p}>
                <a href={`tel:+91${p.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 text-[#EFE6D8] hover:text-[#F2D3A0] tabular-nums">
                  <Phone className="w-4 h-4 text-[#D9A75E]" aria-hidden="true" />
                  {p}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
