import type { IsoDate } from "../calendar/isoDate";
import type { CantonCode, Source } from "../holidays/types";

import type { CantonCustom, CustomOption } from "./types";

/** When the customary dates were last checked against the sources. */
export const CUSTOMS_AS_OF: IsoDate = "2026-12-12";

/**
 * The only overview of all cantons. It names no source and differs from older lists in places, which is why the
 * site always says to check the contract first and to confirm with the local conciliation authority.
 */
export const COMPARIS: Source = {
  label: "Comparis: Ortsübliche Kündigungstermine nach Kanton (Tabelle vom 12.08.2021, Seite vom 21.08.2023)",
  url: "https://www.comparis.ch/immobilien/umzug/vor-dem-umzug/zuegeltage",
};

/** The rules for tenants: notice period, delivery, signatures, dates without custom. */
export const MIETERVERBAND: Source = {
  label: "Mieterinnen- und Mieterverband: Merkblatt «Wohnung kündigen: Woran Mieter*innen denken müssen»",
  url: "https://www.mieterverband.ch/dam/jcr:18f9d5c2-25b3-40d5-88f1-478854d91144/Merkblatt_Kuendigung_Mieter.pdf",
};

/** Addresses of every conciliation authority, the office that knows the local dates. */
export const BWO_AUTHORITIES: Source = {
  label: "Bundesamt für Wohnungswesen: Adressen der Schlichtungsbehörden in Mietsachen (Stand 13.02.2026)",
  url: "https://www.bwo.admin.ch/dam/de/sd-web/tzHM7tFgxwhW/20260213_Schlichtungsbeh%C3%B6rden.pdf",
};

const VAUD: Source = {
  label: "Canton de Vaud: Formulaire de bail (art. 36 des Règles et usages locatifs du Canton de Vaud)",
  url: "https://www.vd.ch/fileadmin/user_upload/themes/vie_privee/logement/fichiers_pdf/formulaire_bail_aide_lineaire.pdf",
};

const LAUSANNE: Source = {
  label: "Ville de Lausanne: Contrat de bail (délai de préavis, exemple du 1er avril)",
  url: "https://www.lausanne.ch/vie-pratique/logement/Informations-aux-locataires/contrat-bail.html",
};

const QUARTERS: CustomOption["rule"] = { kind: "months", months: [3, 6, 9] };
const MONTH_ENDS_EXCEPT_DECEMBER: CustomOption["rule"] = { kind: "monthEnds", exceptDecember: true };
const NONE: CustomOption["rule"] = { kind: "none" };

/**
 * One option for the whole canton.
 * @param code - Canton.
 * @param rule - Customary dates.
 * @param sources - Extra sources besides Comparis.
 * @returns The canton's custom.
 */
const whole = (code: CantonCode, rule: CustomOption["rule"], sources: readonly Source[] = []): CantonCustom => ({
  code,
  options: [{ id: "kanton", rule }],
  sources: [COMPARIS, ...sources],
});

/** Customary termination dates of every canton, from the Comparis table unless another source is named. */
export const CANTON_CUSTOMS: Readonly<Record<CantonCode, CantonCustom>> = {
  AG: whole("AG", QUARTERS),
  AI: whole("AI", MONTH_ENDS_EXCEPT_DECEMBER),
  AR: whole("AR", MONTH_ENDS_EXCEPT_DECEMBER),
  BE: {
    code: "BE",
    options: [
      { id: "stadt", rule: { kind: "months", months: [4, 10] } },
      { id: "uebrige", rule: MONTH_ENDS_EXCEPT_DECEMBER },
    ],
    sources: [COMPARIS],
  },
  BL: whole("BL", MONTH_ENDS_EXCEPT_DECEMBER),
  BS: whole("BS", MONTH_ENDS_EXCEPT_DECEMBER),
  FR: whole("FR", { kind: "months", months: [3, 6, 9, 12] }),
  GE: whole("GE", NONE),
  GL: whole("GL", { kind: "monthEnds", exceptDecember: false }),
  GR: {
    code: "GR",
    options: [
      { id: "maerzSeptember", rule: { kind: "months", months: [3, 9] } },
      { id: "mitJuni", rule: QUARTERS },
    ],
    sources: [COMPARIS],
  },
  JU: {
    code: "JU",
    options: [
      { id: "quartale", rule: { kind: "months", months: [3, 6, 9, 12] } },
      { id: "monatsende", rule: { kind: "monthEnds", exceptDecember: false } },
    ],
    sources: [COMPARIS],
  },
  LU: whole("LU", NONE),
  NE: whole("NE", QUARTERS),
  NW: whole("NW", QUARTERS),
  OW: whole("OW", QUARTERS),
  SG: whole("SG", MONTH_ENDS_EXCEPT_DECEMBER),
  SH: whole("SH", MONTH_ENDS_EXCEPT_DECEMBER),
  SO: {
    code: "SO",
    options: [
      { id: "kanton", rule: { kind: "months", months: [3, 9] } },
      { id: "oltenGoesgen", rule: QUARTERS },
    ],
    sources: [COMPARIS],
  },
  SZ: whole("SZ", MONTH_ENDS_EXCEPT_DECEMBER),
  TG: {
    code: "TG",
    options: [
      { id: "monatsende", rule: MONTH_ENDS_EXCEPT_DECEMBER },
      { id: "quartale", rule: QUARTERS },
    ],
    sources: [COMPARIS],
  },
  TI: {
    code: "TI",
    options: [
      // Comparis names 29 March and 29 September; no second source confirms it (searched Dec 22, 2026)
      { id: "lugano", rule: { kind: "askLocally" } },
      { id: "maerzSeptember", rule: { kind: "months", months: [3, 9] } },
      { id: "keine", rule: NONE },
    ],
    sources: [COMPARIS],
  },
  UR: whole("UR", MONTH_ENDS_EXCEPT_DECEMBER),
  VD: {
    code: "VD",
    options: [{ id: "kanton", rule: { kind: "firstOfMonths", months: [4, 7, 10] } }],
    sources: [VAUD, LAUSANNE, COMPARIS],
  },
  VS: whole("VS", NONE),
  ZG: whole("ZG", QUARTERS),
  ZH: {
    code: "ZH",
    options: [
      { id: "kanton", rule: QUARTERS },
      { id: "stadt", rule: { kind: "months", months: [3, 9] } },
    ],
    sources: [COMPARIS],
  },
};
