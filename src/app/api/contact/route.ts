import { NextResponse } from "next/server";
import { Resend } from "resend";
import { personal } from "@/lib/data";

const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "laplot8@gmail.com";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  timestamps.push(now);

  if (timestamps.length > RATE_LIMIT_MAX) return true;

  requestLog.set(ip, timestamps);
  if (requestLog.size > 5000) requestLog.clear();
  return false;
}

function buildEmailHtml({
  name,
  email,
  phone,
  message,
  timestamp,
}: {
  name: string;
  email: string;
  phone: string;
  message: string;
  timestamp: string;
}) {
  const replyToEmail = `mailto:${email}?subject=Re:%20Your%20portfolio%20message&body=Hi%20${encodeURIComponent(name)},%0A%0A`;
  const replyToPhone = `tel:${phone.replace(/\s/g, "")}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Portfolio Message</title>
</head>
<body style="margin:0;padding:0;background:#08080c;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#08080c;padding:40px 20px;">
    <tr>
      <td align="center">
        <!-- Main Card -->
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background:#101016;border-radius:16px;border:1px solid rgba(255,255,255,0.08);overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="padding:32px 40px 24px;border-bottom:1px solid rgba(255,255,255,0.08);">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td>
                    <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#f5a524;"></span>
                    <span style="font-size:16px;font-weight:700;color:#f3f3f6;margin-left:8px;letter-spacing:-0.5px;">Umar Azam</span>
                    <span style="font-size:12px;color:#9494a3;margin-left:4px;">&middot; Portfolio</span>
                  </td>
                  <td align="right">
                    <span style="display:inline-block;padding:4px 12px;border-radius:20px;background:rgba(245,165,36,0.1);border:1px solid rgba(245,165,36,0.3);font-size:11px;color:#f5a524;font-weight:600;">NEW MESSAGE</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Sender Info -->
          <tr>
            <td style="padding:32px 40px 0;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <!-- Avatar -->
                  <td width="56" valign="top">
                    <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#f5a524,#2dd4bf);display:flex;align-items:center;justify-content:center;">
                      <span style="font-size:20px;font-weight:700;color:#08080c;line-height:48px;text-align:center;width:48px;">${name.charAt(0).toUpperCase()}</span>
                    </div>
                  </td>
                  <!-- Name & Email -->
                  <td valign="top" style="padding-left:16px;">
                    <p style="margin:0;font-size:18px;font-weight:700;color:#f3f3f6;letter-spacing:-0.3px;">${escapeHtml(name)}</p>
                    <p style="margin:4px 0 0;font-size:13px;color:#9494a3;">
                      <a href="mailto:${escapeHtml(email)}" style="color:#f5a524;text-decoration:none;">${escapeHtml(email)}</a>
                      <span style="margin:0 6px;color:#9494a3;">&middot;</span>
                      <a href="tel:${escapeHtml(phone).replace(/\s/g, "")}" style="color:#f5a524;text-decoration:none;">${escapeHtml(phone)}</a>
                    </p>
                  </td>
                  <!-- Timestamp -->
                  <td valign="top" align="right">
                    <p style="margin:0;font-size:11px;color:#9494a3;font-family:monospace;">${timestamp}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:24px 40px 0;">
              <div style="height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.12) 30%,rgba(245,165,36,0.4) 50%,rgba(255,255,255,0.12) 70%,transparent);"></div>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding:24px 40px;">
              <p style="margin:0 0 8px;font-size:11px;color:#f5a524;font-weight:600;text-transform:uppercase;letter-spacing:1.5px;font-family:monospace;">MESSAGE</p>
              <div style="padding:20px 24px;background:#08080c;border-radius:12px;border:1px solid rgba(255,255,255,0.06);">
                <p style="margin:0;font-size:15px;color:#f3f3f6;line-height:1.7;white-space:pre-wrap;">${escapeHtml(message)}</p>
              </div>
            </td>
          </tr>

          <!-- Reply Buttons: Email + Phone -->
          <tr>
            <td style="padding:8px 40px 32px;" align="center">
              <!-- Two Buttons Side by Side -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:440px;margin:0 auto;">
                <tr>
                  <td align="center" style="padding-bottom:10px;">
                    <a href="${replyToEmail}" target="_blank" style="display:inline-block;padding:12px 28px;background:#f5a524;color:#08080c;font-size:14px;font-weight:700;text-decoration:none;border-radius:50px;letter-spacing:-0.2px;min-width:160px;">
                      Reply via Email
                    </a>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-top:2px;">
                    <a href="${replyToPhone}" style="display:inline-block;padding:12px 28px;background:#1a1a24;color:#f3f3f6;font-size:14px;font-weight:600;text-decoration:none;border-radius:50px;border:1px solid rgba(255,255,255,0.12);min-width:160px;">
                      Reply via Phone
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:16px 0 0;font-size:12px;color:#9494a3;">
                Or reply directly to
                <a href="mailto:${escapeHtml(email)}" style="color:#f5a524;text-decoration:none;">${escapeHtml(email)}</a>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 40px;border-top:1px solid rgba(255,255,255,0.08);background:#0c0c10;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td>
                    <p style="margin:0;font-size:11px;color:#9494a3;font-family:monospace;">
                      Sent via umarazam.dev &middot; Portfolio Contact Form
                    </p>
                  </td>
                  <td align="right">
                    <p style="margin:0;font-size:11px;color:#9494a3;font-family:monospace;">
                      Gujranwala, PK &middot; PKT (UTC+5)
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages sent. Please try again later." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const honeypot =
    typeof body?.portfolio_topic_confirm === "string"
      ? body.portfolio_topic_confirm.trim()
      : "";

  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (!name || !email || !phone || !message) {
    return NextResponse.json(
      { error: "Name, email, phone, and message are all required." },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "The contact form isn't wired to an email provider yet. Please reach out directly instead.",
        code: "NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const timestamp = new Date().toLocaleString("en-PK", {
    timeZone: "Asia/Karachi",
    dateStyle: "medium",
    timeStyle: "short",
  });

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Umar Azam Portfolio <onboarding@resend.dev>",
      to: TO_EMAIL,
      replyTo: email,
      subject: `New message from ${name} — Portfolio Contact`,
      html: buildEmailHtml({ name, email, phone, message, timestamp }),
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        { error: "Something went wrong sending your message. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form send failed:", err);
    return NextResponse.json(
      { error: "Something went wrong sending your message. Please try again." },
      { status: 502 }
    );
  }
}
