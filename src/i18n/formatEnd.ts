import type { TerminationDate } from "../domain/termination/types";

import { formatDate, type DateStyle } from "./formatDate";
import type { Messages } from "./types";

/**
 * The end date as people say it, with "12 Uhr" for Vaud.
 * @param messages - Texts of the language.
 * @param end - The end of the lease.
 * @param style - Which date format.
 * @returns The formatted end date.
 */
export const formatEnd = (messages: Messages, end: TerminationDate, style: DateStyle = "full"): string => {
  const date = formatDate(messages, end.date, style);
  return end.noon ? [date, messages.result.noon].join(", ") : date;
};
