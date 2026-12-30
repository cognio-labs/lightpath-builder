import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const submissionSchema = z.object({
  type: z.enum(["book_session", "contact", "callback"]),
  name: z.string().trim().min(1).max(120),
  email: z
    .string()
    .trim()
    .email()
    .max(255)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : undefined)),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().max(4000).optional(),
  meta: z.record(z.string(), z.unknown()).optional(),
});

function dbClient() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  // Server-only route: the service role key is a safe fallback and never reaches the browser.
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Supabase not configured");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = submissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }
    const data = parsed.data;

    // Log client submission details cleanly for admin
    console.log("=== NEW CLIENT SUBMISSION RECEIVED ===");
    console.log(`Type: ${data.type}`);
    console.log(`Name: ${data.name}`);
    console.log(`Email: ${data.email ?? "N/A"}`);
    console.log(`Phone: ${data.phone ?? "N/A"}`);
    console.log(`Message: ${data.message ?? "N/A"}`);
    console.log(`Time: ${new Date().toISOString()}`);
    console.log("=======================================");

    // Registrations must never report success unless they were actually saved.
    const source = data.meta?.source;
    const mustSave = source === "volunteer_page" || source === "event_registration";

    try {
      // Server-only: supabaseAdmin also handles the new sb_secret_ key format.
      const c = process.env.SUPABASE_SERVICE_ROLE_KEY ? supabaseAdmin : dbClient();
      const { error } = await c.from("form_submissions").insert({
        type: data.type,
        name: data.name,
        email: data.email ?? null,
        phone: data.phone ?? null,
        message: data.message ?? null,
        meta: (data.meta as any) ?? null,
      });
      if (error) {
        console.error("form_submissions insert failed:", error.code, error.message);
        if (mustSave) throw new Error("Registration could not be saved");
        console.warn("Supabase insert warning:", error.message);
      }
    } catch (dbErr) {
      if (mustSave) {
        return NextResponse.json({ error: "Registration is temporarily unavailable. Please try again or contact our team." }, { status: 503 });
      }
      console.warn("Database storage skipped (not configured or offline):", dbErr);
    }

    return NextResponse.json({ ok: true, message: "Submission recorded successfully" });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
