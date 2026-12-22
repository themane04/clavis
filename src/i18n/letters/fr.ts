import type { LetterTexts } from "../types";

const MONTHS = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

export const fr: LetterTexts = {
  languageName: "Français",
  date: (parts) =>
    `${parts.day === 1 ? "1er" : String(parts.day)} ${MONTHS[parts.month - 1] ?? ""} ${String(parts.year)}`,
  registered: "Recommandé",
  placeDate: (place, date) => `${place}, le ${date}`,
  subject: "Résiliation du bail à loyer",
  subjectObject: (object) => object,
  salutation: "Madame, Monsieur,",
  terminate: (end, noon, plural) =>
    `${plural ? "Par la présente, nous résilions le bail de notre" : "Par la présente, je résilie le bail de mon"} logement pour le ${end}${noon ? " à midi" : ""}, en respectant le délai de résiliation.`,
  confirm: (plural) =>
    plural
      ? "Nous vous prions de bien vouloir nous confirmer par écrit la réception de cette résiliation."
      : "Je vous prie de bien vouloir me confirmer par écrit la réception de cette résiliation.",
  handover: (plural) =>
    plural
      ? "Nous restons volontiers à votre disposition pour fixer un rendez-vous pour la remise du logement."
      : "Je reste volontiers à votre disposition pour fixer un rendez-vous pour la remise du logement.",
  closing: "Meilleures salutations",
  consent: () =>
    "Je consens expressément à la résiliation du bail de notre logement de famille (art.\u00A0266m\u00A0CO).",
};
