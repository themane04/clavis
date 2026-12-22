import { useEffect, useRef, useState, type ReactElement } from "react";

import type { IsoDate } from "../../domain/calendar/isoDate";
import type { TerminationOption } from "../../domain/termination/types";
import { formatDate } from "../../i18n/formatDate";
import { formatEnd } from "../../i18n/formatEnd";
import { getLetterTexts } from "../../i18n/getLetterTexts";
import { LOCALES, type Locale } from "../../i18n/locales";
import type { Messages } from "../../i18n/types";
import { BUTTON_PRIMARY, CONTROL, LABEL } from "../formStyles";
import { IconChevron, IconPlus, IconPrint, IconRemove } from "../icons";

import { LetterSheet, type LetterFields } from "./LetterSheet";
import { handOverDraft, takeDraft } from "./letterDraft";

type Props = {
  messages: Messages;
  locale: Locale;
  options: readonly TerminationOption[];
  today: IsoDate;
};

/** What fits on one page with the consent of a spouse (e2e test). */
const MAX_TENANTS = 6;

const EMPTY: LetterFields = {
  tenants: [{ id: 0, name: "" }],
  street: "",
  postcodeCity: "",
  landlordName: "",
  landlordStreet: "",
  landlordPostcodeCity: "",
  object: "",
  place: "",
  spouse: "",
};

type TextField = Exclude<keyof LetterFields, "tenants">;

/**
 * Opens the print window. The page title is swapped for the duration, because browsers name the saved PDF after it
 * and print it in their header; the letter's own name fits both better than the planner's title.
 * @param title - Title while printing, e.g. "kuendigung-2027-03-31".
 */
const printLetter = (title: string): void => {
  const pageTitle = document.title;
  document.title = title;
  globalThis.addEventListener(
    "afterprint",
    () => {
      document.title = pageTitle;
    },
    { once: true },
  );
  globalThis.print();
};

/**
 * The termination letter: a short form and a live preview to print or save as PDF. What the user types stays in
 * this component; it is never written to the URL or sent anywhere.
 * @param props - Texts, site language, the possible end dates and today.
 * @returns The letter section.
 */
export const LetterSection = ({ messages, locale, options, today }: Props): ReactElement | null => {
  const texts = messages.letter;
  const [draft] = useState(takeDraft);
  const [fields, setFields] = useState<LetterFields>(draft?.fields ?? EMPTY);
  const [letterLocale, setLetterLocale] = useState<Locale>(draft?.letterLocale ?? locale);
  const [endDate, setEndDate] = useState<IsoDate | undefined>(draft?.endDate);
  // The person just added, so the cursor can move to the new field
  const addedRef = useRef<number | undefined>(undefined);

  // The language links load a new page; the letter goes along instead of being lost
  useEffect(() => {
    const onClick = (event: MouseEvent): void => {
      const link = event.target instanceof Element ? event.target.closest("a[data-language]") : null;
      if (link === null || event.ctrlKey || event.metaKey || event.shiftKey) return;
      handOverDraft({ fields, endDate, letterLocale: letterLocale === locale ? undefined : letterLocale });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
    };
  }, [fields, endDate, letterLocale, locale]);

  const end = options.find((option) => option.date === endDate) ?? options[0];
  if (end === undefined) return null;

  /**
   * A text field of the form, bound to one letter field.
   * @param props - Field name, label and optional hint and autocomplete token.
   * @param props.name - Which field.
   * @param props.label - Visible label.
   * @param props.hint - Help below the field.
   * @param props.autoComplete - Autofill token.
   * @returns The labelled input.
   */
  const field = (props: { name: TextField; label: string; hint?: string; autoComplete?: string }): ReactElement => (
    <div>
      <label htmlFor={`letter-${props.name}`} className={LABEL}>
        {props.label}
      </label>
      <input
        id={`letter-${props.name}`}
        type="text"
        autoComplete={props.autoComplete ?? "off"}
        aria-describedby={props.hint === undefined ? undefined : `letter-${props.name}-hint`}
        className={CONTROL}
        value={fields[props.name]}
        onChange={(event) => {
          const { value } = event.currentTarget;
          setFields((current) => ({ ...current, [props.name]: value }));
        }}
      />
      {props.hint !== undefined && (
        <p id={`letter-${props.name}-hint`} className="mt-1.5 text-sm text-muted">
          {props.hint}
        </p>
      )}
    </div>
  );

  return (
    <section id="letter" aria-labelledby="letter-heading" className="mt-16 scroll-mt-6 print:mt-0">
      <div className="print:hidden">
        <h2 id="letter-heading" className="font-display text-3xl font-bold sm:text-4xl">
          {texts.title}
        </h2>
        <p className="mt-1 mb-6 max-w-prose text-muted">{texts.intro}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
        <form
          className="grid content-start gap-5 rounded-2xl bg-sheet p-5 ring-1 ring-line sm:p-6 print:hidden"
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <div className="grid gap-5">
            <div>
              <label htmlFor="letter-end" className={LABEL}>
                {texts.end}
              </label>
              <div className="relative">
                <select
                  id="letter-end"
                  aria-describedby="letter-end-hint"
                  className={`${CONTROL} appearance-none pr-9 text-base`}
                  value={end.date}
                  onChange={(event) => {
                    setEndDate(event.currentTarget.value as IsoDate);
                  }}
                >
                  {options.map((option) => (
                    <option key={option.date} value={option.date}>
                      {formatEnd(messages, option)}
                    </option>
                  ))}
                </select>
                <IconChevron
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-2.5 size-5 -translate-y-1/2"
                />
              </div>
            </div>
            <p id="letter-end-hint" className="-mt-3 text-sm text-muted">
              {end.status === "post"
                ? messages.result.post(
                    formatDate(messages, end.receiveBy, "long"),
                    formatDate(messages, end.postBy, "long"),
                  )
                : messages.result.handOver(formatDate(messages, end.receiveBy, "long"))}
            </p>
            <div>
              <label htmlFor="letter-language" className={LABEL}>
                {texts.language}
              </label>
              <div className="relative">
                <select
                  id="letter-language"
                  className={`${CONTROL} appearance-none pr-9 text-base`}
                  value={letterLocale}
                  onChange={(event) => {
                    setLetterLocale(event.currentTarget.value as Locale);
                  }}
                >
                  {LOCALES.map((each) => (
                    <option key={each} value={each}>
                      {getLetterTexts(each).languageName}
                    </option>
                  ))}
                </select>
                <IconChevron
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-2.5 size-5 -translate-y-1/2"
                />
              </div>
            </div>
          </div>

          <fieldset className="grid gap-3">
            <legend className={LABEL}>{texts.tenants}</legend>
            {fields.tenants.map(({ id, name }, index) => (
              <div key={id} className="flex gap-2">
                <label htmlFor={`letter-tenant-${String(id)}`} className="sr-only">
                  {texts.tenantName(index + 1)}
                </label>
                <input
                  id={`letter-tenant-${String(id)}`}
                  ref={(input) => {
                    if (input === null || addedRef.current !== id) return;
                    addedRef.current = undefined;
                    input.focus();
                  }}
                  type="text"
                  autoComplete={index === 0 ? "name" : "off"}
                  className={CONTROL}
                  value={name}
                  onChange={(event) => {
                    const { value } = event.currentTarget;
                    setFields((current) => ({
                      ...current,
                      tenants: current.tenants.map((each) => (each.id === id ? { id, name: value } : each)),
                    }));
                  }}
                />
                {index > 0 && (
                  <button
                    type="button"
                    aria-label={texts.removeTenant(name.trim() === "" ? texts.tenantName(index + 1) : name)}
                    className="grid w-12 shrink-0 place-items-center rounded-lg border border-line transition-colors hover:border-ink"
                    onClick={() => {
                      setFields((current) => ({
                        ...current,
                        tenants: current.tenants.filter((each) => each.id !== id),
                      }));
                    }}
                  >
                    <IconRemove aria-hidden="true" className="size-5" />
                  </button>
                )}
              </div>
            ))}
            {fields.tenants.length === MAX_TENANTS && <p className="text-sm text-muted">{texts.tooMany}</p>}
            {fields.tenants.length < MAX_TENANTS && (
              <button
                type="button"
                className="inline-flex items-center gap-1.5 justify-self-start rounded-md py-1 text-sm font-semibold underline-offset-4 hover:underline"
                onClick={() => {
                  const id = Math.max(...fields.tenants.map((each) => each.id)) + 1;
                  addedRef.current = id;
                  setFields((current) => ({ ...current, tenants: [...current.tenants, { id, name: "" }] }));
                }}
              >
                <IconPlus aria-hidden="true" className="size-4" />
                {texts.addTenant}
              </button>
            )}
          </fieldset>

          {field({ name: "street", label: texts.street, autoComplete: "street-address" })}
          {field({ name: "postcodeCity", label: texts.postcodeCity })}
          {field({ name: "object", label: texts.object, hint: texts.objectHint })}

          <fieldset className="grid gap-3">
            <legend className={LABEL}>{texts.landlord}</legend>
            {field({ name: "landlordName", label: texts.landlordName })}
            {field({ name: "landlordStreet", label: texts.landlordStreet })}
            {field({ name: "landlordPostcodeCity", label: texts.landlordPostcodeCity })}
          </fieldset>

          {field({ name: "place", label: texts.place })}
          {field({ name: "spouse", label: texts.spouse, hint: texts.spouseHint })}
        </form>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <p className="mb-2 text-sm font-semibold print:hidden">{texts.preview}</p>
          <LetterSheet
            texts={getLetterTexts(letterLocale)}
            fields={fields}
            end={end}
            today={today}
            placeholder={texts.placeholderName}
          />
        </div>

        {/* After the preview, because that has to be checked first; beside it on wide screens. */}
        <div className="lg:col-start-1 lg:row-start-2 print:hidden">
          <button
            type="button"
            className={BUTTON_PRIMARY}
            onClick={() => {
              printLetter(`${messages.result.fileName}-${end.date}`);
            }}
          >
            <IconPrint aria-hidden="true" className="size-5" />
            {texts.print}
          </button>
          <p className="mt-2 text-sm text-muted">{texts.printHint}</p>
        </div>
      </div>
    </section>
  );
};
