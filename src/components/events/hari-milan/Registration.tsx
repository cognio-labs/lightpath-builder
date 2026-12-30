"use client";

import * as React from "react";
import { CalendarPlus, CircleCheck, ExternalLink, MapPin, Minus, Plus, Printer } from "lucide-react";
import { EVENT } from "./content";
import { Lotus } from "./Lotus";

type Pass = { passId: string; fullName: string; mobile: string; email: string; city: string; attendees: number };
type Fields = "fullName" | "mobile" | "email" | "city" | "attendees";

const STORAGE_KEY = "hms_2027_registrations_v1";
const EMPTY: Record<Fields, string> = { fullName: "", mobile: "", email: "", city: "", attendees: "1" };

function cleanMobile(value: string) {
  const d = value.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return d.slice(2);
  if (d.length === 11 && d.startsWith("0")) return d.slice(1);
  return d;
}

function validate(v: Record<Fields, string>) {
  const errors: Partial<Record<Fields, string>> = {};
  if (v.fullName.trim().length < 2) errors.fullName = "Please enter your full name.";
  if (!v.mobile.trim()) errors.mobile = "Please enter your 10-digit mobile number.";
  else if (!/^[6-9]\d{9}$/.test(cleanMobile(v.mobile))) errors.mobile = "Please enter a valid 10-digit Indian mobile number.";
  const email = v.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Please enter a valid email address or leave it blank.";
  if (v.city.trim().length < 2) errors.city = "Please enter your city.";
  const n = Number(v.attendees);
  if (!v.attendees.trim() || !Number.isInteger(n) || n < 1 || n > 25) errors.attendees = "Please enter a whole number between 1 and 25.";
  return errors;
}

function downloadCalendar() {
  const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const escape = (s: string) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Science Divine Foundation//Holi Milan Samaroh 2027//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${EVENT.slug}@sciencedivine.org`,
    `DTSTAMP:${stamp(EVENT.startIso)}`,
    `DTSTART:${stamp(EVENT.startIso)}`,
    `DTEND:${stamp(EVENT.endIso)}`,
    `SUMMARY:${escape(EVENT.title)}`,
    `DESCRIPTION:${escape(`${EVENT.tagline}. In the divine presence of ${EVENT.guru}. Please arrive on time to enjoy the complete programme.`)}`,
    `LOCATION:${escape(`${EVENT.venueName}, ${EVENT.venueAddress}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${EVENT.slug}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

function Field({ name, label, required, error, children }: { name: Fields; label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-[#2F2922] mb-1.5">
        {label} {required && <span className="text-[#B86B14]" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && <p id={`${name}-error`} className="mt-1.5 text-xs text-[#9E2A23]">{error}</p>}
    </div>
  );
}

const border = (error?: string) => (error ? "border-[#A6322B]" : "border-[#D5C9B4] hover:border-[#B5A58A] focus:border-[#B86B14]");

export function Registration() {
  const [passes, setPasses] = React.useState<Pass[]>([]);
  const [current, setCurrent] = React.useState<Pass | null>(null);
  const [showForm, setShowForm] = React.useState(true);
  const [values, setValues] = React.useState(EMPTY);
  const [errors, setErrors] = React.useState<Partial<Record<Fields, string>>>({});
  const [state, setState] = React.useState<"idle" | "sending" | "error">("idle");

  React.useEffect(() => {
    try {
      const saved: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(saved) && saved.length) {
        const list = saved.filter((p): p is Pass => !!p && typeof p.passId === "string" && typeof p.fullName === "string");
        if (!list.length) return;
        setPasses(list);
        setCurrent(list[0]);
        setShowForm(false);
      }
    } catch {
      // Storage is blocked or corrupt: just show the empty form.
    }
  }, []);

  const set = (key: Fields, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const step = (by: number) => set("attendees", String(Math.min(25, Math.max(1, (Number(values.attendees) || 1) + by))));

  const input = (name: Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input
      id={name}
      name={name}
      value={values[name]}
      onChange={(e) => set(name, e.target.value)}
      placeholder={label}
      aria-invalid={!!errors[name]}
      aria-describedby={errors[name] ? `${name}-error` : undefined}
      className={`w-full px-3.5 py-2.5 text-base bg-white border rounded-md text-[#1F1B16] placeholder:text-[#9A9081] transition-colors ${border(errors[name])}`}
      {...props}
    />
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(values);
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }
    const pass: Pass = {
      passId: `HMS27-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: values.fullName.trim(),
      mobile: cleanMobile(values.mobile),
      email: values.email.trim(),
      city: values.city.trim(),
      attendees: Number(values.attendees),
    };
    setState("sending");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: pass.fullName,
          phone: pass.mobile,
          email: pass.email || undefined,
          message: `Registration for ${EVENT.title}. City: ${pass.city}. Attendees: ${pass.attendees}. Pass: ${pass.passId}.`,
          meta: { source: "event_registration", event: EVENT.slug, city: pass.city, attendees: pass.attendees, passId: pass.passId },
        }),
      });
      if (!res.ok) throw new Error("not saved");
    } catch {
      setState("error");
      return;
    }
    const list = [pass, ...passes];
    setPasses(list);
    setCurrent(pass);
    setShowForm(false);
    setValues(EMPTY);
    setState("idle");
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // The registration is already saved on the server.
    }
  }

  const rows = [
    ["Date", EVENT.dateLabel],
    ["Time", EVENT.timeLabel],
  ];

  return (
    <section id="details" className="py-20 sm:py-28 bg-[#F2EDE3] border-y border-[#E2D7C5] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#8F4F08] mb-3">Event Details</p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.12] text-[#1F1B16]">Mark Your Calendar!</h2>
            <dl className="mt-9 divide-y divide-[#DDD2BE] border-y border-[#DDD2BE]">
              <div className="py-5">
                <dt className="text-xs font-medium text-[#6B6256] mb-1">Event</dt>
                <dd className="font-display lining-nums text-2xl font-semibold text-[#1F1B16]">{EVENT.title}</dd>
              </div>
              {rows.map(([term, value]) => (
                <div key={term} className="py-5">
                  <dt className="text-xs font-medium text-[#6B6256] mb-1">{term}</dt>
                  <dd className="text-base sm:text-lg font-medium text-[#1F1B16] tabular-nums">{value}</dd>
                </div>
              ))}
              <div className="py-5">
                <dt className="text-xs font-medium text-[#6B6256] mb-1">Venue</dt>
                <dd className="text-base sm:text-lg font-semibold text-[#1F1B16]">{EVENT.venueName}</dd>
                <dd className="mt-1 text-sm sm:text-base text-[#524A40] leading-relaxed">{EVENT.venueAddress}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={EVENT.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md bg-[#1F1B16] text-[#FAF8F4] hover:bg-[#383027] transition-colors whitespace-nowrap">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                Get Directions
                <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
              </a>
              <button type="button" onClick={downloadCalendar} className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md border border-[#BFAE93] text-[#1F1B16] hover:bg-[#E8DFCE] transition-colors whitespace-nowrap cursor-pointer">
                <CalendarPlus className="w-4 h-4 text-[#8F4F08]" aria-hidden="true" />
                Add to Calendar
              </button>
            </div>
          </div>

          <div id="register" className="lg:col-span-7 scroll-mt-24">
            {!showForm && current ? (
              <div data-testid="registration-confirmation" className="print-pass bg-[#FAF8F4] border border-[#D8C7AB] rounded-lg p-7 sm:p-10">
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E5DAC8]">
                  <div>
                    <div className="flex items-center gap-2 text-[#2E6A44] text-sm font-medium mb-2">
                      <CircleCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Registration Confirmed</span>
                    </div>
                    <h3 className="font-display lining-nums text-3xl font-semibold text-[#1F1B16] leading-tight">{EVENT.title}</h3>
                    <p className="text-sm text-[#5A5247] mt-1">{EVENT.hindiTitle} · {EVENT.guru}</p>
                  </div>
                  <Lotus className="w-12 h-9 text-[#B86B14] shrink-0" />
                </div>
                <dl className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 border-b border-[#E5DAC8]">
                  {[
                    ["Pass Reference", current.passId],
                    ["Number of Attendees", `${current.attendees} ${current.attendees === 1 ? "Guest" : "Guests"}`],
                    ["Full Name", current.fullName],
                    ["Mobile Number", `+91 ${current.mobile}`],
                    ["City", current.city],
                    ...(current.email ? [["Email Address", current.email]] : []),
                  ].map(([term, value]) => (
                    <div key={term}>
                      <dt className="text-xs text-[#6B6256]">{term}</dt>
                      <dd className="mt-1 text-base font-medium text-[#1F1B16] tabular-nums break-words">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="pt-5 text-sm text-[#5A5247] leading-relaxed">
                  <p><strong className="text-[#1F1B16] font-medium">When:</strong> {EVENT.dateLabel}, {EVENT.timeLabel}</p>
                  <p className="mt-1"><strong className="text-[#1F1B16] font-medium">Where:</strong> {EVENT.venueName}, {EVENT.venueAddress}</p>
                  <p className="mt-3 text-xs text-[#6B6256]">Please arrive on time to enjoy the complete programme. This pass is saved on your device.</p>
                </div>
                <div className="no-print mt-7 flex flex-wrap items-center gap-4">
                  <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-md bg-[#B86B14] text-white hover:bg-[#8F4F08] transition-colors whitespace-nowrap cursor-pointer">
                    <Printer className="w-4 h-4" aria-hidden="true" />
                    Print Entry Pass
                  </button>
                  <button type="button" onClick={() => setShowForm(true)} className="inline-flex items-center px-5 py-2.5 text-sm font-medium rounded-md border border-[#C8B99F] text-[#1F1B16] hover:bg-[#EFE8DB] transition-colors whitespace-nowrap cursor-pointer">
                    Register Another Family
                  </button>
                </div>
                {passes.length > 1 && (
                  <div className="no-print mt-7 pt-5 border-t border-[#E5DAC8]">
                    <p className="text-xs font-medium text-[#6B6256] mb-3 tabular-nums">
                      Saved Registrations on This Device ({passes.length} passes · {passes.reduce((n, p) => n + p.attendees, 0)} total guests)
                    </p>
                    <ul className="divide-y divide-[#EFE8DB]">
                      {passes.map((p, i) => (
                        <li key={`${p.passId}-${i}`} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                          <button type="button" onClick={() => setCurrent(p)} className={`text-left hover:text-[#8F4F08] transition-colors cursor-pointer ${p === current ? "font-semibold text-[#1F1B16]" : "text-[#5A5247]"}`}>
                            {p.fullName} · {p.city}
                          </button>
                          <span className="text-xs font-mono text-[#6B6256] tabular-nums shrink-0">{p.passId} · {p.attendees}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-[#FAF8F4] border border-[#DFD4C2] rounded-lg p-7 sm:p-10">
                <p className="text-sm font-medium text-[#8F4F08] mb-2">Registration</p>
                <h3 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.15] text-[#1F1B16]">Be a Part of This Divine Celebration!</h3>
                <p className="mt-3 text-sm sm:text-base text-[#524A40] leading-relaxed">
                  Reserve your presence at the {EVENT.title} and celebrate in the divine company of {EVENT.guru}. Fill in the registration form to confirm your participation.
                </p>
                <form onSubmit={onSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field name="fullName" label="Full Name" required error={errors.fullName}>
                      {input("fullName", "Full Name", { type: "text", required: true, autoComplete: "name", maxLength: 120 })}
                    </Field>
                    <Field name="mobile" label="Mobile Number" required error={errors.mobile}>
                      {input("mobile", "Mobile Number", { type: "tel", required: true, autoComplete: "tel", inputMode: "tel", maxLength: 20 })}
                    </Field>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field name="email" label="Email Address" error={errors.email}>
                      {input("email", "Email Address", { type: "email", autoComplete: "email", maxLength: 255 })}
                    </Field>
                    <Field name="city" label="City" required error={errors.city}>
                      {input("city", "City", { type: "text", required: true, autoComplete: "address-level2", maxLength: 80 })}
                    </Field>
                  </div>
                  <Field name="attendees" label="Number of Attendees" required error={errors.attendees}>
                    <div className="flex items-center gap-2 max-w-[220px]">
                      <button type="button" onClick={() => step(-1)} aria-label="Decrease number of attendees" className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-md border border-[#D5C9B4] bg-white text-[#1F1B16] hover:bg-[#F2EDE3] transition-colors cursor-pointer">
                        <Minus className="w-4 h-4" />
                      </button>
                      {input("attendees", "Number of Attendees", { type: "number", required: true, min: 1, max: 25, className: `w-full h-11 px-3 text-center text-base font-medium bg-white border rounded-md text-[#1F1B16] tabular-nums transition-colors ${border(errors.attendees)}` })}
                      <button type="button" onClick={() => step(1)} aria-label="Increase number of attendees" className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-md border border-[#D5C9B4] bg-white text-[#1F1B16] hover:bg-[#F2EDE3] transition-colors cursor-pointer">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </Field>
                  {state === "error" && (
                    <p role="alert" className="text-sm text-[#9E2A23]">
                      We could not save your registration. Please try again or call <a className="underline" href="tel:+919811847375">98118 47375</a>.
                    </p>
                  )}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                    <button type="submit" disabled={state === "sending"} className="inline-flex items-center justify-center px-8 py-3.5 text-sm sm:text-base font-medium rounded-md bg-[#B86B14] text-white hover:bg-[#8F4F08] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-wait">
                      {state === "sending" ? "Registering…" : "Register Now"}
                    </button>
                    {current && (
                      <button type="button" onClick={() => setShowForm(false)} className="text-sm font-medium text-[#5A5247] hover:text-[#1F1B16] underline underline-offset-4 cursor-pointer">
                        View Saved Pass ({current.passId})
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-[#6B6256] pt-1">Please arrive on time to enjoy the complete programme.</p>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
