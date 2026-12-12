import { isWeekend } from "../calendar/isWeekend";
import type { IsoDate } from "../calendar/isoDate";

/**
 * Checks whether letters are delivered and offices are open: Monday to Friday and not a holiday.
 * @param isoDate - The date.
 * @param holidays - Holidays of the canton.
 * @returns True on working days.
 */
export const isWorkingDay = (isoDate: IsoDate, holidays: ReadonlySet<IsoDate>): boolean =>
  !isWeekend(isoDate) && !holidays.has(isoDate);
