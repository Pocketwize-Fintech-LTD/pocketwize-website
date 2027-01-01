import { Resend } from "resend";
import { NextResponse } from "next/server";

/**
 * "Contact us" form (owner, 1 Jan 2027): the message is emailed to the team, with the sender's
 * address as reply-to so the team can answer straight from their inbox. Nothing is stored.
 */
let resendClient: Resend | null = null;
function getResend(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!resendClient) resendClient = new Resend(process.env.RESEND_API_KEY);
  return resendClient;
}

// Best effort per server instance: 5 messages an hour from one address.
const sent = new Map<string, { count: number; resetAt: number }>();
function limited(ip: string): boolean {
  const now = Date.now();
  const e = sent.get(ip);
  if (!e || e.resetAt < now) {
    if (sent.size > 5000) sent.clear();
    sent.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 });
    return false;
  }
  e.count += 1;
  return e.count > 5;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim().slice(0, max) : "";

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  // Bots fill the hidden "website" field; people never see it. Pretend it worked.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 254).toLowerCase();
  const message = clean(body.message, 3000);
  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json({ error: "Please tell us a little more (10 characters or more)." }, { status: 400 });
  }

  const resend = getResend();
  const to = process.env.CONTACT_EMAIL || process.env.NOTIFY_EMAIL;
  if (!resend || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_EMAIL/NOTIFY_EMAIL is not set");
    return NextResponse.json(
      { error: "We couldn't send your message. Please email hello@getpocketwize.com." },
      { status: 503 },
    );
  }
  try {
    await resend.emails.send({
      from: "Pocketwize Website <contact@getpocketwize.com>",
      to,
      replyTo: email,
      subject: `Website message from ${name}`,
      text: [`Name:  ${name}`, `Email: ${email}`, ``, message, ``, `Sent ${new Date().toISOString()}`].join("\n"),
    });
  } catch (err) {
    console.error("[contact] send failed", (err as Error).message);
    return NextResponse.json(
      { error: "We couldn't send your message. Please try again, or email hello@getpocketwize.com." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
