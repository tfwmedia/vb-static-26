/**
 * Zentrale Konfiguration & Schalter für das Weihnachtsmärchen.
 *
 * Steuerung:
 * - `enabled: false` — Weihnachtsmärchen ist global ausgeblendet (Navigation,
 *   Startseite, Spielzeit, Spielplan, Kontakt, Footer, 404, Sitemap). Die URL
 *   `/weihnachtsmaerchen/` bleibt erreichbar, zeigt aber einen Saisonpausen-Hinweis
 *   mit `noindex, follow`. Der Fokus der Website liegt auf dem Saisonstück.
 * - `enabled: true` — Weihnachtsmärchen ist überall wieder aktiv und nutzt
 *   automatisch die hier hinterlegten Inhalte sowie die `kind: 'maerchen'`-Termine
 *   aus `src/data/events.ts`.
 *
 * Checkliste für ein neues Weihnachtsmärchen:
 * 1. Alle Felder in `maerchenConfig` unten aktualisieren (Titel, Jahr, Texte, Motiv, Termine, Ticket-URL)
 * 2. Neue Freiverkaufs-Termine in `src/data/events.ts` (`kind: 'maerchen'`) eintragen
 * 3. `enabled: true` setzen → Build & Audit prüfen
 */

export interface MaerchenDate {
  /** ISO-Datum "YYYY-MM-DD". */
  date: string;
  /** Beginn-Uhrzeit "HH:MM". */
  time: string;
  /** End-Uhrzeit für Schema.org "HH:MM". */
  endTime: string;
  /** Zeitzonen-Offset für Schema.org, z. B. "+01:00". */
  tzOffset: string;
}

export const maerchenConfig = {
  enabled: false,
  year: 2026,
  title: 'Die Bremer Stadtmusikanten',
  subtitle: 'Weihnachtsmärchen 2026',
  author: 'Brüder Grimm',
  director: 'Peter Schmitt',
  /** Kurzer Teaser für Startseiten-Karte und Hero. */
  shortLead: 'Ein Märchen der Brüder Grimm, in einer Inszenierung von Peter Schmitt.',
  /** Volltext für die Produktionskarte auf /spielzeit/. */
  lead: 'Vier alte Tiere auf dem Weg nach Bremen — Ein Märchen der Brüder Grimm in einer Inszenierung von Peter Schmitt. In dem Märchen schließen sich ein alter Esel, ein Hund, eine Katze und ein Hahn zusammen, nachdem ihre Besitzer sie loswerden wollen. Gemeinsam machen sie sich auf den Weg nach Bremen, um dort Stadtmusikanten zu werden. Unterwegs vertreiben sie mit Mut und Zusammenhalt eine Räuberbande aus einem Haus im Wald und finden dort schließlich ein neues Zuhause — und eine starke Freundschaft.',
  /** Absätze für den Abschnitt "Inhalt" auf /weihnachtsmaerchen/. */
  synopsis: [
    'In dem Märchen "Die Bremer Stadtmusikanten" schließen sich ein alter Esel, ein Hund, eine Katze und ein Hahn zusammen, nachdem ihre Besitzer sie loswerden wollen. Gemeinsam machen sie sich auf den Weg nach Bremen, um dort Stadtmusikanten zu werden.',
    'Unterwegs vertreiben sie mit Mut und Zusammenhalt eine Räuberbande aus einem Haus im Wald und finden dort schließlich ein neues Zuhause - und eine starke Freundschaft.',
    'Die Volksbühne Worms 1908 e. V. freut sich, in der Vorweihnachtszeit wieder ein Märchen für Groß und Klein auf die Bühne zu bringen.',
  ],
  image: '/assets/img/bsm.webp',
  imageWidth: 1024,
  imageHeight: 1536,
  imageAlt: 'Titelbild Weihnachtsmärchen 2026: Die Bremer Stadtmusikanten',
  ogImage: '/assets/img/og-maerchen.png',
  heroBadge: 'Tickets für das Weihnachtsmärchen verfügbar',
  heroCaption: 'Die Bremer Stadtmusikanten — ab 1. Dezember 2026, Das Wormser',
  cardMeta: 'Vorstellungen 01. + 02.12.2026 · Das Wormser',
  stripNoteDates: '01. und 02.12.2026',
  metaDescription:
    'Die Bremer Stadtmusikanten: Weihnachtsmärchen 2026 der Volksbühne Worms am 01.12. und 02.12.2026 in Das Wormser.',
  ticketUrl: 'https://www.ticket-regional.de/events_info.php?eventID=257737',
  priceDisplay: '12,00 €',
  priceSchema: '12.00',
  validFromSchema: '2026-08-01T00:00:00+02:00',
  venue: {
    name: 'Das Wormser',
    street: 'Rathenaustraße 11',
    postalCode: '67549',
    city: 'Worms',
    country: 'DE',
  },
  dates: [
    { date: '2026-12-01', time: '18:00', endTime: '20:30', tzOffset: '+01:00' },
    { date: '2026-12-02', time: '18:00', endTime: '20:30', tzOffset: '+01:00' },
  ] as MaerchenDate[],
} as const;
