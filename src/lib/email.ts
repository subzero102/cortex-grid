import nodemailer from "nodemailer";

export const DEFAULT_CONTACT_EMAIL = "alliances@cortexgridconsulting.com";

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  /** RFC 5322 sender, e.g. `Cortex Grid Inquiries <alliances@cortexgridconsulting.com>` */
  from: string;
}

/**
 * Normalize SMTP_FROM into a value nodemailer can use as a real sender.
 *
 * A display-name-only value (e.g. `SMTP_FROM="Cortex Grid Inquiries"`) makes
 * nodemailer emit `MAIL FROM:<>` with no From header, which receiving servers
 * reject. When no address is present we fall back to the authenticated user.
 */
export function resolveFromAddress(value: string | undefined, user: string): string {
  const fallback = `"Cortex Grid Inquiries" <${user}>`;
  const raw = (value ?? "").trim();
  if (!raw) {
    return fallback;
  }

  // If the entire value was wrapped in quotes by the environment (for example
  // `docker run -e 'SMTP_FROM="Name <addr>"'`), strip them so nodemailer does
  // not fold the address into the display name.
  const unwrapped =
    raw.length > 1 && raw.startsWith('"') && raw.endsWith('"') ? raw.slice(1, -1).trim() : raw;

  return unwrapped.includes("@") ? unwrapped : fallback;
}

export function readSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  const port = Number(process.env.SMTP_PORT) || 465;
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.trim().toLowerCase() === "true"
    : port === 465;

  return {
    host,
    port,
    secure,
    user,
    pass,
    from: resolveFromAddress(process.env.SMTP_FROM, user),
  };
}

export function createSmtpTransport(config: SmtpConfig) {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    // Fail fast instead of letting a blocked port hang the request.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
}

/** Extract the useful, non-secret fields from a nodemailer / SMTP error. */
export function describeError(error: unknown): Record<string, unknown> {
  if (error && typeof error === "object") {
    const err = error as Record<string, unknown>;
    return {
      message: err.message,
      code: err.code,
      command: err.command,
      responseCode: err.responseCode,
      response: err.response,
    };
  }
  return { message: String(error) };
}

/** Escape visitor-supplied text before interpolating it into an HTML email. */
export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
