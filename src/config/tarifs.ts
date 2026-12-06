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
export const LILLE_INCLUSIONS = "Forfaits TTC à Lille : déplacement et main-d’œuvre inclus, hors pièces.";
export const OUTSIDE_LILLE = "Hors Lille, le montant du déplacement éventuel est précisé avec le prix total avant le départ du serrurier.";
const closedDay = formatOpeningRate(OPENING_RATES.closed, "day");
const closedAfterHours = formatOpeningRate(OPENING_RATES.closed, "afterHours");
export const CLOSED_DOOR_SHORT = `${closedDay} TTC le jour et ${closedAfterHours} TTC la nuit, le dimanche et les jours fériés`;
export const CLOSED_DOOR_ANSWER = `À Lille, une ouverture de porte simple claquée, non verrouillée, coûte ${CLOSED_DOOR_SHORT}. Déplacement et main-d’œuvre compris, hors pièces. Devis écrit avant les travaux.`;
