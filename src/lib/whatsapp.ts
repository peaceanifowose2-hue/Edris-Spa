import { businessConfig } from "@/config/business";

export interface BookingEnquiryPayload {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  location: string;
  message?: string;
}

/**
 * Generates a WhatsApp wa.me link pointing strictly to the official
 * Edris Mobile Massage WhatsApp number (+233 57 051 5128).
 */
export function buildWhatsAppUrl(prefilledText?: string): string {
  const base = businessConfig.whatsappUrl;
  const cleaned = prefilledText?.trim();
  if (!cleaned) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(cleaned)}`;
}

export function buildGeneralEnquiryMessage(): string {
  return `Hello ${businessConfig.name}, I would like to enquire about your mobile massage services and appointment availability in Accra.`;
}

export function buildServiceEnquiryMessage(
  serviceName: string,
  isVerified: boolean
): string {
  const statusLine = isVerified
    ? `I would like to enquire about booking a ${serviceName}.`
    : `I saw ${serviceName} listed on your website and would like to enquire if it is available, along with pricing and duration.`;

  return `Hello ${businessConfig.name}, ${statusLine} Please let me know your available appointment times.`;
}

export function buildAreaEnquiryMessage(area: string): string {
  const trimmed = area.trim();
  if (!trimmed) {
    return `Hello ${businessConfig.name}, I would like to check if you offer mobile massage visits in my area in Accra.`;
  }
  return `Hello ${businessConfig.name}, I would like to check if mobile massage appointments are available in ${trimmed}. Thank you!`;
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const dateObj = new Date(year, month, day);
  if (Number.isNaN(dateObj.getTime())) return isoDate;
  return dateObj.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatReadableTime(time24: string): string {
  if (!time24) return "";
  const [hStr, mStr] = time24.split(":");
  const hours = Number(hStr);
  const minutes = Number(mStr);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return time24;
  const period = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  const displayMinute = String(minutes).padStart(2, "0");
  return `${displayHour}:${displayMinute} ${period}`;
}

export function buildBookingEnquiryMessage(
  data: BookingEnquiryPayload
): string {
  const lines = [
    `Hello ${businessConfig.name},`,
    "",
    "I would like to submit a mobile massage booking enquiry:",
    "",
    `• Name: ${data.name.trim()}`,
    `• Phone: ${data.phone.trim()}`,
    `• Preferred Service: ${data.service.trim()}`,
    `• Preferred Date: ${formatReadableDate(data.date)}`,
    `• Preferred Time: ${formatReadableTime(data.time)}`,
    `• Location: ${data.location.trim()}`,
  ];

  const extra = data.message?.trim();
  if (extra) {
    lines.push(`• Additional Notes: ${extra}`);
  }

  lines.push(
    "",
    "I understand this request is subject to direct confirmation and pricing details from your team. Please let me know if this works. Thank you!"
  );

  return lines.join("\n");
}
