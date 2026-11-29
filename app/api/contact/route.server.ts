import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { contactSchema, prettyPhone } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: NextRequest) {
  // 1. Rate limit (per IP)
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  const limited = rateLimit(`contact:${ip}`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: `Too many messages in a short time. Please try again in ${Math.ceil(limited.retryAfter / 60)} minutes.` },
      { status: 429, headers: { "Retry-After": String(limited.retryAfter) } },
    );
  }

  // 2. Parse
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // 3. Honeypot — pretend success so bots learn nothing
  if (body && typeof body === "object" && "company" in body && String((body as { company?: unknown }).company ?? "").trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // 4. Validate again on the server (same schema as the form)
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors: z.flattenError(parsed.error).fieldErrors },
      { status: 400 },
    );
  }
  const v = parsed.data;

  // 5. Send
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || `${siteConfig.name} Website <onboarding@resend.dev>`;
  if (!apiKey || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return NextResponse.json(
      { ok: false, error: "Our message service isn't set up yet." },
      { status: 500 },
    );
  }

  const rows: [string, string][] = [
    ["Name", v.name],
    ["Phone", prettyPhone(v.phone)],
    ["Email", v.email || "—"],
    ["Enquiry type", v.enquiryType],
    ["Date", v.date || "—"],
    ["Guests / quantity", v.guests || "—"],
  ];
  const text = `${rows.map(([k, val]) => `${k}: ${val}`).join("\n")}\n\nMessage:\n${v.message || "—"}`;
  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;color:#1a1512">
      <h2 style="margin:0 0 16px">New ${escape(v.enquiryType.toLowerCase())} enquiry</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows.map(([k, val]) => `<tr><td style="color:#7a6a5c">${k}</td><td><strong>${escape(val)}</strong></td></tr>`).join("")}
      </table>
      <p style="margin:20px 0 6px;color:#7a6a5c">Message</p>
      <p style="white-space:pre-wrap;margin:0">${escape(v.message || "—")}</p>
    </div>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((s) => s.trim()),
      replyTo: v.email || undefined,
      subject: `${v.enquiryType} — ${v.name} (${siteConfig.name} website)`,
      text,
      html,
    });
    if (error) {
      console.error("[contact] Resend error", error);
      return NextResponse.json({ ok: false, error: "We couldn't send your message right now." }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] send failed", err);
    return NextResponse.json({ ok: false, error: "We couldn't send your message right now." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
