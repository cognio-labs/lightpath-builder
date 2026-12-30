"use client";

import * as React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { NewsCarouselArrow } from "@/components/NewsCarouselArrow";
import { ImageLightbox, type LightboxImageItem } from "@/components/ImageLightbox";

export interface NewsMediaItem {
  outlet: string;
  date: string;
  headline: string;
  image: string;
  width: number;
  height: number;
}

const NEWS_MEDIA_ITEMS: NewsMediaItem[] = [
  {
    outlet: "Lok Bharti",
    date: "December 2026",
    headline: "Daily meditation is essential for a happy life",
    image: "/images/media/lok-bharti-daily-meditation.webp",
    width: 1080,
    height: 668,
  },
  {
    outlet: "Dainik Bhaskar",
    date: "December 2026",
    headline: "A birthday turned into a festival of seva: pledge to educate 1008 children",
    image: "/images/media/dainik-bhaskar-janmotsav-seva.webp",
    width: 1080,
    height: 617,
  },
  {
    outlet: "Uday Bhoomi",
    date: "December 2026",
    headline: "Shiksha Sewa Sankalp Mahotsav takes up the education of 1008 children",
    image: "/images/media/uday-bhoomi-shiksha-sankalp.webp",
    width: 1600,
    height: 1091,
  },
  {
    outlet: "Virat Vaibhav",
    date: "December 16, 2026",
    headline: "Janmotsav celebrated as seva, with a pledge to educate 1008 children",
    image: "/images/media/virat-vaibhav-janmotsav-seva.webp",
    width: 1355,
    height: 667,
  },
  {
    outlet: "Dainik Bhaskar",
    date: "September 29, 2026",
    headline: "Global launch of 'Living the Gita Movement' at Bharat Mandapam",
    image: "/images/media/dainik-bhaskar-living-the-gita-launch.webp",
    width: 1024,
    height: 648,
  },
  {
    outlet: "Dainik Bhaskar",
    date: "September 10, 2026",
    headline: "Book Review: Life-Changing Maha Mantras, The Art of Living the Gita",
    image: "/images/media/dainik-bhaskar-maha-mantras-book-review.webp",
    width: 1024,
    height: 1013,
  },
  {
    outlet: "Dainik Bhaskar",
    date: "September 2, 2026",
    headline: "Guest lecture on 'Living the Gita Movement' at Mewar Group of Institutions",
    image: "/images/media/dainik-bhaskar-mewar-guest-lecture.webp",
    width: 925,
    height: 1024,
  },
  {
    outlet: "Dainik Bhaskar",
    date: "August 10, 2026",
    headline: "Sakshi Shree Maharaj at Dainik Bhaskar Kanwar Seva Shivir",
    image: "/images/media/dainik-bhaskar-kanwar-seva-shivir.webp",
    width: 1024,
    height: 695,
  },
  {
    outlet: "Page 3 News",
    date: "July 10, 2024",
    headline: "Sakshi Shree set to lead the Divine One Day In-Person Meditation Workshop",
    image: "/images/media/page3-news.webp",
    width: 800,
    height: 589,
  },
  {
    outlet: "Dainik Bhaskar",
    date: "July 23, 2024",
    headline: "Free health checkup at Science Divine Foundation's meditation camp",
    image: "/images/media/dainik-bhaskar-guru-purnima.webp",
    width: 800,
    height: 589,
  },
  {
    outlet: "Dainik Bhaskar",
    date: "December 13, 2021",
    headline: "Shiksha Seva Abhiyan for underprivileged children",
    image: "/images/media/dainik-bhaskar-shiksha-seva.webp",
    width: 800,
    height: 589,
  },
  {
    outlet: "Science Divine",
    date: "July 13, 2024",
    headline: "Meditation workshop coverage",
    image: "/images/media/news-meditation-workshop.webp",
    width: 1092,
    height: 804,
  },
  {
    outlet: "Science Divine",
    date: "July 26, 2024",
    headline: "Guru Purnima event coverage",
    image: "/images/media/news-guru-purnima-event.webp",
    width: 800,
    height: 589,
  },
];

const LIGHTBOX_ITEMS: LightboxImageItem[] = NEWS_MEDIA_ITEMS.map((item) => ({
  src: item.image,
  alt: `${item.outlet}, ${item.headline}`,
  title: `${item.outlet} · ${item.date}`,
  subtitle: item.headline,
  width: item.width,
  height: item.height,
}));

export function NewsCarouselSection() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);

  const handleClose = React.useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      if (triggerRef.current?.isConnected) {
        triggerRef.current.focus({ preventScroll: true });
      }
    });
  }, []);

  return (
    <div className="pt-6 border-t border-amber-200/50">
      <div className="relative">
        <NewsCarouselArrow direction="left" />

        {/* Scrollable Cards Row */}
        <div
          id="news-carousel"
          className="flex gap-4 overflow-x-auto scroll-smooth pb-2 px-1"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {NEWS_MEDIA_ITEMS.map((news, idx) => (
            <button
              key={news.image}
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActiveIndex(idx);
              }}
              aria-label={`View full news article: ${news.outlet}, ${news.headline}`}
              className="card-premium block rounded-2xl overflow-hidden bg-white border border-amber-200/80 shadow-sm hover:shadow-lg active:scale-[0.99] transition-all duration-300 group flex-none cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B]"
              style={{ width: "calc(25% - 18px)", minWidth: "220px" }}
            >
              {/* Card shows a same-size 16:10 thumbnail; the lightbox shows the full clipping. */}
              <div className="aspect-[16/10] bg-white relative overflow-hidden">
                <Image
                  src={news.image.replace("/media/", "/media/thumbs/")}
                  alt={`${news.outlet}, ${news.headline}`}
                  fill
                  quality={85}
                  sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 46vw, 23vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/70 text-white px-2.5 py-1 text-[11px] font-medium opacity-85 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-200 shadow-sm pointer-events-none"
                >
                  <Maximize2 className="w-3 h-3" />
                  View
                </span>
              </div>
            </button>
          ))}
        </div>

        <NewsCarouselArrow direction="right" />
      </div>

      <ImageLightbox
        items={LIGHTBOX_ITEMS}
        activeIndex={activeIndex}
        onClose={handleClose}
        onSelectIndex={setActiveIndex}
      />
    </div>
  );
}
