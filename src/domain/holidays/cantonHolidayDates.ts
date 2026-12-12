import type { IsoDate } from "../calendar/isoDate";

import { resolveHolidays } from "./resolveHolidays";
import type { Canton } from "./types";

/**
 * Every holiday date of a canton in a range of years. Regions are merged and both tiers count, so a deadline moves
 * to the earlier working day wherever the canton has a holiday: early is safe, late is not.
 * @param canton - The canton.
 * @param firstYear - First full year.
 * @param lastYear - Last full year.
 * @returns The holiday dates.
 */
export const cantonHolidayDates = (canton: Canton, firstYear: number, lastYear: number): ReadonlySet<IsoDate> => {
  const dates = new Set<IsoDate>();
  for (let year = firstYear; year <= lastYear; year += 1) {
    for (const region of canton.regions) {
      for (const holiday of resolveHolidays(region, year)) dates.add(holiday.date);
    }
  }
  return dates;
};
