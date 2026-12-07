"use client";

import { useEffect, useRef, useState } from "react";

export function CourseLandingFrame({ src, title }: { src: string; title: string }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(720);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    let observer: ResizeObserver | undefined;
    let currentDoc: Document | undefined;
    const measure = () => {
      const doc = frame.contentDocument;
      if (!doc) return;
      const main = doc.querySelector("main");
      if (main) {
        const nextHeight = Math.ceil(main.getBoundingClientRect().height);
        if (nextHeight > 0) setHeight(nextHeight);
        return;
      }
      setHeight(
        Math.max(
          doc.documentElement.scrollHeight,
          doc.body?.scrollHeight ?? 0,
        ),
      );
    };
    const observePage = () => {
      observer?.disconnect();
      currentDoc?.removeEventListener("toggle", measure, true);
      const doc = frame.contentDocument;
      if (!doc) return;
      currentDoc = doc;
      observer = new ResizeObserver(measure);
      const main = doc.querySelector("main");
      if (main) observer.observe(main);
      observer.observe(doc.documentElement);
      if (doc.body) observer.observe(doc.body);
      doc.addEventListener("toggle", measure, true);
      doc.fonts?.ready.then(measure);
      measure();
    };

    frame.addEventListener("load", observePage);
    window.addEventListener("resize", measure);
    observePage();

    return () => {
      frame.removeEventListener("load", observePage);
      window.removeEventListener("resize", measure);
      currentDoc?.removeEventListener("toggle", measure, true);
      observer?.disconnect();
    };
  }, [src]);

  return (
    <iframe
      ref={frameRef}
      src={src}
      title={title}
      style={{ display: "block", width: "100%", height, border: 0, overflow: "hidden" }}
      scrolling="no"
    />
  );
}
