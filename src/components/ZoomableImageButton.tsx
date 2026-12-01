"use client";

import * as React from "react";
import { Maximize2 } from "lucide-react";
import { ImageLightbox, type LightboxImageItem } from "@/components/ImageLightbox";

interface ZoomableImageButtonProps {
  item: LightboxImageItem;
  className?: string;
  children: React.ReactNode;
}

export function ZoomableImageButton({
  item,
  className = "",
  children,
}: ZoomableImageButtonProps) {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const items = React.useMemo(() => [item], [item]);

  const handleClose = React.useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View full image: ${item.title ?? item.alt}`}
        className={`relative block cursor-pointer text-left group/zoom focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B] ${className}`}
      >
        {children}
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-black/70 text-white px-2.5 py-1 text-[11px] font-medium opacity-0 group-hover/zoom:opacity-100 group-focus-visible/zoom:opacity-100 transition-opacity duration-200 shadow-sm pointer-events-none"
        >
          <Maximize2 className="w-3 h-3" />
          View
        </span>
      </button>

      <ImageLightbox
        items={items}
        activeIndex={open ? 0 : null}
        onClose={handleClose}
        onSelectIndex={() => {}}
      />
    </>
  );
}
