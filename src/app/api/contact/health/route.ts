import { NextResponse, connection } from "next/server";
import { timingSafeEqual } from "node:crypto";
import {
  DEFAULT_CONTACT_EMAIL,
  createSmtpTransport,
  describeError,
  readSmtpConfig,
} from "@/lib/email";

function tokenMatches(provided: string, expected: string): boolean {
  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);

  if (providedBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return timingSafeEqual(providedBuffer, expectedBuffer);
}

/**
 * GET /api/contact/health
 *
 * Credential check for the contact-form email transports. Runs
 * `transporter.verify()` (connect + EHLO + AUTH, no message sent) so SMTP
 * problems can be diagnosed without submitting the public form.
 *
 * Requires CONTACT_HEALTH_TOKEN; returns 404 when it is not configured.
 */
export async function GET(request: Request) {
  // verify() performs network I/O and must never run during the build.
  await connection();

  const expectedToken = process.env.CONTACT_HEALTH_TOKEN?.trim();
  if (!expectedToken) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const url = new URL(request.url);
  const providedToken =
    request.headers.get("x-health-token") || url.searchParams.get("token") || "";

  if (!tokenMatches(providedToken, expectedToken)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const smtp = readSmtpConfig();
  const recipient = process.env.CONTACT_NOTIFICATION_EMAIL?.trim() || DEFAULT_CONTACT_EMAIL;

  const base = {
    transports: {
      smtp: Boolean(smtp),
      resend: Boolean(process.env.RESEND_API_KEY),
      webhook: Boolean(process.env.LEAD_NOTIFICATION_WEBHOOK_URL),
    },
    recipient,
    smtp: smtp
      ? {
          host: smtp.host,
          port: smtp.port,
          secure: smtp.secure,
          user: smtp.user,
          from: smtp.from,
          passwordConfigured: Boolean(smtp.pass),
        }
      : null,
  };

  if (!smtp) {
    return NextResponse.json(
      { ok: false, ...base, verify: { skipped: "SMTP is not configured" } },
      { status: 200 }
    );
  }

  try {
    const transporter = createSmtpTransport(smtp);
    await transporter.verify();

    return NextResponse.json(
      { ok: true, ...base, verify: { ok: true } },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { ok: false, ...base, verify: { ok: false, error: describeError(error) } },
      { status: 503 }
    );
  }
}
