import type { CantonCode } from "../../domain/holidays/types";
import type { DateParts, Messages, PageTexts } from "../types";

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
const WEEKDAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const WEEKDAYS_SHORT = ["Mo.", "Di.", "Mi.", "Do.", "Fr.", "Sa.", "So."];

const CANTONS: Record<CantonCode, string> = {
  ZH: "Zürich",
  BE: "Bern",
  LU: "Luzern",
  UR: "Uri",
  SZ: "Schwyz",
  OW: "Obwalden",
  NW: "Nidwalden",
  GL: "Glarus",
  ZG: "Zug",
  FR: "Freiburg",
  SO: "Solothurn",
  BS: "Basel-Stadt",
  BL: "Basel-Landschaft",
  SH: "Schaffhausen",
  AR: "Appenzell Ausserrhoden",
  AI: "Appenzell Innerrhoden",
  SG: "St. Gallen",
  GR: "Graubünden",
  AG: "Aargau",
  TG: "Thurgau",
  TI: "Tessin",
  VD: "Waadt",
  VS: "Wallis",
  NE: "Neuenburg",
  GE: "Genf",
  JU: "Jura",
};

/**
 * Day, month and year, e.g. "31. März 2027".
 * @param parts - Date parts.
 * @returns The formatted date.
 */
const full = (parts: DateParts): string =>
  `${String(parts.day)}. ${MONTHS[parts.month - 1] ?? ""} ${String(parts.year)}`;

/**
 * Joins names into a list with "und" before the last one.
 * @param items - The names.
 * @returns The list.
 */
const list = (items: readonly string[]): string =>
  items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} und ${items.at(-1) ?? ""}`;

const label = (code: CantonCode): string => `Kanton ${CANTONS[code]}`;

/**
 * The first of a month, e.g. "1. April".
 * @param month - Month name.
 * @returns The date in words.
 */
const firstOf = (month: string): string => `1. ${month}`;

export const de: Messages = {
  dates: {
    months: MONTHS,
    weekdays: WEEKDAYS,
    medium: (parts) => `${WEEKDAYS_SHORT[parts.weekday - 1] ?? ""}, ${full(parts)}`,
    long: (parts) => `${WEEKDAYS[parts.weekday - 1] ?? ""}, ${full(parts)}`,
    full,
  },
  list,
  cantons: CANTONS,
  cantonLabel: label,
  inCanton: (code) => `im ${label(code)}`,
  areas: {
    "BE/stadt": "Stadt Bern und Umgebung",
    "BE/uebrige": "Übrige Gemeinden",
    "GR/maerzSeptember": "Gemeinden mit März und September",
    "GR/mitJuni": "Gemeinden, die auch Juni kennen",
    "JU/quartale": "Gemeinden mit Quartalsterminen",
    "JU/monatsende": "Gemeinden mit jedem Monatsende",
    "SO/kanton": "Übriger Kanton",
    "SO/oltenGoesgen": "Region Olten-Gösgen",
    "TG/monatsende": "Gemeinden mit jedem Monatsende",
    "TG/quartale": "Gemeinden mit Quartalsterminen",
    "TI/lugano": "Lugano und Umgebung",
    "TI/maerzSeptember": "Gemeinden mit März und September",
    "TI/keine": "Gemeinden ohne ortsübliche Termine",
    "ZH/kanton": "Kanton ohne Stadt Zürich",
    "ZH/stadt": "Stadt Zürich",
  },
  rules: {
    months: (months) => `Ende ${list(months)}`,
    monthEnds: "Jedes Monatsende",
    monthEndsExceptDecember: "Jedes Monatsende ausser Dezember",
    firstOfMonths: (months) => `${list(months.map(firstOf))}, jeweils 12 Uhr`,
    none: "Keine ortsüblichen Termine: Ende jeder dreimonatigen Mietdauer ab Mietbeginn",
    askLocally: "29. März und 29. September laut Comparis, von keiner zweiten Quelle bestätigt",
  },
  presets: {
    quartale: "Ende März, Juni und September",
    maerzSeptember: "Ende März und September",
    ohneDezember: "Jedes Monatsende ausser Dezember",
    monatsende: "Jedes Monatsende",
    waadt: "1. April, Juli und Oktober, 12 Uhr",
    eigene: "Andere Monate wählen",
  },
  form: {
    canton: "Kanton der Wohnung",
    sourceLegend: "Wo stehen deine Kündigungstermine?",
    sourceContract: "Im Mietvertrag",
    sourceContractHint: 'Meist unter "Kündigung" oder "Kündigungstermine". Der Vertrag geht immer vor.',
    sourceCustom: "Nicht im Vertrag",
    sourceCustomHint: "Dann gelten die ortsüblichen Termine deiner Gemeinde.",
    preset: "Kündigungstermine laut Vertrag",
    monthsLegend: "Auf Ende welcher Monate?",
    notice: "Kündigungsfrist",
    noticeHint: "Steht im Vertrag. Für Wohnungen mindestens 3 Monate.",
    fewer: "Einen Monat weniger",
    more: "Einen Monat mehr",
    noticeMonths: (count) => `${String(count)} Monate`,
    area: "Gebiet",
    customIs: (rule) => `Ortsüblich: ${rule}`,
    customCheck:
      "Die Termine unterscheiden sich teils von Gemeinde zu Gemeinde. Prüf sie bei der Schlichtungsbehörde, bevor du kündigst.",
    leaseStart: "Mietbeginn",
    leaseStartHint:
      "Ohne ortsübliche Termine endet die Miete am Ende jeder dreimonatigen Mietdauer, gezählt ab Mietbeginn. Hat sie mitten im Monat begonnen, frag die Schlichtungsbehörde.",
    month: "Monat",
    year: "Jahr",
    choose: "Wählen",
  },
  result: {
    heading: "Ergebnis",
    loading: "Einen Moment, die Termine werden berechnet.",
    earliest: "Frühestmögliches Mietende",
    noon: "12 Uhr",
    post: (receiveBy, postBy) =>
      `Deine Kündigung muss bis ${receiveBy} bei der Vermieterschaft ankommen. Schick sie eingeschrieben bis spätestens ${postBy}.`,
    handOver: (receiveBy) =>
      `Für die Post ist es zu knapp. Gib die Kündigung bis ${receiveBy} persönlich ab und lass dir den Empfang mit Datum und Unterschrift auf einer Kopie bestätigen.`,
    daysLeft: (days, status) => {
      const count = days === 1 ? "1 Tag" : `${String(days)} Tage`;
      return `noch ${count} ${status === "post" ? "zum Abschicken" : "zur Übergabe"}`;
    },
    today: "heute",
    missed: (end, receiveBy) =>
      `Das Mietende per ${end} ist nicht mehr möglich: Die Kündigung hätte bis ${receiveBy} ankommen müssen.`,
    timelineLabel: "Der Weg zum Mietende",
    stepPost: "Eingeschrieben senden bis",
    stepReceive: "Muss ankommen bis",
    stepNotice: (months) => `Kündigungsfrist von ${String(months)} Monaten ab`,
    stepEnd: "Mietende",
    moreTitle: "Die nächsten Termine danach",
    tableCaption: "Weitere mögliche Mietenden mit ihren Fristen",
    tableEnd: "Mietende",
    tableReceive: "Muss ankommen bis",
    tablePost: "Eingeschrieben senden bis",
    addToCalendar: "In den Kalender",
    writeLetter: "Kündigungsbrief schreiben",
    fileName: "kuendigung",
    askLocallyTitle: "Frag bei der Schlichtungsbehörde nach",
    askLocallyText:
      'Comparis nennt für diese Gegend den 29. März und den 29. September. Eine zweite Quelle, die das bestätigt, gibt es nicht, darum rechnet Clavis hier keine Frist aus. Die Schlichtungsbehörde für Mietsachen deiner Gemeinde nennt dir die Termine kostenlos. Die Adressen stehen in der [Liste des Bundesamts für Wohnungswesen]({authorities}). Stehen die Termine in deinem Mietvertrag, wähl oben "Im Mietvertrag".',
    needsCanton: "Wähl zuerst den Kanton deiner Wohnung, dann rechnet Clavis.",
    needsArea: "Wähl dein Gebiet, dann rechnet Clavis die Termine aus.",
    needsLeaseStart: "Wähl Monat und Jahr deines Mietbeginns, dann rechnet Clavis die möglichen Termine aus.",
    noMonths: "Wähl mindestens einen Monat.",
    nothingFound: "In den nächsten drei Jahren gibt es keinen passenden Termin. Prüf deine Angaben.",
  },
  ics: {
    post: "Kündigung eingeschrieben senden",
    receive: "Kündigung muss angekommen sein",
    end: "Mietende und Wohnungsübergabe",
    description: "Die Kündigung muss bis {receiveBy} bei der Vermieterschaft sein. Mietende: {end}.",
  },
  letter: {
    title: "Dein Kündigungsbrief",
    intro:
      "Füll die Felder aus, prüf die Vorschau und druck den Brief aus. Unterschreib ihn von Hand: Eine Kündigung per E-Mail ist nicht gültig. Deine Angaben bleiben in deinem Browser.",
    language: "Sprache des Briefs",
    tenants: "Mieterinnen und Mieter laut Vertrag",
    tenantName: (index) => `Name, Person ${String(index)}`,
    addTenant: "Weitere Person",
    tooMany:
      "Mehr als sechs Personen haben keinen Platz auf einer Seite. Schreibt die übrigen Namen von Hand dazu und unterschreibt alle.",
    removeTenant: (name) => `${name} entfernen`,
    street: "Strasse und Nummer der Wohnung",
    postcodeCity: "PLZ und Ort",
    landlord: "Vermieterschaft oder Verwaltung",
    landlordName: "Name oder Firma",
    landlordStreet: "Strasse und Nummer",
    landlordPostcodeCity: "PLZ und Ort",
    object: "Wohnung (freiwillig)",
    objectHint: "Zum Beispiel 3½-Zimmer-Wohnung, 2. Stock links",
    end: "Mietende",
    place: "Ort, an dem du unterschreibst",
    spouse: "Ehe- oder eingetragene Partnerin, eingetragener Partner (freiwillig)",
    spouseHint:
      "Nur für eine Familienwohnung, wenn die Person nicht im Vertrag steht: Sie muss der Kündigung zustimmen und unterschreibt mit.",
    print: "Drucken oder als PDF sichern",
    printHint: 'Im Druckfenster kannst du auch "Als PDF sichern" wählen.',
    preview: "Vorschau",
    placeholderName: "ausfüllen",
  },
};

export const dePages: PageTexts = {
  site: {
    tagline: "Wohnung kündigen ohne verpasste Frist",
    description:
      "Bis wann muss deine Kündigung ankommen und wann kannst du ausziehen? Clavis rechnet Fristen und Termine für alle 26 Kantone aus und schreibt deinen Kündigungsbrief.",
    ogImageAlt: "Clavis: Wohnung kündigen in der Schweiz",
  },
  layout: {
    skipLink: "Zum Inhalt",
    mainNav: "Hauptnavigation",
    languageNav: "Sprache",
    nav: { planner: "Rechner", cantons: "Kündigungstermine", method: "So rechnen wir" },
    footerSources: (date) =>
      `Keine Rechtsberatung, ohne Gewähr. Massgebend sind dein Mietvertrag und das Recht deines Kantons. Termine geprüft am ${date}.`,
    footerMethod: "Methodik und Quellen",
    footerImprint: "Impressum",
    footerPrivacy: "Datenschutz",
  },
  home: {
    title: "Wohnung kündigen, ohne eine Frist zu verpassen",
    intro:
      "Sag, was in deinem Mietvertrag steht. Clavis zeigt dir, wann du frühestens ausziehen kannst, bis wann die Kündigung ankommen muss, und schreibt den Brief dazu.",
    faqTitle: "Häufige Fragen",
    faq: [
      {
        question: "Was gilt, wenn im Vertrag andere Termine stehen als ortsüblich?",
        answer:
          "Der Vertrag geht vor. Die ortsüblichen Termine gelten nur, wenn der Mietvertrag keine Kündigungstermine nennt. Die Frist darf im Vertrag länger sein als drei Monate, aber nicht kürzer.",
      },
      {
        question: "Wann gilt ein eingeschriebener Brief als angekommen?",
        answer:
          "Sobald er bei der Vermieterschaft eintrifft. Ist niemand da, gilt er an dem Tag als empfangen, an dem er zum ersten Mal auf der Post abgeholt werden könnte, meist am Tag nach der Abholungseinladung. Ob er wirklich abgeholt wird, spielt keine Rolle. Darum plant Clavis drei Arbeitstage für die Post ein.",
      },
      {
        question: "Was, wenn der letzte Tag auf ein Wochenende oder einen Feiertag fällt?",
        answer:
          "Dann muss die Kündigung am Arbeitstag davor ankommen. Clavis berücksichtigt Wochenenden und die Feiertage deines Kantons.",
      },
      {
        question: "Kann ich per E-Mail kündigen?",
        answer:
          "Nein. Die Kündigung muss schriftlich und von Hand unterschrieben sein. E-Mail, SMS oder Fax sind nicht gültig. Druck den Brief aus, unterschreib ihn und schick ihn eingeschrieben. Der Unterschrift von Hand gleichgestellt ist nur eine qualifizierte elektronische Signatur (Art. 14 OR).",
      },
      {
        question: "Wer muss unterschreiben?",
        answer:
          "Alle, die im Mietvertrag stehen. Bei der Familienwohnung von Ehepaaren und eingetragenen Paaren muss die Partnerin oder der Partner zustimmen, auch ohne im Vertrag zu stehen.",
      },
      {
        question: "Ich habe die Frist verpasst. Was jetzt?",
        answer:
          "Die Kündigung gilt dann auf den nächsten möglichen Termin. Willst du früher raus, kannst du eine zahlungsfähige Nachmieterin oder einen Nachmieter vorschlagen, die den Vertrag zu den gleichen Bedingungen übernehmen. Bis dahin zahlst du die Miete.",
      },
      {
        question: "Gilt das auch für möblierte Zimmer und Geschäftsräume?",
        answer:
          "Nein. Für möblierte Zimmer gilt eine Frist von zwei Wochen auf das Ende einer einmonatigen Mietdauer, für Geschäftsräume eine von sechs Monaten. Clavis rechnet nur für Wohnungen.",
      },
    ],
    cantonsTitle: "Kündigungstermine nach Kanton",
    cantonsIntro: "Die ortsüblichen Termine und die nächsten Fristen für jeden Kanton.",
  },
  cantons: {
    indexTitle: "Kündigungstermine für Wohnungen nach Kanton",
    indexIntro:
      "Steht in deinem Mietvertrag kein Termin, gelten die ortsüblichen Termine. Diese Übersicht zeigt sie für alle 26 Kantone. In mehreren Kantonen unterscheiden sie sich von Gemeinde zu Gemeinde.",
    indexMeta: "Ortsübliche Kündigungstermine für Wohnungen in allen 26 Kantonen, mit den nächsten Fristen.",
    tableCaption: "Ortsübliche Kündigungstermine nach Kanton",
    tableCanton: "Kanton",
    tableDates: "Ortsübliche Termine",
    breadcrumbLabel: "Pfad",
    cantonTitle: (code) => `Wohnung kündigen im ${label(code)}`,
    cantonMeta: (code) =>
      `Kündigungstermine und Fristen für Wohnungen im ${label(code)}: bis wann die Kündigung ankommen muss und wann du ausziehen kannst.`,
    cantonIntro:
      "Zuerst zählt dein Mietvertrag. Nur wenn er keine Kündigungstermine nennt, gelten die ortsüblichen. Mit deinen eigenen Angaben rechnet der [Rechner]({planner}).",
    customTitle: "Ortsübliche Termine",
    areaDates: (area, rule) => `${area}: ${rule}`,
    checkLocally:
      "Diese Termine stammen aus einer Übersicht, nicht vom Kanton selbst. Prüf sie vor der Kündigung bei der Schlichtungsbehörde für Mietsachen deiner Gemeinde. Die Adressen stehen in der [Liste des Bundesamts für Wohnungswesen]({authorities}).",
    upcomingTitle: (months) => `Die nächsten Termine mit ${String(months)} Monaten Frist`,
    upcomingIntro: (date) =>
      `Stand ${date}, mit den Feiertagen des Kantons. Die Kündigung muss am genannten Tag angekommen sein.`,
    askLocally:
      "Hier gelten eigene Termine. Comparis nennt den 29. März und den 29. September, eine zweite Quelle bestätigt das nicht. Frag vor der Kündigung bei der Schlichtungsbehörde nach.",
    noUpcoming:
      "Hier gibt es keine festen Termine. Ohne ortsübliche Termine endet die Miete am Ende jeder dreimonatigen Mietdauer ab Mietbeginn.",
    ctaButton: "Mit meinen Angaben rechnen",
    sourcesTitle: "Quellen",
  },
  method: {
    title: "So rechnen wir",
    meta: "Welche Termine Clavis kennt, woher sie stammen und wie die Fristen gerechnet werden.",
    blocks: [
      {
        kind: "lead",
        text: "Clavis rechnet aus, wann deine Miete frühestens enden kann und bis wann die Kündigung dafür ankommen muss. Alles läuft in deinem Browser.",
      },
      { kind: "h2", text: "Welche Termine gelten" },
      {
        kind: "p",
        text: "Massgebend sind die Kündigungstermine und die Frist in deinem Mietvertrag. Nur wenn der Vertrag keine Termine nennt, gelten die ortsüblichen Termine (Art. 266c OR). Gibt es keine, endet die Miete am Ende jeder dreimonatigen Mietdauer ab Mietbeginn. Die Frist für Wohnungen beträgt mindestens drei Monate.",
      },
      {
        kind: "p",
        text: "Die ortsüblichen Termine stehen in keinem Gesetz und die Kantone veröffentlichen sie kaum. Clavis übernimmt sie aus der Übersicht von Comparis, für die Waadt aus den Règles et usages locatifs du Canton de Vaud. Die Übersicht nennt keine Quelle und weicht stellenweise von älteren Listen ab. Darum zeigt Clavis sie nur als Hinweis und verweist auf die Schlichtungsbehörde.",
      },
      { kind: "h2", text: "Wie die Fristen gerechnet werden" },
      {
        kind: "ul",
        items: [
          "Die Kündigungsfrist läuft vom Mietende zurück. Bei drei Monaten Frist und Mietende am 30. Juni muss die Kündigung bis 31. März ankommen. Ist das Mietende ein Monatsende, zählt auch rückwärts das Monatsende.",
          "In der Waadt endet die Miete am 1. April, 1. Juli oder 1. Oktober um 12 Uhr. Für den 1. April muss die Kündigung bis 31. Dezember ankommen, wie die Stadt Lausanne erklärt.",
          "Fällt der letzte Tag auf einen Samstag, Sonntag oder Feiertag, muss die Kündigung am Arbeitstag davor ankommen. Clavis zählt alle Feiertage des Kantons, auch die nur in einem Teil davon: Früher ist sicher, später nicht.",
          "Ein eingeschriebener Brief gilt als empfangen, sobald er auf der Post abgeholt werden könnte. Clavis empfiehlt, ihn spätestens drei Arbeitstage vor Beginn der Kündigungsfrist aufzugeben, wie es der Mieterinnen- und Mieterverband rät.",
          "Ist es für die Post zu spät, aber noch vor dem letzten Tag, bleibt die persönliche Übergabe gegen eine Empfangsbestätigung.",
        ],
      },
      { kind: "h2", text: "Was Clavis nicht rechnet" },
      {
        kind: "p",
        text: "Befristete Verträge, möblierte Zimmer, Geschäftsräume und ausserordentliche Kündigungen. Im Zweifel hilft die Schlichtungsbehörde für Mietsachen, kostenlos.",
      },
    ],
    sourcesTitle: "Quellen",
    checked: (date) => `Termine geprüft am ${date}.`,
    errors: "Siehst du einen Fehler? Schreib an {email}.",
  },
  imprint: {
    title: "Impressum",
    meta: "Wer Clavis betreibt.",
    country: "Schweiz",
    email: "E-Mail",
    liabilityTitle: "Haftung",
    liability:
      "Clavis ist keine Rechtsberatung. Die Angaben werden sorgfältig geprüft, sind aber ohne Gewähr. Massgebend sind dein Mietvertrag und das Recht deines Kantons.",
  },
  privacy: {
    title: "Datenschutz",
    meta: "Welche Daten Clavis bearbeitet: so wenige wie möglich.",
    blocks: [
      { kind: "lead", text: "Clavis sammelt keine Daten über dich." },
      { kind: "h2", text: "Was im Browser bleibt" },
      {
        kind: "p",
        text: "Kanton, Kündigungstermine und Frist stehen nur in der Adresse der Seite, damit du dein Ergebnis als Link speichern oder teilen kannst. Clavis rechnet in deinem Browser. Öffnest du einen solchen Link oder lädst du die Seite neu, sieht der Server die ganze Adresse, wie bei jeder Website.",
      },
      {
        kind: "p",
        text: "Was du für den Kündigungsbrief eingibst, also Namen und Adressen, bleibt nur im Speicher deines Browsers. Es steht nicht in der Adresse der Seite, wird nicht gespeichert und ist weg, sobald du die Seite schliesst. Wechselst du mitten im Brief die Sprache, übergibt dein Browser die Angaben der neuen Seite und löscht sie dabei wieder.",
      },
      {
        kind: "p",
        text: "Wählst du eine Sprache, merkt sich dein Browser diese Wahl lokal, damit die Seite beim nächsten Besuch in deiner Sprache öffnet. Auch das wird nicht übertragen.",
      },
      {
        kind: "p",
        text: "Es gibt keine Cookies, kein Tracking, keine Werbung und keine Inhalte von Drittanbietern. Die Schrift wird von dieser Website selbst geladen.",
      },
      { kind: "h2", text: "Hosting" },
      {
        kind: "p",
        text: "Die Website liegt auf einem Server der netcup GmbH in Nürnberg, Deutschland. Wie jeder Webserver protokolliert er beim Aufruf technische Angaben wie IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser und die Seite, von der du kommst. Sie dienen dem sicheren Betrieb und dem Zählen der Besuche und werden nach rund zwei Wochen gelöscht. Vom Zählen bleiben nur Summen, zum Beispiel Besuche pro Tag und Land, in denen du nicht erkennbar bist.",
      },
      {
        kind: "p",
        text: "Diese Angaben bleiben in Deutschland. Die Schweiz anerkennt Deutschland als Land mit angemessenem Datenschutz.",
      },
      { kind: "h2", text: "Verantwortlich" },
      {
        kind: "p",
        text: "Marjan Tomev, 3250 Lyss, Schweiz, [info@vekon.studio](mailto:info@vekon.studio). Du kannst jederzeit Auskunft über deine Daten verlangen (Art. 25 DSG).",
      },
    ],
  },
  notFound: {
    metaTitle: "Seite nicht gefunden",
    title: "Diese Seite gibt es nicht",
    text: "Vielleicht ist der Link veraltet. Den Rechner und die Termine aller Kantone findest du hier.",
    toPlanner: "Zum Rechner",
    allCantons: "Alle Kantone",
  },
};
