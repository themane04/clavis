import type { ReactElement } from "react";

import { cantonHolidayDates } from "../../domain/holidays/cantonHolidayDates";
import { findCanton } from "../../domain/holidays/findCanton";
import { planTermination } from "../../domain/termination/planTermination";
import { getMessages } from "../../i18n/getMessages";
import type { Locale } from "../../i18n/locales";
import { parsePlannerState, serializePlannerState, type PlannerState } from "../../lib/plannerState";
import { resolveRule } from "../../lib/resolveRule";
import { useSearch, replaceSearch } from "../../lib/useSearch";
import { useToday } from "../../lib/useToday";
import { LetterSection } from "../letter/LetterSection";

import { PlannerForm } from "./PlannerForm";
import { ResultPanel } from "./ResultPanel";

type Props = {
  locale: Locale;
};

/** Years the plan looks ahead; holidays are needed for all of them. */
const HOLIDAY_YEARS = 4;

/** How far back the start of a lease can be picked. */
const LEASE_YEARS = 40;

/**
 * The interactive planner. The lease settings live in the URL, so a result can be bookmarked and shared; the letter
 * fields stay in memory only.
 * @param props - Language of the page.
 * @returns The planner with result and letter.
 */
export const Planner = ({ locale }: Props): ReactElement => {
  const messages = getMessages(locale);
  const state = parsePlannerState(useSearch());
  const today = useToday();
  const canton = state.canton === undefined ? undefined : findCanton(state.canton);
  const resolved = resolveRule(state);
  const year = today === "" ? 0 : Number(today.slice(0, 4));
  const plan =
    today === "" || resolved.kind !== "rule" || canton === undefined
      ? undefined
      : planTermination({
          rule: resolved.rule,
          noticeMonths: state.noticeMonths,
          today,
          holidays: cantonHolidayDates(canton, year, year + HOLIDAY_YEARS),
        });

  /**
   * Applies changes to the settings by writing them to the URL.
   * @param changes - The changed settings.
   */
  const update = (changes: Partial<PlannerState>): void => {
    replaceSearch(serializePlannerState({ ...state, ...changes }));
  };

  return (
    <div>
      <div className="print:hidden">
        <PlannerForm
          messages={messages}
          state={state}
          leaseYears={today === "" ? [] : Array.from({ length: LEASE_YEARS }, (_, index) => year - index)}
          onChange={update}
        />
        <section aria-labelledby="result-heading" aria-live="polite" className="mt-10">
          <ResultPanel
            messages={messages}
            today={today}
            resolved={resolved}
            plan={plan}
            noticeMonths={state.noticeMonths}
            cantonSlug={canton?.slug ?? ""}
          />
        </section>
      </div>
      {today !== "" && plan !== undefined && plan.options.length > 0 && (
        <LetterSection messages={messages} locale={locale} options={plan.options} today={today} />
      )}
    </div>
  );
};
