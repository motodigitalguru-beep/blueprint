# KI-Tresor Landingpage und Demo Design

## Kurzfassung

Diese Spezifikation beschreibt die erste verkaufbare Aussenpraesentation fuer KI-Tresor: eine Landingpage mit klickbarer Demo im bestehenden Astro-Projekt `landing/`.

Die Website verkauft und erklaert das Produkt. Sie speichert keine echten Zugangsdaten, nimmt keine Passwoerter entgegen und ist kein Cloud-Tresor. Die Demo simuliert den Kernablauf:

1. KI fragt Zugriff auf einen lokalen Zugang an.
2. Nutzer erlaubt oder lehnt ab.
3. Audit-Timeline zeigt die Entscheidung.
4. Die Seite erklaert, dass echte Secrets nur lokal im Desktop-/CLI-Produkt liegen.

## Ziel

Besucher sollen innerhalb weniger Sekunden verstehen:

- KI-Tresor verhindert, dass Zugangsdaten in KI-Chats kopiert werden.
- Zugangsdaten bleiben lokal auf dem eigenen Geraet.
- KI-Agenten bekommen kontrollierte Freigaben statt Klartext-Passwoerter.
- Das Produkt richtet sich zuerst an Freelancer und Einzelpersonen.
- Die Web-Demo ist nur eine sichere Simulation.

## Zielgruppe

Die erste Landingpage richtet sich an:

- Freelancer mit Kundenprojekten
- Solo-Developer und technische Berater
- Agenturen im sehr fruehen Evaluationsmodus, aber ohne Teamfunktionen im MVP
- Nutzer von Codex, Claude Code, lokalen Skripten oder KI-Agenten

## Positionierung

Primaere Aussage:

> Der lokale KI-Tresor fuer Freelancer, die KI-Agenten arbeiten lassen wollen, ohne Zugangsdaten in Chats zu kopieren.

Sekundaere Aussagen:

- Lokale Speicherung statt Cloud-Passwortlager.
- Freigabe pro Zugriff.
- Audit ohne geheime Werte.
- Bereit fuer API-Keys, Hosting-Zugange, Website-Logins und Projektzugange.

## Umfang

### In Scope

- Eine neue KI-Tresor Landingpage im vorhandenen Astro-Projekt.
- Klickbare Demo direkt auf der Seite.
- Produktmockup mit Tresor-Liste, Freigabeanfrage und Audit-Timeline.
- Sicherheitsabschnitt mit klarer Abgrenzung: keine echte Secret-Eingabe im Web.
- Preis-/Paket-Sektion als Verkaufsstruktur.
- Early-Access- oder Download-CTA.
- Mobile und Desktop responsive Darstellung.

### Out of Scope

- Echte Web-App mit Login.
- Cloud-Speicherung von Zugangsdaten.
- Zahlungsintegration.
- Echtes Desktop-App-Bundling.
- Browser-Autofill.
- Team-/Agenturverwaltung.
- MCP-Connector in dieser Iteration.

## Seitenstruktur

### Hero

Der erste Bildschirm zeigt sofort:

- Produktname `KI-Tresor`
- klares Nutzenversprechen
- CTA: `Demo ansehen` und `Early Access`
- grosses Produktmockup statt abstrakter Grafik

Das Mockup zeigt links gespeicherte Zugange, mittig eine Freigabeanfrage und rechts Audit-Ereignisse.

### Problem

Kurzer Abschnitt:

- KI-Chats sind kein Ort fuer Passwoerter.
- `.env`-Dateien und Notizen sind fuer Agentenarbeit unbequem oder riskant.
- Freelancer arbeiten oft mit vielen Projektzugangen.

### Loesung

Erklaert den Ablauf:

1. Zugang lokal speichern.
2. KI-Agent fragt Zugriff fuer einen Zweck an.
3. Nutzer erlaubt zeitlich begrenzt.
4. Secret wird nur an den freigegebenen lokalen Prozess gegeben.
5. Audit protokolliert Nutzung ohne Secret-Werte.

### Klickbare Demo

Die Demo enthaelt keine echten Eingabefelder fuer Passwoerter. Sie arbeitet mit Beispieldaten:

- `OpenAI API Key`
- `Plesk Kunde A`
- `WordPress Wartung`

Interaktionen:

- Nutzer klickt auf eine Anfrage.
- Nutzer waehlt `Erlauben` oder `Ablehnen`.
- Status im Mockup aendert sich.
- Audit-Timeline ergaenzt ein Ereignis.
- Bei Freigabe erscheint `secret-present`, aber niemals ein echter Wert.

### Sicherheit

Klare Aussagen:

- Keine echte Secret-Eingabe auf dieser Website.
- Produkt ist local-first.
- Web-Demo ist eine Simulation.
- Echte Nutzung erfolgt ueber lokale CLI/Desktop-App.
- Audit speichert Metadaten, keine geheimen Werte.

### Pakete

Vorlaeufige Pakete als Verkaufsrahmen:

- Free: bis 5 Eintraege, lokaler Tresor, CLI
- Pro: unbegrenzt, Audit, verschluesseltes Backup, Desktop-App
- Agency spaeter: Kundenprofile, Teamfreigaben, gemeinsame Richtlinien

Die Pakete duerfen als `geplant` oder `Early Access` markiert werden, damit keine fertige Zahlungsfunktion suggeriert wird.

### CTA

Finaler CTA:

- `Early Access sichern`
- optional bestehendes Signup-Formular wiederverwenden
- Hinweis: `Keine echten Zugangsdaten in dieses Formular eintragen.`

## Designrichtung

Die Seite soll nicht wie ein klassischer Passwortmanager wirken. Sie soll wie ein serioeses Kontrollzentrum fuer KI-Zugriffe aussehen.

Gestaltung:

- dunkle, ruhige Arbeitsoberflaeche
- helle Panels mit klaren Grenzen nur dort, wo es echte UI-Elemente sind
- gruene Freigabe, rote Ablehnung, neutrale Audit-Linie
- keine verspielten Illustrationen
- keine Cloud-/Upload-Metapher
- Produktmockup als erster visueller Signalgeber

## Technische Umsetzung

Vorhandenes Projekt:

- `landing/` Astro-Projekt
- Tailwind CSS vorhanden
- bestehendes `SignupForm` kann wiederverwendet werden

Geplante Dateien:

- `landing/src/pages/index.astro` ersetzen oder stark ueberarbeiten
- optional neue Komponente `landing/src/components/KiTresorDemo.astro`
- optional kleine Client-Komponente fuer Demo-Interaktion, wenn Astro-Inline-Script reicht
- `landing/src/styles/global.css` nur minimal erweitern

Die Demo darf clientseitig laufen und speichert keinen Zustand dauerhaft.

## Erfolgskriterien

Die Iteration ist erfolgreich, wenn:

1. Die Landingpage lokal laeuft.
2. Der erste Bildschirm klar KI-Tresor zeigt.
3. Die Demo klickbar ist und Erlauben/Ablehnen sichtbar simuliert.
4. Keine echten Secrets eingegeben oder gespeichert werden.
5. Die Seite auf Desktop und Mobile ordentlich aussieht.
6. Die Sicherheitsabgrenzung klar formuliert ist.
7. Build und Browser-Check erfolgreich sind.

## Risiken

### Falsche Erwartung: Cloud-Tresor

Die Seite darf nicht suggerieren, dass Nutzer Passwoerter auf der Website hochladen sollen. Mehrfach klarstellen: local-first, Demo ohne echte Secrets.

### Zu viel Produkt auf einmal

Nicht gleichzeitig Desktop-App, Payment und Connector bauen. Diese Iteration ist Marketing und sichere Demo.

### Sicherheitsversprechen zu absolut

Keine absoluten Aussagen wie `unhackbar` oder `vollstaendig sicher`. Stattdessen konkrete, pruefbare Aussagen: lokal, verschluesselt, Freigabe, Audit ohne Secret-Werte.

## Naechster Schritt

Nach Freigabe dieser Spezifikation wird ein Umsetzungsplan fuer die Astro-Landingpage und die klickbare Demo erstellt. Danach kann die Seite gebaut, lokal gestartet und im Browser geprueft werden.
