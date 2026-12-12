import { de } from "./letters/de";
import { fr } from "./letters/fr";
import { it } from "./letters/it";
import { rm } from "./letters/rm";
import type { Locale } from "./locales";
import type { LetterTexts } from "./types";

const LETTERS: Readonly<Record<Locale, LetterTexts>> = { de, fr, it, rm };

/**
 * The termination letter in a language.
 * @param locale - The language of the letter, which may differ from the site's.
 * @returns Its texts.
 */
export const getLetterTexts = (locale: Locale): LetterTexts => LETTERS[locale];
