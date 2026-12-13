/**
 * Central site-wide constants.
 *
 * Every canonical fact (domain, legal name, license, phone, email) lives here so
 * that structured data, metadata, sitemap, robots and UI copy cannot drift apart.
 *
 * `PHONE_DISPLAY` is the public phone number rendered in the UI.
 * `PHONE_NUMBER` holds the same number as E.164 digits (no `+`) for `tel:` links
 * and machine-readable structured data.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://cortexgridconsulting.com"
).replace(/\/$/, "");

export const SITE_NAME = "Cortex Grid Consulting FZ-LLC";
export const SITE_SHORT_NAME = "Cortex Grid Consulting";
export const LEGAL_NAME = "Cortex Grid Consulting FZ-LLC";
export const LICENSE_NUMBER = "47038066";
export const CONTACT_EMAIL = "alliances@cortexgridconsulting.com";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const PHONE_DISPLAY = "+971585507745";
export const PHONE_NUMBER = "971585507745";
export const PHONE_TEL_HREF = `tel:+${PHONE_NUMBER}`;

export const WHATSAPP_DISPLAY_NUMBER = PHONE_DISPLAY;
export const WHATSAPP_NUMBER = PHONE_NUMBER;

export const WHATSAPP_MESSAGE =
  "Hi Cortex Grid Consulting — I'd like to schedule a consultation / AI Efficiency Audit.";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const OG_IMAGE = "/og-image.png";
export const OG_IMAGE_ALT =
  "Cortex Grid Consulting FZ-LLC — Enterprise IT & Cost-Effective AI Operations";

/** ISO date used for pages whose content was last reviewed/edited. */
export const CONTENT_UPDATED = "2026-12-13";
export const CONTENT_UPDATED_LABEL = "13 December 2026";

/** ISO date of the site's first production release (git: 2026-10-17). */
export const SITE_PUBLISHED = "2026-10-17";
export const SITE_PUBLISHED_LABEL = "17 October 2026";

/** ISO date matching the visible "Last Updated: October 2026" on legal pages. */
export const LEGAL_UPDATED = "2026-10-01";
export const LEGAL_UPDATED_LABEL = "October 2026";
