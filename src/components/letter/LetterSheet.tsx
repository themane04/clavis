import type { ReactElement, ReactNode } from "react";

import type { IsoDate } from "../../domain/calendar/isoDate";
import type { TerminationOption } from "../../domain/termination/types";
import { toDateParts } from "../../i18n/toDateParts";
import type { LetterTexts } from "../../i18n/types";

/** A person on the lease; the id keeps the input and its signature line together while the list changes. */
export type Tenant = { id: number; name: string };

/** What the tenant fills in for the letter. */
export type LetterFields = {
  tenants: readonly Tenant[];
  street: string;
  postcodeCity: string;
  landlordName: string;
  landlordStreet: string;
  landlordPostcodeCity: string;
  object: string;
  place: string;
  spouse: string;
};

type Props = {
  texts: LetterTexts;
  fields: LetterFields;
  end: TerminationOption;
  today: IsoDate;
  /** Shown in place of an empty field, so the preview shows what still has to be filled in. */
  placeholder: string;
};

/**
 * A filled field, or the placeholder in brackets.
 * @param value - The field.
 * @param placeholder - Text for an empty field.
 * @returns The value or a marked gap.
 */
const filled = (value: string, placeholder: string): ReactNode =>
  value.trim() === "" ? <span className="text-muted print:text-ink">[{placeholder}]</span> : value.trim();

/**
 * The termination letter as it will be printed: sender, registered mail, recipient, place and date, subject, text and
 * one signature line per tenant, plus the consent of a spouse who is not on the lease.
 * @param props - Letter texts, fields, end date and today.
 * @returns The A4 sheet.
 */
export const LetterSheet = ({ texts, fields, end, today, placeholder }: Props): ReactElement => {
  // A person without a name keeps a marked gap: everyone in the lease has to sign, so nobody may vanish silently
  const signers: readonly Tenant[] = fields.tenants;
  const plural = signers.length > 1;
  // A shared flat or a spouse on top would push the letter onto a second page, so everything moves closer together
  const isDense = signers.length + (fields.spouse.trim() === "" ? 0 : 1) > 3;
  const names = signers.map((signer) => signer.name.trim()).filter((name) => name !== "");
  const endDate = texts.date(toDateParts(end.date));
  const objectLine = [fields.object.trim(), fields.street.trim(), fields.postcodeCity.trim()]
    .filter((part) => part !== "")
    .join(", ");

  return (
    <article
      id="letter-sheet"
      className="mx-auto max-w-[210mm] bg-sheet p-6 text-[0.9375rem] leading-normal wrap-anywhere shadow-sm ring-1 ring-line sm:p-12 print:max-w-none print:pt-[20mm] print:pr-[20mm] print:pb-[20mm] print:pl-[25mm] print:text-[11pt] print:shadow-none print:ring-0"
    >
      <p>
        {isDense ? (
          <span className="block">{filled(names.join(", "), placeholder)}</span>
        ) : (
          signers.map((signer) => (
            <span key={signer.id} className="block">
              {filled(signer.name, placeholder)}
            </span>
          ))
        )}
        <span className="block">{filled(fields.street, placeholder)}</span>
        <span className="block">{filled(fields.postcodeCity, placeholder)}</span>
      </p>

      <div className={`${isDense ? "mt-6" : "mt-10"} ml-auto w-full sm:w-1/2 print:w-[85mm]`}>
        <p className="font-semibold">{texts.registered}</p>
        <p className="mt-2">
          <span className="block">{filled(fields.landlordName, placeholder)}</span>
          <span className="block">{filled(fields.landlordStreet, placeholder)}</span>
          <span className="block">{filled(fields.landlordPostcodeCity, placeholder)}</span>
        </p>
      </div>

      <p className={isDense ? "mt-6" : "mt-10"}>
        {texts.placeDate(
          fields.place.trim() === "" ? `[${placeholder}]` : fields.place.trim(),
          texts.date(toDateParts(today)),
        )}
      </p>

      <p className="mt-8 font-bold">
        {texts.subject}
        {objectLine !== "" && <span className="block font-bold">{texts.subjectObject(objectLine)}</span>}
      </p>

      <p className="mt-6">{texts.salutation}</p>
      <p className="mt-4">{texts.terminate(endDate, end.noon, plural)}</p>
      <p className="mt-4">{texts.confirm(plural)}</p>
      <p className="mt-4">{texts.handover(plural)}</p>
      <p className="mt-4">{texts.closing}</p>

      <div className={`mt-6 grid grid-cols-2 gap-x-8 ${isDense ? "gap-y-3" : "gap-y-10"}`}>
        {signers.map((signer) => (
          <div key={signer.id} className="pt-10">
            <div className="border-t border-ink pt-1">{filled(signer.name, placeholder)}</div>
          </div>
        ))}
      </div>

      {fields.spouse.trim() !== "" && (
        <div className={isDense ? "mt-6" : "mt-10"}>
          <p>{texts.consent(fields.spouse.trim())}</p>
          <div className="mt-2 grid grid-cols-2 gap-x-8">
            <div className="pt-10">
              <div className="border-t border-ink pt-1">{fields.spouse.trim()}</div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
};
