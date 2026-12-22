import type { IsoDate } from "../domain/calendar/isoDate";
import { CANTON_CUSTOMS } from "../domain/customs/cantonCustoms";
import type { TerminationRule } from "../domain/termination/types";

import { presetRule } from "./contractPresets";
import type { PlannerState } from "./plannerState";

/**
 * What the planner can calculate from the form:
 * - `rule`: the dates are known.
 * - `needsCanton`, `needsArea`: the visitor still has to pick them.
 * - `needsLeaseStart`: no customary dates; the lease periods count from the start of the lease.
 * - `askLocally`: the area has its own dates and only one source names them.
 * - `noMonths`: the user picked their own months but none yet.
 */
export type ResolvedRule =
  | { kind: "rule"; rule: TerminationRule }
  | { kind: "needsCanton" }
  | { kind: "needsArea" }
  | { kind: "needsLeaseStart" }
  | { kind: "askLocally" }
  | { kind: "noMonths" };

/**
 * Turns the form into the rule the planner calculates with.
 * @param state - The planner state.
 * @returns The rule, or what is missing.
 */
export const resolveRule = (state: PlannerState): ResolvedRule => {
  if (state.canton === undefined) return { kind: "needsCanton" };
  if (state.source === "vertrag") {
    if (state.preset === "eigene" && state.months.length === 0) return { kind: "noMonths" };
    return { kind: "rule", rule: presetRule(state.preset, state.months) };
  }
  const custom = CANTON_CUSTOMS[state.canton].options.find((option) => option.id === state.area)?.rule;
  if (custom === undefined) return { kind: "needsArea" };
  if (custom.kind === "askLocally") return { kind: "askLocally" };
  if (custom.kind !== "none") return { kind: "rule", rule: custom };
  if (state.leaseStart === undefined) return { kind: "needsLeaseStart" };
  return { kind: "rule", rule: { kind: "leasePeriods", leaseStart: `${state.leaseStart}-01` as IsoDate } };
};
