"use client";

import * as React from "react";
import { EVENT } from "./content";

export function Countdown() {
  // null until mounted, so the server and browser render the same first frame.
  const [left, setLeft] = React.useState<number | null>(null);

  React.useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.floor((Date.parse(EVENT.startIso) - Date.now()) / 1000)));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (left === 0) {
    return <p className="text-sm sm:text-base font-medium text-[#8F4F08]">{EVENT.title} is now underway at {EVENT.venueName}.</p>;
  }

  const units: [string, number][] = [
    ["Days", 86400],
    ["Hrs", 3600],
    ["Min", 60],
    ["Sec", 1],
  ];

  return (
    <div aria-label={`Countdown to ${EVENT.title}`} className="flex items-center justify-between sm:justify-start gap-2.5 sm:gap-7 tabular-nums lining-nums">
      <span className="text-xs text-[#6B6256] hidden sm:inline">Begins in</span>
      {units.map(([label, size], i) => {
        const value = left === null ? null : i === 0 ? Math.floor(left / size) : Math.floor(left / size) % (i === 1 ? 24 : 60);
        return (
          <React.Fragment key={label}>
            {i > 0 && <span className="text-[#C8B99F]" aria-hidden="true">/</span>}
            <div className="flex items-baseline gap-1 sm:gap-1.5">
              <span className={`font-display lining-nums text-[1.65rem] sm:text-4xl font-semibold leading-none ${label === "Sec" ? "text-[#B86B14]" : "text-[#1F1B16]"}`}>
                {value === null ? "--" : String(value).padStart(2, "0")}
              </span>
              <span className="text-[11px] sm:text-xs text-[#6B6256]">{label}</span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}
