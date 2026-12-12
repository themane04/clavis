import type { Month, TerminationRule } from "../domain/termination/types";

/** The termination dates people find in most leases, plus their own choice of months. */
export const CONTRACT_PRESETS = [
  "quartale",
  "maerzSeptember",
  "ohneDezember",
  "monatsende",
  "waadt",
  "eigene",
] as const;

export type ContractPreset = (typeof CONTRACT_PRESETS)[number];

/**
 * The rule behind a preset.
 * @param preset - The preset.
 * @param months - The months picked by hand, used for `eigene`.
 * @returns The termination rule.
 */
export const presetRule = (preset: ContractPreset, months: readonly Month[]): TerminationRule => {
  switch (preset) {
    case "quartale": {
      return { kind: "months", months: [3, 6, 9] };
    }
    case "maerzSeptember": {
      return { kind: "months", months: [3, 9] };
    }
    case "ohneDezember": {
      return { kind: "monthEnds", exceptDecember: true };
    }
    case "monatsende": {
      return { kind: "monthEnds", exceptDecember: false };
    }
    case "waadt": {
      return { kind: "firstOfMonths", months: [4, 7, 10] };
    }
    case "eigene": {
      return { kind: "months", months };
    }
  }
};
