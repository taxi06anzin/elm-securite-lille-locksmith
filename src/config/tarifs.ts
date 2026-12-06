export const OPENING_RATES = {
  closed: { label: "Porte simple claquée, non verrouillée", day: 99, afterHours: 139, from: false },
  locked: { label: "Porte simple verrouillée", day: 129, afterHours: 179, from: false },
  reinforced: { label: "Porte blindée verrouillée", day: 189, afterHours: 239, from: true },
  fichet: { label: "Porte Fichet verrouillée", day: 229, afterHours: 279, from: true },
} as const;

export const OPENING_RATE_ROWS = Object.values(OPENING_RATES);
export const formatOpeningRate = (row: typeof OPENING_RATE_ROWS[number], period: "day" | "afterHours") =>
  (row.from ? "Dès " : "") + row[period] + " €";

export const DAY_HOURS = "Lundi au samedi, de 8 h à 20 h, hors jours fériés";
export const AFTER_HOURS = "De 20 h à 8 h, ainsi que les dimanches et jours fériés toute la journée";
export const LILLE_INCLUSIONS = "Forfaits TTC à Lille, Lomme et Hellemmes : déplacement et main-d’œuvre inclus, hors pièces.";
export const MEL_TRAVEL_FEE = 20;
export const MEL_TRAVEL_RULE = `Dans les autres communes de la Métropole Européenne de Lille (MEL), le déplacement coûte ${MEL_TRAVEL_FEE} € TTC si l’intervention est réalisée.`;
export const OUTSIDE_MEL = "Hors de la MEL, le montant du trajet est indiqué sur le devis accepté avant le départ. Si aucun travail n’est réalisé après le déplacement, ces frais ne peuvent être facturés que si leur montant et cette condition ont été acceptés par écrit avant le départ.";
export const REFUSED_QUOTE = "Dans la MEL, le devis est gratuit : si vous le refusez et qu’aucun travail n’a été réalisé, rien ne vous est facturé, déplacement compris.";
export const BILLING_RULE = "Les ouvertures courantes sont facturées au forfait, sans supplément horaire. Les travaux complexes et les pièces sont chiffrés sur devis détaillé avant intervention.";
export const MEL_CLOSED_TOTAL = `Dans les autres communes de la MEL, une ouverture de porte simple claquée revient à ${OPENING_RATES.closed.day + MEL_TRAVEL_FEE} € TTC le jour et ${OPENING_RATES.closed.afterHours + MEL_TRAVEL_FEE} € TTC la nuit, les dimanches et jours fériés, déplacement compris et hors pièces.`;
const closedDay = formatOpeningRate(OPENING_RATES.closed, "day");
const closedAfterHours = formatOpeningRate(OPENING_RATES.closed, "afterHours");
export const CLOSED_DOOR_SHORT = `${closedDay} TTC le jour et ${closedAfterHours} TTC la nuit, le dimanche et les jours fériés`;
export const CLOSED_DOOR_ANSWER = `À Lille, une ouverture de porte simple claquée, non verrouillée, coûte ${CLOSED_DOOR_SHORT}. Déplacement et main-d’œuvre compris, hors pièces. Devis écrit avant les travaux.`;
