// The static demo links only to a deliberately configured public clinic page.
// No shared generic tenant, invitation token or booking flow is used here.
function configuredBookingLink() {
  const raw = process.env.UMEFCH_BOOKING_URL?.trim();
  if (!raw) return null;
  try {
    const value = new URL(raw);
    if (value.protocol !== 'https:' || value.username || value.password || value.search || value.hash ||
      !/\/online-booking\/?$/.test(value.pathname)) return null;
    return value.href;
  } catch {
    return null;
  }
}
export const bookingLink = configuredBookingLink();
