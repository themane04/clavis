import type { CantonCode } from "../domain/holidays/types";
import type { OptionStatus } from "../domain/termination/types";
import type { ContractPreset } from "../lib/contractPresets";

/** A date split into the parts the date formats need. */
export type DateParts = {
  day: number;
  /** 1 to 12. */
  month: number;
  year: number;
  /** ISO weekday, Monday 1 to Sunday 7. */
  weekday: number;
};

/**
 * A piece of a long text page. Inline links are written `[label](href)`.
 */
export type ContentBlock =
  | { kind: "lead"; text: string }
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "ul"; items: readonly string[] };

/** One question of the FAQ. */
export type Question = { question: string; answer: string };

/**
 * The termination letter in one language. The letter is formal and can be written in any of the four languages,
 * whatever the language of the site.
 */
export type LetterTexts = {
  /** Name of the language in itself, for the language choice. */
  languageName: string;
  /** Day, month and year, e.g. "12. Dezember 2026". */
  date: (parts: DateParts) => string;
  registered: string;
  /** Place and date line, e.g. "Lyss, 12. Dezember 2026". */
  placeDate: (place: string, date: string) => string;
  subject: string;
  /** The flat in the subject line, e.g. "3½-Zimmer-Wohnung, Bahnhofstrasse 1, 3250 Lyss". */
  subjectObject: (object: string) => string;
  salutation: string;
  /** The termination itself. `plural` when several tenants sign. */
  terminate: (end: string, noon: boolean, plural: boolean) => string;
  confirm: (plural: boolean) => string;
  handover: (plural: boolean) => string;
  closing: string;
  /** Consent of a spouse or registered partner who is not a tenant (Art. 266m OR). */
  consent: (name: string) => string;
};

/**
 * Every text the planner shows, in one language. German is the source; each language implements all keys, so a
 * missing translation is a type error.
 */
export type Messages = {
  dates: {
    /** January first. */
    months: readonly string[];
    /** Monday first. */
    weekdays: readonly string[];
    /** Short weekday, day, month and year, e.g. "Do., 31. Dezember 2026". */
    medium: (parts: DateParts) => string;
    /** Weekday, day, month and year. */
    long: (parts: DateParts) => string;
    /** Day, month and year. */
    full: (parts: DateParts) => string;
  };
  /** Joins names into a sentence list, e.g. "A, B und C". */
  list: (items: readonly string[]) => string;
  cantons: Readonly<Record<CantonCode, string>>;
  /** "Kanton Bern", "canton de Berne": the canton with its word for canton. */
  cantonLabel: (code: CantonCode) => string;
  /** "im Kanton Bern", "dans le canton de Berne". */
  inCanton: (code: CantonCode) => string;
  /** Areas of cantons with their own customary dates, keyed `<canton>/<area>`. */
  areas: Readonly<Record<string, string>>;
  rules: {
    /** End of the given months, already named, e.g. "Ende März, Juni und September". */
    months: (months: readonly string[]) => string;
    monthEnds: string;
    monthEndsExceptDecember: string;
    /** Noon on the first of the given months, e.g. "1. April, 1. Juli und 1. Oktober, jeweils 12 Uhr". */
    firstOfMonths: (months: readonly string[]) => string;
    none: string;
    askLocally: string;
  };
  presets: Readonly<Record<ContractPreset, string>>;
  form: {
    canton: string;
    sourceLegend: string;
    sourceContract: string;
    sourceContractHint: string;
    sourceCustom: string;
    sourceCustomHint: string;
    preset: string;
    monthsLegend: string;
    notice: string;
    noticeHint: string;
    fewer: string;
    more: string;
    noticeMonths: (count: number) => string;
    area: string;
    customIs: (rule: string) => string;
    customCheck: string;
    leaseStart: string;
    leaseStartHint: string;
    month: string;
    year: string;
    choose: string;
  };
  result: {
    heading: string;
    loading: string;
    earliest: string;
    noon: string;
    post: (receiveBy: string, postBy: string) => string;
    handOver: (receiveBy: string) => string;
    /** What the days are left for: posting the letter or handing it over. */
    daysLeft: (days: number, status: OptionStatus) => string;
    today: string;
    missed: (end: string, receiveBy: string) => string;
    timelineLabel: string;
    stepPost: string;
    stepReceive: string;
    stepNotice: (months: number) => string;
    stepEnd: string;
    moreTitle: string;
    tableCaption: string;
    tableEnd: string;
    tableReceive: string;
    tablePost: string;
    addToCalendar: string;
    writeLetter: string;
    fileName: string;
    askLocallyTitle: string;
    /** `{authorities}` becomes the link to the list of conciliation authorities. */
    askLocallyText: string;
    needsCanton: string;
    needsArea: string;
    needsLeaseStart: string;
    noMonths: string;
    nothingFound: string;
  };
  ics: {
    post: string;
    receive: string;
    end: string;
    description: string;
  };
  letter: {
    title: string;
    intro: string;
    language: string;
    tenants: string;
    tenantName: (index: number) => string;
    addTenant: string;
    /** Shown when the letter has no room for another tenant. */
    tooMany: string;
    removeTenant: (name: string) => string;
    street: string;
    postcodeCity: string;
    landlord: string;
    landlordName: string;
    landlordStreet: string;
    landlordPostcodeCity: string;
    object: string;
    objectHint: string;
    end: string;
    place: string;
    spouse: string;
    spouseHint: string;
    print: string;
    printHint: string;
    preview: string;
    placeholderName: string;
  };
};

/** Texts of the pages, used only when rendering on the server, so they stay out of the planner's script. */
export type PageTexts = {
  site: {
    /** What the site does, after the name in the home page title. */
    tagline: string;
    description: string;
    ogImageAlt: string;
  };
  layout: {
    skipLink: string;
    mainNav: string;
    languageNav: string;
    nav: { planner: string; cantons: string; method: string };
    footerSources: (date: string) => string;
    footerMethod: string;
    footerImprint: string;
    footerPrivacy: string;
  };
  home: {
    title: string;
    intro: string;
    faqTitle: string;
    faq: readonly Question[];
    cantonsTitle: string;
    cantonsIntro: string;
  };
  cantons: {
    indexTitle: string;
    indexIntro: string;
    indexMeta: string;
    tableCaption: string;
    tableCanton: string;
    tableDates: string;
    breadcrumbLabel: string;
    cantonTitle: (code: CantonCode) => string;
    cantonMeta: (code: CantonCode) => string;
    /** `{planner}` becomes the planner link. */
    cantonIntro: string;
    customTitle: string;
    areaDates: (area: string, rule: string) => string;
    /** `{authorities}` becomes the link to the list of conciliation authorities. */
    checkLocally: string;
    upcomingTitle: (months: number) => string;
    /** `date` is the day the page was built. */
    upcomingIntro: (date: string) => string;
    /** An area with its own dates that only one source names. */
    askLocally: string;
    noUpcoming: string;
    ctaButton: string;
    sourcesTitle: string;
  };
  method: {
    title: string;
    meta: string;
    blocks: readonly ContentBlock[];
    sourcesTitle: string;
    checked: (date: string) => string;
    /** Last line; `{email}` is replaced by the contact address. */
    errors: string;
  };
  imprint: {
    title: string;
    meta: string;
    country: string;
    email: string;
    liabilityTitle: string;
    liability: string;
  };
  privacy: {
    title: string;
    meta: string;
    blocks: readonly ContentBlock[];
  };
  notFound: {
    /** Browser tab title. */
    metaTitle: string;
    title: string;
    text: string;
    toPlanner: string;
    allCantons: string;
  };
};
