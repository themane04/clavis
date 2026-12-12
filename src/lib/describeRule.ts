import type { CustomRule } from "../domain/customs/types";
import type { Messages } from "../i18n/types";

/**
 * Names the termination dates of a rule in words, e.g. "Ende März, Juni und September".
 * @param messages - Texts of the language.
 * @param rule - A contract or customary rule.
 * @returns The description.
 */
export const describeRule = (messages: Messages, rule: CustomRule): string => {
  const monthNames = (months: readonly number[]): string[] =>
    months.map((month) => messages.dates.months[month - 1] ?? "");
  switch (rule.kind) {
    case "months": {
      return messages.rules.months(monthNames(rule.months));
    }
    case "monthEnds": {
      return rule.exceptDecember ? messages.rules.monthEndsExceptDecember : messages.rules.monthEnds;
    }
    case "firstOfMonths": {
      return messages.rules.firstOfMonths(monthNames(rule.months));
    }
    case "none": {
      return messages.rules.none;
    }
    case "askLocally": {
      return messages.rules.askLocally;
    }
  }
};
