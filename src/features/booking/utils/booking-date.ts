/**
 * Formats a browser-local Date as a Java LocalDateTime string.
 *
 * Example:
 * 2026-11-20T09:30:00
 *
 * No Z suffix and no timezone offset are appended.
 */
export function toLocalDateTimeString(date: Date): string {
  if (Number.isNaN(date.getTime())) {
    throw new Error("Cannot format an invalid date.");
  }

  const pad = (value: number) => String(value).padStart(2, "0");

  return [
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    `${pad(date.getHours())}:${pad(date.getMinutes())}:00`,
  ].join("T");
}

/**
 * Converts a datetime-local input value into a Java LocalDateTime string.
 */
export function normalizeLocalDateTime(value: string): string {
  if (!value) {
    throw new Error("A date and time are required.");
  }

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    throw new Error("The selected date and time is invalid.");
  }

  return toLocalDateTimeString(parsed);
}

/**
 * Returns the minimum value accepted by a datetime-local input.
 */
export function getMinimumBookingDateTime(): string {
  const now = new Date();

  now.setSeconds(0, 0);

  return toLocalDateTimeString(now).slice(0, 16);
}
