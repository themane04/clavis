import { useState, type ReactElement } from "react";

import { CANTON_CUSTOMS } from "../../domain/customs/cantonCustoms";
import { CANTONS } from "../../domain/holidays/cantons";
import type { CantonCode } from "../../domain/holidays/types";
import type { Month } from "../../domain/termination/types";
import type { Messages } from "../../i18n/types";
import { CONTRACT_PRESETS, type ContractPreset } from "../../lib/contractPresets";
import { describeRule } from "../../lib/describeRule";
import {
  MAX_NOTICE_MONTHS,
  MIN_NOTICE_MONTHS,
  onlyArea,
  type DateSource,
  type PlannerState,
  type YearMonth,
} from "../../lib/plannerState";
import { CONTROL, LABEL } from "../formStyles";
import { IconChevron, IconMinus, IconPlus } from "../icons";

type Props = {
  messages: Messages;
  state: PlannerState;
  /** Years offered for the start of a lease, newest first. Empty until the browser knows today's date. */
  leaseYears: readonly number[];
  onChange: (changes: Partial<PlannerState>) => void;
};

const MONTHS: readonly Month[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

/** A radio choice drawn as a card with a title and a hint. */
const CHOICE =
  "block h-full cursor-pointer rounded-xl border border-line bg-sheet p-4 transition-colors hover:border-ink has-checked:border-ink has-checked:bg-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus";

/**
 * A select with the chevron the native control hides.
 * @param props - The select's id, value, change handler and options.
 * @param props.id - Element id, also used by the label.
 * @param props.value - Selected value.
 * @param props.describedBy - Id of a hint, if any.
 * @param props.onChange - Called with the new value.
 * @param props.options - Value and text of each option.
 * @returns The select.
 */
const Select = (props: {
  id: string;
  value: string;
  describedBy?: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
}): ReactElement => (
  <div className="relative">
    <select
      id={props.id}
      aria-describedby={props.describedBy}
      className={`${CONTROL} appearance-none pr-10`}
      value={props.value}
      onChange={(event) => {
        props.onChange(event.currentTarget.value);
      }}
    >
      {props.options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    <IconChevron aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2" />
  </div>
);

/**
 * The lease questions: canton, where the termination dates come from, which dates, notice period.
 * @param props - Current state and change handler.
 * @returns The form.
 */
export const PlannerForm = ({ messages, state, leaseYears, onChange }: Props): ReactElement => {
  const texts = messages.form;
  const areas = state.canton === undefined ? [] : CANTON_CUSTOMS[state.canton].options;
  const area = areas.find((option) => option.id === state.area);
  // One half of the lease start stays here until the other one is picked too
  const [half, setHalf] = useState({ year: "", month: "" });
  const [savedYear, savedMonth] = state.leaseStart?.split("-") ?? [];
  const leaseYear = savedYear ?? half.year;
  const leaseMonth = savedMonth === undefined ? half.month : String(Number(savedMonth));

  /**
   * Sets the start of the lease once both month and year are chosen.
   * @param year - Year as text, or empty.
   * @param month - Month as text, or empty.
   */
  const setLeaseStart = (year: string, month: string): void => {
    setHalf({ year, month });
    onChange({
      leaseStart: year === "" || month === "" ? undefined : (`${year}-${month.padStart(2, "0")}` as YearMonth),
    });
  };

  return (
    <form
      className="grid gap-6 rounded-2xl bg-sheet p-5 shadow-sm ring-1 ring-line sm:p-6"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="canton" className={LABEL}>
            {texts.canton}
          </label>
          <Select
            id="canton"
            value={state.canton ?? ""}
            onChange={(value) => {
              const canton = value === "" ? undefined : (value as CantonCode);
              onChange({ canton, area: onlyArea(canton) });
            }}
            options={[
              ...(state.canton === undefined ? [{ value: "", label: texts.choose }] : []),
              ...CANTONS.map((canton) => ({ value: canton.code, label: messages.cantons[canton.code] })),
            ]}
          />
        </div>

        <div>
          <label htmlFor="notice" className={LABEL}>
            {texts.notice}
          </label>
          <div className="flex h-12 items-stretch">
            <button
              type="button"
              aria-label={texts.fewer}
              className="grid w-12 shrink-0 place-items-center rounded-l-lg border border-line bg-sheet transition-colors hover:border-ink disabled:opacity-40"
              disabled={state.noticeMonths <= MIN_NOTICE_MONTHS}
              onClick={() => {
                onChange({ noticeMonths: state.noticeMonths - 1 });
              }}
            >
              <IconMinus aria-hidden="true" className="size-5" />
            </button>
            <output
              id="notice"
              aria-describedby="notice-hint"
              className="grid w-full min-w-0 place-items-center border-y border-line bg-sheet font-display text-2xl font-bold tabular"
            >
              {texts.noticeMonths(state.noticeMonths)}
            </output>
            <button
              type="button"
              aria-label={texts.more}
              className="grid w-12 shrink-0 place-items-center rounded-r-lg border border-line bg-sheet transition-colors hover:border-ink disabled:opacity-40"
              disabled={state.noticeMonths >= MAX_NOTICE_MONTHS}
              onClick={() => {
                onChange({ noticeMonths: state.noticeMonths + 1 });
              }}
            >
              <IconPlus aria-hidden="true" className="size-5" />
            </button>
          </div>
          <p id="notice-hint" className="mt-1.5 text-sm text-muted">
            {texts.noticeHint}
          </p>
        </div>
      </div>

      <fieldset>
        <legend className={LABEL}>{texts.sourceLegend}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {(["vertrag", "ortsueblich"] as const satisfies readonly DateSource[]).map((source) => (
            <label key={source} className={CHOICE}>
              <input
                type="radio"
                name="source"
                value={source}
                checked={state.source === source}
                onChange={() => {
                  onChange({ source });
                }}
                className="sr-only"
              />
              <span className="block font-semibold">
                {source === "vertrag" ? texts.sourceContract : texts.sourceCustom}
              </span>
              <span className="mt-0.5 block text-sm text-muted">
                {source === "vertrag" ? texts.sourceContractHint : texts.sourceCustomHint}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {state.source === "vertrag" && (
        <div className="grid gap-6">
          <div className="sm:max-w-md">
            <label htmlFor="preset" className={LABEL}>
              {texts.preset}
            </label>
            <Select
              id="preset"
              value={state.preset}
              onChange={(value) => {
                onChange({ preset: value as ContractPreset });
              }}
              options={CONTRACT_PRESETS.map((preset) => ({ value: preset, label: messages.presets[preset] }))}
            />
          </div>
          {state.preset === "eigene" && (
            <fieldset>
              <legend className={LABEL}>{texts.monthsLegend}</legend>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {MONTHS.map((month) => (
                  <label
                    key={month}
                    className="flex h-11 cursor-pointer items-center justify-center rounded-lg border border-line bg-sheet px-2 text-sm font-semibold transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-sheet has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus"
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={state.months.includes(month)}
                      onChange={(event) => {
                        const isChecked = event.currentTarget.checked;
                        const months = MONTHS.filter((each) =>
                          each === month ? isChecked : state.months.includes(each),
                        );
                        onChange({ months });
                      }}
                    />
                    {messages.dates.months[month - 1]}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
        </div>
      )}

      {state.source === "ortsueblich" && state.canton !== undefined && (
        <div className="grid gap-6 sm:grid-cols-2">
          {areas.length > 1 && (
            <div>
              <label htmlFor="area" className={LABEL}>
                {texts.area}
              </label>
              <Select
                id="area"
                value={area?.id ?? ""}
                onChange={(value) => {
                  onChange({ area: value === "" ? undefined : value });
                }}
                options={[
                  ...(area === undefined ? [{ value: "", label: texts.choose }] : []),
                  ...areas.map((option) => ({
                    value: option.id,
                    label: messages.areas[`${state.canton ?? ""}/${option.id}`] ?? option.id,
                  })),
                ]}
              />
            </div>
          )}
          {area !== undefined && (
            <div className="rounded-xl bg-paper p-4 sm:col-span-2">
              <p className="font-semibold">
                {area.rule.kind === "none"
                  ? describeRule(messages, area.rule)
                  : texts.customIs(describeRule(messages, area.rule))}
              </p>
              <p className="mt-1 text-sm text-muted">{texts.customCheck}</p>
            </div>
          )}
          {area?.rule.kind === "none" && leaseYears.length > 0 && (
            <fieldset className="sm:col-span-2">
              <legend className={LABEL}>{texts.leaseStart}</legend>
              <p id="lease-start-hint" className="-mt-1 mb-2 text-sm text-muted">
                {texts.leaseStartHint}
              </p>
              <div className="grid max-w-md grid-cols-2 gap-3">
                <div>
                  <label htmlFor="lease-month" className="sr-only">
                    {texts.month}
                  </label>
                  <Select
                    id="lease-month"
                    describedBy="lease-start-hint"
                    value={leaseMonth}
                    onChange={(value) => {
                      setLeaseStart(leaseYear, value);
                    }}
                    options={[
                      { value: "", label: texts.month },
                      ...MONTHS.map((month) => ({
                        value: String(month),
                        label: messages.dates.months[month - 1] ?? "",
                      })),
                    ]}
                  />
                </div>
                <div>
                  <label htmlFor="lease-year" className="sr-only">
                    {texts.year}
                  </label>
                  <Select
                    id="lease-year"
                    value={leaseYear}
                    onChange={(value) => {
                      setLeaseStart(value, leaseMonth);
                    }}
                    options={[
                      { value: "", label: texts.year },
                      ...leaseYears.map((year) => ({ value: String(year), label: String(year) })),
                    ]}
                  />
                </div>
              </div>
            </fieldset>
          )}
        </div>
      )}
    </form>
  );
};
