/**
 * Nächste Vorstellungen der aktuellen Spielzeit.
 *
 * Quelle der Wahrheit sind die Ticket-Regional-Veranstaltungsseiten:
 *   - Löffelliste (eventID 274872) — kleines Theater, Würdtweinstraße 11:
 *     https://www.ticket-regional.de/events_info.php?eventID=274872
 *     (Übersicht: https://www.ticket-regional.de/events.php?mysearchSpecificType=eventtype&mysearchSpecificID=1883)
 *     Normalpreis € 25,00
 *   - Weihnachtsmärchen — Das Wormser, Rathenaustraße 11:
 *     wird nur eingeblendet, wenn `maerchenConfig.enabled === true` (src/data/maerchen.ts)
 *
 * Reihenfolge = Anzeigereihenfolge (aufsteigend nach Datum).
 */
import { maerchenConfig } from './maerchen';

export type EventStatus = 'tickets' | 'sold_out' | 'premiere' | 'few_left';
export type EventKind = 'theater' | 'maerchen';

export interface VbEvent {
  title: string;
  subtitle: string;
  /** ISO-Datum "YYYY-MM-DD". */
  date: string;
  /** Uhrzeit "HH:MM". */
  time: string;
  venue: string;
  ticketUrl: string | null;
  price: string;
  priceNote: string;
  status: EventStatus;
  kind: EventKind;
}

export const allEvents: VbEvent[] = [
  // Weihnachtsmärchen — wird bei `maerchenConfig.enabled === true` automatisch eingeblendet
  {
    title: maerchenConfig.title,
    subtitle: maerchenConfig.subtitle,
    date: '2026-12-01',
    time: '18:00',
    venue: maerchenConfig.venue.name,
    ticketUrl: 'https://www.ticket-regional.de/stage_3769.php?timeID=1119484',
    price: maerchenConfig.priceDisplay,
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'maerchen',
  },
  {
    title: maerchenConfig.title,
    subtitle: maerchenConfig.subtitle,
    date: '2026-12-02',
    time: '18:00',
    venue: maerchenConfig.venue.name,
    ticketUrl: 'https://www.ticket-regional.de/stage_3769.php?timeID=1119485',
    price: maerchenConfig.priceDisplay,
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'maerchen',
  },
  // Die Löffelliste — eventID 274872 — kleines Theater, Würdtweinstraße 11 (Stand Ticket-Regional)
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2026-12-18',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1139643',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2026-12-19',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1139644',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2027-02-19',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1155244',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2027-02-20',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1155245',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2027-02-26',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1155246',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2027-03-05',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1155247',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2027-03-06',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1155248',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2027-03-12',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1155249',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2027-03-19',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1155250',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2027-03-20',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1155251',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2027-04-16',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1155252',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27 · Sonntagsvorstellung',
    date: '2027-04-18',
    time: '18:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1155255',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2027-04-23',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1155253',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    date: '2027-04-24',
    time: '20:00',
    venue: 'Volksbühne — kleines Theater',
    ticketUrl: 'https://www.ticket-regional.de/stage_7698.php?timeID=1155254',
    price: '25,00 €',
    priceNote: 'VVK',
    status: 'tickets',
    kind: 'theater',
  },
];

/** Aktive Vorstellungen (Weihnachtsmärchen nur wenn `maerchenConfig.enabled === true`). */
export const upcomingEvents: VbEvent[] = allEvents.filter(
  (e) => e.kind !== 'maerchen' || maerchenConfig.enabled
);

/** Nächste künftige Vorstellung (inkl. ausverkaufter Premieren) für den Hero-Countdown. */
export function nextUpcomingEvent(now: Date = new Date()): VbEvent | null {
  for (const evt of upcomingEvents) {
    const ts = new Date(`${evt.date}T${evt.time}:00`).getTime();
    if (!Number.isNaN(ts) && ts >= now.getTime()) return evt;
  }
  return null;
}

export const EVENT_STATUS_LABELS: Record<EventStatus, string> = {
  tickets: 'Tickets verfügbar',
  sold_out: 'Ausverkauft',
  premiere: 'Premiere',
  few_left: 'Nur noch wenige Plätze',
};

export function eventStatusUrl(status: EventStatus): string {
  // Wie event_status_url() in der Vorgängersite.
  return status === 'sold_out'
    ? 'https://schema.org/EventCancelled'
    : 'https://schema.org/EventScheduled';
}
