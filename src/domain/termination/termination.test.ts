import { describe, expect, it } from "vitest";

import { cantonHolidayDates } from "../holidays/cantonHolidayDates";
import { findCanton } from "../holidays/findCanton";

import { latestWorkingDay } from "./latestWorkingDay";
import { noticeDeadline } from "./noticeDeadline";
import { planTermination } from "./planTermination";
import { postingDeadline } from "./postingDeadline";
import { terminationDates } from "./terminationDates";
import type { TerminationRule } from "./types";

const bern = findCanton("BE");
if (bern === undefined) throw new Error("Canton BE missing");
const BERN_HOLIDAYS = cantonHolidayDates(bern, 2026, 2030);
const NO_HOLIDAYS: ReadonlySet<never> = new Set();
const QUARTERS: TerminationRule = { kind: "months", months: [3, 6, 9] };

describe("noticeDeadline", () => {
  // Expected dates from Comparis, Mobiliar and the Ville de Lausanne, not from this code.
  it("counts three months back from a month end", () => {
    expect(noticeDeadline({ date: "2027-03-31", noon: false }, 3)).toBe("2026-12-31");
    expect(noticeDeadline({ date: "2027-06-30", noon: false }, 3)).toBe("2027-03-31");
    expect(noticeDeadline({ date: "2027-09-30", noon: false }, 3)).toBe("2027-06-30");
  });

  it("treats noon on 1 April like the end of March (Vaud)", () => {
    expect(noticeDeadline({ date: "2027-04-01", noon: true }, 3)).toBe("2026-12-31");
    expect(noticeDeadline({ date: "2027-07-01", noon: true }, 3)).toBe("2027-03-31");
  });

  it("handles longer notice periods and February", () => {
    expect(noticeDeadline({ date: "2027-05-31", noon: false }, 3)).toBe("2027-02-28");
    expect(noticeDeadline({ date: "2028-05-31", noon: false }, 3)).toBe("2028-02-29");
    expect(noticeDeadline({ date: "2027-09-30", noon: false }, 6)).toBe("2027-03-31");
  });
});

describe("terminationDates", () => {
  it("lists the end of each three-month period from the lease start (Mieterverband example)", () => {
    const dates = terminationDates({ kind: "leasePeriods", leaseStart: "2026-02-01" }, "2026-01-01", "2027-02-28");
    expect(dates.map(({ date }) => date)).toEqual(["2026-04-30", "2026-07-31", "2026-10-31", "2027-01-31"]);
  });

  it("skips December when the custom excludes it", () => {
    const dates = terminationDates({ kind: "monthEnds", exceptDecember: true }, "2026-11-01", "2027-02-28");
    expect(dates.map(({ date }) => date)).toEqual(["2026-11-30", "2027-01-31", "2027-02-28"]);
  });

  it("marks Vaud dates as noon on the first", () => {
    const dates = terminationDates({ kind: "firstOfMonths", months: [4, 7, 10] }, "2027-01-01", "2027-12-31");
    expect(dates).toEqual([
      { date: "2027-04-01", noon: true },
      { date: "2027-07-01", noon: true },
      { date: "2027-10-01", noon: true },
    ]);
  });
});

describe("working days", () => {
  it("moves a deadline on a Saturday before Good Friday to Maundy Thursday", () => {
    // 31 March 2029 is a Saturday and 30 March 2029 Good Friday.
    expect(latestWorkingDay("2029-03-31", BERN_HOLIDAYS)).toBe("2029-03-29");
  });

  it("posts three working days before the notice period starts", () => {
    expect(postingDeadline("2027-01-01", BERN_HOLIDAYS)).toBe("2026-12-29");
    expect(postingDeadline("2027-04-01", NO_HOLIDAYS)).toBe("2027-03-29");
  });
});

describe("planTermination", () => {
  it("offers the end of March when the letter can still be posted", () => {
    const plan = planTermination({
      rule: QUARTERS,
      noticeMonths: 3,
      today: "2026-12-12",
      holidays: BERN_HOLIDAYS,
    });
    expect(plan.options[0]).toEqual({
      date: "2027-03-31",
      noon: false,
      noticeStarts: "2027-01-01",
      receiveBy: "2026-12-31",
      postBy: "2026-12-29",
      status: "post",
    });
    expect(plan.options.map(({ date }) => date)).toEqual(["2027-03-31", "2027-06-30", "2027-09-30", "2028-03-31"]);
    expect(plan.missed).toBeUndefined();
  });

  it("asks for a handover when the post is too slow", () => {
    const plan = planTermination({ rule: QUARTERS, noticeMonths: 3, today: "2026-12-30", holidays: BERN_HOLIDAYS });
    expect(plan.options[0]?.status).toBe("handOver");
  });

  it("moves to the next date once the deadline has passed and names the missed one", () => {
    const plan = planTermination({ rule: QUARTERS, noticeMonths: 3, today: "2027-01-01", holidays: BERN_HOLIDAYS });
    expect(plan.missed?.date).toBe("2027-03-31");
    expect(plan.options[0]?.date).toBe("2027-06-30");
    expect(plan.options[0]?.status).toBe("post");
  });
});
