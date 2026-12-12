import { addDays } from "../calendar/addDays";
import type { IsoDate } from "../calendar/isoDate";

import { isWorkingDay } from "./isWorkingDay";

/**
 * Working days between posting and the start of the notice period. The Mieterinnen- und Mieterverband advises
 * posting a registered letter at least three working days before: one day in the post, then a pickup notice if
 * nobody is home, and the letter counts as received on the first day it could be collected.
 */
export const POSTING_WORKING_DAYS = 3;

/**
 * The last day to post the letter by registered mail.
 * @param noticeStarts - First day of the notice period.
 * @param holidays - Holidays of the canton.
 * @returns The third working day before the notice period starts.
 */
export const postingDeadline = (noticeStarts: IsoDate, holidays: ReadonlySet<IsoDate>): IsoDate => {
  let day = noticeStarts;
  let counted = 0;
  while (counted < POSTING_WORKING_DAYS) {
    day = addDays(day, -1);
    if (isWorkingDay(day, holidays)) counted += 1;
  }
  return day;
};
