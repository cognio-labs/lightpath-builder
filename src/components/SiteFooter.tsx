"use client";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { Facebook, Youtube, Instagram, Linkedin, Twitter } from "@/components/SocialIcons";
import { RAZORPAY_DONATION_LINK } from "@/lib/payment-links";
import { LOGO_URL, SOCIALS, COURSES } from "@/data/content";

export function SiteFooter() {
  return (
    <footer style={{ background: "#521623" }} className="text-white mt-0">
      {/* Main grid */}
      <div className="max-w-[1536px] w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-7 sm:py-8 lg:py-9 grid gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-4">

        {/* Column 1: Brand + Socials */}
        <div>
          <Link href="/" className="inline-block mb-3 transition-opacity hover:opacity-90">
            <Image
              src={LOGO_URL}
              alt="Science Divine Foundation"
              width={210}
              height={96}
              sizes="(max-width: 640px) 126px, 147px"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-3.5">
            Conceptualized by the enlightened master and divine messenger Sakshi Shree,
            The Science Divine Movement takes the message of love, awareness, and meditation to the world.
          </p>
          <div className="flex gap-2 flex-wrap">
            <SocialIcon href={SOCIALS.facebook} icon={Facebook} label="Facebook" bg="#1877F2" />
            <SocialIcon href={SOCIALS.youtube} icon={Youtube} label="YouTube" bg="#FF0000" />
            <SocialIcon href={SOCIALS.instagram} icon={Instagram} label="Instagram" bg="linear-gradient(45deg, #F09433 0%, #E6683C 25%, #DC2743 50%, #CC2366 75%, #BC1888 100%)" />
            <SocialIcon href={SOCIALS.linkedin} icon={Linkedin} label="LinkedIn" bg="#0A66C2" />
            <SocialIcon href="https://twitter.com/gurusakshishree" icon={Twitter} label="Twitter" bg="#000000" />
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h2 className="font-display font-semibold text-white mb-2 text-base">Quick Links</h2>
          <ul className="text-xs sm:text-sm text-white/85">
            {[
              { to: "/about-movement", label: "About Us" },
              { to: "/about-sakshi-shree", label: "About Sakshi Shree" },
              { to: "/contact", label: "Contact" },
              { to: "/har-ghar-shiksha", label: "Har Ghar Shiksha" },
              { to: "/podcast", label: "Podcast" },
              { to: "/events", label: "Events" },
              { to: "/courses", label: "Courses" },
              { to: "/blog", label: "Blog & Articles" },
              { to: "/subscribe-to-our-newsletter", label: "Newsletter" },
              { to: RAZORPAY_DONATION_LINK, label: "Donate" },
              { to: "/book-session", label: "Book Personal Session" },
              { to: "/shop", label: "Shop" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  href={l.to}
                  className="inline-flex min-h-11 items-center hover:text-amber-300 transition-colors"
                  {...(l.to.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Courses */}
        <div>
          <h2 className="font-display font-semibold text-white mb-2 text-base">Courses</h2>
          <ul className="text-xs sm:text-sm text-white/85">
            {COURSES.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}` as string} className="inline-flex min-h-11 items-center hover:text-amber-300 transition-colors">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="font-display font-semibold text-white mt-4 mb-2 text-base">Solutions</h2>
          <ul className="text-xs sm:text-sm text-white/85">
            {[
              { to: "/stress", label: "Stress" },
              { to: "/anxiety", label: "Anxiety" },
              { to: "/depression", label: "Depression" },
              { to: "/meditation", label: "Meditation" },
              { to: "/yoga", label: "Yoga" },
            ].map((l) => (
              <li key={l.to}>
                <Link href={l.to} className="inline-flex min-h-11 items-center hover:text-amber-300 transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h2 className="font-display font-semibold text-white mb-3 text-base">Contact</h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-white/85">
            <li>
              <p className="text-white/90 font-semibold text-xs uppercase tracking-wider mb-0.5">Siddha Sudarshan Sakshi Dham</p>
              <div className="flex gap-2">
                <MapPin size={14} className="shrink-0 mt-0.5 text-amber-400" />
                <span>8, Avantika Road, Chiranjiv Vihar, Shastri Nagar, Ghaziabad, UP 201002</span>
              </div>
            </li>
            <li>
              <p className="text-white/90 font-semibold text-xs uppercase tracking-wider mb-0.5">Sakshi Dham International</p>
              <div className="flex gap-2">
                <MapPin size={14} className="shrink-0 mt-0.5 text-amber-400" />
                <span>Omaxe Eternity, Chhatikara Road, Vrindavan, UP 281121</span>
              </div>
            </li>
            <li className="flex gap-2">
              <Phone size={14} className="shrink-0 mt-0.5 text-amber-400" />
              <a href="tel:+919315944774" className="inline-flex min-h-11 items-center hover:text-amber-300 transition-colors">+91 93159 44774</a>
            </li>
            <li className="flex gap-2">
              <Mail size={14} className="shrink-0 mt-0.5 text-amber-400" />
              <a href="mailto:info@sciencedivine.org" className="inline-flex min-h-11 items-center hover:text-amber-300 transition-colors">info@sciencedivine.org</a>
            </li>
          </ul>

          {/* Newsletter mini-form */}
          <div className="mt-4">
            <p className="text-xs text-white/80 uppercase tracking-widest mb-2">Subscribe to newsletter</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 min-w-0 min-h-11 rounded-full bg-white/10 border border-white/30 px-3.5 py-1.5 text-xs sm:text-sm placeholder:text-white/65 focus:outline-none focus:border-amber-300 text-white"
              />
              <button
                type="submit"
                className="btn-gold min-h-11 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold text-black shrink-0 cursor-pointer"
              >
                Go
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="max-w-[1536px] w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/80">
          <p>© 2026 Science Divine Foundation. All Rights Reserved.</p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
            <Link href="/cancellation-policy" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
              Cancellation and Refund Policy
            </Link>
            <Link href="/privacy-policy" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  icon: Icon,
  label,
  bg,
}: {
  href: string;
  icon: React.ComponentType<{ size?: number }>;
  label: string;
  bg: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="w-11 h-11 rounded-full grid place-items-center transition-all duration-300 hover:scale-105 hover:brightness-110 shadow-md"
      style={{ background: bg, color: "#FFFFFF" }}
    >
      <Icon size={15} />
    </a>
  );
}
