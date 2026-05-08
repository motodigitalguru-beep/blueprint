> **Phase:** {{phase}} · **Stand:** {{stand}}

# Sicherheit

## Auth-Methode
{{authMethode}}  <!-- z. B. "Clerk mit Email + OAuth (Google/Apple), Sessions als HTTP-only Cookie" -->

**Plattform-Konsequenz:**
{{authPlattform}}  <!-- Bei Mobile/Desktop: Token-basiert. Bei Web: Cookie + CSRF-Schutz. -->

## Eingabevalidierung
{{eingabevalidierung}}  <!-- Welche Schicht? Zod / Valibot / Pydantic? Wo wird sanitisiert? -->

## OWASP-Top-10 — Modul-Matrix

| Modul | A01 AccessCtrl | A02 Crypto | A03 Injection | A04 InsecDesign | A05 Misconfig | A06 Components | A07 AuthN | A08 SoftIntegrity | A09 Logging | A10 SSRF |
|-------|----------------|------------|---------------|-----------------|---------------|----------------|-----------|--------------------|-------------|----------|
| {{modul}} | {{wieAdressiert}} | | | | | | | | | |

> Eintrag = "—" wenn nicht relevant für das Modul. Sonst kurz: wie adressiert.

## Secrets-Management

- Lokal: {{secretsLokal}}  <!-- .env, .env.local, gitignored -->
- CI/CD: {{secretsCi}}  <!-- GitHub Secrets, Doppler, Infisical -->
- Produktion: {{secretsProd}}  <!-- Vault, AWS SM, Cloudflare KV -->
- Rotation: {{rotation}}  <!-- Wer macht es, wie oft -->

## Rate Limiting

| Endpoint / Aktion | Limit | Anbieter / Mechanismus |
|-------------------|-------|-------------------------|
| {{endpoint}} | {{limit}} | {{mechanismus}} |

## DSGVO-relevante Daten

| Was | Wo gespeichert | Speicherdauer | Löschpfad | Rechtsgrundlage |
|-----|----------------|---------------|-----------|------------------|
| {{was}} | {{wo}} | {{dauer}} | {{pfad}} | {{rechtsgrundlage}} |

## Verschlüsselung

- In Transit: {{transit}}  <!-- TLS 1.3 -->
- At Rest: {{atRest}}  <!-- DB-Layer, Disk -->
- Sensitive Felder zusätzlich verschlüsselt: {{sensitiveFelder}}

## Audit-Log
Verweis auf `betrieb.md` Sektion "Audit-Log".

## Incident-Response

- Kontaktweg: {{incidentKontakt}}
- Disclosure-Policy: {{disclosure}}
- DSGVO-Meldepflicht (72h): {{dsgvoMeldung}}
