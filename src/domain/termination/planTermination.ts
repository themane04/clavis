import { addDays } from "../calendar/addDays";
import type { IsoDate } from "../calendar/isoDate";
import { shiftMonths } from "../calendar/shiftMonths";

import { latestWorkingDay } from "./latestWorkingDay";
import { noticeDeadline } from "./noticeDeadline";
import { postingDeadline } from "./postingDeadline";
import { terminationDates } from "./terminationDates";
import type { OptionStatus, TerminationDate, TerminationOption, TerminationPlan, TerminationRule } from "./types";

/** How many possible end dates the plan lists. */
export const OPTIONS_SHOWN = 4;

/** How far ahead the plan looks; enough for two dates a year and a long notice period. */
const HORIZON_MONTHS = 36;

/** What the plan needs to know about a lease. */
export type PlanInput = {
  rule: TerminationRule;
  /** Notice period in months, three or more for flats (Art. 266c OR). */
  noticeMonths: number;
  /** The current day; a parameter so the plan is testable. */
  today: IsoDate;
  /** Holidays of the canton in the years the plan covers. */
  holidays: ReadonlySet<IsoDate>;
};

/**
 * Works out the dates for one end of the lease.
 * @param end - The end date.
 * @param input - Lease, today and holidays.
 * @returns The option with its deadlines and status.
 */
const toOption = (end: TerminationDate, input: PlanInput): TerminationOption => {
  const deadline = noticeDeadline(end, input.noticeMonths);
  const noticeStarts = addDays(deadline, 1);
  const receiveBy = latestWorkingDay(deadline, input.holidays);
  const postBy = postingDeadline(noticeStarts, input.holidays);
  let status: OptionStatus = "late";
  if (input.today <= postBy) status = "post";
  else if (input.today <= receiveBy) status = "handOver";
  return { ...end, noticeStarts, receiveBy, postBy, status };
};

/**
 * Lists the next possible end dates of a lease, with the day the letter must arrive and the day to post it.
 * @param input - Lease, today and holidays.
 * @returns The next options from the earliest one that can still be reached, and the one just missed.
 */
export const planTermination = (input: PlanInput): TerminationPlan => {
  const until = shiftMonths(input.today, HORIZON_MONTHS);
  const all = terminationDates(input.rule, input.today, until).map((end) => toOption(end, input));
  const firstOpen = all.findIndex((option) => option.status !== "late");
  if (firstOpen === -1) return { options: [] };
  const missed = all[firstOpen - 1];
  const options = all.slice(firstOpen, firstOpen + OPTIONS_SHOWN);
  return missed === undefined ? { options } : { options, missed };
};
