import type { IsoDate } from "../domain/calendar/isoDate";

const ZURICH_DATE = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Zurich",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/**
 * The date in Switzerland at a given moment. Static pages use the build time; a monthly rebuild keeps them current.
 * @param now - The moment.
 * @returns The Swiss date as `YYYY-MM-DD`.
 */
export const swissDate = (now: Date): IsoDate => ZURICH_DATE.format(now) as IsoDate;
