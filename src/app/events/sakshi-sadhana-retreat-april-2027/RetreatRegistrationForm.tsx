"use client";

import * as React from "react";
import { ArrowRight, Building2, CheckCircle2, Mail, Phone, Send, User, Users } from "lucide-react";
import styles from "./retreat.module.css";

export function RetreatRegistrationForm({ slug, name }: { slug: string; name: string }) {
  const [state, setState] = React.useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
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
          message: `Registration for ${name}. City: ${get("city")}. Attendees: ${get("attendees")}.`,
          meta: { source: "event_registration", event: slug, city: get("city"), attendees: Number(get("attendees")) },
        }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className={styles.formDone} role="status">
        <CheckCircle2 size={46} aria-hidden="true" />
        <h3>Jai Gurudev! Your registration is received.</h3>
        <p>We look forward to welcoming you in Mount Abu.</p>
      </div>
    );
  }

  return (
    <form className={styles.formGrid} onSubmit={onSubmit}>
      <div className={styles.fieldFull}>
        <label htmlFor="retreat-name">
          <User size={15} aria-hidden="true" /> Full Name *
        </label>
        <input id="retreat-name" name="name" required maxLength={120} autoComplete="name" placeholder="Enter your full name" />
      </div>

      <div>
        <label htmlFor="retreat-phone">
          <Phone size={15} aria-hidden="true" /> Mobile Number *
        </label>
        <input
          id="retreat-phone"
          name="phone"
          type="tel"
          required
          pattern="[0-9+ \-]{10,15}"
          autoComplete="tel"
          inputMode="tel"
          placeholder="Enter mobile number"
        />
      </div>

      <div>
        <label htmlFor="retreat-email">
          <Mail size={15} aria-hidden="true" /> Email Address
        </label>
        <input id="retreat-email" name="email" type="email" maxLength={255} autoComplete="email" placeholder="Enter your email address" />
      </div>

      <div>
        <label htmlFor="retreat-city">
          <Building2 size={15} aria-hidden="true" /> City *
        </label>
        <input id="retreat-city" name="city" required maxLength={80} autoComplete="address-level2" placeholder="Enter your city" />
      </div>

      <div>
        <label htmlFor="retreat-attendees">
          <Users size={15} aria-hidden="true" /> Number of Attendees *
        </label>
        <select id="retreat-attendees" name="attendees" required defaultValue="1">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>

      {state === "error" && (
        <p className={styles.formError} role="alert">
          We could not save your registration. Please try again or call <a href="tel:+919811847375">98118 47375</a>.
        </p>
      )}

      <div className={styles.submitRow}>
        <button type="submit" className={styles.submitBtn} disabled={state === "sending"}>
          <Send size={17} aria-hidden="true" />
          {state === "sending" ? "Registering…" : "Register Now"}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
