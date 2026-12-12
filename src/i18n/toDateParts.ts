import type { IsoDate } from "../domain/calendar/isoDate";
import { isoWeekday } from "../domain/calendar/isoWeekday";

import type { DateParts } from "./types";

/**
 * Splits a date into the parts the date formats need.
 * @param date - The date.
 * @returns Day, month, year and ISO weekday.
 */
export const toDateParts = (date: IsoDate): DateParts => ({
  day: Number(date.slice(8, 10)),
  month: Number(date.slice(5, 7)),
  year: Number(date.slice(0, 4)),
  weekday: isoWeekday(date),
});
