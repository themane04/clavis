import type { CantonCode, Source } from "../holidays/types";
import type { TerminationRule } from "../termination/types";

/**
 * Local custom for the end of a lease, used only when the contract names no dates.
 * - A month-based termination rule.
 * - `none`: no customary dates; the lease ends at the end of a three-month period from its start (Art. 266c OR).
 * - `askLocally`: the area has its own dates, but only one source names them, so nothing is calculated from them.
 */
export type CustomRule = Exclude<TerminationRule, { kind: "leasePeriods" }> | { kind: "none" } | { kind: "askLocally" };

/** One area of a canton with its customary dates. */
export type CustomOption = {
  /** Unique within the canton; names live in the dictionaries under `<canton>/<id>`. */
  id: string;
  rule: CustomRule;
};

/** The customary termination dates of a canton. The first option is the default. */
export type CantonCustom = {
  code: CantonCode;
  options: readonly [CustomOption, ...CustomOption[]];
  sources: readonly Source[];
};
