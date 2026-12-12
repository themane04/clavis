import { addDays } from "../calendar/addDays";
import type { IsoDate } from "../calendar/isoDate";
import { shiftMonths } from "../calendar/shiftMonths";

import type { TerminationDate } from "./types";

/**
 * The last day on which a termination can arrive for an end date, before weekends and holidays are taken into
 * account. The notice period runs back from the end date: with three months, a lease ending on 30 June needs the
 * letter by 31 March. A lease ending at noon on 1 April (Vaud) counts like one ending on 31 March, so the letter is
 * due by 31 December (Ville de Lausanne).
 * @param end - The end date of the lease.
 * @param noticeMonths - Notice period in months.
 * @returns The last day the letter may arrive.
 */
export const noticeDeadline = (end: TerminationDate, noticeMonths: number): IsoDate =>
  shiftMonths(end.noon ? addDays(end.date, -1) : end.date, -noticeMonths);
