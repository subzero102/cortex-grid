/**
 * Central site-wide contact details.
 *
 * `PHONE_DISPLAY` / `WHATSAPP_DISPLAY_NUMBER` are the privacy-masked values
 * shown on the public site (e.g. +971****7745).
 * `WHATSAPP_NUMBER` holds the full E.164 digits used for `tel:` links and
 * WhatsApp deep links (https://wa.me/<number>).
 */
export const PHONE_DISPLAY = "+971****7745";
export const PHONE_TEL_HREF = "tel:+971****7745";

export const WHATSAPP_DISPLAY_NUMBER = "+971****7745";
export const WHATSAPP_NUMBER = "971585507745";

export const WHATSAPP_MESSAGE =
  "Hi Cortex Grid Consulting — I'd like to schedule a consultation / AI Efficiency Audit.";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
