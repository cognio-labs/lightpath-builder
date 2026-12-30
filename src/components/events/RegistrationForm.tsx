"use client";

import * as React from "react";
import { CheckCircle2, Mail, MapPin, Phone, User, Users } from "lucide-react";
import styles from "./events.module.css";

/** Pass one event to register for it, or several to let the visitor choose. */
/** compact hides the visible labels and shows each field name inside the field. */
export function RegistrationForm({ events, compact = false, icons = false }: { events: { slug: string; name: string }[]; compact?: boolean; icons?: boolean }) {
  const [state, setState] = React.useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const event = events.find((ev) => ev.slug === get("event")) ?? events[0];
    setState("sending");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: get("name"),
          phone: get("phone"),
          email: get("email") || undefined,
          message: `Registration for ${event.name}. City: ${get("city")}. Attendees: ${get("attendees")}.`,
          meta: { source: "event_registration", event: event.slug, city: get("city"), attendees: Number(get("attendees")) },
        }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  const label = (text: string) => <span className={compact ? "sr-only" : undefined}>{text}</span>;
  const icon = (Icon: typeof User) =>
    icons ? <Icon size={16} aria-hidden="true" style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "#c9782a", pointerEvents: "none" }} /> : null;
  const pad = icons ? { paddingLeft: "2.5rem" } : undefined;
  const hint = (text: string) => (compact ? text : undefined);

  if (state === "done") {
    return (
      <div className={styles.form} role="status">
        <CheckCircle2 size={44} className={styles.doneIcon} />
        <h3>Jai Gurudev! Your registration is received.</h3>
        <p>We look forward to welcoming you.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      {events.length > 1 && (
        <label style={icons ? { position: "relative" } : undefined}>
          Event *
          <select name="event" required>
            {events.map((ev) => (
              <option key={ev.slug} value={ev.slug}>{ev.name}</option>
            ))}
          </select>
        </label>
      )}
      <label style={icons ? { position: "relative" } : undefined}>
        {label("Full Name *")}
        {icon(User)}
        <input style={pad} placeholder={hint("Full Name")} name="name" required maxLength={120} autoComplete="name" />
      </label>
      <label style={icons ? { position: "relative" } : undefined}>
        {label("Mobile Number *")}
        {icon(Phone)}
        <input style={pad} placeholder={hint("Mobile Number")} name="phone" type="tel" required pattern="[0-9+ \-]{10,15}" autoComplete="tel" inputMode="tel" />
      </label>
      <label style={icons ? { position: "relative" } : undefined}>
        {label("Email Address")}
        {icon(Mail)}
        <input style={pad} placeholder={hint("Email Address")} name="email" type="email" maxLength={255} autoComplete="email" />
      </label>
      <label style={icons ? { position: "relative" } : undefined}>
        {label("City *")}
        {icon(MapPin)}
        <input style={pad} placeholder={hint("City")} name="city" required maxLength={80} autoComplete="address-level2" />
      </label>
      <label style={icons ? { position: "relative" } : undefined}>
        {label("Number of Attendees *")}
        {icon(Users)}
        <input style={pad} placeholder={hint("Number of Attendees")} name="attendees" type="number" required min={1} max={50} defaultValue={compact ? undefined : 1} />
      </label>
      {state === "error" && (
        <p className={styles.error} role="alert">
          We could not save your registration. Please try again or call <a href="tel:+919811847375">98118 47375</a>.
        </p>
      )}
      <button type="submit" className={styles.primary} disabled={state === "sending"}>
        {state === "sending" ? "Registering…" : "Register Now"}
      </button>
    </form>
  );
}
