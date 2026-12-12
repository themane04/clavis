import { DEFAULT_LOCALE, isLocale, type Locale } from "./locales";

/**
 * Puts a path into a language: German stays at the root, the others get a prefix.
 * @param locale - Target language.
 * @param path - Path without language, starting with `/`, e.g. `/kuendigungstermine/bern/`.
 * @returns The path in that language, e.g. `/fr/kuendigungstermine/bern/`.
 */
export const localizePath = (locale: Locale, path: string): string =>
  locale === DEFAULT_LOCALE ? path : `/${locale}${path}`;

/**
 * Splits a URL path into its language and the path without language.
 * @param pathname - E.g. `/fr/kuendigungstermine/` or `/methodik/`.
 * @returns The language and the bare path, e.g. `{ locale: "fr", path: "/kuendigungstermine/" }`.
 */
export const splitLocale = (pathname: string): { locale: Locale; path: string } => {
  const [, first = "", ...rest] = pathname.split("/");
  if (first !== DEFAULT_LOCALE && isLocale(first)) return { locale: first, path: `/${rest.join("/")}` };
  return { locale: DEFAULT_LOCALE, path: pathname };
};
