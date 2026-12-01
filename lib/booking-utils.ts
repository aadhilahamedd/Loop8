import type { BookingGameKey, BookingSettingsConfig } from "./site-config";

export interface ShopNow {
  dateISO: string; // YYYY-MM-DD in shop timezone
  hour: number; // 0-23 in shop timezone
  minute: number; // 0-59 in shop timezone
}

export interface TimeSlot {
  startHour: number;
  endHour: number;
  startLabel: string;
  endLabel: string;
}

export interface BookingRequestPayload {
  customerName: string;
  customerPhone: string;
  gameKey: BookingGameKey;
  gameLabel: string;
  unit: string;
  unitCount: number;
  /** Applicable for PS5 multiplayer/team bookings (1-4 players) */
  playersLabel?: string;
  dateISO: string;
  dateFormatted: string;
  startTime: string;
  endTime: string;
  durationHours: number;
  totalAmount: number;
  currency: string;
}

/**
 * Returns the current date (YYYY-MM-DD), hour (0-23), and minute (0-59)
 * in the configured shop timezone — never relying on the visitor's local timezone.
 */
export function getShopNow(timezone: string, referenceDate: Date = new Date()): ShopNow {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(referenceDate);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "00";

  const year = get("year");
  const month = get("month");
  const day = get("day");
  const rawHour = parseInt(get("hour"), 10);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = parseInt(get("minute"), 10);

  return {
    dateISO: `${year}-${month}-${day}`,
    hour,
    minute,
  };
}

/**
 * Adds N days to an ISO date string (YYYY-MM-DD) safely using UTC calendar math.
 */
export function addDaysToISODate(dateISO: string, days: number): string {
  const [y, m, d] = dateISO.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

/**
 * Formats a 24h hour (0-24) into 12-hour format like "6:00 PM" or "12:00 PM".
 */
export function formatHour12(hour24: number): string {
  const normalized = ((hour24 % 24) + 24) % 24;
  const suffix = normalized >= 12 ? "PM" : "AM";
  const hour12 = normalized % 12 === 0 ? 12 : normalized % 12;
  return `${hour12}:00 ${suffix}`;
}

/**
 * Formats YYYY-MM-DD into short chip parts for quick mobile date selection.
 */
export function getDateChipParts(dateISO: string, todayISO: string) {
  const [y, m, d] = dateISO.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const weekday = new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC",
    weekday: "short",
  }).format(dt);
  const month = new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC",
    month: "short",
  }).format(dt);

  const tomorrowISO = addDaysToISODate(todayISO, 1);
  const badge =
    dateISO === todayISO
      ? "Today"
      : dateISO === tomorrowISO
      ? "Tomorrow"
      : weekday;

  return {
    badge,
    dayNum: String(d),
    month,
  };
}

/**
 * Formats YYYY-MM-DD into a clear human-readable date like "Fri, 27 Nov 2026".
 */
export function formatDisplayDate(dateISO: string): string {
  const [y, m, d] = dateISO.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(dt);
}

/**
 * Computes valid 1-hour booking slots for the given YYYY-MM-DD date
 * strictly within [openingHour, closingHour] in the shop's configured timezone.
 * - Never returns past dates' slots.
 * - For today, only returns strictly future hourly slots (if current time is 5:00 PM or 5:20 PM, next valid slot is 6:00 PM).
 * - Never allows a booking to extend past closingHour.
 */
export function getAvailableHourlySlots(
  dateISO: string,
  config: BookingSettingsConfig,
  referenceDate: Date = new Date()
): TimeSlot[] {
  const shopNow = getShopNow(config.timezone, referenceDate);

  // Reject past dates
  if (dateISO < shopNow.dateISO) {
    return [];
  }

  const lastStartHour = config.closingHour - config.durationHours;
  if (lastStartHour < config.openingHour) {
    return [];
  }

  let firstStartHour = config.openingHour;

  if (dateISO === shopNow.dateISO) {
    // If current time is e.g. 14:00 or 14:25, the 14:00 slot has already started/passed,
    // so the next valid hourly slot is 15:00 (shopNow.hour + 1).
    const nextValidHour = shopNow.hour + 1;
    firstStartHour = Math.max(config.openingHour, nextValidHour);
  }

  const slots: TimeSlot[] = [];
  for (let h = firstStartHour; h <= lastStartHour; h += 1) {
    const endHour = h + config.durationHours;
    if (endHour <= config.closingHour) {
      slots.push({
        startHour: h,
        endHour,
        startLabel: formatHour12(h),
        endLabel: formatHour12(endHour),
      });
    }
  }

  return slots;
}

/**
 * Generates the exact structured WhatsApp booking request message.
 */
export function buildWhatsAppBookingMessage(payload: BookingRequestPayload): string {
  const lines = [
    "LOOP 8 — BOOKING REQUEST",
    "",
    `Customer Name: ${payload.customerName}`,
    `Phone Number: ${payload.customerPhone}`,
    `Game: ${payload.gameLabel}`,
    `Table / Console: ${payload.unit}`,
  ];

  if (payload.playersLabel) {
    lines.push(`Players: ${payload.playersLabel}`);
  }

  lines.push(
    `Booking Date: ${payload.dateFormatted}`,
    `Start Time: ${payload.startTime}`,
    `End Time: ${payload.endTime}`,
    `Duration: ${payload.durationHours} Hour`,
    `Total Amount: ${payload.currency}${payload.totalAmount}`,
    "Booking Status: Pending Confirmation"
  );

  return lines.join("\n");
}

/**
 * Builds the official WhatsApp click-to-chat URL with properly URL-encoded message.
 * Returns null if no valid WhatsApp number is configured.
 */
export function buildWhatsAppBookingUrl(
  whatsappNumber: string | null,
  payload: BookingRequestPayload
): string | null {
  if (!whatsappNumber) return null;
  const digits = whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  const message = buildWhatsAppBookingMessage(payload);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
