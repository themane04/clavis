import { addDays } from "../calendar/addDays";
import type { IsoDate } from "../calendar/isoDate";

const LINE_LIMIT = 75;
const encoder = new TextEncoder();

/**
 * Escapes text for an iCalendar property value (RFC 5545, 3.3.11).
 * @param text - Plain text.
 * @returns The escaped text.
 */
const escapeText = (text: string): string =>
  text.replaceAll(/[\\;,]/g, (character) => `\\${character}`).replaceAll("\n", String.raw`\n`);

/**
 * Folds a content line at 75 octets without splitting a character (RFC 5545, 3.1).
 * @param line - Unfolded content line.
 * @returns The folded line, continuation lines start with a space.
 */
const fold = (line: string): string => {
  const parts: string[] = [];
  let current = "";
  let currentBytes = 0;
  for (const character of line) {
    const bytes = encoder.encode(character).length;
    const limit = parts.length === 0 ? LINE_LIMIT : LINE_LIMIT - 1;
    if (currentBytes + bytes > limit) {
      parts.push(current);
      current = "";
      currentBytes = 0;
    }
    current += character;
    currentBytes += bytes;
  }
  parts.push(current);
  return parts.join("\r\n ");
};

/**
 * Formats a date as an iCalendar DATE value.
 * @param isoDate - Date as `YYYY-MM-DD`.
 * @returns The date as `YYYYMMDD`.
 */
const icsDate = (isoDate: IsoDate): string => isoDate.replaceAll("-", "");

/**
 * Formats a moment as an iCalendar UTC DATE-TIME value.
 * @param date - The moment.
 * @returns The value as `YYYYMMDDTHHMMSSZ`.
 */
const icsTimestamp = (date: Date): string =>
  date
    .toISOString()
    .replaceAll(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

/** One all-day entry of the calendar file. */
export type IcsEvent = {
  /** Unique within the file and stable across downloads, so a calendar replaces instead of duplicating. */
  id: string;
  date: IsoDate;
  summary: string;
  description: string;
  /** Days before the date on which the calendar reminds, at 9 in the morning. */
  reminderDays?: number;
};

/**
 * A reminder in the morning some days before an all-day event (RFC 5545, 3.6.6).
 * @param event - The entry.
 * @returns The lines of the alarm, none without a reminder.
 */
const alarm = ({ reminderDays, summary }: IcsEvent): string[] =>
  reminderDays === undefined
    ? []
    : [
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:${escapeText(summary)}`,
        // Counted from midnight of the event's day: 15 hours before midnight is 9 in the morning
        `TRIGGER:-P${String(reminderDays - 1)}DT15H`,
        "END:VALARM",
      ];

/**
 * Creates an iCalendar file with one all-day event per entry.
 * @param events - The entries.
 * @param now - Creation time, written as DTSTAMP.
 * @returns The file content with CRLF line endings.
 */
export const createIcs = (events: readonly IcsEvent[], now: Date): string => {
  const stamp = icsTimestamp(now);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Clavis//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    ...events.flatMap((event) => [
      "BEGIN:VEVENT",
      `UID:${event.id}-${icsDate(event.date)}@clavis`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDate(event.date)}`,
      `DTEND;VALUE=DATE:${icsDate(addDays(event.date, 1))}`,
      `SUMMARY:${escapeText(event.summary)}`,
      `DESCRIPTION:${escapeText(event.description)}`,
      ...alarm(event),
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ];
  return `${lines.map(fold).join("\r\n")}\r\n`;
};
