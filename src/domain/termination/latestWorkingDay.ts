import { addDays } from "../calendar/addDays";
import type { IsoDate } from "../calendar/isoDate";

import { isWorkingDay } from "./isWorkingDay";

/**
 * The last working day on or before a date. A deadline on a Saturday, Sunday or holiday moves to the working day
 * before, because nobody can receive the letter that day (Mieterinnen- und Mieterverband).
 * @param isoDate - The deadline.
 * @param holidays - Holidays of the canton.
 * @returns The same date or the working day before.
 */
export const latestWorkingDay = (isoDate: IsoDate, holidays: ReadonlySet<IsoDate>): IsoDate => {
  let day = isoDate;
  while (!isWorkingDay(day, holidays)) day = addDays(day, -1);
  return day;
};
