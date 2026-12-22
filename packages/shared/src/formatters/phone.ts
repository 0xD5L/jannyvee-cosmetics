/**
 * Strips non-digit characters while keeping leading "+" when requested.
 */
export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function formatTelHref(phone: string): string {
  const trimmed = phone.trim();
  const digits = normalizePhoneDigits(trimmed);
  if (!digits) return "";
  return trimmed.startsWith("+") ? `tel:+${digits}` : `tel:${digits}`;
}

/**
 * Formats a Nigerian or international number for wa.me links (digits only, no "+").
 * Converts local 0-prefixed 11-digit Nigerian numbers (e.g. 08162786216) to 2348162786216.
 */
export function toWhatsAppDigits(phone: string): string {
  const digits = normalizePhoneDigits(phone);
  if (digits.length === 11 && digits.startsWith("0")) {
    return `234${digits.slice(1)}`;
  }
  return digits;
}

export function formatWhatsAppHref(phone: string, message?: string): string {
  const digits = toWhatsAppDigits(phone);
  if (!digits) return "";
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
