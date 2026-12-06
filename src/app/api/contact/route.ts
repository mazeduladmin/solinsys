import { NextResponse } from "next/server";

/**
 * Contact form endpoint — backend-ready integration point.
 *
 * Flow:
 *   1. Validate the payload server-side (never trust the client).
 *   2. Reject obvious spam (honeypot field, too-fast submissions, link spam).
 *   3. Forward to CONTACT_WEBHOOK_URL when configured (CRM / Zapier / Make /
 *      email adapter). When no channel is configured the message is accepted
 *      and logged — wire up an adapter before going live.
 *
 * Replace `deliver()` with the delivery mechanism of your choice.
 */

const MAX_LENGTHS = {
  name: 120,
  email: 200,
  phone: 40,
  company: 120,
  service: 80,
  budget: 60,
  message: 5000,
} as const;

/** Simple in-memory rate limit (per instance). */
const hits = new Map<string, { count: number; at: number }>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 8;

function rateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || now - entry.at > WINDOW_MS) {
    hits.set(key, { count: 1, at: now });
    return false;
  }
  entry.count += 1;
  if (hits.size > 500) hits.clear();
  return entry.count > MAX_PER_WINDOW;
}

type Payload = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  budget?: string;
  message?: string;
  /** Honeypot — must stay empty. */
  website?: string;
  /** Client-side timestamp (ms) of when the form mounted. */
  mountedAt?: number;
};

function validate(body: Payload): Record<string, string> {
  const errors: Record<string, string> = {};
  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const service = (body.service ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2) errors.name = "Please enter your full name.";
  else if (name.length > MAX_LENGTHS.name) errors.name = "Name is too long.";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  } else if (email.length > MAX_LENGTHS.email) {
    errors.email = "Email address is too long.";
  }

  const digits = phone.replace(/[^\d]/g, "");
  if (digits.length < 7 || digits.length > 15) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!service) errors.service = "Please choose a service.";

  if (message.length < 20) {
    errors.message = "Tell us a little more — at least 20 characters.";
  } else if (message.length > MAX_LENGTHS.message) {
    errors.message = "Message is too long.";
  }

  for (const key of ["name", "email", "phone", "company", "service", "budget"] as const) {
    const value = body[key];
    if (typeof value === "string" && value.length > MAX_LENGTHS[key]) {
      errors[key] = "Value is too long.";
    }
  }

  return errors;
}

async function deliver(payload: Record<string, string>): Promise<void> {
  const webhook = process.env.CONTACT_WEBHOOK_URL;

  if (webhook) {
    await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "solinsys-website",
        submittedAt: new Date().toISOString(),
        ...payload,
      }),
    });
    return;
  }

  // No delivery channel configured yet — surface it clearly in server logs.
  console.info(
    "[contact] no CONTACT_WEBHOOK_URL configured; submission captured but not forwarded:",
    JSON.stringify(payload),
  );
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Too many submissions. Please try again shortly." },
      { status: 429 },
    );
  }

  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  // Honeypot: real users never fill this hidden field.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, message: "Thank you — your message has been received." });
  }

  // Submitted suspiciously fast → almost certainly a bot.
  const mountedAt = Number(body.mountedAt);
  if (Number.isFinite(mountedAt) && mountedAt > 0 && Date.now() - mountedAt < 2500) {
    return NextResponse.json(
      { ok: false, message: "Please take a moment to complete the form." },
      { status: 400 },
    );
  }

  const errors = validate(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "Please correct the highlighted fields.", errors },
      { status: 400 },
    );
  }

  const message = (body.message ?? "").trim();
  const linkCount = (message.match(/https?:\/\//g) ?? []).length;
  if (linkCount > 3) {
    return NextResponse.json(
      { ok: false, message: "Please remove the extra links from your message." },
      { status: 400 },
    );
  }

  try {
    await deliver({
      name: (body.name ?? "").trim(),
      email: (body.email ?? "").trim(),
      phone: (body.phone ?? "").trim(),
      company: (body.company ?? "").trim(),
      service: (body.service ?? "").trim(),
      budget: (body.budget ?? "").trim(),
      message,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "We could not send your message right now. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thank you — your message has been received. We will get back to you shortly.",
  });
}
