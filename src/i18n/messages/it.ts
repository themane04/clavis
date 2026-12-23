import type { CantonCode } from "../../domain/holidays/types";
import type { DateParts, Messages, PageTexts } from "../types";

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
const WEEKDAYS = ["lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato", "domenica"];
const WEEKDAYS_SHORT = ["lun", "mar", "mer", "gio", "ven", "sab", "dom"];

const CANTONS: Record<CantonCode, string> = {
  ZH: "Zurigo",
  BE: "Berna",
  LU: "Lucerna",
  UR: "Uri",
  SZ: "Svitto",
  OW: "Obvaldo",
  NW: "Nidvaldo",
  GL: "Glarona",
  ZG: "Zugo",
  FR: "Friburgo",
  SO: "Soletta",
  BS: "Basilea Città",
  BL: "Basilea Campagna",
  SH: "Sciaffusa",
  AR: "Appenzello Esterno",
  AI: "Appenzello Interno",
  SG: "San Gallo",
  GR: "Grigioni",
  AG: "Argovia",
  TG: "Turgovia",
  TI: "Ticino",
  VD: "Vaud",
  VS: "Vallese",
  NE: "Neuchâtel",
  GE: "Ginevra",
  JU: "Giura",
};

const LABELS: Record<CantonCode, string> = {
  ZH: "cantone di Zurigo",
  BE: "cantone di Berna",
  LU: "cantone di Lucerna",
  UR: "cantone di Uri",
  SZ: "cantone di Svitto",
  OW: "cantone di Obvaldo",
  NW: "cantone di Nidvaldo",
  GL: "cantone di Glarona",
  ZG: "cantone di Zugo",
  FR: "cantone di Friburgo",
  SO: "cantone di Soletta",
  BS: "cantone di Basilea Città",
  BL: "cantone di Basilea Campagna",
  SH: "cantone di Sciaffusa",
  AR: "cantone di Appenzello Esterno",
  AI: "cantone di Appenzello Interno",
  SG: "cantone di San Gallo",
  GR: "cantone dei Grigioni",
  AG: "cantone di Argovia",
  TG: "cantone di Turgovia",
  TI: "cantone Ticino",
  VD: "cantone di Vaud",
  VS: "cantone del Vallese",
  NE: "cantone di Neuchâtel",
  GE: "cantone di Ginevra",
  JU: "cantone del Giura",
};

/**
 * The day of the month, "1º" for the first.
 * @param day - Day of the month.
 * @returns The day in words.
 */
const dayOf = (day: number): string => (day === 1 ? "1º" : String(day));

/**
 * Day, month and year, e.g. "31 marzo 2027".
 * @param parts - Date parts.
 * @returns The formatted date.
 */
const full = (parts: DateParts): string => `${dayOf(parts.day)} ${MONTHS[parts.month - 1] ?? ""} ${String(parts.year)}`;

/**
 * Joins names into a list with "e" before the last one.
 * @param items - The names.
 * @returns The list.
 */
const list = (items: readonly string[]): string =>
  items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} e ${items.at(-1) ?? ""}`;

/**
 * The first of a month, e.g. "1º aprile".
 * @param month - Month name.
 * @returns The date in words.
 */
const firstOf = (month: string): string => `1º ${month}`;

export const it: Messages = {
  dates: {
    months: MONTHS,
    weekdays: WEEKDAYS,
    medium: (parts) => `${WEEKDAYS_SHORT[parts.weekday - 1] ?? ""} ${full(parts)}`,
    long: (parts) => `${WEEKDAYS[parts.weekday - 1] ?? ""} ${full(parts)}`,
    full,
  },
  list,
  cantons: CANTONS,
  cantonLabel: (code) => LABELS[code],
  inCanton: (code) => `nel ${LABELS[code]}`,
  areas: {
    "BE/stadt": "Città di Berna e dintorni",
    "BE/uebrige": "Altri comuni",
    "GR/maerzSeptember": "Comuni con marzo e settembre",
    "GR/mitJuni": "Comuni che conoscono anche giugno",
    "JU/quartale": "Comuni con scadenze trimestrali",
    "JU/monatsende": "Comuni con ogni fine mese",
    "SO/kanton": "Resto del cantone",
    "SO/oltenGoesgen": "Regione di Olten-Gösgen",
    "TG/monatsende": "Comuni con ogni fine mese",
    "TG/quartale": "Comuni con scadenze trimestrali",
    "TI/lugano": "Lugano e dintorni",
    "TI/maerzSeptember": "Comuni con marzo e settembre",
    "TI/keine": "Comuni senza scadenze d’uso locale",
    "ZH/kanton": "Cantone senza la città di Zurigo",
    "ZH/stadt": "Città di Zurigo",
  },
  rules: {
    months: (months) => `Fine ${list(months)}`,
    monthEnds: "Ogni fine mese",
    monthEndsExceptDecember: "Ogni fine mese, tranne dicembre",
    firstOfMonths: (months) => `${list(months.map(firstOf))}, alle ore 12`,
    none: "Nessuna scadenza d’uso locale: fine di ogni periodo di tre mesi dall’inizio della locazione",
    askLocally: "29 marzo e 29 settembre secondo Comparis, senza conferma da una seconda fonte",
  },
  presets: {
    quartale: "Fine marzo, giugno e settembre",
    maerzSeptember: "Fine marzo e settembre",
    ohneDezember: "Ogni fine mese, tranne dicembre",
    monatsende: "Ogni fine mese",
    waadt: "1º aprile, luglio e ottobre, ore 12",
    eigene: "Scegli altri mesi",
  },
  form: {
    canton: "Cantone dell’appartamento",
    sourceLegend: "Dove sono indicate le tue scadenze di disdetta?",
    sourceContract: "Nel contratto di locazione",
    sourceContractHint: 'Di solito sotto "Disdetta" o "Scadenze". Il contratto prevale sempre.',
    sourceCustom: "Non nel contratto",
    sourceCustomHint: "Valgono allora le scadenze d’uso locale del tuo comune.",
    preset: "Scadenze secondo il contratto",
    monthsLegend: "Per la fine di quali mesi?",
    notice: "Termine di disdetta",
    noticeHint: "È indicato nel contratto. Per un appartamento almeno 3 mesi.",
    fewer: "Un mese in meno",
    more: "Un mese in più",
    noticeMonths: (count) => (count === 1 ? "1 mese" : `${String(count)} mesi`),
    area: "Zona",
    customIs: (rule) => `D’uso locale: ${rule}`,
    customCheck:
      "Le scadenze variano in parte da comune a comune. Verificale presso l’autorità di conciliazione prima di dare la disdetta.",
    leaseStart: "Inizio della locazione",
    leaseStartHint:
      "Senza scadenze d’uso locale, la locazione termina alla fine di ogni periodo di tre mesi, contato dall’inizio della locazione. Se è iniziata a metà mese, chiedi all’autorità di conciliazione.",
    month: "Mese",
    year: "Anno",
    choose: "Scegli",
  },
  result: {
    heading: "Risultato",
    loading: "Un momento, le date vengono calcolate.",
    earliest: "Fine della locazione al più presto",
    noon: "alle ore 12",
    post: (receiveBy, postBy) =>
      `La tua disdetta deve pervenire al locatore entro ${receiveBy}. Inviala per raccomandata al più tardi ${postBy}.`,
    handOver: (receiveBy) =>
      `Per la posta è troppo tardi. Consegna la disdetta di persona entro ${receiveBy} e fatti confermare la ricezione con data e firma su una copia.`,
    daysLeft: (days, status) => {
      const count = days === 1 ? "1 giorno" : `${String(days)} giorni`;
      return `ancora ${count} per ${status === "post" ? "inviarla" : "consegnarla"}`;
    },
    today: "oggi",
    missed: (end, receiveBy) =>
      `La fine della locazione al ${end} non è più possibile: la disdetta sarebbe dovuta arrivare entro il ${receiveBy}.`,
    timelineLabel: "Il percorso fino alla fine della locazione",
    stepPost: "Inviare per raccomandata entro",
    stepReceive: "Deve arrivare entro",
    stepNotice: (months) => `Termine di disdetta di ${String(months)} mesi dal`,
    stepEnd: "Fine della locazione",
    moreTitle: "Le scadenze successive",
    tableCaption: "Altre possibili fini della locazione con i loro termini",
    tableEnd: "Fine della locazione",
    tableReceive: "Deve arrivare entro",
    tablePost: "Raccomandata entro",
    addToCalendar: "Aggiungi al calendario",
    writeLetter: "Scrivi la lettera di disdetta",
    fileName: "disdetta",
    askLocallyTitle: "Chiedi all’autorità di conciliazione",
    askLocallyText:
      'Per questa zona Comparis indica il 29 marzo e il 29 settembre. Nessuna seconda fonte lo conferma, perciò qui Clavis non calcola alcun termine. L’autorità di conciliazione in materia di locazione del tuo comune ti indica le scadenze gratuitamente. Gli indirizzi si trovano nella [lista dell’Ufficio federale delle abitazioni]({authorities}). Se le scadenze sono nel tuo contratto, scegli sopra "Nel contratto di locazione".',
    needsCanton: "Scegli prima il cantone del tuo appartamento, poi Clavis calcola.",
    needsArea: "Scegli la tua zona, poi Clavis calcola le scadenze.",
    needsLeaseStart: "Scegli il mese e l’anno d’inizio della tua locazione, e Clavis calcola le scadenze possibili.",
    noMonths: "Scegli almeno un mese.",
    nothingFound: "Nei prossimi tre anni non c’è nessuna scadenza adatta. Verifica i tuoi dati.",
  },
  ics: {
    post: "Inviare la disdetta per raccomandata",
    receive: "La disdetta deve essere arrivata",
    end: "Fine della locazione e riconsegna",
    description: "La disdetta deve pervenire al locatore entro {receiveBy}. Fine della locazione: {end}.",
  },
  letter: {
    title: "La tua lettera di disdetta",
    intro:
      "Compila i campi, controlla l’anteprima e stampa la lettera. Firmala a mano: una disdetta per e-mail non è valida. I tuoi dati restano nel tuo browser.",
    language: "Lingua della lettera",
    tenants: "Inquilini secondo il contratto",
    tenantName: (index) => `Nome, persona ${String(index)}`,
    addTenant: "Aggiungi una persona",
    tooMany: "Più di sei persone non ci stanno su una pagina. Aggiungete gli altri nomi a mano e firmate tutti.",
    removeTenant: (name) => `Rimuovi ${name}`,
    street: "Via e numero dell’appartamento",
    postcodeCity: "NPA e località",
    landlord: "Locatore o amministrazione",
    landlordName: "Nome o ditta",
    landlordStreet: "Via e numero",
    landlordPostcodeCity: "NPA e località",
    object: "Appartamento (facoltativo)",
    objectHint: "Per esempio appartamento di 3½ locali, 2º piano a sinistra",
    end: "Fine della locazione",
    place: "Luogo in cui firmi",
    spouse: "Coniuge o partner registrato (facoltativo)",
    spouseHint:
      "Solo per un’abitazione familiare, se la persona non figura nel contratto: deve acconsentire alla disdetta e firma anche lei.",
    print: "Stampa o salva come PDF",
    printHint: 'Nella finestra di stampa puoi anche scegliere "Salva come PDF".',
    preview: "Anteprima",
    placeholderName: "da compilare",
  },
};

export const itPages: PageTexts = {
  site: {
    tagline: "disdire l’appartamento senza perdere un termine",
    description:
      "Entro quando deve arrivare la tua disdetta e quando puoi traslocare? Clavis calcola termini e scadenze per tutti i 26 cantoni e scrive la tua lettera di disdetta.",
    ogImageAlt: "Clavis: disdire l’appartamento in Svizzera",
  },
  layout: {
    skipLink: "Vai al contenuto",
    mainNav: "Navigazione principale",
    languageNav: "Lingua",
    nav: { planner: "Calcolatore", cantons: "Scadenze di disdetta", method: "Come calcoliamo" },
    footerSources: (date) =>
      `Nessuna consulenza legale, senza garanzia. Fanno stato il tuo contratto di locazione e il diritto del tuo cantone. Scadenze verificate il ${date}.`,
    footerMethod: "Metodo e fonti",
    footerImprint: "Colophon",
    footerPrivacy: "Protezione dei dati",
  },
  home: {
    title: "Disdire l’appartamento senza perdere un termine",
    intro:
      "Indica cosa dice il tuo contratto. Clavis ti mostra quando puoi andartene al più presto, entro quando deve arrivare la disdetta e scrive la lettera.",
    faqTitle: "Domande frequenti",
    faq: [
      {
        question: "Cosa vale se il contratto prevede scadenze diverse da quelle d’uso locale?",
        answer:
          "Prevale il contratto. Le scadenze d’uso locale valgono solo se il contratto non ne indica. Il termine nel contratto può essere più lungo di tre mesi, ma non più corto.",
      },
      {
        question: "Quando una raccomandata è considerata ricevuta?",
        answer:
          "Non appena arriva al locatore. Se è assente, è considerata ricevuta il primo giorno in cui potrebbe essere ritirata alla posta, di solito il giorno dopo l’avviso di ritiro. Non importa se viene davvero ritirata. Per questo Clavis prevede tre giorni feriali per la posta.",
      },
      {
        question: "E se l’ultimo giorno cade di fine settimana o in un giorno festivo?",
        answer:
          "La disdetta deve allora arrivare il giorno feriale precedente. Clavis tiene conto dei fine settimana e dei giorni festivi del tuo cantone.",
      },
      {
        question: "Posso disdire per e-mail?",
        answer:
          "No. La disdetta deve essere scritta e firmata a mano. E-mail, SMS o fax non sono validi. Stampa la lettera, firmala e inviala per raccomandata. Solo una firma elettronica qualificata è equiparata alla firma autografa (art. 14 CO).",
      },
      {
        question: "Chi deve firmare?",
        answer:
          "Tutte le persone indicate nel contratto. Per l’abitazione familiare di coppie sposate o in unione domestica registrata, il coniuge o il partner deve acconsentire, anche se non figura nel contratto.",
      },
      {
        question: "Ho perso il termine. E adesso?",
        answer:
          "La disdetta vale allora per la prossima scadenza possibile. Se vuoi andartene prima, puoi proporre un inquilino subentrante solvibile che riprenda il contratto alle stesse condizioni. Fino ad allora paghi l’affitto.",
      },
      {
        question: "Vale anche per camere ammobiliate e locali commerciali?",
        answer:
          "No. Per le camere ammobiliate vale un termine di due settimane per la fine di un periodo di un mese, per i locali commerciali uno di sei mesi. Clavis calcola solo per gli appartamenti.",
      },
    ],
    cantonsTitle: "Scadenze di disdetta per cantone",
    cantonsIntro: "Le scadenze d’uso locale e i prossimi termini per ogni cantone.",
  },
  cantons: {
    indexTitle: "Scadenze di disdetta degli appartamenti per cantone",
    indexIntro:
      "Se il tuo contratto non indica scadenze, valgono quelle d’uso locale. Questa panoramica le mostra per tutti i 26 cantoni. In diversi cantoni variano da comune a comune.",
    indexMeta: "Scadenze di disdetta d’uso locale per appartamenti in tutti i 26 cantoni, con i prossimi termini.",
    tableCaption: "Scadenze di disdetta d’uso locale per cantone",
    tableCanton: "Cantone",
    tableDates: "Scadenze d’uso locale",
    breadcrumbLabel: "Percorso",
    cantonTitle: (code) => `Disdire l’appartamento nel ${LABELS[code]}`,
    cantonMeta: (code) =>
      `Scadenze e termini di disdetta per appartamenti nel ${LABELS[code]}: entro quando deve arrivare la disdetta e quando puoi traslocare.`,
    cantonIntro:
      "Conta prima di tutto il tuo contratto. Le scadenze d’uso locale valgono solo se non ne indica. Il [calcolatore]({planner}) lavora con i tuoi dati.",
    customTitle: "Scadenze d’uso locale",
    areaDates: (area, rule) => `${area}: ${rule}`,
    checkLocally:
      "Queste scadenze provengono da una panoramica, non dal cantone stesso. Prima della disdetta verificale presso l’autorità di conciliazione in materia di locazione del tuo comune. Gli indirizzi si trovano nella [lista dell’Ufficio federale delle abitazioni]({authorities}).",
    upcomingTitle: (months) => `Le prossime scadenze con ${String(months)} mesi di preavviso`,
    upcomingIntro: (date) =>
      `Stato al ${date}, con i giorni festivi del cantone. La disdetta deve essere arrivata entro il giorno indicato.`,
    askLocally:
      "Qui valgono scadenze proprie. Comparis indica il 29 marzo e il 29 settembre, senza conferma da una seconda fonte. Chiedi all’autorità di conciliazione prima di dare la disdetta.",
    noUpcoming:
      "Qui non ci sono scadenze fisse. Senza scadenze d’uso locale, la locazione termina alla fine di ogni periodo di tre mesi dal suo inizio.",
    ctaButton: "Calcola con i miei dati",
    sourcesTitle: "Fonti",
  },
  method: {
    title: "Come calcoliamo",
    meta: "Quali scadenze conosce Clavis, da dove provengono e come si calcolano i termini.",
    blocks: [
      {
        kind: "lead",
        text: "Clavis calcola quando la tua locazione può terminare al più presto ed entro quando deve arrivare la disdetta. Tutto avviene nel tuo browser.",
      },
      { kind: "h2", text: "Quali scadenze valgono" },
      {
        kind: "p",
        text: "Fanno stato le scadenze e il termine del tuo contratto. Le scadenze d’uso locale valgono solo se il contratto non ne indica (art. 266c CO). Se non ce ne sono, la locazione termina alla fine di ogni periodo di tre mesi dal suo inizio. Il termine per un appartamento è di almeno tre mesi.",
      },
      {
        kind: "p",
        text: "Le scadenze d’uso locale non figurano in nessuna legge e i cantoni le pubblicano raramente. Clavis le riprende dalla panoramica di Comparis, per Vaud dalle Règles et usages locatifs du Canton de Vaud. Questa panoramica non cita fonti e diverge in parte da liste più vecchie. Per questo Clavis le mostra solo come indicazione e rimanda all’autorità di conciliazione.",
      },
      { kind: "h2", text: "Come si calcolano i termini" },
      {
        kind: "ul",
        items: [
          "Il termine di disdetta si conta a ritroso dalla fine della locazione. Con tre mesi di termine e fine al 30 giugno, la disdetta deve arrivare entro il 31 marzo. Se la fine cade a fine mese, anche a ritroso conta la fine del mese.",
          "Nel cantone di Vaud la locazione termina il 1º aprile, il 1º luglio o il 1º ottobre alle ore 12. Per il 1º aprile la disdetta deve arrivare entro il 31 dicembre, come spiega la Città di Losanna.",
          "Se l’ultimo giorno cade di sabato, di domenica o in un giorno festivo, la disdetta deve arrivare il giorno feriale precedente. Clavis conta tutti i giorni festivi del cantone, anche quelli che valgono solo in una parte: prima è sicuro, dopo no.",
          "Una raccomandata è considerata ricevuta non appena può essere ritirata alla posta. Clavis consiglia di spedirla al più tardi tre giorni feriali prima dell’inizio del termine di disdetta, come raccomanda l’Associazione svizzera degli inquilini.",
          "Se per la posta è troppo tardi ma non è ancora l’ultimo giorno, resta la consegna di persona contro conferma di ricezione.",
        ],
      },
      { kind: "h2", text: "Cosa Clavis non calcola" },
      {
        kind: "p",
        text: "Contratti di durata determinata, camere ammobiliate, locali commerciali e disdette straordinarie. In caso di dubbio aiuta gratuitamente l’autorità di conciliazione in materia di locazione.",
      },
    ],
    sourcesTitle: "Fonti",
    checked: (date) => `Scadenze verificate il ${date}.`,
    errors: "Hai notato un errore? Scrivi a {email}.",
  },
  imprint: {
    title: "Colophon",
    meta: "Chi gestisce Clavis.",
    country: "Svizzera",
    email: "E-mail",
    liabilityTitle: "Responsabilità",
    liability:
      "Clavis non è una consulenza legale. Le informazioni sono verificate con cura, ma senza garanzia. Fanno stato il tuo contratto di locazione e il diritto del tuo cantone.",
  },
  privacy: {
    title: "Protezione dei dati",
    meta: "Quali dati tratta Clavis: il meno possibile.",
    blocks: [
      { kind: "lead", text: "Clavis non raccoglie dati su di te." },
      { kind: "h2", text: "Cosa resta nel browser" },
      {
        kind: "p",
        text: "Cantone, scadenze e termine figurano solo nell’indirizzo della pagina, così puoi salvare o condividere il tuo risultato come link. Clavis calcola nel tuo browser. Se apri un link di questo tipo o ricarichi la pagina, il server vede l’indirizzo completo, come per ogni sito web.",
      },
      {
        kind: "p",
        text: "Ciò che inserisci per la lettera di disdetta, cioè nomi e indirizzi, resta solo nella memoria del tuo browser. Non figura nell’indirizzo della pagina, non viene salvato e scompare non appena chiudi la pagina. Se cambi lingua a metà lettera, il tuo browser passa i dati alla nuova pagina e li cancella subito.",
      },
      {
        kind: "p",
        text: "Se scegli una lingua, il tuo browser memorizza la scelta localmente, così la pagina si apre nella tua lingua alla prossima visita. Anche questo non viene trasmesso.",
      },
      {
        kind: "p",
        text: "Non ci sono cookie, tracciamento, pubblicità né contenuti di terzi. Il carattere viene caricato da questo sito stesso.",
      },
      { kind: "h2", text: "Hosting" },
      {
        kind: "p",
        text: "Il sito è ospitato su un server di netcup GmbH a Norimberga, in Germania. Come ogni server web, a ogni visita registra dati tecnici come indirizzo IP, ora, pagina visitata, browser e la pagina da cui arrivi. Servono al funzionamento sicuro e a contare le visite, e vengono cancellati dopo circa due settimane. Del conteggio restano solo totali, per esempio le visite per giorno e Paese, dai quali non è possibile riconoscerti.",
      },
      {
        kind: "p",
        text: "Questi dati restano in Germania. La Svizzera riconosce la Germania come Paese con una protezione adeguata dei dati.",
      },
      { kind: "h2", text: "Responsabile" },
      {
        kind: "p",
        text: "Marjan Tomev, 3250 Lyss, Svizzera, [info@vekon.studio](mailto:info@vekon.studio). Puoi chiedere in ogni momento informazioni sui tuoi dati (art. 25 LPD).",
      },
    ],
  },
  notFound: {
    metaTitle: "Pagina non trovata",
    title: "Questa pagina non esiste",
    text: "Forse il link è scaduto. Qui trovi il calcolatore e le scadenze di tutti i cantoni.",
    toPlanner: "Al calcolatore",
    allCantons: "Tutti i cantoni",
  },
};
