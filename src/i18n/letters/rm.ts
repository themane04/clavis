// Rumantsch Grischun. Written without a native speaker; corrections are welcome.
import type { LetterTexts } from "../types";

const MONTHS = [
  "schaner",
  "favrer",
  "mars",
  "avrigl",
  "matg",
  "zercladur",
  "fanadur",
  "avust",
  "settember",
  "october",
  "november",
  "december",
];

/**
 * "da mars", "d’avrigl": a month after a day.
 * @param month - Month from 1 to 12.
 * @returns The month with its preposition.
 */
const ofMonth = (month: number): string => {
  const name = MONTHS[month - 1] ?? "";
  return /^[aeiou]/.test(name) ? `d’${name}` : `da ${name}`;
};

export const rm: LetterTexts = {
  languageName: "Rumantsch",
  date: (parts) => `${String(parts.day)} ${ofMonth(parts.month)} ${String(parts.year)}`,
  registered: "Recumandà",
  placeDate: (place, date) => `${place}, ils ${date}`,
  subject: "Disditga dal contract da locaziun",
  subjectObject: (object) => object,
  salutation: "Stimadas damas, stimads signurs",
  terminate: (end, noon, plural) =>
    `${plural ? "Cun quai disdin nus il contract da locaziun da nossa" : "Cun quai disdi jau il contract da locaziun da mia"} abitaziun per ils ${end}${noon ? ", a las 12" : ""}, resguardond il temp da disditga.`,
  confirm: (plural) =>
    plural
      ? "Nus As rugain da ans confermar en scrit la retschavida da questa disditga."
      : "Jau As rog da ma confermar en scrit la retschavida da questa disditga.",
  handover: (plural) =>
    plural
      ? "Per la consegna da l’abitaziun fixain nus gugent in termin cun Vus."
      : "Per la consegna da l’abitaziun fix jau gugent in termin cun Vus.",
  closing: "Cordials salids",
  consent: () =>
    "Jau sun expressamain d’accord cun la disditga da nossa abitaziun da famiglia (art.\u00A0266m\u00A0DO).",
};
