import { describe, expect, it } from "vitest";

import { parsePlannerState, serializePlannerState } from "./plannerState";
import { resolveRule } from "./resolveRule";

const kindOf = (search: string): string => resolveRule(parsePlannerState(search)).kind;

describe("planner state", () => {
  it("shows no result before the visitor has picked what it depends on", () => {
    expect(kindOf("")).toBe("needsCanton");
    expect(kindOf("?kanton=zuerich")).toBe("rule");
    expect(kindOf("?kanton=zuerich&quelle=ortsueblich")).toBe("needsArea");
    expect(kindOf("?kanton=zuerich&quelle=ortsueblich&gebiet=stadt")).toBe("rule");
    expect(kindOf("?kanton=aargau&quelle=ortsueblich")).toBe("rule");
    expect(kindOf("?kanton=genf&quelle=ortsueblich")).toBe("needsLeaseStart");
    expect(kindOf("?kanton=tessin&quelle=ortsueblich&gebiet=lugano")).toBe("askLocally");
  });

  it("keeps an empty choice of months instead of falling back to the usual ones", () => {
    const empty = serializePlannerState({ ...parsePlannerState("?kanton=bern&termine=3"), months: [] });
    expect(empty).toBe("?kanton=bern&termine=eigene");
    expect(parsePlannerState(empty)).toMatchObject({ preset: "eigene", months: [] });
    expect(kindOf(empty)).toBe("noMonths");
  });

  it("restores a link exactly", () => {
    for (const search of [
      "?kanton=zuerich&quelle=ortsueblich&gebiet=stadt",
      "?kanton=bern&termine=4-10&frist=6",
      "?kanton=luzern&quelle=ortsueblich&mietbeginn=2024-02",
    ]) {
      expect(serializePlannerState(parsePlannerState(search))).toBe(search);
    }
  });
});
