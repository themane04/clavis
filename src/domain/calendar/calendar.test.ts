import { describe, expect, it } from "vitest";

import { addDays } from "./addDays";
import { daysBetween } from "./daysBetween";
import { daysInMonth } from "./daysInMonth";
import { easterSunday } from "./easterSunday";
import { endOfMonth } from "./endOfMonth";
import { isEndOfMonth } from "./isEndOfMonth";
import { isoWeekday } from "./isoWeekday";
import { nthWeekdayOfMonth } from "./nthWeekdayOfMonth";
import { shiftMonths } from "./shiftMonths";

describe("easterSunday", () => {
  it.each([
    [1818, "1818-03-22"],
    [2000, "2000-04-23"],
    [2019, "2019-04-21"],
    [2024, "2024-03-31"],
    [2025, "2025-04-20"],
    [2026, "2026-04-05"],
    [2027, "2027-03-28"],
    [2028, "2028-04-16"],
    [2038, "2038-04-25"],
  ])("finds Easter %i on %s", (year, expected) => {
    expect(easterSunday(year)).toBe(expected);
  });
});

describe("date helpers", () => {
  it("adds days across months, years and the DST switch", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2027-03-28", 1)).toBe("2027-03-29");
    expect(addDays("2028-03-01", -1)).toBe("2028-02-29");
  });

  it("counts days between dates", () => {
    expect(daysBetween("2027-01-01", "2027-12-31")).toBe(364);
    expect(daysBetween("2027-01-10", "2027-01-01")).toBe(-9);
  });

  it("returns ISO weekdays", () => {
    expect(isoWeekday("2027-05-06")).toBe(4);
    expect(isoWeekday("2027-08-01")).toBe(7);
  });

  it("finds the n-th weekday of a month", () => {
    expect(nthWeekdayOfMonth(2027, 9, 7, 3)).toBe("2027-09-19");
    expect(nthWeekdayOfMonth(2026, 4, 4, 1)).toBe("2026-04-02");
  });
});

describe("month helpers", () => {
  it("counts days in a month", () => {
    expect(daysInMonth(2027, 2)).toBe(28);
    expect(daysInMonth(2028, 2)).toBe(29);
    expect(daysInMonth(2027, 4)).toBe(30);
  });

  it("recognises month ends", () => {
    expect(endOfMonth(2027, 6)).toBe("2027-06-30");
    expect(isEndOfMonth("2027-02-28")).toBe(true);
    expect(isEndOfMonth("2028-02-28")).toBe(false);
  });

  it("shifts by months and keeps month ends", () => {
    expect(shiftMonths("2027-06-30", -3)).toBe("2027-03-31");
    expect(shiftMonths("2027-01-31", 1)).toBe("2027-02-28");
    expect(shiftMonths("2027-01-30", 1)).toBe("2027-02-28");
    expect(shiftMonths("2027-01-15", -1)).toBe("2026-12-15");
    expect(shiftMonths("2027-02-01", 3)).toBe("2027-05-01");
  });
});
