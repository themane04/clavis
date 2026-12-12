/**
 * Number of days in a month, leap years included.
 * @param year - Full year.
 * @param month - Month from 1 to 12.
 * @returns 28 to 31.
 */
export const daysInMonth = (year: number, month: number): number => new Date(Date.UTC(year, month, 0)).getUTCDate();
