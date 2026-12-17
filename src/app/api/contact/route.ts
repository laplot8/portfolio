import { NextResponse } from "next/server";
import { Resend } from "resend";

import { personal } from "@/lib/data";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  timestamps.push(now);

  if (timestamps.length > RATE_LIMIT_MAX) return true;

  requestLog.set(ip, timestamps);
  if (requestLog.size > 5000) requestLog.clear();
  return false;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages sent. Please try again later." },
      { status: 429 },
    );
  }

  const body = await request.json().catch(() => null);

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const honeypot =
    typeof body?.portfolio_topic_confirm === "string"
      ? body.portfolio_topic_confirm.trim()
      : "";

  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (
    !name ||
    !email ||
    !message ||
    name.length > 100 ||
    message.length > 5000 ||
    email.length > 254 ||
    /[\r\n]/.test(name) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return NextResponse.json(
      { error: "Check your name, email and message." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL || personal.email;
  if (!apiKey)
    return NextResponse.json({ error: "Email unavailable" }, { status: 503 });

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: `Umar Azam Portfolio <${from}>`,
      to: personal.email,
      replyTo: email,
      subject: `Portfolio enquiry from ${name}`,
      text: `${name} <${email}>\n\n${message}`,
    });
    if (!error) return NextResponse.json({ ok: true });
  } catch {
    // Return the same response for transport and provider failures.
  }
  return NextResponse.json({ error: "Email delivery failed" }, { status: 502 });
}
