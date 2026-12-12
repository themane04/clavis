import type { IsoDate } from "../calendar/isoDate";

/** A month from 1 (January) to 12 (December). */
export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/**
 * The dates on which a lease can end, from the contract or from local custom.
 * - `monthEnds`: the last day of every month, usually except 31 December.
 * - `months`: the last day of the given months, e.g. end of March, June and September.
 * - `firstOfMonths`: noon on the first of the given months, the custom in Vaud (1 April, 1 July, 1 October).
 * - `leasePeriods`: the end of every three-month period counted from the start of the lease (Art. 266c OR), where
 *   there is no local custom.
 */
export type TerminationRule =
  | { kind: "monthEnds"; exceptDecember: boolean }
  | { kind: "months"; months: readonly Month[] }
  | { kind: "firstOfMonths"; months: readonly Month[] }
  | { kind: "leasePeriods"; leaseStart: IsoDate };

/** One date on which the lease can end. */
export type TerminationDate = {
  date: IsoDate;
  /** The lease ends at noon on this day (Vaud) instead of at the end of it. */
  noon: boolean;
};

/**
 * What the tenant can still do for one end date:
 * - `post`: there is time to send the letter by registered mail.
 * - `handOver`: too late for the post, but the letter can still be handed over in person against a signed copy.
 * - `late`: the letter can no longer arrive in time.
 */
export type OptionStatus = "post" | "handOver" | "late";

/** One possible end of the lease with the dates that lead to it. */
export type TerminationOption = TerminationDate & {
  /** First day of the notice period. */
  noticeStarts: IsoDate;
  /** Last working day on which the letter must have arrived, the day before the notice period at the latest. */
  receiveBy: IsoDate;
  /** Last working day to post the letter by registered mail. */
  postBy: IsoDate;
  status: OptionStatus;
};

/** The result for a lease: the next possible end dates, earliest first. */
export type TerminationPlan = {
  options: readonly TerminationOption[];
  /** The last date that was just missed, to explain why the earliest option is later. */
  missed?: TerminationOption;
};
