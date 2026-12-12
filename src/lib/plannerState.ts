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
  canton: CantonCode;
  source: DateSource;
  preset: ContractPreset;
  /** Months picked by hand for the preset `eigene`, ascending. */
  months: readonly Month[];
  noticeMonths: number;
  /** Area of the canton with its own customary dates. */
  area: string;
  leaseStart: YearMonth | undefined;
};

export const MIN_NOTICE_MONTHS = 3;
export const MAX_NOTICE_MONTHS = 12;
const DEFAULT_CANTON: CantonCode = "ZH";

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
 * Reads the planner state from a query string. Anything missing or invalid falls back to a default.
 * @param search - Query string including `?`, or empty.
 * @returns The state.
 */
export const parsePlannerState = (search: string): PlannerState => {
  const params = new URLSearchParams(search);
  const canton = findCanton(params.get("kanton") ?? "")?.code ?? DEFAULT_CANTON;
  const termine = params.get("termine") ?? "";
  const handPicked = parseMonths(termine);
  const preset: ContractPreset =
    handPicked.length > 0 ? "eigene" : (CONTRACT_PRESETS.find((each) => each === termine) ?? "quartale");
  const notice = Number(params.get("frist"));
  const options = CANTON_CUSTOMS[canton].options;
  const area = options.find((option) => option.id === params.get("gebiet"))?.id ?? options[0].id;
  const start = /^(\d{4})-(\d{2})$/.exec(params.get("mietbeginn") ?? "");
  const startMonth = Number(start?.[2]);
  return {
    canton,
    source: params.get("quelle") === "ortsueblich" ? "ortsueblich" : "vertrag",
    preset,
    months: handPicked.length > 0 ? handPicked : [3, 6, 9],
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
  const canton = findCanton(state.canton);
  if (canton !== undefined && state.canton !== DEFAULT_CANTON) params.set("kanton", canton.slug);
  if (state.source === "ortsueblich") params.set("quelle", "ortsueblich");
  if (state.preset === "eigene") params.set("termine", state.months.join("-"));
  else if (state.preset !== "quartale") params.set("termine", state.preset);
  if (state.noticeMonths !== MIN_NOTICE_MONTHS) params.set("frist", String(state.noticeMonths));
  if (state.area !== CANTON_CUSTOMS[state.canton].options[0].id) params.set("gebiet", state.area);
  if (state.leaseStart !== undefined) params.set("mietbeginn", state.leaseStart);
  const query = params.toString();
  return query === "" ? "" : `?${query}`;
};
