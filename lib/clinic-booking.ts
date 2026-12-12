// The site links only to a deliberately configured public clinic page.
// No shared generic tenant, invitation token or booking flow is used here.
export function validBookingLink(value?: string | null) {
  const raw = value?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash ||
      !/\/online-booking\/?$/.test(url.pathname)) return null;
    return url.href;
  } catch {
    return null;
  }
}

/** Honduran numbers only, with or without the 504 country code. */
export function hondurasNumber(value?: string | null) {
  const digits = (value ?? '').replace(/\D/g, '');
  if (/^\d{8}$/.test(digits)) return `504${digits}`;
  return /^504\d{8}$/.test(digits) ? digits : null;
}
