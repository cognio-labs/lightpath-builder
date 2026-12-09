"use client";

import {
  FaYoutube,
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaXTwitter,
  FaLinkedinIn,
  FaNewspaper,
  FaRadio,
} from "react-icons/fa6";
import { SiGoogleads } from "react-icons/si";

// Naya platform add karna ho to bas ek line jodo, angle apne aap baant jata hai
const PLATFORMS = [
  { name: "YouTube", Icon: FaYoutube, color: "#FF0000", bg: "#ffffff" },
  { name: "Instagram", Icon: FaInstagram, color: "#ffffff", bg: "linear-gradient(135deg,#feda75,#fa7e1e 30%,#d62976 60%,#962fbf)" },
  { name: "Facebook", Icon: FaFacebookF, color: "#ffffff", bg: "linear-gradient(135deg,#2d8cff,#1664d9)" },
  { name: "WhatsApp", Icon: FaWhatsapp, color: "#ffffff", bg: "linear-gradient(135deg,#3be07a,#1fae55)" },
  { name: "X", Icon: FaXTwitter, color: "#ffffff", bg: "linear-gradient(135deg,#2b2b2b,#000000)" },
  { name: "LinkedIn", Icon: FaLinkedinIn, color: "#ffffff", bg: "linear-gradient(135deg,#2a8bd6,#0a66c2)" },
  { name: "Google Ads", Icon: SiGoogleads, color: "#4285F4", bg: "#ffffff" },
  { name: "News & Print", Icon: FaNewspaper, color: "#ffffff", bg: "linear-gradient(135deg,#8b1e3f,#5a1a2a)" },
  { name: "Radio", Icon: FaRadio, color: "#ffffff", bg: "linear-gradient(135deg,#f0a93b,#c97a12)" },
];

const DURATION = 60; // seconds per rotation (bada = dheema)
const RADIUS = 40; // % of container size

export default function SocialOrbit() {
  const n = PLATFORMS.length;
  return (
    <div className="so-wrap" aria-label="Social media platforms for sharing the teachings">
      <style>{`
        .so-wrap {
          --size: min(470px, 92vw);
          position: relative; width: var(--size); height: var(--size); margin: 0 auto;
          isolation: isolate;
        }
        .so-wrap .halo {
          position: absolute; inset: -6%; z-index: -1; border-radius: 50%;
          background: radial-gradient(circle, rgba(242,203,105,.30) 0%, rgba(242,203,105,.10) 45%, rgba(232,186,110,0) 70%);
          pointer-events: none;
        }
        .so-wrap .orbit-line {
          position: absolute; left: 50%; top: 50%; z-index: 0;
          width: ${RADIUS * 2}%; height: ${RADIUS * 2}%;
          transform: translate(-50%, -50%); border-radius: 50%;
          border: 1px solid rgba(242,203,105,.45);
          pointer-events: none;
        }
        .so-wrap .ring {
          position: absolute; inset: 0; z-index: 2;
          box-shadow: none;
          animation: so-spin ${DURATION}s linear infinite !important;
          animation-duration: ${DURATION}s !important;
          animation-iteration-count: infinite !important;
          animation-play-state: running !important;
          will-change: transform;
        }
        .so-wrap .slot { position: absolute; width: 0; height: 0; }
        .so-wrap .pin {
          position: absolute; left: 0; top: 0; transform: translate(-50%, -50%);
        }
        .so-wrap .badge {
          position: relative; width: 58px; height: 58px;
          display: grid; place-items: center; border-radius: 18px; font-size: 26px;
          box-shadow: 0 0 0 4px rgba(255,255,255,.85), 0 10px 26px rgba(20,3,8,.45),
                      inset 0 1px 0 rgba(255,255,255,.35);
          animation: so-counter ${DURATION}s linear infinite !important;
          animation-duration: ${DURATION}s !important;
          animation-iteration-count: infinite !important;
          animation-play-state: running !important;
          will-change: transform;
        }
        .so-wrap .badge small {
          position: absolute; top: 70px; left: 50%; transform: translateX(-50%);
          font: 600 12px/1 Inter, system-ui, sans-serif; color: #f6e2b8; white-space: nowrap; text-shadow: 0 1px 6px rgba(30,5,10,.6);
        }
        .so-wrap .center {
          position: absolute; left: 50%; top: 50%; z-index: 1;
          width: 46%; height: 46%; transform: translate(-50%, -50%);
          border-radius: 50%; background: radial-gradient(circle at 30% 25%, #fff, #fff6e6 80%);
          display: grid; place-items: center; text-align: center; padding: 5%;
          box-shadow: 0 24px 60px rgba(20,3,8,.45), 0 0 0 8px rgba(255,255,255,.28),
                      inset 0 0 0 1px rgba(168,105,31,.14);
        }
        .so-wrap .center .tag { display: block; font: 700 10px Inter, sans-serif; letter-spacing: .14em; color: #a8691f; white-space: nowrap; }
        .so-wrap .center h3 {
          margin: 6px 0; font-family: "Playfair Display", Georgia, serif; font-weight: 700;
          font-size: calc(var(--size) * 0.056); line-height: 1.1; color: #5a1a2a; text-wrap: balance;
        }
        .so-wrap .center p { margin: 0; font: 400 11px/1.3 Inter, sans-serif; color: #7a5a5a; }
        @keyframes so-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes so-counter { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
        @media (max-width: 640px) {
          .so-wrap .badge { width: 42px; height: 42px; border-radius: 13px; font-size: 19px; }
          .so-wrap .badge small { top: 50px; font-size: 10px; }
          .so-wrap .center p { font-size: 10px; }
        }
      `}</style>

      <div className="halo" />
      <div className="orbit-line" />

      <div className="ring">
        {PLATFORMS.map(({ name, Icon, color, bg }, i) => {
          const angle = ((360 / n) * i - 90) * (Math.PI / 180);
          const x = (50 + RADIUS * Math.cos(angle)).toFixed(4);
          const y = (50 + RADIUS * Math.sin(angle)).toFixed(4);
          return (
            <div key={name} className="slot" style={{ left: `${x}%`, top: `${y}%` }}>
              <div className="pin">
                <div className="badge" style={{ background: bg, color }}>
                  <Icon />
                  <small>{name}</small>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="center">
        <div>
          <span className="tag">PRACHAR · PRASAR</span>
          <h3>Wisdom for every home</h3>
          <p>One message, many platforms</p>
        </div>
      </div>
    </div>
  );
}
