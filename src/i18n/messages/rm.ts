// Rumantsch Grischun. Written without a native speaker; corrections are welcome.
import type { CantonCode } from "../../domain/holidays/types";
import type { DateParts, Messages, PageTexts } from "../types";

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
const WEEKDAYS = ["glindesdi", "mardi", "mesemna", "gievgia", "venderdi", "sonda", "dumengia"];
const WEEKDAYS_SHORT = ["gli", "ma", "me", "gie", "ve", "so", "du"];

const CANTONS: Record<CantonCode, string> = {
  ZH: "Turitg",
  BE: "Berna",
  LU: "Lucerna",
  UR: "Uri",
  SZ: "Sviz",
  OW: "Sursilvania",
  NW: "Sutsilvania",
  GL: "Glaruna",
  ZG: "Zug",
  FR: "Friburg",
  SO: "Soloturn",
  BS: "Basilea-Citad",
  BL: "Basilea-Champagna",
  SH: "Schaffusa",
  AR: "Appenzell Dadora",
  AI: "Appenzell Dadens",
  SG: "Son Gagl",
  GR: "Grischun",
  AG: "Argovia",
  TG: "Turgovia",
  TI: "Tessin",
  VD: "Vad",
  VS: "Vallais",
  NE: "Neuchâtel",
  GE: "Genevra",
  JU: "Giura",
};

/**
 * "da mars", "d’avrigl": a month after a day.
 * @param month - Month from 1 to 12.
 * @returns The month with its preposition.
 */
const ofMonth = (month: number): string => {
  const name = MONTHS[month - 1] ?? "";
  return /^[aeiou]/.test(name) ? `d’${name}` : `da ${name}`;
};

/**
 * Day, month and year, e.g. "ils 31 da mars 2027".
 * @param parts - Date parts.
 * @returns The formatted date.
 */
const full = (parts: DateParts): string => `ils ${String(parts.day)} ${ofMonth(parts.month)} ${String(parts.year)}`;

/**
 * Joins names into a list with "e" before the last one.
 * @param items - The names.
 * @returns The list.
 */
const list = (items: readonly string[]): string =>
  items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} e ${items.at(-1) ?? ""}`;

/**
 * The first of a month, e.g. "ils 1. d’avrigl".
 * @param month - Month from 1 to 12.
 * @returns The date in words.
 */
const firstOf = (month: number): string => `ils 1 ${ofMonth(month)}`;

const label = (code: CantonCode): string => `chantun ${CANTONS[code]}`;

export const rm: Messages = {
  dates: {
    months: MONTHS,
    weekdays: WEEKDAYS,
    medium: (parts) =>
      `${WEEKDAYS_SHORT[parts.weekday - 1] ?? ""}, ${String(parts.day)} ${ofMonth(parts.month)} ${String(parts.year)}`,
    long: (parts) => `${WEEKDAYS[parts.weekday - 1] ?? ""}, ${full(parts)}`,
    full,
  },
  list,
  cantons: CANTONS,
  cantonLabel: label,
  inCanton: (code) => `en il ${label(code)}`,
  areas: {
    "BE/stadt": "Citad da Berna e conturns",
    "BE/uebrige": "Ulteriuras vischnancas",
    "GR/maerzSeptember": "Vischnancas cun mars e settember",
    "GR/mitJuni": "Vischnancas che enconuschan er zercladur",
    "JU/quartale": "Vischnancas cun termins trimestrals",
    "JU/monatsende": "Vischnancas cun mintga fin dal mais",
    "SO/kanton": "Ulteriur chantun",
    "SO/oltenGoesgen": "Regiun Olten-Gösgen",
    "TG/monatsende": "Vischnancas cun mintga fin dal mais",
    "TG/quartale": "Vischnancas cun termins trimestrals",
    "TI/lugano": "Lugano e conturns",
    "TI/maerzSeptember": "Vischnancas cun mars e settember",
    "TI/keine": "Vischnancas senza termins usitads",
    "ZH/kanton": "Chantun senza la citad da Turitg",
    "ZH/stadt": "Citad da Turitg",
  },
  rules: {
    months: (months) => `Fin ${list(months)}`,
    monthEnds: "Mintga fin dal mais",
    monthEndsExceptDecember: "Mintga fin dal mais, danor december",
    firstOfMonths: (months) => `${list(months.map((name) => firstOf(MONTHS.indexOf(name) + 1)))}, mintgamai a las 12`,
    none: "Nagins termins usitads: fin da mintga perioda da trais mais dapi il cumenzament da la locaziun",
    askLocally: "29 da mars e 29 da settember tenor Comparis, betg confermà d’ina segunda funtauna",
  },
  presets: {
    quartale: "Fin mars, zercladur e settember",
    maerzSeptember: "Fin mars e settember",
    ohneDezember: "Mintga fin dal mais, danor december",
    monatsende: "Mintga fin dal mais",
    waadt: "1 d’avrigl, fanadur ed october, a las 12",
    eigene: "Tscherner auters mais",
  },
  form: {
    canton: "Chantun da l’abitaziun",
    sourceLegend: "Nua stattan tes termins da disditga?",
    sourceContract: "En il contract da locaziun",
    sourceContractHint: 'Savens sut "Disditga" u "Termins". Il contract ha adina la precedenza.',
    sourceCustom: "Betg en il contract",
    sourceCustomHint: "Lura valan ils termins usitads da tia vischnanca.",
    preset: "Termins tenor il contract",
    monthsLegend: "Per la fin da tge mais?",
    notice: "Temp da disditga",
    noticeHint: "Stat en il contract. Per abitaziuns almain 3 mais.",
    fewer: "In mais main",
    more: "In mais dapli",
    noticeMonths: (count) => `${String(count)} mais`,
    area: "Regiun",
    customIs: (rule) => `Usità: ${rule}`,
    customCheck:
      "Ils termins sa differenzieschan per part da vischnanca a vischnanca. Controllescha els tar l’autoritad da cunciliaziun avant che disdir.",
    leaseStart: "Cumenzament da la locaziun",
    leaseStartHint:
      "Senza termins usitads finescha la locaziun a la fin da mintga perioda da trais mais, quintà dapi il cumenzament da la locaziun. Sch’ella ha cumenzà amez il mais, dumonda l’autoritad da cunciliaziun.",
    month: "Mais",
    year: "Onn",
    choose: "Tscherner",
  },
  result: {
    heading: "Resultat",
    loading: "In mument, las datas vegnan quintadas.",
    earliest: "Fin da la locaziun il pli baud",
    noon: "a las 12",
    post: (receiveBy, postBy) =>
      `Tia disditga sto arrivar tar il locatur fin ${receiveBy}. Trametta ella recumandà il pli tard ${postBy}.`,
    handOver: (receiveBy) =>
      `Per la posta è quai memia stretg. Consegna la disditga persunalmain fin ${receiveBy} e lascha confermar la retschavida cun data e suttascripziun sin ina copia.`,
    daysLeft: (days, status) => {
      const count = days === 1 ? "1 di" : `${String(days)} dis`;
      return `anc ${count} per ${status === "post" ? "trametter" : "consegnar"}`;
    },
    today: "oz",
    missed: (end, receiveBy) =>
      `Ina fin da la locaziun per ${end} n’è betg pli pussaivla: la disditga avess stuì arrivar fin ${receiveBy}.`,
    timelineLabel: "La via fin a la fin da la locaziun",
    stepPost: "Trametter recumandà fin",
    stepReceive: "Sto arrivar fin",
    stepNotice: (months) => `Temp da disditga da ${String(months)} mais a partir da`,
    stepEnd: "Fin da la locaziun",
    moreTitle: "Ils proxims termins suenter",
    tableCaption: "Ulteriuras fins da la locaziun pussaivlas cun lur termins",
    tableEnd: "Fin da la locaziun",
    tableReceive: "Sto arrivar fin",
    tablePost: "Recumandà fin",
    addToCalendar: "En il chalender",
    writeLetter: "Scriver la brev da disditga",
    fileName: "disditga",
    askLocallyTitle: "Dumonda tar l’autoritad da cunciliaziun",
    askLocallyText:
      'Per questa regiun numna Comparis ils 29 da mars ed ils 29 da settember. Nagina segunda funtauna na conferma quai, perquai na quinta Clavis qua nagin termin. L’autoritad da cunciliaziun en fatgs da locaziun da tia vischnanca ta di ils termins gratuitamain. Las adressas stattan en la [glista da l’Uffizi federal per l’abitar]({authorities}). Sch’ils termins stattan en tes contract, tscherna survart "En il contract da locaziun".',
    needsCanton: "Tscherna l’emprim il chantun da tia abitaziun, lura quinta Clavis.",
    needsArea: "Tscherna tia regiun, lura quinta Clavis ils termins.",
    needsLeaseStart:
      "Tscherna il mais e l’onn dal cumenzament da tia locaziun, lura quinta Clavis ils termins pussaivels.",
    noMonths: "Tscherna almain in mais.",
    nothingFound: "En ils proxims trais onns na datti nagin termin adattà. Controllescha tias indicaziuns.",
  },
  ics: {
    post: "Trametter la disditga recumandà",
    receive: "La disditga sto esser arrivada",
    end: "Fin da la locaziun e consegna da l’abitaziun",
    description: "La disditga sto esser tar il locatur fin {receiveBy}. Fin da la locaziun: {end}.",
  },
  letter: {
    title: "Tia brev da disditga",
    intro:
      "Emplenescha ils champs, controllescha la prevista e stampa la brev. Suttascriva ella a maun: ina disditga per e-mail n’è betg valaivla. Tias indicaziuns restan en tes navigatur.",
    language: "Lingua da la brev",
    tenants: "Locataris tenor il contract",
    tenantName: (index) => `Num, persuna ${String(index)}`,
    addTenant: "Ulteriura persuna",
    tooMany:
      "Dapli che sis persunas n’han betg plaz sin ina pagina. Agiuntai ils auters nums a maun e suttascrivai tuts.",
    removeTenant: (name) => `Allontanar ${name}`,
    street: "Via e numer da l’abitaziun",
    postcodeCity: "NPA e lieu",
    landlord: "Locatur u administraziun",
    landlordName: "Num u firma",
    landlordStreet: "Via e numer",
    landlordPostcodeCity: "NPA e lieu",
    object: "Abitaziun (facultativ)",
    objectHint: "Per exempel abitaziun da 3½ stanzas, 2. plaun sanester",
    end: "Fin da la locaziun",
    place: "Lieu nua che ti suttascrivas",
    spouse: "Consort u partenari registrà (facultativ)",
    spouseHint:
      "Mo per in’abitaziun da famiglia, sche la persuna na stat betg en il contract: ella sto consentir a la disditga e suttascriva er.",
    print: "Stampar u memorisar sco PDF",
    printHint: 'En la fanestra da stampa pos ti er tscherner "Memorisar sco PDF".',
    preview: "Prevista",
    placeholderName: "emplenir",
  },
};

export const rmPages: PageTexts = {
  site: {
    tagline: "disdir l’abitaziun senza manchentar in termin",
    description:
      "Fin cura sto tia disditga arrivar e cura pos ti bandunar l’abitaziun? Clavis quinta temps e termins per tut ils 26 chantuns e scriva tia brev da disditga.",
    ogImageAlt: "Clavis: disdir l’abitaziun en Svizra",
  },
  layout: {
    skipLink: "Al cuntegn",
    mainNav: "Navigaziun principala",
    languageNav: "Lingua",
    nav: { planner: "Calculatur", cantons: "Termins da disditga", method: "Uschia quintain nus" },
    footerSources: (date) =>
      `Nagin cussegl giuridic, senza garanzia. Decisivs èn tes contract da locaziun ed il dretg da tes chantun. Termins controllads ${date}.`,
    footerMethod: "Metoda e funtaunas",
    footerImprint: "Impressum",
    footerPrivacy: "Protecziun da datas",
  },
  home: {
    title: "Disdir l’abitaziun senza manchentar in termin",
    intro:
      "Di tge che stat en tes contract da locaziun. Clavis ta mussa cura che ti pos partir il pli baud, fin cura che la disditga sto arrivar, e scriva la brev.",
    faqTitle: "Dumondas frequentas",
    faq: [
      {
        question: "Tge vala, sch’il contract fixescha auters termins ch’ils termins usitads?",
        answer:
          "Il contract ha la precedenza. Ils termins usitads valan mo, sch’il contract na numna nagins termins. Il temp da disditga dastga esser pli lung che trais mais, dentant betg pli curt.",
      },
      {
        question: "Cura vala ina brev recumandada sco retschavida?",
        answer:
          "Uschespert ch’ella arriva tar il locatur. Sch’el n’è betg a chasa, vala ella sco retschavida l’emprim di ch’ella pudess vegnir pigliada a la posta, per il solit il di suenter l’invit da prender. Sch’ella vegn propi pigliada, n’ha nagina impurtanza. Perquai planisescha Clavis trais dis da lavur per la posta.",
      },
      {
        question: "E sch’il davos di croda sin ina fin d’emna u in di da festa?",
        answer:
          "Lura sto la disditga arrivar il di da lavur avant. Clavis resguarda las fins d’emna ed ils dis da festa da tes chantun.",
      },
      {
        question: "Poss jau disdir per e-mail?",
        answer:
          "Na. La disditga sto esser en scrit e suttascritta a maun. E-mail, SMS u fax n’èn betg valaivels. Stampa la brev, suttascriva ella e trametta ella recumandà. Mo ina suttascripziun electronica qualifitgada vala tuttina sco la suttascripziun a maun (art. 14 DO).",
      },
      {
        question: "Tgi sto suttascriver?",
        answer:
          "Tut las persunas ch’èn numnadas en il contract. Tar l’abitaziun da famiglia da pèrs maridads u en partenadi registrà sto il consort u il partenari consentir, er sch’el na stat betg en il contract.",
      },
      {
        question: "Jau hai manchentà il termin. E ussa?",
        answer:
          "La disditga vala lura per il proxim termin pussaivel. Sche ti vuls partir pli baud, pos ti proponer in locatari successur solvent che surpiglia il contract a las medemas cundiziuns. Fin lura pajas ti il fit.",
      },
      {
        question: "Vala quai er per stanzas mobiliadas e localitads commerzialas?",
        answer:
          "Na. Per stanzas mobiliadas vala in temp da disditga da duas emnas sin la fin d’ina perioda d’in mais, per localitads commerzialas in da sis mais. Clavis quinta mo per abitaziuns.",
      },
    ],
    cantonsTitle: "Termins da disditga tenor chantun",
    cantonsIntro: "Ils termins usitads ed ils proxims temps per mintga chantun.",
  },
  cantons: {
    indexTitle: "Termins da disditga per abitaziuns tenor chantun",
    indexIntro:
      "Sche tes contract na numna nagin termin, valan ils termins usitads. Questa survista als mussa per tut ils 26 chantuns. En plirs chantuns sa differenzieschan els da vischnanca a vischnanca.",
    indexMeta: "Termins da disditga usitads per abitaziuns en tut ils 26 chantuns, cun ils proxims temps.",
    tableCaption: "Termins da disditga usitads tenor chantun",
    tableCanton: "Chantun",
    tableDates: "Termins usitads",
    breadcrumbLabel: "Via",
    cantonTitle: (code) => `Disdir l’abitaziun en il ${label(code)}`,
    cantonMeta: (code) =>
      `Termins e temps da disditga per abitaziuns en il ${label(code)}: fin cura che la disditga sto arrivar e cura che ti pos partir.`,
    cantonIntro:
      "L’emprim quinta tes contract da locaziun. Ils termins usitads valan mo, sch’el na numna nagins. Il [calculatur]({planner}) quinta cun tias atgnas indicaziuns.",
    customTitle: "Termins usitads",
    areaDates: (area, rule) => `${area}: ${rule}`,
    checkLocally:
      "Quests termins derivan d’ina survista e betg dal chantun sez. Controllescha els avant la disditga tar l’autoritad da cunciliaziun en fatgs da locaziun da tia vischnanca. Las adressas stattan en la [glista da l’Uffizi federal per l’abitar]({authorities}).",
    upcomingTitle: (months) => `Ils proxims termins cun ${String(months)} mais temp da disditga`,
    upcomingIntro: (date) =>
      `Stadi ${date}, cun ils dis da festa dal chantun. La disditga sto esser arrivada il di indicà.`,
    askLocally:
      "Qua valan agens termins. Comparis numna ils 29 da mars ed ils 29 da settember, ma nagina segunda funtauna na conferma quai. Dumonda l’autoritad da cunciliaziun avant che disdir.",
    noUpcoming:
      "Qua na datti nagins termins fixs. Senza termins usitads finescha la locaziun a la fin da mintga perioda da trais mais dapi ses cumenzament.",
    ctaButton: "Quintar cun mias indicaziuns",
    sourcesTitle: "Funtaunas",
  },
  method: {
    title: "Uschia quintain nus",
    meta: "Tge termins che Clavis enconuscha, danunder ch’els derivan e co ch’ils temps vegnan quintads.",
    blocks: [
      {
        kind: "lead",
        text: "Clavis quinta cura che tia locaziun po finir il pli baud e fin cura che la disditga sto arrivar per quai. Tut capita en tes navigatur.",
      },
      { kind: "h2", text: "Tge termins che valan" },
      {
        kind: "p",
        text: "Decisivs èn ils termins ed il temp da disditga da tes contract. Ils termins usitads valan mo, sch’il contract na numna nagins (art. 266c DO). Sch’i na dat nagins, finescha la locaziun a la fin da mintga perioda da trais mais dapi ses cumenzament. Il temp da disditga per abitaziuns munta almain trais mais.",
      },
      {
        kind: "p",
        text: "Ils termins usitads na stattan en nagina lescha ed ils chantuns als publitgeschan strusch. Clavis als surpiglia da la survista da Comparis, per il Vad da las Règles et usages locatifs du Canton de Vaud. La survista na numna nagina funtauna e divergescha per part da glistas pli veglias. Perquai mussa Clavis ils termins mo sco indicaziun e renviescha a l’autoritad da cunciliaziun.",
      },
      { kind: "h2", text: "Co ch’ils temps vegnan quintads" },
      {
        kind: "ul",
        items: [
          "Il temp da disditga vegn quintà enavos a partir da la fin da la locaziun. Cun trais mais e fin ils 30 da zercladur sto la disditga arrivar fin ils 31 da mars. Sche la fin croda sin la fin d’in mais, quinta er enavos la fin dal mais.",
          "En il chantun Vad finescha la locaziun ils 1 d’avrigl, ils 1 da fanadur u ils 1 d’october a las 12. Per ils 1 d’avrigl sto la disditga arrivar fin ils 31 da december, sco quai che la citad da Losanna declera.",
          "Sch’il davos di croda sin ina sonda, ina dumengia u in di da festa, sto la disditga arrivar il di da lavur avant. Clavis quinta tut ils dis da festa dal chantun, er quels che valan mo en ina part: pli baud è segir, pli tard betg.",
          "Ina brev recumandada vala sco retschavida uschespert ch’ella pudess vegnir pigliada a la posta. Clavis cussegla da la consegnar il pli tard trais dis da lavur avant il cumenzament dal temp da disditga, sco quai che l’Associaziun svizra dals locataris recumonda.",
          "Sch’igl è memia tard per la posta, ma anc betg il davos di, resta la consegna persunala cunter conferma da retschavida.",
        ],
      },
      { kind: "h2", text: "Tge che Clavis na quinta betg" },
      {
        kind: "p",
        text: "Contracts a temp limitat, stanzas mobiliadas, localitads commerzialas e disditgas extraordinarias. En cas da dubi gida l’autoritad da cunciliaziun en fatgs da locaziun, gratuitamain.",
      },
    ],
    sourcesTitle: "Funtaunas",
    checked: (date) => `Termins controllads ${date}.`,
    errors: "Has ti vis in sbagl? Scriva a {email}.",
  },
  imprint: {
    title: "Impressum",
    meta: "Tgi che maina Clavis.",
    country: "Svizra",
    email: "E-mail",
    liabilityTitle: "Responsabladad",
    liability:
      "Clavis n’è nagin cussegl giuridic. Las indicaziuns vegnan controlladas cun premura, èn dentant senza garanzia. Decisivs èn tes contract da locaziun ed il dretg da tes chantun.",
  },
  privacy: {
    title: "Protecziun da datas",
    meta: "Tge datas che Clavis elavura: uschè paucas sco pussaivel.",
    blocks: [
      { kind: "lead", text: "Clavis na rimna naginas datas davart tai." },
      { kind: "h2", text: "Tge che resta en il navigatur" },
      {
        kind: "p",
        text: "Chantun, termins e temp da disditga stattan mo en l’adressa da la pagina, uschia che ti pos memorisar u parter tes resultat sco colliaziun. Clavis quinta en tes navigatur. Sche ti avras ina tala colliaziun u chargias da nov la pagina, vesa il server l’entira adressa, sco tar mintga website.",
      },
      {
        kind: "p",
        text: "Tge che ti endateschas per la brev da disditga, pia nums ed adressas, resta mo en la memoria da tes navigatur. Quai na stat betg en l’adressa da la pagina, na vegn betg memorisà ed è davent uschespert che ti serras la pagina. Sche ti midas la lingua amez la brev, surdat tes navigatur las indicaziuns a la nova pagina e las stizza dalunga.",
      },
      {
        kind: "p",
        text: "Sche ti tschernas ina lingua, sa regorda tes navigatur localmain da questa tscherna, uschia che la pagina s’avra la proxima giada en tia lingua. Er quai na vegn betg transmess.",
      },
      {
        kind: "p",
        text: "I na dat nagins cookies, nagin tracking, nagina reclama e nagins cuntegns da terzs. La scrittira vegn chargiada da questa website sezza.",
      },
      { kind: "h2", text: "Hosting" },
      {
        kind: "p",
        text: "La website è sin in server da la netcup GmbH a Nürnberg, en la Germania. Sco mintga server web protocollescha el tar mintga visita indicaziuns tecnicas sco adressa IP, temp, pagina visitada, navigatur e la pagina d’onda che ti vegns. Ellas servan a la gestiun segira ed a dumbrar las visitas e vegnan stizzadas suenter circa duas emnas. Da la dumbraziun restan mo summas, per exempel visitas per di e pajais, che na permettan betg da t’enconuscher.",
      },
      {
        kind: "p",
        text: "Questas indicaziuns restan en la Germania. La Svizra renconuscha la Germania sco pajais cun protecziun da datas adequata.",
      },
      { kind: "h2", text: "Responsabel" },
      {
        kind: "p",
        text: "Marjan Tomev, 3250 Lyss, Svizra, [info@vekon.studio](mailto:info@vekon.studio). Ti pos dumandar da tut temp infurmaziuns davart tias datas (art. 25 LPD).",
      },
    ],
  },
  notFound: {
    metaTitle: "Pagina betg chattada",
    title: "Questa pagina na datti betg",
    text: "Forsa è la colliaziun veglia. Qua chattas ti il calculatur ed ils termins da tut ils chantuns.",
    toPlanner: "Al calculatur",
    allCantons: "Tut ils chantuns",
  },
};
