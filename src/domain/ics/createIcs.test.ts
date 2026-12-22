import { describe, expect, it } from "vitest";

import { createIcs, type IcsEvent } from "./createIcs";

const EVENTS: IcsEvent[] = [
  {
    id: "post",
    date: "2026-12-29",
    summary: "Kündigung eingeschrieben senden",
    description: "Spätestens heute, damit sie bis Do., 31. Dezember 2026 ankommt.\nAuszug: 31. März 2027",
  },
  { id: "end", date: "2027-03-31", summary: "Mietende", description: "Wohnungsübergabe" },
];

describe("createIcs", () => {
  const ics = createIcs(EVENTS, new Date("2026-12-12T10:20:30.000Z"));
  const lines = ics.split("\r\n");

  it("writes a valid calendar with CRLF line endings", () => {
    expect(ics.startsWith("BEGIN:VCALENDAR\r\nVERSION:2.0\r\n")).toBe(true);
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
    expect(ics.replaceAll("\r\n", "")).not.toContain("\n");
  });

  it("writes all-day events with an exclusive end date and stable ids", () => {
    expect(lines).toContain("DTSTART;VALUE=DATE:20261229");
    expect(lines).toContain("DTEND;VALUE=DATE:20261230");
    expect(lines).toContain("DTSTAMP:20261212T102030Z");
    expect(lines).toContain("UID:post-20261229@clavis");
    expect(lines).toContain("UID:end-20270331@clavis");
  });

  it("escapes backslashes, semicolons, commas and newlines", () => {
    const tricky = createIcs([{ ...EVENTS[1], description: "(A;B, C\\D)" } as IcsEvent], new Date(0));
    expect(tricky.replaceAll("\r\n ", "")).toContain(String.raw`(A\;B\, C\\D)`);
  });

  it("reminds at 9 in the morning, some days before", () => {
    const reminded = createIcs([{ ...EVENTS[1], reminderDays: 3 } as IcsEvent], new Date(0));
    expect(reminded).toContain(
      "BEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:Mietende\r\nTRIGGER:-P2DT15H\r\nEND:VALARM",
    );
    expect(ics).not.toContain("VALARM");
  });

  it("folds lines at 75 octets", () => {
    expect(ics).toContain("\\n");
    for (const line of lines) {
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    }
  });
});
