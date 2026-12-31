"use client";

import { useEffect } from "react";

type ClarityFunction = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: ClarityFunction;
  }
}

const GA_SRC = "https://www.googletagmanager.com/gtag/js?id=G-SQT5YHQSLK";
const DATAFAST_SRC = "https://datafa.st/js/script.js";
const CLARITY_SRC = "https://www.clarity.ms/tag/yregp2mxge";

const QUIET_MS = 1000; // how long the visitor must be still before a tracker runs
const STAGGER_MS = 500; // gap between trackers, so taps can get in between
const MAX_WAIT_MS = 6000; // load anyway for visitors who never stop scrolling

function appendScript(id: string, src: string) {
  const existing = document.getElementById(id);
  if (existing instanceof HTMLScriptElement) return existing;
  const script = document.createElement("script");
  script.id = id;
  script.src = src;
  script.async = true;
  document.head.appendChild(script);
  return script;
}

/** Downloads without running, so the script starts at once when its turn comes. */
function preloadScript(src: string) {
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "script";
  link.href = src;
  document.head.appendChild(link);
}

const trackers = [
  () => appendScript("google-analytics", GA_SRC),
  () => {
    const datafast = appendScript("datafast", DATAFAST_SRC);
    datafast.dataset.websiteId = process.env.NEXT_PUBLIC_DATAFAST_WEBSITE_ID || "dfid_SM28U0HshmRfiuXSjfwKe";
    datafast.dataset.domain = process.env.NEXT_PUBLIC_DATAFAST_DOMAIN || "sciencedivine.org";
    datafast.dataset.allowLocalhost = process.env.NEXT_PUBLIC_DATAFAST_ALLOW_LOCALHOST || "true";
  },
  () => appendScript("microsoft-clarity", CLARITY_SRC),
];

/**
 * Keeps analytics from competing with the initial render, and with taps: the first
 * scroll or tap only queues the trackers. They run one at a time once the visitor
 * pauses, because running them during that first gesture made the next tap slow (INP).
 */
export function DeferredAnalytics() {
  useEffect(() => {
    const queue = [...trackers];
    let lastInput = 0;
    let deadline = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const runNext = () => {
      const now = performance.now();
      const wait = Math.min(QUIET_MS - (now - lastInput), deadline - now);
      if (wait > 0) {
        timer = setTimeout(runNext, wait);
        return;
      }
      queue.shift()?.();
      if (queue.length) timer = setTimeout(runNext, STAGGER_MS);
    };

    const start = () => {
      window.dataLayer ||= [];
      // gtag.js only accepts the `arguments` object; it ignores plain arrays.
      window.gtag ||= function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer?.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", "G-SQT5YHQSLK");

      if (!window.clarity) {
        const clarity: ClarityFunction = (...args: unknown[]) => {
          (clarity.q ||= []).push(args);
        };
        window.clarity = clarity;
      }

      preloadScript(GA_SRC);
      deadline = performance.now() + MAX_WAIT_MS;
      timer = setTimeout(runNext, QUIET_MS);
    };

    const onInput = () => {
      lastInput = performance.now();
      if (!deadline) start();
    };

    const events: Array<keyof WindowEventMap> = ["pointerdown", "keydown", "scroll", "touchstart"];
    events.forEach((event) => window.addEventListener(event, onInput, { passive: true }));
    return () => {
      clearTimeout(timer);
      events.forEach((event) => window.removeEventListener(event, onInput));
    };
  }, []);

  return null;
}
