---
description: Verbindliche Entwicklungs-, Prüf- und Deploy-Regeln für Volksbühne Worms (vb-static-26).
---

# Projektregeln — Volksbühne Worms (`vb-static-26`)

## 1. Pflicht-Prüfung vor jedem Deploy / Push auf `main`

Vor jedem Push auf `main` (löst automatisches Live-Deployment über `.github/workflows/deploy.yml` aus) müssen **alle** folgenden Schritte in der lokalen Dev-/Preview-Umgebung erfolgreich abgeschlossen werden:

1. **Type-Check & Build:**
   ```bash
   npm run check
   npm run build
   ```
2. **SEO- & Responsive-Audit** gegen das gebaute `dist/` (lokaler statischer Server, z. B. `python3 -m http.server 4399 --directory dist --bind 127.0.0.1`):
   ```bash
   node scripts/audit-seo-responsive.mjs "http://127.0.0.1:4399"
   ```
3. **Visuelle Full-Page-Prüfung (Pflicht!):**
   ```bash
   node scripts/screenshots.mjs "http://127.0.0.1:4399"
   ```
   - Alle relevanten Full-Page-Screenshots unter `shots/` (Desktop `1440px` **und** Mobile `390px`) tatsächlich visuell sichten — von ganz oben bis ganz unten **inklusive des Bereichs unterhalb des Footers**.
   - Prüfen auf: sichtbare Reste geschlossener `<dialog>`-Elemente oder abgelaufener Banner, saubere Ausrichtung von Karten/Containern, korrekte Bilder/Seitenverhältnisse, keine Konsolen- oder Seitenfehler.
   - Bei visuellen Mängeln erst korrigieren, neu bauen und erneut visuell prüfen — erst danach committen und pushen.
4. **Selbstständiges Live-Schalten nach bestandener Prüfung:**
   - Bei konkreten Änderungsaufträgen (z. B. Inhalts-, Preis-, Termin- oder Bugfix-Änderungen) nach erfolgreich bestandener vollständiger Prüfung (Schritte 1–3) **ohne Rückfrage selbstständig** atomar committen, auf `main` pushen und den GitHub-Actions-Workflow „Test & Deploy“ bis zum grünen Abschluss überwachen.

## 2. CSS-, HTML- & Sicherheits-Konventionen

- **`<dialog>`-Elemente:** Niemals `display: grid`, `display: flex` oder `display: block` direkt auf einen `<dialog>`-Selektor ohne `[open]` setzen (sonst wird `dialog:not([open]) { display: none; }` überschrieben und geschlossene Dialoge erscheinen sichtbar unterhalb des Footers). Layout-`display` immer nur auf `[open]` oder einen inneren Wrapper setzen.
- **Container-Struktur:** `.container--narrow` immer direkt auf `.container` anwenden (`class="container container--narrow"`), niemals innerhalb eines bestehenden `.container` verschachteln.
- **Temporäre Kampagnen/Popups:** Nach Ablauf des Stichtags vollständig entfernen (Komponente, JS, Asset, CSS, Einbindung in `BaseLayout.astro`).
- **CSP & DSGVO:** Keine Inline-`<script>`-Tags (Client-JS liegt unter `public/js/` und wird mit `<script is:inline src="..." defer>` eingebunden); keine externen Requests für Fonts, Bilder, Maps oder Tracker.

## 3. Content- & Git-Konventionen

- **Weihnachtsmärchen-Schalter:** Zentral über `src/data/maerchen.ts` (`maerchenConfig.enabled`) steuern. Beim Reaktivieren Inhalte in `src/data/maerchen.ts` sowie `kind: 'maerchen'`-Termine in `src/data/events.ts` aktualisieren und `enabled: true` setzen.
- **Termine:** Quelle der Wahrheit ist Ticket-Regional (Eventtyp 1883 / EventID 274872) — Daten inkl. exakter `timeID`-URLs in `src/data/events.ts` pflegen.
- **Commits:** Atomare, imperative Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
