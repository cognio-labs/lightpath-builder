"use client";

import * as React from "react";
import styles from "./events.module.css";

export function Countdown({ target }: { target: string }) {
  // null on the server and first paint, so the markup always matches on hydration.
  const [left, setLeft] = React.useState<number | null>(null);

  React.useEffect(() => {
    const tick = () => setLeft(Date.parse(target) - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (left !== null && left <= 0) return null;

  const s = left === null ? null : Math.floor(left / 1000);
  const parts: [string, number | null][] = [
    ["Days", s === null ? null : Math.floor(s / 86400)],
    ["Hours", s === null ? null : Math.floor(s / 3600) % 24],
    ["Minutes", s === null ? null : Math.floor(s / 60) % 60],
    ["Seconds", s === null ? null : s % 60],
  ];

  return (
    <div className={styles.countdown} role="timer" aria-label="Time left until the event">
      {parts.map(([label, value]) => (
        <div key={label}>
          <strong>{value === null ? "--" : String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
