import type { LetterTexts } from "../types";

const MONTHS = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];

export const de: LetterTexts = {
  languageName: "Deutsch",
  date: (parts) => `${String(parts.day)}. ${MONTHS[parts.month - 1] ?? ""} ${String(parts.year)}`,
  registered: "Einschreiben",
  placeDate: (place, date) => `${place}, ${date}`,
  subject: "Kündigung des Mietvertrags",
  subjectObject: (object) => object,
  salutation: "Sehr geehrte Damen und Herren",
  terminate: (end, noon, plural) =>
    `${plural ? "Hiermit kündigen wir den Mietvertrag für unsere" : "Hiermit kündige ich den Mietvertrag für meine"} Wohnung fristgerecht auf den ${end}${noon ? ", 12 Uhr" : ""}.`,
  confirm: (plural) => `Bitte bestätigen Sie ${plural ? "uns" : "mir"} den Erhalt dieser Kündigung schriftlich.`,
  handover: (plural) =>
    `Für die Wohnungsübergabe ${plural ? "vereinbaren wir" : "vereinbare ich"} gerne einen Termin mit Ihnen.`,
  closing: "Freundliche Grüsse",
  consent: () => "Ich stimme der Kündigung unserer Familienwohnung ausdrücklich zu (Art.\u00A0266m\u00A0OR).",
};
