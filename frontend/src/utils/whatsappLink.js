/**
 * Builds a WhatsApp click-to-chat link.
 * @param {string} phone - Phone number in international format, digits only (e.g. "15551234567").
 * @param {string} message - Pre-filled message text.
 * @returns {string} A wa.me URL.
 */
export function whatsappLink(phone, message = "") {
  const cleanPhone = String(phone).replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}${
    encodedMessage ? `?text=${encodedMessage}` : ""
  }`;
}

/** Default dealer WhatsApp number and greeting, used by FloatingWhatsApp.jsx */
export const DEALER_WHATSAPP_NUMBER = "6285710475890";
export const DEFAULT_WHATSAPP_MESSAGE =
  "Halo Mr A Rent Car, saya ingin booking sewa mobil premium.";
