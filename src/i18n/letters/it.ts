import type { LetterTexts } from "../types";

const MONTHS = [
  "gennaio",
  "febbraio",
  "marzo",
  "aprile",
  "maggio",
  "giugno",
  "luglio",
  "agosto",
  "settembre",
  "ottobre",
  "novembre",
  "dicembre",
];

export const it: LetterTexts = {
  languageName: "Italiano",
  date: (parts) =>
    `${parts.day === 1 ? "1º" : String(parts.day)} ${MONTHS[parts.month - 1] ?? ""} ${String(parts.year)}`,
  registered: "Raccomandata",
  placeDate: (place, date) => `${place}, ${date}`,
  subject: "Disdetta del contratto di locazione",
  subjectObject: (object) => object,
  salutation: "Gentili signore, egregi signori",
  terminate: (end, noon, plural) =>
    `${plural ? "Con la presente disdiciamo il contratto di locazione del nostro" : "Con la presente disdico il contratto di locazione del mio"} appartamento per il ${end}${noon ? " alle ore 12" : ""}, nel rispetto del termine di disdetta.`,
  confirm: (plural) =>
    plural
      ? "Vi preghiamo di confermarci per iscritto la ricezione di questa disdetta."
      : "Vi prego di confermarmi per iscritto la ricezione di questa disdetta.",
  handover: (plural) =>
    plural
      ? "Restiamo volentieri a disposizione per fissare un appuntamento per la riconsegna dell’appartamento."
      : "Resto volentieri a disposizione per fissare un appuntamento per la riconsegna dell’appartamento.",
  closing: "Cordiali saluti",
  consent: () => "Acconsento espressamente alla disdetta della nostra abitazione familiare (art.\u00A0266m\u00A0CO).",
};
