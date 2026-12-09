"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Brain,
  Heart,
  Sparkles,
  Briefcase,
  Activity,
  Sun,
  Headphones,
  Flower2,
  Smile,
  Compass,
  Globe,
  BookOpen,
  Utensils,
  GraduationCap,
  Users,
  ArrowRight,
  ShieldAlert,
  Building2,
  Megaphone,
} from "lucide-react";
import { LOGO_URL, SOLUTION_TOPICS } from "@/data/content";

const aboutLinks = [
  { href: "/about-movement", label: "About Science Divine", desc: "Our origin, vision & global mission", image: "/favicon.ico", imageClass: "object-contain p-1" },
  { href: "/about-sakshi-shree", label: "About Sakshi Shree", desc: "Enlightened master & founder", image: "/images/sakshi-shree-hero-portrait.webp", imageClass: "object-cover object-top" },
];

const initiativeLinks = [
  { href: "/gau-sewa", label: "Gau Sewa", desc: "Nourishing fodder, veterinary care & safe shelter", icon: Heart },
  { href: "/swasthya-seva", label: "Swasthya Sewa", desc: "Community health camps & preventive care", icon: Activity },
  { href: "/shiksha-sewa", label: "Shiksha Sewa", desc: "Free schooling for underprivileged children", icon: BookOpen },
  { href: "/annapurna-sewa", label: "Annapurna Sewa", desc: "Free daily nutritious meals for the needy", icon: Utensils },
  { href: "/nirman-sewa", label: "Nirman Sewa", desc: "Spiritual retreat & ashram infrastructure", icon: Building2 },
  { href: "/living-the-gita", label: "Living the Gita", desc: "Present-moment awareness & Gita wisdom", icon: Sparkles },
  { href: "/prachar-prasar-sewa", label: "Prachar-Prasar Sewa", desc: "Digital communication & nationwide outreach", icon: Megaphone },
];

const practiceLinks = [
  { href: "/meditation", label: "Meditation", icon: Headphones, desc: "Guided Sakshi Sadhna & silence" },
  { href: "/yoga", label: "Yoga", icon: Flower2, desc: "Asanas & physical alignment" },
  { href: "/mindfulness", label: "Mindfulness", icon: Sun, desc: "Present-moment awareness in action" },
  { href: "/gratitude", label: "Gratitude", icon: Heart, desc: "Heart opening and appreciation" },
  { href: "/manifestation", label: "Manifestation", icon: Sparkles, desc: "Aligning thoughts with reality" },
  { href: "/positive-thinking", label: "Positive Thinking", icon: Smile, desc: "Rewiring mind patterns for joy" },
  { href: "/finding-purpose", label: "Finding Purpose", icon: Compass, desc: "Discovering your divine path" },
];
// Helper icon mapping for solutions mega menu
const getSolutionIcon = (slug: string) => {
  switch (slug) {
    case "stress":
      return Activity;
    case "anxiety":
      return ShieldAlert;
    case "depression":
      return Sun;
    case "parenting":
      return Users;
    case "addictions":
      return Brain;
    case "overthinking":
      return Brain;
    default:
      return Heart;
  }
};

export function SiteNav() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  // Monitor scroll for compact animated navbar transition & dismiss dropdowns
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
      setActiveDropdown(null);
      setHoveredNav(null);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns on outside click/pointerdown
  useEffect(() => {
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest("header")) {
        setActiveDropdown(null);
        setHoveredNav(null);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  // Close mobile drawer on Escape key or route change
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    setOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const menuTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 30, mass: 0.7 };
  const buttonHover = prefersReducedMotion ? {} : { y: -1 };
  const buttonTap = prefersReducedMotion ? {} : { scale: 0.97 };

  return (
    <header
      onMouseLeave={() => {
        setActiveDropdown(null);
        setHoveredNav(null);
      }}
      className={`sticky top-0 z-[100] w-full transition-colors duration-200 py-3 bg-white ${
        scrolled
          ? "border-b border-amber-200/70 shadow-[0_10px_30px_rgba(82,22,35,0.08)]"
          : "border-b border-amber-100/90 shadow-xs"
      }`}
    >
      <div className="max-w-[1536px] w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center shrink-0 group py-1 mr-3 lg:mr-4 xl:mr-5 2xl:mr-10">
          <Image
            src={LOGO_URL}
            alt="Science Divine Foundation"
            width={210}
            height={96}
            priority
            sizes="(max-width: 640px) 126px, (max-width: 1024px) 147px, 168px"
            className="w-auto h-12 sm:h-13 lg:h-14 object-contain transition-transform duration-200 group-hover:scale-102"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden xl:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-3.5 relative"
          onMouseLeave={() => {
            setHoveredNav(null);
            setActiveDropdown(null);
          }}
        >
          {/* Home Link */}
          <NavItem href="/" label="Home" pathname={pathname} />

          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => {
              setActiveDropdown("about");
              setHoveredNav("about");
            }}
          >
            <motion.button
              whileHover={buttonHover}
              whileTap={buttonTap}
              className={`flex items-center gap-1 px-2.5 2xl:px-3.5 py-2 text-xs 2xl:text-sm font-semibold rounded-full transition-colors cursor-pointer relative z-10 whitespace-nowrap ${
                pathname.startsWith("/about") || activeDropdown === "about"
                  ? "text-[#521623] bg-amber-100/70"
                  : "text-[#521623] hover:text-[#B8860B] hover:bg-amber-100/50"
              }`}
              aria-expanded={activeDropdown === "about"}
            >
              <span>About</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 text-[#8B6914] ${
                  activeDropdown === "about" ? "rotate-180" : ""
                }`}
              />
            </motion.button>

            <AnimatePresence initial={false}>
            {activeDropdown === "about" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={menuTransition}
                  className="absolute top-full left-0 pt-2 z-50 w-72"
                >
                  <div className="bg-[#FFF8E8] rounded-2xl shadow-[0_20px_50px_-10px_rgba(82,22,35,0.18),0_0_20px_rgba(212,175,55,0.12)] border border-amber-300/40 p-2 space-y-1">
                    {aboutLinks.map((item) => {
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-amber-100/70 hover:to-amber-50/40 border border-transparent hover:border-amber-300/50 transition-all duration-200 group transform hover:-translate-y-0.5"
                        >
                          <div className="relative w-9 h-9 rounded-xl bg-white border border-amber-400/40 overflow-hidden shrink-0 shadow-[0_3px_10px_rgba(212,175,55,0.25)] group-hover:border-amber-500/70 transition-all duration-200">
                            <Image src={item.image} alt="" aria-hidden="true" fill sizes="64px" className={`w-full h-full ${item.imageClass}`} />
                          </div>
                          <div>
                            <div className="text-sm font-serif font-bold text-[#521623] group-hover:text-[#B8860B] transition-colors">
                              {item.label}
                            </div>
                            <div className="text-[11px] text-amber-950/70 font-medium leading-snug mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
            )}
            </AnimatePresence>
          </div>

          {/* Solutions Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => {
              setActiveDropdown("solutions");
              setHoveredNav("solutions");
            }}
          >
            <motion.button
              whileHover={buttonHover}
              whileTap={buttonTap}
              className={`flex items-center gap-1 px-2.5 2xl:px-3.5 py-2 text-xs 2xl:text-sm font-semibold rounded-full transition-colors cursor-pointer relative z-10 whitespace-nowrap ${
                pathname.startsWith("/get-solutions-for") || activeDropdown === "solutions"
                  ? "text-[#521623] bg-amber-100/70"
                  : "text-[#521623] hover:text-[#B8860B] hover:bg-amber-100/50"
              }`}
              aria-expanded={activeDropdown === "solutions"}
            >
              <span>Solutions</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 text-[#8B6914] ${
                  activeDropdown === "solutions" ? "rotate-180" : ""
                }`}
              />
            </motion.button>

            <AnimatePresence initial={false}>
            {activeDropdown === "solutions" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={menuTransition}
                  className="absolute top-full -left-20 pt-2 z-50 w-[580px]"
                >
                  <div className="bg-[#FFF8E8] rounded-2xl shadow-[0_24px_60px_-12px_rgba(82,22,35,0.22),0_0_25px_rgba(212,175,55,0.15)] border border-amber-300/40 p-5 space-y-4 relative overflow-hidden">
                    <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-amber-400/15 blur-2xl pointer-events-none" />

                    <div className="flex items-center justify-between border-b border-amber-200/70 pb-3.5 relative z-10">
                      <div>
                        <h4 className="font-serif font-bold text-base text-[#521623] tracking-wide flex items-center gap-2">
                          <Sparkles size={16} className="text-[#B8860B]" />
                          Spiritual &amp; Wellness Solutions
                        </h4>
                        <p className="text-xs text-amber-950/70 font-medium">
                          Tailored guidance for mind, body &amp; life challenges
                        </p>
                      </div>
                      <Link
                        href="/get-solutions-for"
                        onClick={() => setActiveDropdown(null)}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#551628] text-[#FFF8E8] text-xs font-bold shadow-[0_6px_16px_rgba(85,22,40,0.28)] hover:scale-105 hover:brightness-110 active:scale-95 transition-all"
                      >
                        <span>All Solutions</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 relative z-10">
                      {SOLUTION_TOPICS.map((topic) => {
                        const IconComponent = getSolutionIcon(topic.slug);
                        return (
                          <Link
                            key={topic.slug}
                            href={`/${topic.slug}`}
                            onClick={() => setActiveDropdown(null)}
                            className="flex items-center gap-3 p-3 rounded-xl bg-white/60 hover:bg-gradient-to-r hover:from-amber-100/80 hover:to-amber-50/60 border border-amber-200/50 hover:border-amber-300/80 shadow-xs hover:shadow-md transition-all duration-200 group transform hover:-translate-y-0.5"
                          >
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FFF4D0] to-[#FFE395] border border-amber-400/40 text-[#521623] flex items-center justify-center shrink-0 shadow-[0_3px_10px_rgba(212,175,55,0.22)] group-hover:from-[#521623] group-hover:to-[#3B0F19] group-hover:text-[#FFF8E8] group-hover:border-amber-500/50 transition-all duration-200">
                              <IconComponent size={16} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs sm:text-sm font-serif font-bold text-[#521623] group-hover:text-[#B8860B] transition-colors truncate">
                                {topic.title}
                              </div>
                              <div className="text-[11px] text-amber-950/70 font-medium truncate leading-snug mt-0.5">
                                {topic.tagline || "Guided wisdom & practices"}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
            )}
            </AnimatePresence>
          </div>

          {/* Practices Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => {
              setActiveDropdown("practices");
              setHoveredNav("practices");
            }}
          >
            <motion.button
              whileHover={buttonHover}
              whileTap={buttonTap}
              className={`flex items-center gap-1 px-2.5 2xl:px-3.5 py-2 text-xs 2xl:text-sm font-semibold rounded-full transition-colors cursor-pointer relative z-10 whitespace-nowrap ${
                activeDropdown === "practices"
                  ? "text-[#521623] bg-amber-100/70"
                  : "text-[#521623] hover:text-[#B8860B] hover:bg-amber-100/50"
              }`}
              aria-expanded={activeDropdown === "practices"}
            >
              <span>Practices</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 text-[#8B6914] ${
                  activeDropdown === "practices" ? "rotate-180" : ""
                }`}
              />
            </motion.button>

            <AnimatePresence initial={false}>
            {activeDropdown === "practices" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={menuTransition}
                  className="absolute top-full left-0 pt-2 z-50 w-72"
                >
                  <div className="bg-[#FFF8E8] rounded-2xl shadow-[0_20px_50px_-10px_rgba(82,22,35,0.18),0_0_20px_rgba(212,175,55,0.12)] border border-amber-300/40 p-2.5 space-y-1">
                    {practiceLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gradient-to-r hover:from-amber-100/70 hover:to-amber-50/40 border border-transparent hover:border-amber-300/50 transition-all duration-200 group transform hover:-translate-y-0.5"
                        >
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FFF4D0] to-[#FFE395] border border-amber-400/40 text-[#521623] flex items-center justify-center shrink-0 shadow-[0_3px_8px_rgba(212,175,55,0.22)] group-hover:from-[#521623] group-hover:to-[#3B0F19] group-hover:text-[#FFF8E8] transition-all duration-200">
                            <Icon size={15} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs sm:text-sm font-serif font-bold text-[#521623] group-hover:text-[#B8860B] transition-colors">
                              {item.label}
                            </div>
                            <div className="text-[10px] text-amber-950/70 font-medium leading-none mt-0.5 truncate">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
            )}
            </AnimatePresence>
          </div>

          {/* Direct Nav Links */}
          <NavItem href="/courses" label="Courses" pathname={pathname} />
          <NavItem href="/events" label="Events" pathname={pathname} />
          <NavItem href="/blog" label="Blog" pathname={pathname} />

          {/* Initiatives Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => {
              setActiveDropdown("initiatives");
              setHoveredNav("initiatives");
            }}
          >
            <motion.button
              whileHover={buttonHover}
              whileTap={buttonTap}
              className={`flex items-center gap-1 px-2.5 2xl:px-3.5 py-2 text-xs 2xl:text-sm font-semibold rounded-full transition-colors cursor-pointer relative z-10 whitespace-nowrap ${
                pathname.startsWith("/initiatives") || activeDropdown === "initiatives"
                  ? "text-[#521623] bg-amber-100/70"
                  : "text-[#521623] hover:text-[#B8860B] hover:bg-amber-100/50"
              }`}
              aria-expanded={activeDropdown === "initiatives"}
            >
              <span>Initiatives</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 text-[#8B6914] ${
                  activeDropdown === "initiatives" ? "rotate-180" : ""
                }`}
              />
            </motion.button>

            <AnimatePresence initial={false}>
            {activeDropdown === "initiatives" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={menuTransition}
                  className="absolute top-full left-0 pt-2 z-50 w-80"
                >
                  <div className="bg-[#FFF8E8] rounded-2xl shadow-[0_20px_50px_-10px_rgba(82,22,35,0.18),0_0_20px_rgba(212,175,55,0.12)] border border-amber-300/40 p-2 space-y-1">
                    {/* All Initiatives button placed at the top */}
                    <div className="pb-1.5 mb-1 border-b border-amber-300/50 px-0.5">
                      <Link
                        href="/initiatives"
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-gradient-to-r from-amber-100/80 to-[#FFF4D0] hover:from-[#521623] hover:to-[#3B0F19] text-[#521623] hover:text-[#FFF8E8] font-serif font-bold text-xs sm:text-sm border border-amber-300/60 shadow-xs transition-all duration-200 group"
                      >
                        <span className="flex items-center gap-2">
                          <Globe size={15} className="text-[#8B6914] group-hover:text-amber-300" />
                          <span>All Initiatives</span>
                        </span>
                        <ArrowRight size={14} className="text-[#8B6914] group-hover:text-amber-300 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>

                    {initiativeLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-amber-100/70 hover:to-amber-50/40 border border-transparent hover:border-amber-300/50 transition-all duration-200 group transform hover:-translate-y-0.5"
                        >
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FFF4D0] to-[#FFE395] border border-amber-400/40 text-[#521623] flex items-center justify-center shrink-0 shadow-[0_3px_10px_rgba(212,175,55,0.25)] group-hover:from-[#521623] group-hover:to-[#3B0F19] group-hover:text-[#FFF8E8] group-hover:border-amber-500/50 transition-all duration-200">
                            <Icon size={17} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-serif font-bold text-[#521623] group-hover:text-[#B8860B] transition-colors">
                              {item.label}
                            </div>
                            <div className="text-[11px] text-amber-950/70 font-medium leading-snug mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
            )}
            </AnimatePresence>
          </div>

          <NavItem href="/contact" label="Contact" pathname={pathname} />
        </nav>

        {/* Right CTA Action Buttons */}
        <div className="flex items-center gap-1 xl:gap-2 2xl:gap-3 shrink-0 ml-2 lg:ml-3 xl:ml-4 2xl:ml-8">
          {/* Volunteer Button (Styled with Donate Colors) */}
          <Link
            href="/volunteer"
            className="hidden md:inline-flex items-center justify-center bg-gradient-to-r from-[#521623] to-[#3B0F19] hover:from-[#3B0F19] hover:to-[#2A0A12] text-[#FFFDF5] border border-amber-400/40 rounded-full px-2.5 xl:px-3 2xl:px-5 py-2.5 text-[11px] xl:text-xs 2xl:text-sm font-bold transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer whitespace-nowrap"
          >
            Volunteer
          </Link>

          {/* Donate Button */}
          <Link
            href="/donation"
            className="hidden md:inline-flex items-center justify-center bg-gradient-to-r from-[#521623] to-[#3B0F19] hover:from-[#3B0F19] hover:to-[#2A0A12] text-[#FFFDF5] border border-amber-400/40 rounded-full px-2.5 xl:px-3 2xl:px-5 py-2.5 text-[11px] xl:text-xs 2xl:text-sm font-bold transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer whitespace-nowrap"
          >
            Donate
          </Link>

          {/* Book Session Button */}
          <Link
            href="/book-session"
            className="hidden md:inline-flex items-center justify-center bg-[#551628] border border-[#551628] text-[#FFF8E8] hover:bg-[#3B0F19] hover:border-[#3B0F19] rounded-full px-2.5 xl:px-3 2xl:px-5 py-2.5 text-[11px] xl:text-xs 2xl:text-sm font-bold transition-all shadow-[0_6px_16px_rgba(85,22,40,0.2)] hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer whitespace-nowrap"
          >
            Book Session
          </Link>

          {/* Mobile Hamburger Menu Toggle */}
          <motion.button
            whileHover={buttonHover}
            whileTap={buttonTap}
            className="xl:hidden rounded-full w-11 h-11 flex items-center justify-center bg-amber-50 hover:bg-amber-100 text-[#521623] border border-amber-200 shadow-xs transition-colors cursor-pointer"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            <AnimatePresence initial={false} mode="wait">
              {open ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                >
                  <X size={22} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                >
                  <Menu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence initial={false}>
      {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={menuTransition}
            className="xl:hidden fixed left-0 right-0 top-[76px] bottom-0 z-[9999] bg-white overflow-y-auto border-t border-amber-200/80 shadow-2xl"
          >
            <div className="container-page py-6 px-4 flex flex-col gap-3 pb-24">
              
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-2xl bg-amber-50/70 font-bold text-base text-[#521623]"
              >
                Home
              </Link>

              {/* Mobile Accordions */}
              <MobileGroup label="About">
                {aboutLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2.5 text-sm font-semibold text-gray-700 hover:text-amber-800 hover:bg-amber-50 rounded-xl"
                  >
                    {l.label}
                  </Link>
                ))}
              </MobileGroup>

              <MobileGroup label="Solutions & Guidance">
                <Link
                  href="/get-solutions-for"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2 text-sm font-bold text-amber-700 hover:underline"
                >
                  All Solutions Overview →
                </Link>
                {SOLUTION_TOPICS.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/${t.slug}`}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2 text-xs sm:text-sm font-semibold text-gray-700 hover:text-amber-800 hover:bg-amber-50 rounded-xl"
                  >
                    {t.title}
                  </Link>
                ))}
              </MobileGroup>

              <MobileGroup label="Spiritual Practices">
                {practiceLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2.5 text-sm font-semibold text-gray-700 hover:text-amber-800 hover:bg-amber-50 rounded-xl"
                  >
                    {l.label}
                  </Link>
                ))}
              </MobileGroup>

              <Link
                href="/courses"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-2xl bg-amber-50/70 font-bold text-base text-[#521623]"
              >
                Courses
              </Link>

              <Link
                href="/events"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-2xl bg-amber-50/70 font-bold text-base text-[#521623]"
              >
                Events
              </Link>

              <Link
                href="/blog"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-2xl bg-amber-50/70 font-bold text-base text-[#521623]"
              >
                Blog &amp; Articles
              </Link>

              <MobileGroup label="Sewa Initiatives">
                <Link
                  href="/initiatives"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 text-sm font-bold text-[#521623] hover:text-amber-800 hover:bg-amber-100/60 rounded-xl border-b border-amber-200/50 mb-1"
                >
                  All Initiatives →
                </Link>
                {initiativeLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2.5 text-sm font-semibold text-gray-700 hover:text-amber-800 hover:bg-amber-50 rounded-xl"
                  >
                    {l.label}
                  </Link>
                ))}
              </MobileGroup>

              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-2xl bg-amber-50/70 font-bold text-base text-[#521623]"
              >
                Contact Us
              </Link>

              <Link href="/volunteer" onClick={() => setOpen(false)} className="px-4 py-3 rounded-2xl bg-amber-50/70 font-bold text-base text-[#521623]">Join as a Volunteer</Link>
              {/* Mobile CTA Buttons */}
              <div className="flex flex-col gap-3 pt-4 border-t border-amber-200/80 mt-2">
                <Link
                  href="/donation"
                  onClick={() => setOpen(false)}
                  className="w-full bg-[#521623] text-white rounded-full py-3.5 text-center font-bold text-base shadow-md"
                >
                  Donate Now
                </Link>
                <Link
                  href="/book-session"
                  onClick={() => setOpen(false)}
                  className="w-full border-2 border-[#521623] text-[#521623] rounded-full py-3.5 text-center font-bold text-base"
                >
                  Book Personal Session
                </Link>
              </div>

            </div>
          </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
}

function NavItem({
  href,
  label,
  pathname,
}: {
  href: string;
  label: string;
  pathname: string;
}) {
  const isActive = pathname === href;
  return (
    <Link
      href={href}
      className={`px-2.5 2xl:px-3.5 py-2 text-xs 2xl:text-sm font-semibold rounded-full transition-colors relative z-10 whitespace-nowrap ${
        isActive
          ? "text-[#521623] bg-amber-100/70 font-bold"
          : "text-[#521623] hover:text-[#B8860B] hover:bg-amber-100/50"
      }`}
    >
      <span>{label}</span>
    </Link>
  );
}

function MobileGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const [openGroup, setOpenGroup] = useState(false);
  return (
    <div className="rounded-2xl bg-amber-50/50 border border-amber-200/60 overflow-hidden">
      <button
        onClick={() => setOpenGroup(!openGroup)}
        className="w-full flex items-center justify-between px-4 py-3 text-base font-bold text-[#521623]"
      >
        <span>{label}</span>
        <ChevronDown
          size={18}
          className={`transition-transform duration-200 text-[#8B6914] ${
            openGroup ? "rotate-180" : ""
          }`}
        />
      </button>
      {openGroup && (
          <div className="nav-accordion px-2 pb-3 flex flex-col gap-1 border-t border-amber-200/60 pt-2">
            {children}
          </div>
      )}
    </div>
  );
}

export default SiteNav;
