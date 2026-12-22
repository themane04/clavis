import type { IsoDate } from "../../domain/calendar/isoDate";
import type { Locale } from "../../i18n/locales";

import type { LetterFields } from "./LetterSheet";

/** What moves to the other language: the fields and the choices above them. */
export type LetterDraft = {
  fields: LetterFields;
  endDate: IsoDate | undefined;
  /** Only when the visitor picked another language for the letter than the page has. */
  letterLocale: Locale | undefined;
};

const KEY = "clavis.letter";

/**
 * Hands the letter to the next page of this tab, right before the visitor changes the language.
 * @param draft - The letter.
 */
export const handOverDraft = (draft: LetterDraft): void => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    // Storage can be blocked; then the letter starts empty, as before.
  }
};

/**
 * Takes the letter the page before handed over and deletes it at once, so names and addresses are never kept.
 * @returns The letter, or undefined.
 */
export const takeDraft = (): LetterDraft | undefined => {
  try {
    const saved = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return saved === null ? undefined : (JSON.parse(saved) as LetterDraft);
  } catch {
    return undefined;
  }
};
