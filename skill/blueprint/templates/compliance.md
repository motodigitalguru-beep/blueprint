> **Phase:** {{phase}} · **Stand:** {{stand}}

# Compliance

> Diese Datei ist Pflicht, sobald `awareness.adult: true` oder personenbezogene Daten verarbeitet werden.

## Pflicht-Seiten / Pflicht-Texte

- [ ] Impressum (TMG / DDG, Anbieterkennzeichnung)
- [ ] Datenschutzerklärung (DSGVO Art. 13 / 14)
- [ ] Cookie-Banner / Consent-Management (TTDSG / DSGVO)
- [ ] AGB (falls Vertragsabschluss / Bezahlung)
- [ ] Widerrufsbelehrung (B2C, falls anwendbar)

## DSGVO

- Verantwortliche Stelle: {{verantwortliche}}
- DSB benötigt: {{dsb}}  <!-- ab 20 ständig damit beschäftigte Personen oder bei besonders sensitiven Daten -->
- Verarbeitungsverzeichnis: {{vvt}}  <!-- Pflicht ab Mitarbeiter, empfohlen immer -->
- Auftragsverarbeitungsverträge (AVV): {{avv}}  <!-- mit Hosting, Mail, Analytics, ... -->
- Drittland-Transfer: {{drittland}}  <!-- bei US-Anbietern: SCCs, Data Privacy Framework -->

### Betroffenenrechte
- Auskunft (Art. 15): wie umgesetzt? {{auskunft}}
- Löschung (Art. 17): {{loeschung}}
- Datenübertragbarkeit (Art. 20): {{portabilitaet}}
- Widerspruch (Art. 21): {{widerspruch}}

## Adult-/NSFW-Spezifika
<!-- Nur bei awareness.adult=true. Sonst Sektion entfernen. -->

### Altersverifikation
- Pflicht in: {{avPflicht}}  <!-- DE (JuSchG/JMStV), UK (OSA), US-Bundesstaaten (TX, LA, UT, ...) -->
- Methode: {{avMethode}}  <!-- Ausweis-Check, Kreditkarte, eID, Verimi, AVS-Anbieter -->
- Anbieter: {{avAnbieter}}

### Content-Klassifikation / Moderation
- Klassifikations-Stufen: {{klassifikation}}
- Moderations-Prozess: {{moderation}}  <!-- pre-publish vs. post-publish, automatisiert + manuell -->
- Eskalation bei illegalen Inhalten: {{eskalation}}  <!-- BKA, NCMEC, IWF -->

### US-Spezifika (falls US-Bezug)
- 18 U.S.C. §2257 Records: {{records2257}}
- Custodian-of-Records: {{custodian}}

### EU-DSA (Digital Services Act)
- Hosting-Pflichten: {{dsaHosting}}
- Notice-and-Action: {{dsaNotice}}
- Trusted Flaggers: {{dsaTrustedFlaggers}}

## JuSchG / JMStV (DE)

- Jugendschutzbeauftragter: {{jugendschutz}}
- Sendezeit-/Zugangs-Beschränkungen: {{sendezeit}}
- Alterskennzeichnung Inhalte: {{alterskennzeichnung}}

## Werbung / Marketing-Compliance

- Werbe-Kennzeichnung: {{werbekennzeichnung}}
- Tracking-Consent: {{trackingConsent}}
- E-Mail-Marketing (Double-Opt-In): {{emailMarketing}}
