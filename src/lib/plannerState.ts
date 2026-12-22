import { CANTON_CUSTOMS } from "../domain/customs/cantonCustoms";
import { findCanton } from "../domain/holidays/findCanton";
import type { CantonCode } from "../domain/holidays/types";
import type { Month } from "../domain/termination/types";

import { CONTRACT_PRESETS, type ContractPreset } from "./contractPresets";

/** Where the termination dates come from: the lease or local custom. */
export type DateSource = "vertrag" | "ortsueblich";

/** A month as `YYYY-MM`, for the start of a lease. */
export type YearMonth = `${number}-${number}`;

/** Everything the planner form holds. It lives in the URL, so a plan can be shared as a link. */
export type PlannerState = {
  /** Undefined until the visitor picks one: a result must never look like an answer nobody asked for. */
  canton: CantonCode | undefined;
  source: DateSource;
  preset: ContractPreset;
  /** Months picked by hand for the preset `eigene`, ascending. Empty while none is picked. */
  months: readonly Month[];
  noticeMonths: number;
  /** Area with its own customary dates. Undefined while the canton has several and none is picked. */
  area: string | undefined;
  leaseStart: YearMonth | undefined;
};

export const MIN_NOTICE_MONTHS = 3;
export const MAX_NOTICE_MONTHS = 12;
const DEFAULT_MONTHS: readonly Month[] = [3, 6, 9];

/**
 * Reads the months of a hand-picked preset, e.g. `1-4-7`.
 * @param value - Query value.
 * @returns Valid months, ascending and without duplicates.
 */
const parseMonths = (value: string | null): Month[] =>
  [...new Set((value ?? "").split("-").map(Number))]
    .filter((month): month is Month => Number.isInteger(month) && month >= 1 && month <= 12)
    .sort((a, b) => a - b);

/**
 * The area to start with: the only one of the canton, or none when the visitor has to pick.
 * @param canton - The canton, if picked.
 * @returns The area's id.
 */
export const onlyArea = (canton: CantonCode | undefined): string | undefined => {
  const options = canton === undefined ? [] : CANTON_CUSTOMS[canton].options;
  return options.length === 1 ? options[0].id : undefined;
};

/**
 * Reads the planner state from a query string. Anything missing or invalid falls back to a default.
 * @param search - Query string including `?`, or empty.
 * @returns The state.
 */
export const parsePlannerState = (search: string): PlannerState => {
  const params = new URLSearchParams(search);
  const canton = findCanton(params.get("kanton") ?? "")?.code;
  const termine = params.get("termine") ?? "";
  const handPicked = parseMonths(termine);
  const preset: ContractPreset =
    handPicked.length > 0 ? "eigene" : (CONTRACT_PRESETS.find((each) => each === termine) ?? "quartale");
  const notice = Number(params.get("frist"));
  const options = canton === undefined ? [] : CANTON_CUSTOMS[canton].options;
  const area = options.find((option) => option.id === params.get("gebiet"))?.id ?? onlyArea(canton);
  const defaultMonths = preset === "eigene" ? [] : DEFAULT_MONTHS;
  const start = /^(\d{4})-(\d{2})$/.exec(params.get("mietbeginn") ?? "");
  const startMonth = Number(start?.[2]);
  return {
    canton,
    source: params.get("quelle") === "ortsueblich" ? "ortsueblich" : "vertrag",
    preset,
    months: handPicked.length > 0 ? handPicked : defaultMonths,
    noticeMonths:
      Number.isInteger(notice) && notice >= MIN_NOTICE_MONTHS && notice <= MAX_NOTICE_MONTHS
        ? notice
        : MIN_NOTICE_MONTHS,
    area,
    leaseStart: start !== null && startMonth >= 1 && startMonth <= 12 ? (start[0] as YearMonth) : undefined,
  };
};

/**
 * Writes the state as a query string, leaving out defaults so links stay short.
 * @param state - The planner state.
 * @returns Query string including `?`, or empty.
 */
export const serializePlannerState = (state: PlannerState): string => {
  const params = new URLSearchParams();
  const canton = state.canton === undefined ? undefined : findCanton(state.canton);
  if (canton !== undefined) params.set("kanton", canton.slug);
  if (state.source === "ortsueblich") params.set("quelle", "ortsueblich");
  if (state.preset === "eigene" && state.months.length > 0) params.set("termine", state.months.join("-"));
  else if (state.preset !== "quartale") params.set("termine", state.preset);
  if (state.noticeMonths !== MIN_NOTICE_MONTHS) params.set("frist", String(state.noticeMonths));
  if (state.area !== undefined && state.area !== onlyArea(state.canton)) params.set("gebiet", state.area);
  if (state.leaseStart !== undefined) params.set("mietbeginn", state.leaseStart);
  const query = params.toString();
  return query === "" ? "" : `?${query}`;
};
