import type { CantonCode } from "../../domain/holidays/types";
import type { DateParts, Messages, PageTexts } from "../types";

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
const WEEKDAYS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
const WEEKDAYS_SHORT = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."];
const NBSP = " ";

const CANTONS: Record<CantonCode, string> = {
  ZH: "Zurich",
  BE: "Berne",
  LU: "Lucerne",
  UR: "Uri",
  SZ: "Schwytz",
  OW: "Obwald",
  NW: "Nidwald",
  GL: "Glaris",
  ZG: "Zoug",
  FR: "Fribourg",
  SO: "Soleure",
  BS: "Bâle-Ville",
  BL: "Bâle-Campagne",
  SH: "Schaffhouse",
  AR: "Appenzell Rhodes-Extérieures",
  AI: "Appenzell Rhodes-Intérieures",
  SG: "Saint-Gall",
  GR: "Grisons",
  AG: "Argovie",
  TG: "Thurgovie",
  TI: "Tessin",
  VD: "Vaud",
  VS: "Valais",
  NE: "Neuchâtel",
  GE: "Genève",
  JU: "Jura",
};

const LABELS: Record<CantonCode, string> = {
  ZH: "canton de Zurich",
  BE: "canton de Berne",
  LU: "canton de Lucerne",
  UR: "canton d’Uri",
  SZ: "canton de Schwytz",
  OW: "canton d’Obwald",
  NW: "canton de Nidwald",
  GL: "canton de Glaris",
  ZG: "canton de Zoug",
  FR: "canton de Fribourg",
  SO: "canton de Soleure",
  BS: "canton de Bâle-Ville",
  BL: "canton de Bâle-Campagne",
  SH: "canton de Schaffhouse",
  AR: "canton d’Appenzell Rhodes-Extérieures",
  AI: "canton d’Appenzell Rhodes-Intérieures",
  SG: "canton de Saint-Gall",
  GR: "canton des Grisons",
  AG: "canton d’Argovie",
  TG: "canton de Thurgovie",
  TI: "canton du Tessin",
  VD: "canton de Vaud",
  VS: "canton du Valais",
  NE: "canton de Neuchâtel",
  GE: "canton de Genève",
  JU: "canton du Jura",
};

/**
 * The day of the month, "1er" for the first.
 * @param day - Day of the month.
 * @returns The day in words.
 */
const dayOf = (day: number): string => (day === 1 ? "1er" : String(day));

/**
 * Day, month and year, e.g. "31 mars 2027".
 * @param parts - Date parts.
 * @returns The formatted date.
 */
const full = (parts: DateParts): string => `${dayOf(parts.day)} ${MONTHS[parts.month - 1] ?? ""} ${String(parts.year)}`;

/**
 * Joins names into a list with "et" before the last one.
 * @param items - The names.
 * @returns The list.
 */
const list = (items: readonly string[]): string =>
  items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} et ${items.at(-1) ?? ""}`;

/**
 * The first of a month, e.g. "1er avril".
 * @param month - Month name.
 * @returns The date in words.
 */
const firstOf = (month: string): string => `1er ${month}`;

/**
 * "fin mars", "fin avril": the end of a month.
 * @param month - Month name.
 * @returns The phrase.
 */
const endOf = (month: string): string => `fin ${month}`;

export const fr: Messages = {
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
  inCanton: (code) => `dans le ${LABELS[code]}`,
  areas: {
    "BE/stadt": "Ville de Berne et environs",
    "BE/uebrige": "Autres communes",
    "GR/maerzSeptember": "Communes avec mars et septembre",
    "GR/mitJuni": "Communes qui connaissent aussi juin",
    "JU/quartale": "Communes avec des termes trimestriels",
    "JU/monatsende": "Communes avec chaque fin de mois",
    "SO/kanton": "Reste du canton",
    "SO/oltenGoesgen": "Région d’Olten-Gösgen",
    "TG/monatsende": "Communes avec chaque fin de mois",
    "TG/quartale": "Communes avec des termes trimestriels",
    "TI/lugano": "Lugano et environs",
    "TI/maerzSeptember": "Communes avec mars et septembre",
    "TI/keine": "Communes sans termes usuels",
    "ZH/kanton": "Canton sans la ville de Zurich",
    "ZH/stadt": "Ville de Zurich",
  },
  rules: {
    months: (months) => list(months.map(endOf)).replace(/^f/, "F"),
    monthEnds: "Chaque fin de mois",
    monthEndsExceptDecember: "Chaque fin de mois, sauf décembre",
    firstOfMonths: (months) => `${list(months.map(firstOf))}, à midi`,
    none: "Pas de termes usuels : fin de chaque période de trois mois depuis le début du bail",
    askLocally: "29 mars et 29 septembre selon Comparis, sans deuxième source qui le confirme",
  },
  presets: {
    quartale: "Fin mars, fin juin et fin septembre",
    maerzSeptember: "Fin mars et fin septembre",
    ohneDezember: "Chaque fin de mois, sauf décembre",
    monatsende: "Chaque fin de mois",
    waadt: "1er avril, juillet et octobre, à midi",
    eigene: "Choisir d’autres mois",
  },
  form: {
    canton: "Canton du logement",
    sourceLegend: "Où figurent tes termes de résiliation ?",
    sourceContract: "Dans le bail",
    sourceContractHint: 'Souvent sous "Résiliation" ou "Termes". Le bail prime toujours.',
    sourceCustom: "Pas dans le bail",
    sourceCustomHint: "Ce sont alors les termes usuels de ta commune qui s’appliquent.",
    preset: "Termes selon le bail",
    monthsLegend: "Pour la fin de quels mois ?",
    notice: "Délai de résiliation",
    noticeHint: "Figure dans le bail. Pour un logement, au moins 3 mois.",
    fewer: "Un mois de moins",
    more: "Un mois de plus",
    noticeMonths: (count) => `${String(count)} mois`,
    area: "Région",
    customIs: (rule) => `Usuel${NBSP}: ${rule}`,
    customCheck:
      "Les termes varient parfois d’une commune à l’autre. Vérifie-les auprès de l’autorité de conciliation avant de résilier.",
    leaseStart: "Début du bail",
    leaseStartHint:
      "Sans termes usuels, le bail prend fin à la fin de chaque période de trois mois, comptée depuis le début du bail. S’il a commencé en cours de mois, demande à l’autorité de conciliation.",
    month: "Mois",
    year: "Année",
    choose: "Choisir",
  },
  result: {
    heading: "Résultat",
    loading: "Un instant, les dates sont calculées.",
    earliest: "Fin du bail au plus tôt",
    noon: "à midi",
    post: (receiveBy, postBy) =>
      `Ta résiliation doit parvenir au bailleur au plus tard le ${receiveBy}. Envoie-la en recommandé d’ici le ${postBy}.`,
    handOver: (receiveBy) =>
      `C’est trop juste pour la poste. Remets ta résiliation en main propre d’ici le ${receiveBy} et fais confirmer la réception avec date et signature sur une copie.`,
    daysLeft: (days, status) => {
      const count = days === 1 ? "1 jour" : `${String(days)} jours`;
      return `encore ${count} pour ${status === "post" ? "l’envoyer" : "la remettre"}`;
    },
    today: "aujourd’hui",
    missed: (end, receiveBy) =>
      `Une fin de bail au ${end} n’est plus possible${NBSP}: la résiliation aurait dû arriver au plus tard le ${receiveBy}.`,
    timelineLabel: "Le chemin vers la fin du bail",
    stepPost: "Envoyer en recommandé d’ici le",
    stepReceive: "Doit arriver au plus tard le",
    stepNotice: (months) => `Délai de ${String(months)}${NBSP}mois dès le`,
    stepEnd: "Fin du bail",
    moreTitle: "Les termes suivants",
    tableCaption: "Autres fins de bail possibles et leurs délais",
    tableEnd: "Fin du bail",
    tableReceive: "Doit arriver le",
    tablePost: "Recommandé d’ici le",
    addToCalendar: "Ajouter au calendrier",
    writeLetter: "Écrire la lettre de résiliation",
    fileName: "resiliation",
    askLocallyTitle: "Renseigne-toi auprès de l’autorité de conciliation",
    askLocallyText:
      'Pour cette région, Comparis indique le 29 mars et le 29 septembre. Aucune deuxième source ne le confirme, c’est pourquoi Clavis ne calcule pas de délai ici. L’autorité de conciliation en matière de bail de ta commune t’indique les termes gratuitement. Les adresses figurent dans la [liste de l’Office fédéral du logement]({authorities}). Si les termes figurent dans ton bail, choisis "Dans le bail" plus haut.',
    needsCanton: "Choisis d’abord le canton de ton logement, et Clavis calcule.",
    needsArea: "Choisis ta région, et Clavis calcule les termes.",
    needsLeaseStart: "Choisis le mois et l’année du début de ton bail, et Clavis calcule les termes possibles.",
    noMonths: "Choisis au moins un mois.",
    nothingFound: "Aucun terme possible dans les trois prochaines années. Vérifie tes indications.",
  },
  ics: {
    post: "Envoyer la résiliation en recommandé",
    receive: "La résiliation doit être arrivée",
    end: "Fin du bail et remise du logement",
    description: "La résiliation doit parvenir au bailleur au plus tard le {receiveBy}. Fin du bail : {end}.",
  },
  letter: {
    title: "Ta lettre de résiliation",
    intro:
      "Remplis les champs, vérifie l’aperçu et imprime la lettre. Signe-la à la main : une résiliation par e-mail n’est pas valable. Tes données restent dans ton navigateur.",
    language: "Langue de la lettre",
    tenants: "Locataires selon le bail",
    tenantName: (index) => `Nom, personne ${String(index)}`,
    addTenant: "Ajouter une personne",
    tooMany: "Plus de six personnes ne tiennent pas sur une page. Ajoutez les autres noms à la main et signez tous.",
    removeTenant: (name) => `Retirer ${name}`,
    street: "Rue et numéro du logement",
    postcodeCity: "NPA et localité",
    landlord: "Bailleur ou gérance",
    landlordName: "Nom ou entreprise",
    landlordStreet: "Rue et numéro",
    landlordPostcodeCity: "NPA et localité",
    object: "Logement (facultatif)",
    objectHint: "Par exemple appartement de 3½ pièces, 2e étage gauche",
    end: "Fin du bail",
    place: "Lieu où tu signes",
    spouse: "Conjoint ou partenaire enregistré (facultatif)",
    spouseHint:
      "Seulement pour un logement de famille, si la personne ne figure pas dans le bail : elle doit consentir à la résiliation et signe aussi.",
    print: "Imprimer ou enregistrer en PDF",
    printHint: 'Dans la fenêtre d’impression, tu peux aussi choisir "Enregistrer au format PDF".',
    preview: "Aperçu",
    placeholderName: "à compléter",
  },
};

export const frPages: PageTexts = {
  site: {
    tagline: "résilier son bail sans manquer de délai",
    description:
      "Jusqu’à quand ta résiliation doit-elle arriver et quand peux-tu déménager ? Clavis calcule délais et termes pour les 26 cantons et rédige ta lettre de résiliation.",
    ogImageAlt: "Clavis : résilier son bail en Suisse",
  },
  layout: {
    skipLink: "Aller au contenu",
    mainNav: "Navigation principale",
    languageNav: "Langue",
    nav: { planner: "Calculateur", cantons: "Termes de résiliation", method: "Notre méthode" },
    footerSources: (date) =>
      `Pas un conseil juridique, sans garantie. Seuls ton bail et le droit de ton canton font foi. Termes vérifiés le ${date}.`,
    footerMethod: "Méthode et sources",
    footerImprint: "Mentions légales",
    footerPrivacy: "Protection des données",
  },
  home: {
    title: "Résilier ton bail sans manquer de délai",
    intro:
      "Indique ce que dit ton bail. Clavis te montre quand tu peux partir au plus tôt, jusqu’à quand ta résiliation doit arriver, et rédige la lettre.",
    faqTitle: "Questions fréquentes",
    faq: [
      {
        question: "Que vaut-il si le bail prévoit d’autres termes que les termes usuels ?",
        answer:
          "Le bail prime. Les termes usuels ne s’appliquent que si le bail ne fixe aucun terme. Le délai peut être plus long que trois mois dans le bail, mais pas plus court.",
      },
      {
        question: "Quand une lettre recommandée est-elle considérée comme reçue ?",
        answer:
          "Dès qu’elle parvient au bailleur. En son absence, elle est réputée reçue le premier jour où elle pourrait être retirée à la poste, en général le lendemain de l’avis de retrait. Peu importe qu’elle soit vraiment retirée. C’est pourquoi Clavis prévoit trois jours ouvrables pour la poste.",
      },
      {
        question: "Et si le dernier jour tombe un week-end ou un jour férié ?",
        answer:
          "La résiliation doit alors arriver le jour ouvrable précédent. Clavis tient compte des week-ends et des jours fériés de ton canton.",
      },
      {
        question: "Puis-je résilier par e-mail ?",
        answer:
          "Non. La résiliation doit être écrite et signée à la main. Un e-mail, un SMS ou un fax ne sont pas valables. Imprime la lettre, signe-la et envoie-la en recommandé. Seule une signature électronique qualifiée est assimilée à la signature manuscrite (art. 14 CO).",
      },
      {
        question: "Qui doit signer ?",
        answer:
          "Toutes les personnes inscrites dans le bail. Pour le logement de famille d’un couple marié ou en partenariat enregistré, le conjoint ou le partenaire doit consentir, même s’il ne figure pas dans le bail.",
      },
      {
        question: "J’ai manqué le délai. Et maintenant ?",
        answer:
          "La résiliation vaut alors pour le prochain terme possible. Pour partir plus tôt, tu peux proposer un locataire de remplacement solvable qui reprend le bail aux mêmes conditions. Jusque-là, tu paies le loyer.",
      },
      {
        question: "Cela vaut-il aussi pour les chambres meublées et les locaux commerciaux ?",
        answer:
          "Non. Pour une chambre meublée, le délai est de deux semaines pour la fin d’une période d’un mois, pour des locaux commerciaux de six mois. Clavis calcule uniquement pour les logements.",
      },
    ],
    cantonsTitle: "Termes de résiliation par canton",
    cantonsIntro: "Les termes usuels et les prochains délais pour chaque canton.",
  },
  cantons: {
    indexTitle: "Termes de résiliation des logements par canton",
    indexIntro:
      "Si ton bail ne fixe aucun terme, ce sont les termes usuels qui s’appliquent. Cet aperçu les montre pour les 26 cantons. Dans plusieurs cantons, ils varient d’une commune à l’autre.",
    indexMeta: "Termes usuels de résiliation des logements dans les 26 cantons, avec les prochains délais.",
    tableCaption: "Termes usuels de résiliation par canton",
    tableCanton: "Canton",
    tableDates: "Termes usuels",
    breadcrumbLabel: "Fil d’Ariane",
    cantonTitle: (code) => `Résilier son bail dans le ${LABELS[code]}`,
    cantonMeta: (code) =>
      `Termes et délais de résiliation des logements dans le ${LABELS[code]}${NBSP}: jusqu’à quand la résiliation doit arriver et quand tu peux partir.`,
    cantonIntro:
      "Ton bail compte en premier. Les termes usuels ne s’appliquent que s’il n’en fixe aucun. Le [calculateur]({planner}) travaille avec tes propres indications.",
    customTitle: "Termes usuels",
    areaDates: (area, rule) => `${area}${NBSP}: ${rule}`,
    checkLocally:
      "Ces termes proviennent d’un aperçu et non du canton lui-même. Vérifie-les avant de résilier auprès de l’autorité de conciliation en matière de bail de ta commune. Les adresses figurent dans la [liste de l’Office fédéral du logement]({authorities}).",
    upcomingTitle: (months) => `Les prochains termes avec un délai de ${String(months)}${NBSP}mois`,
    upcomingIntro: (date) =>
      `État au ${date}, avec les jours fériés du canton. La résiliation doit être arrivée au jour indiqué.`,
    askLocally:
      "Ici, des termes propres s’appliquent. Comparis indique le 29 mars et le 29 septembre, sans qu’une deuxième source le confirme. Renseigne-toi auprès de l’autorité de conciliation avant de résilier.",
    noUpcoming:
      "Il n’y a pas de termes fixes ici. Sans termes usuels, le bail prend fin à la fin de chaque période de trois mois depuis son début.",
    ctaButton: "Calculer avec mes indications",
    sourcesTitle: "Sources",
  },
  method: {
    title: "Notre méthode",
    meta: "Quels termes Clavis connaît, d’où ils viennent et comment les délais sont calculés.",
    blocks: [
      {
        kind: "lead",
        text: "Clavis calcule quand ton bail peut prendre fin au plus tôt et jusqu’à quand ta résiliation doit arriver pour cela. Tout se passe dans ton navigateur.",
      },
      { kind: "h2", text: "Quels termes s’appliquent" },
      {
        kind: "p",
        text: "Les termes et le délai de ton bail font foi. Les termes usuels ne s’appliquent que si le bail n’en fixe aucun (art. 266c CO). S’il n’y en a pas, le bail prend fin à la fin de chaque période de trois mois depuis son début. Le délai pour un logement est d’au moins trois mois.",
      },
      {
        kind: "p",
        text: "Les termes usuels ne figurent dans aucune loi et les cantons les publient rarement. Clavis les reprend de l’aperçu de Comparis, pour Vaud des Règles et usages locatifs du canton de Vaud. Cet aperçu ne cite aucune source et diffère par endroits de listes plus anciennes. C’est pourquoi Clavis ne les montre qu’à titre indicatif et renvoie à l’autorité de conciliation.",
      },
      { kind: "h2", text: "Comment les délais sont calculés" },
      {
        kind: "ul",
        items: [
          "Le délai de résiliation se compte à rebours depuis la fin du bail. Avec trois mois de délai et une fin au 30 juin, la résiliation doit arriver au plus tard le 31 mars. Si la fin du bail tombe en fin de mois, le compte à rebours tombe aussi en fin de mois.",
          "Dans le canton de Vaud, le bail prend fin le 1er avril, le 1er juillet ou le 1er octobre à midi. Pour le 1er avril, la résiliation doit arriver au plus tard le 31 décembre, comme l’explique la Ville de Lausanne.",
          "Si le dernier jour tombe un samedi, un dimanche ou un jour férié, la résiliation doit arriver le jour ouvrable précédent. Clavis compte tous les jours fériés du canton, même ceux d’une partie seulement : plus tôt, c’est sûr, plus tard, non.",
          "Une lettre recommandée est réputée reçue dès qu’elle peut être retirée à la poste. Clavis conseille de la poster au plus tard trois jours ouvrables avant le début du délai, comme le recommande l’Association suisse des locataires.",
          "S’il est trop tard pour la poste mais pas encore le dernier jour, il reste la remise en main propre contre accusé de réception.",
        ],
      },
      { kind: "h2", text: "Ce que Clavis ne calcule pas" },
      {
        kind: "p",
        text: "Les baux de durée déterminée, les chambres meublées, les locaux commerciaux et les résiliations extraordinaires. En cas de doute, l’autorité de conciliation en matière de bail aide gratuitement.",
      },
    ],
    sourcesTitle: "Sources",
    checked: (date) => `Termes vérifiés le ${date}.`,
    errors: "Tu as repéré une erreur ? Écris à {email}.",
  },
  imprint: {
    title: "Mentions légales",
    meta: "Qui exploite Clavis.",
    country: "Suisse",
    email: "E-mail",
    liabilityTitle: "Responsabilité",
    liability:
      "Clavis n’est pas un conseil juridique. Les informations sont vérifiées avec soin, mais sans garantie. Seuls ton bail et le droit de ton canton font foi.",
  },
  privacy: {
    title: "Protection des données",
    meta: "Quelles données Clavis traite : le moins possible.",
    blocks: [
      { kind: "lead", text: "Clavis ne collecte aucune donnée sur toi." },
      { kind: "h2", text: "Ce qui reste dans le navigateur" },
      {
        kind: "p",
        text: "Le canton, les termes et le délai figurent uniquement dans l’adresse de la page, pour que tu puisses enregistrer ou partager ton résultat sous forme de lien. Clavis calcule dans ton navigateur. Si tu ouvres un tel lien ou recharges la page, le serveur voit l’adresse complète, comme pour tout site web.",
      },
      {
        kind: "p",
        text: "Ce que tu saisis pour la lettre de résiliation, c’est-à-dire les noms et les adresses, reste uniquement dans la mémoire de ton navigateur. Rien ne figure dans l’adresse de la page, rien n’est enregistré, et tout disparaît dès que tu fermes la page. Si tu changes de langue au milieu de la lettre, ton navigateur transmet tes données à la nouvelle page et les efface aussitôt.",
      },
      {
        kind: "p",
        text: "Si tu choisis une langue, ton navigateur retient ce choix localement pour que la page s’ouvre dans ta langue lors de la prochaine visite. Cela non plus n’est pas transmis.",
      },
      {
        kind: "p",
        text: "Il n’y a ni cookies, ni suivi, ni publicité, ni contenus de tiers. La police est chargée depuis ce site lui-même.",
      },
      { kind: "h2", text: "Hébergement" },
      {
        kind: "p",
        text: "Le site est hébergé sur un serveur de netcup GmbH à Nuremberg, en Allemagne. Comme tout serveur web, il enregistre lors de chaque visite des données techniques comme l’adresse IP, l’heure, la page consultée, le navigateur et la page d’où tu viens. Elles servent à l’exploitation sûre du site et au comptage des visites, et sont supprimées après deux semaines environ. Du comptage, il ne reste que des totaux, par exemple les visites par jour et par pays, qui ne permettent pas de te reconnaître.",
      },
      {
        kind: "p",
        text: "Ces données restent en Allemagne. La Suisse reconnaît l’Allemagne comme un pays offrant une protection adéquate des données.",
      },
      { kind: "h2", text: "Responsable" },
      {
        kind: "p",
        text: "Marjan Tomev, 3250 Lyss, Suisse, [info@vekon.studio](mailto:info@vekon.studio). Tu peux demander en tout temps des renseignements sur tes données (art. 25 LPD).",
      },
    ],
  },
  notFound: {
    metaTitle: "Page introuvable",
    title: "Cette page n’existe pas",
    text: "Le lien est peut-être périmé. Tu trouveras ici le calculateur et les termes de tous les cantons.",
    toPlanner: "Vers le calculateur",
    allCantons: "Tous les cantons",
  },
};
