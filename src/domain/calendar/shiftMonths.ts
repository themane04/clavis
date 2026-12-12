import { daysInMonth } from "./daysInMonth";
import { endOfMonth } from "./endOfMonth";
import { isEndOfMonth } from "./isEndOfMonth";
import type { IsoDate } from "./isoDate";
import { makeIsoDate } from "./makeIsoDate";

/**
 * Moves a date by whole months the way notice periods are counted: the last day of a month stays the last day
 * (30 June minus three months is 31 March), any other day keeps its number and is capped at the month's length.
 * @param isoDate - The date.
 * @param months - Months to add, negative to go back.
 * @returns The shifted date.
 */
export const shiftMonths = (isoDate: IsoDate, months: number): IsoDate => {
  const monthIndex = Number(isoDate.slice(0, 4)) * 12 + Number(isoDate.slice(5, 7)) - 1 + months;
  const year = Math.floor(monthIndex / 12);
  const month = (monthIndex % 12) + 1;
  if (isEndOfMonth(isoDate)) return endOfMonth(year, month);
  return makeIsoDate(year, month, Math.min(Number(isoDate.slice(8, 10)), daysInMonth(year, month)));
};
