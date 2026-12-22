import { describe, expect, it } from "vitest";

import { CANTON_CUSTOMS } from "../domain/customs/cantonCustoms";

import { formatDate } from "./formatDate";
import { getLetterTexts } from "./getLetterTexts";
import { getMessages } from "./getMessages";
import { getPageTexts } from "./getPageTexts";
import { LOCALES } from "./locales";
import { localizePath, splitLocale } from "./localizePath";
import { toDateParts } from "./toDateParts";

describe("dates", () => {
  it("writes each language's own formats", () => {
    expect(formatDate(getMessages("de"), "2026-12-31", "medium")).toBe("Do., 31. Dezember 2026");
    expect(formatDate(getMessages("de"), "2027-03-31", "long")).toBe("Mittwoch, 31. März 2027");
    expect(formatDate(getMessages("fr"), "2027-04-01", "medium")).toBe("jeu. 1er avril 2027");
    expect(formatDate(getMessages("it"), "2027-03-31", "full")).toBe("31 marzo 2027");
    expect(formatDate(getMessages("rm"), "2027-04-01", "medium")).toBe("gie, 1 d’avrigl 2027");
    expect(getLetterTexts("de").date(toDateParts("2026-12-12"))).toBe("12. Dezember 2026");
    expect(getLetterTexts("fr").date(toDateParts("2027-04-01"))).toBe("1er avril 2027");
  });

  it("says what the days are left for", () => {
    expect(getMessages("de").result.daysLeft(7, "post")).toBe("noch 7 Tage zum Abschicken");
    expect(getMessages("de").result.daysLeft(1, "handOver")).toBe("noch 1 Tag zur Übergabe");
    expect(getMessages("fr").result.daysLeft(2, "post")).toBe("encore 2 jours pour l’envoyer");
  });

  it("names termination dates in words", () => {
    expect(getMessages("de").rules.months(["März", "Juni", "September"])).toBe("Ende März, Juni und September");
    expect(getMessages("fr").rules.months(["mars", "septembre"])).toBe("Fin mars et fin septembre");
    expect(getMessages("rm").rules.firstOfMonths(["avrigl", "fanadur"])).toBe(
      "ils 1 d’avrigl e ils 1 da fanadur, mintgamai a las 12",
    );
  });
});

describe("dictionaries", () => {
  it("name every area of the split cantons in every language", () => {
    const keys = Object.values(CANTON_CUSTOMS)
      .filter((custom) => custom.options.length > 1)
      .flatMap((custom) => custom.options.map((option) => `${custom.code}/${option.id}`));
    for (const locale of LOCALES) {
      expect(Object.keys(getMessages(locale).areas).toSorted((a, b) => a.localeCompare(b))).toEqual(
        keys.toSorted((a, b) => a.localeCompare(b)),
      );
    }
  });

  it("have no empty texts", () => {
    const empty = (value: unknown, path: string): string[] => {
      if (typeof value === "string") return value.trim() === "" ? [path] : [];
      if (typeof value === "object" && value !== null) {
        return Object.entries(value).flatMap(([key, child]) => empty(child, `${path}.${key}`));
      }
      return [];
    };
    for (const locale of LOCALES) {
      expect(empty({ ...getMessages(locale), ...getPageTexts(locale), ...getLetterTexts(locale) }, locale)).toEqual([]);
    }
  });
});

describe("paths", () => {
  it("keep German at the root and prefix the others", () => {
    expect(localizePath("de", "/kuendigungstermine/")).toBe("/kuendigungstermine/");
    expect(localizePath("rm", "/kuendigungstermine/")).toBe("/rm/kuendigungstermine/");
    expect(splitLocale("/fr/methodik/")).toEqual({ locale: "fr", path: "/methodik/" });
    expect(splitLocale("/fr")).toEqual({ locale: "fr", path: "/" });
    expect(splitLocale("/methodik/")).toEqual({ locale: "de", path: "/methodik/" });
    expect(splitLocale("/de/")).toEqual({ locale: "de", path: "/de/" });
  });
});
