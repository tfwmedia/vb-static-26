/**
 * Produktionen der aktuellen Spielzeit (2026/27).
 */
import { maerchenConfig } from './maerchen';

export interface Production {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  lead: string;
  ticketUrl: string;
  status: string;
  director: string;
  author: string;
  kind: 'theater' | 'maerchen';
  highlight: boolean;
}

export const allProductions: Production[] = [
  {
    title: 'Die Löffelliste',
    subtitle: 'Saisonstück 2026/27',
    image: '/assets/img/loeffelliste.webp',
    imageAlt: 'Titelbild des Saisonstücks 2026/27: Die Löffelliste',
    lead: 'Ein Tag, den sich Erika ganz anders vorgestellt hat. Eine unerwartete Nachricht von ihrem Vermieter, dann Freunde, die sich in ihr Leben einmischen wollen und zu guter Letzt noch die Begegnung mit Gevatter Tod. Aber nicht mit Erika. Sie weiß sich zu helfen und hat dabei ihren Spaß. Von Gerhard Schreiner, in einer Inszenierung von Peter Schmitt & Kathrin Landmann.',
    ticketUrl:
      'https://www.ticket-regional.de/events.php?mysearchSpecificType=eventtype&mysearchSpecificID=1883',
    status: 'tickets',
    director: 'Peter Schmitt & Kathrin Landmann',
    author: 'Gerhard Schreiner',
    kind: 'theater',
    highlight: true,
  },
  {
    title: maerchenConfig.title,
    subtitle: maerchenConfig.subtitle,
    image: maerchenConfig.image,
    imageAlt: maerchenConfig.imageAlt,
    lead: maerchenConfig.lead,
    ticketUrl: maerchenConfig.ticketUrl,
    status: 'tickets',
    director: maerchenConfig.director,
    author: maerchenConfig.author,
    kind: 'maerchen',
    highlight: true,
  },
];

/** Aktive Produktionen (Weihnachtsmärchen nur wenn `maerchenConfig.enabled === true`). */
export const productions: Production[] = allProductions.filter(
  (p) => p.kind !== 'maerchen' || maerchenConfig.enabled
);
