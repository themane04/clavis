import { addDays } from "../calendar/addDays";
import { endOfMonth } from "../calendar/endOfMonth";
import type { IsoDate } from "../calendar/isoDate";
import { makeIsoDate } from "../calendar/makeIsoDate";
import { shiftMonths } from "../calendar/shiftMonths";

import type { TerminationDate, TerminationRule } from "./types";

/** Length of a lease period without local custom (Art. 266c OR). */
const LEASE_PERIOD_MONTHS = 3;

/**
 * The end date a month-based rule allows in one month, if any.
 * @param rule - A rule other than lease periods.
 * @param year - Full year.
 * @param month - Month from 1 to 12.
 * @returns The end date, or undefined when the month has none.
 */
const endDateIn = (
  rule: Exclude<TerminationRule, { kind: "leasePeriods" }>,
  year: number,
  month: number,
): TerminationDate | undefined => {
  switch (rule.kind) {
    case "monthEnds": {
      return rule.exceptDecember && month === 12 ? undefined : { date: endOfMonth(year, month), noon: false };
    }
    case "months": {
      return (rule.months as readonly number[]).includes(month)
        ? { date: endOfMonth(year, month), noon: false }
        : undefined;
    }
    case "firstOfMonths": {
      return (rule.months as readonly number[]).includes(month)
        ? { date: makeIsoDate(year, month, 1), noon: true }
        : undefined;
    }
  }
};

/**
 * The ends of the three-month lease periods within a range.
 * @param leaseStart - First day of the lease.
 * @param from - First day of the range.
 * @param to - Last day of the range.
 * @returns The end dates in the range, in order.
 */
const leasePeriodEnds = (leaseStart: IsoDate, from: IsoDate, to: IsoDate): TerminationDate[] => {
  const dates: TerminationDate[] = [];
  for (let period = 1; ; period += 1) {
    const date = addDays(shiftMonths(leaseStart, period * LEASE_PERIOD_MONTHS), -1);
    if (date > to) return dates;
    if (date >= from) dates.push({ date, noon: false });
  }
};

/**
 * Lists every date on which a lease can end within a range.
 * @param rule - The dates allowed by contract or custom.
 * @param from - First day of the range.
 * @param to - Last day of the range.
 * @returns The end dates in the range, in order.
 */
export const terminationDates = (rule: TerminationRule, from: IsoDate, to: IsoDate): TerminationDate[] => {
  if (rule.kind === "leasePeriods") return leasePeriodEnds(rule.leaseStart, from, to);
  const dates: TerminationDate[] = [];
  for (let year = Number(from.slice(0, 4)); year <= Number(to.slice(0, 4)); year += 1) {
    for (let month = 1; month <= 12; month += 1) {
      const end = endDateIn(rule, year, month);
      if (end !== undefined && end.date >= from && end.date <= to) dates.push(end);
    }
  }
  return dates;
};
