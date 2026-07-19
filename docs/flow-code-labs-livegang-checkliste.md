# Flow Code Labs Livegang-Checkliste

Status: Vorbereitung

## Scope

Diese Checkliste betrifft nur die Marketing-/Website-Seite von Flow Code Labs.

Kein Bestandteil dieser Checkliste betrifft den AAIOS-Produktcode, Backend, Core oder das echte AAIOS-Frontend.

## Projekt

- Lokaler Pfad: `/Users/motodigitalguru/Desktop/blueprint/landing`
- Framework: Astro + Tailwind
- Adapter: Vercel Serverless
- Lokale Vorschau: `http://127.0.0.1:4321/`

## Seiten

- `/` - Flow Code Labs Dachmarke
- `/ki-audit` - SEO-/Leadseite für KI-Audit
- `/aaios` - AAIOS-Systemseite, vorbereitet für spätere Domain `aaios.de`
- `/impressum`
- `/datenschutz`

## Domains

### flow-code-labs.io

Ziel: Hauptdomain der Flow-Code-Labs-Website.

Aufgaben:

- Vercel-Projekt erstellen oder bestehendes Projekt verbinden.
- Domain `flow-code-labs.io` und optional `www.flow-code-labs.io` in Vercel hinzufügen.
- DNS beim Domainanbieter setzen.
- HTTPS-Zertifikat in Vercel prüfen.
- Canonical-Verhalten festlegen: mit oder ohne `www`.

### aaios.de

Ziel: Eigene AAIOS-Domain.

Optionen:

- Phase 1: Redirect von `aaios.de` auf `https://flow-code-labs.io/aaios`
- Phase 2: eigene AAIOS-Landing oder eigenes Projekt auf `aaios.de`

Für die aktuelle Phase ist ein Redirect ausreichend, solange AAIOS noch nicht als eigenständige Website betrieben werden soll.

### ai-tresor.de

AI-Tresor ist bereits separat gebaut. Auf der Flow-Code-Labs-Website wird es nur als Produkt verlinkt:

- `https://ai-tresor.de`

## Formular

Das Kontaktformular nutzt `/api/signup` und Resend.

Benötigte Umgebungsvariablen:

- `RESEND_API_KEY`
- `RESEND_AUDIENCE_ID`
- `FROM_EMAIL`
- `NOTIFY_EMAIL`

Hinweise:

- `FROM_EMAIL` muss bei Resend verifiziert sein, z. B. `noreply@flow-code-labs.io`.
- `NOTIFY_EMAIL` ist die Adresse für interne Benachrichtigungen.
- Das Formular nimmt Audit-Anfragen entgegen: Name, Unternehmen, E-Mail, Website und Anliegen.
- Es dürfen keine Passwörter, API-Keys oder Zugangsdaten über das Formular abgefragt werden.

## SEO-Prüfung

Vor Livegang prüfen:

- Seitentitel für `/`, `/ki-audit`, `/aaios`
- Meta-Descriptions
- H1 pro Seite
- interne Links zwischen Startseite, KI-Audit und AAIOS
- strukturierte Daten auf `/` und `/aaios`
- Impressum und Datenschutz erreichbar
- keine Testtexte oder internen Notizen sichtbar

## Rechtliches

Vor Veröffentlichung prüfen lassen:

- Impressum: Anbieter, Adresse, Vertretung, Register, E-Mail
- Datenschutz: Hosting, Resend, Kontaktformular, keine Tracking-Cookies
- Falls später Tracking eingebaut wird: Datenschutz und Consent neu prüfen

## Deployment-Ablauf

1. Projekt lokal bauen: `npm run build`
2. Vercel-Projekt verbinden.
3. Umgebungsvariablen in Vercel setzen.
4. Preview-Deployment prüfen.
5. Formular im Preview testen.
6. Domain `flow-code-labs.io` verbinden.
7. HTTPS und Weiterleitungen prüfen.
8. Live-Seiten testen:
   - `https://flow-code-labs.io/`
   - `https://flow-code-labs.io/ki-audit`
   - `https://flow-code-labs.io/aaios`
9. Google Business Website-Link auf die passende URL setzen.
10. Nach Livegang PageSpeed/Lighthouse prüfen.

## Nach Livegang

- Google Search Console einrichten.
- Sitemap/Indexierung prüfen.
- Google Business Profil mit Website abgleichen.
- Formularzustellung testen.
- Erste Conversion-Events definieren.
- Später entscheiden, ob `aaios.de` eigenes Projekt oder Redirect bleibt.
