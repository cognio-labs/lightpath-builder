"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  BookOpen,
  Building2,
  Heart,
  Maximize2,
  Megaphone,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { ImageLightbox, type LightboxImageItem } from "@/components/ImageLightbox";

interface InitiativeCardItem {
  title: string;
  tagline: string;
  description: string;
  href: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
}

const HOMEPAGE_INITIATIVES: InitiativeCardItem[] = [
  {
    title: "Shiksha Sewa",
    tagline: "Har Ghar Shiksha, Har Ghar Dhyan",
    description:
      "Science Divine provides free schooling for underprivileged children, aiming to shape brighter futures and break the cycle of poverty through quality education.",
    href: "/shiksha-sewa",
    image: "/images/initiatives/shiksha-sewa-study.jpg",
    alt: "Shiksha Sewa - Free Education for Underprivileged Children",
    width: 1024,
    height: 768,
    Icon: BookOpen,
  },
  {
    title: "Annapurna Sewa",
    tagline: "Feeding hearts, one meal at a time",
    description:
      "Annapurna Bhog initiative offers free meals to ensure no one goes hungry, fostering unity and compassion within communities.",
    href: "/annapurna-sewa",
    image: "/images/initiatives/annapurna-sewa-serving.jpg",
    alt: "Annapurna Sewa - Free Meals for the Needy",
    width: 1024,
    height: 768,
    Icon: UtensilsCrossed,
  },
  {
    title: "Nirman Sewa",
    tagline: "Spiritual Retreat & Meditation Ashrams",
    description:
      "Building and maintaining sacred spaces like Sakshi Dham (Ghaziabad & Vrindavan) where thousands come to meditate, heal, and experience spiritual awakening.",
    href: "/nirman-sewa",
    image: "/images/nirman-sewa/vrindavan-ashram-building.webp",
    alt: "Nirman Sewa - Spiritual Retreat & Meditation Ashrams",
    width: 980,
    height: 896,
    Icon: Building2,
  },
  {
    title: "Living the Gita movement",
    tagline: "Timeless wisdom for conscious living",
    description:
      "Bringing the practical wisdom of the Bhagavad Gita into modern daily life through guided meditations, enlightening discourses, and self-realization workshops.",
    href: "/living-the-gita",
    image: "/images/initiatives/living-the-gita.jpg",
    alt: "Living the Gita movement - Practical Gita Wisdom",
    width: 1024,
    height: 768,
    Icon: Sparkles,
  },
  {
    title: "Gau Sewa",
    tagline: "Nourish. Protect. Care.",
    description:
      "Providing nourishing green fodder, clean drinking water, veterinary care, and safe shaded shelter every day for cows in need.",
    href: "/gau-sewa",
    image: "/images/volunteer/gau-seva.webp",
    alt: "Gau Sewa - Nourishing Fodder, Veterinary Care & Safe Shelter",
    width: 960,
    height: 535,
    Icon: Heart,
  },
  {
    title: "Swasthya Seva",
    tagline: "Care closer to home",
    description:
      "Bringing community health camps, basic medical check-ups, preventive health awareness, and compassionate follow-up guidance closer to families.",
    href: "/swasthya-seva",
    image: "/images/swasthya-seva/hero.webp",
    alt: "Swasthya Seva - Community Health Camps & Preventive Care",
    width: 1600,
    height: 960,
    Icon: Activity,
  },
  {
    title: "Prachar-Prasar Sewa",
    tagline: "Take wisdom to every home",
    description:
      "Help share Sadguru Sakshi Shree Ji’s teachings and Science Divine programs through digital communication, creative outreach, and wider awareness.",
    href: "/prachar-prasar-sewa",
    image: "/images/living-the-moment/digital-reach.jpg",
    alt: "Prachar-Prasar Sewa - Sharing Wisdom Through Digital Outreach",
    width: 1024,
    height: 768,
    Icon: Megaphone,
  },
];

const INITIATIVE_LIGHTBOX_ITEMS: LightboxImageItem[] = HOMEPAGE_INITIATIVES.map((item) => ({
  src: item.image,
  alt: item.alt,
  title: item.title,
  subtitle: item.tagline,
  width: item.width,
  height: item.height,
}));

export function InitiativesSection() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);

  const handleClose = React.useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-5 sm:gap-6 mt-6 md:mt-8">
        {HOMEPAGE_INITIATIVES.map((item, idx) => {
          const Icon = item.Icon;
          return (
            <div
              key={item.href}
              className="card-premium rounded-2xl overflow-hidden flex flex-col w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] group"
            >
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setActiveIndex(idx);
                }}
                aria-label={`View full image for ${item.title}`}
                className="relative block w-full aspect-[16/10] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  quality={85}
                  sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 46vw, 23vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/70 text-white px-2.5 py-1 text-[11px] font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 shadow-sm"
                >
                  <Maximize2 className="w-3 h-3" />
                  View
                </span>
              </button>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="w-8 h-8 rounded-lg grid place-items-center shrink-0"
                    style={{ background: "rgba(212,175,55,0.15)" }}
                  >
                    <Icon size={16} className="text-amber-600" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900">{item.title}</h3>
                </div>
                <p className="text-xs text-amber-700 uppercase tracking-wider font-semibold mb-2">
                  {item.tagline}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-5 flex-1">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="btn-gold rounded-full px-5 py-2.5 text-sm font-semibold flex items-center justify-center text-center w-full mt-auto"
                >
                  Donate Now
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <ImageLightbox
        items={INITIATIVE_LIGHTBOX_ITEMS}
        activeIndex={activeIndex}
        onClose={handleClose}
        onSelectIndex={setActiveIndex}
      />
    </>
  );
}
