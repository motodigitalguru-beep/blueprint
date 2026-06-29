# AI Tresor Livegang-Checkliste

Ziel: Die lokale Landingpage bekommt eine oeffentliche Webadresse, das Founders-Formular sammelt echte Interessenten, und die Seite bleibt sicher abgegrenzt: keine Cloud-Passwortablage, keine Eingabe von Zugangsdaten, keine Zahlungsabwicklung ohne separaten Checkout.

## 1. Oeffentliche Adresse

Empfehlung fuer den Start:

- `ai-tresor.com` als Hauptdomain fuer den internationalen Markt
- `ai-tresor.io` als technische Zusatzdomain oder Weiterleitung
- `ki-tresor.io` als DACH-Weiterleitung oder deutschsprachige Einstiegsadresse
- nur als Uebergang: `flow-code-labs.io/ai-tresor`

Fuer den ersten Test reicht eine Vercel-Adresse. Fuer Verkauf und Vertrauen sollte danach eine echte Domain verbunden werden.

## 2. Hosting

Die Landingpage ist fuer Vercel vorbereitet.

Einstellungen:

- Framework: Astro
- Root Directory: `landing`
- Build Command: `npm run build`
- Node Runtime: 20.x

## 3. E-Mail-System

Das Founders-Formular braucht Resend.

Einzutragen in Vercel:

- `RESEND_API_KEY`
- `RESEND_AUDIENCE_ID`
- `FROM_EMAIL`
- `NOTIFY_EMAIL`

Wichtig:

- `FROM_EMAIL` muss zu einer in Resend verifizierten Domain gehoeren.
- Das Formular fragt nur die E-Mail-Adresse und das Interesse ab.
- Es duerfen keine Felder fuer Passwoerter, API-Keys, Recovery-Codes oder Zugangsdaten dazukommen.

## 4. Rechtliche Basis vor Livegang

Vor der Veroeffentlichung pruefen:

- Impressum enthaelt die GmbH-Daten.
- Datenschutz nennt Vercel, Resend, Early Access, Founders Access und Server-Logs.
- Die Seite behauptet keine fertige Zahlungsabwicklung.
- Die Seite sagt klar: keine Cloud-Passwortablage und keine Eingabe echter Secrets.

## 5. Founders-Funnel

Aktueller Stand:

- Founders Access: 19 Euro
- Noch keine Zahlung
- Noch kein Kaufvertrag
- Reservierung per E-Mail
- spaeterer Checkout folgt separat

Naechster Produktschritt:

- Checkout-Anbieter waehlen
- Kaufbestaetigungstext formulieren
- Widerruf/AGB/Download-Auslieferung klaeren

## 6. Vor dem ersten bezahlten Verkauf

Noch zu erledigen:

- AGB oder klare Kaufbedingungen
- Widerrufsbelehrung fuer digitale Inhalte
- Checkout mit Zahlungsanbieter
- Rechnung/Steuerabwicklung
- Auslieferung der Desktop-App oder Early-Access-Datei
- Support-Adresse und kurzer FAQ-Bereich

## 7. Technische Pruefung

Vor jedem Deployment:

```sh
cd landing
npm run build
```

Danach im Browser pruefen:

- Startseite laedt
- Demo funktioniert
- Founders-Formular zeigt klare Hinweise
- Impressum erreichbar
- Datenschutz erreichbar
- keine echten Zugangsdaten werden abgefragt
