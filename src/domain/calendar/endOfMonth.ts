import { daysInMonth } from "./daysInMonth";
import type { IsoDate } from "./isoDate";
import { makeIsoDate } from "./makeIsoDate";

/**
 * The last day of a month.
 * @param year - Full year.
 * @param month - Month from 1 to 12.
 * @returns The date of the last day.
 */
export const endOfMonth = (year: number, month: number): IsoDate => makeIsoDate(year, month, daysInMonth(year, month));
