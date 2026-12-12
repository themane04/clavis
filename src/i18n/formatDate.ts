import type { IsoDate } from "../domain/calendar/isoDate";

import { toDateParts } from "./toDateParts";
import type { Messages } from "./types";

/** The date styles of the site; each language writes them itself. */
export type DateStyle = "medium" | "long" | "full";

/**
 * Formats a date with the language's own rules. The site does not use `Intl` for this, because browsers lack data
 * for Romansh and a different result in the browser than on the server would break hydration.
 * @param messages - Texts of the language.
 * @param date - The date.
 * @param style - Which format.
 * @returns The formatted date.
 */
export const formatDate = (messages: Messages, date: IsoDate, style: DateStyle): string =>
  messages.dates[style](toDateParts(date));
