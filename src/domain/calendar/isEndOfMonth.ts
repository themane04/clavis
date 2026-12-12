import { daysInMonth } from "./daysInMonth";
import type { IsoDate } from "./isoDate";

/**
 * Checks whether a date is the last day of its month.
 * @param isoDate - The date.
 * @returns True for 31 January, 28 February 2027, 30 April and so on.
 */
export const isEndOfMonth = (isoDate: IsoDate): boolean =>
  Number(isoDate.slice(8, 10)) === daysInMonth(Number(isoDate.slice(0, 4)), Number(isoDate.slice(5, 7)));
