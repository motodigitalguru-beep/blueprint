> **Phase:** {{phase}} · **Stand:** {{stand}}

# Modul: {{name}}

**Slug:** `{{slug}}`
**Komplexität:** {{komplexitaet}} — {{komplexitaetBegruendung}}

## Zweck
{{zweck}}

## Schnittstellen-Vertrag

### Gibt nach außen
<!-- Funktionen, Events, DB-Tabellen, API-Endpoints, Queues, Files. -->

| Art | Name | Signatur / Schema | Beschreibung |
|-----|------|-------------------|--------------|
| {{art}} | {{name}} | {{signatur}} | {{beschreibung}} |

### Erwartet von außen
<!-- Was dieses Modul von anderen Modulen / Services braucht. -->

| Art | Name | Quelle | Zweck |
|-----|------|--------|-------|
| {{art}} | {{name}} | {{quelle}} | {{zweck}} |

## Interne Funktionen
<!-- Liste mit 1-Satz-Beschreibung pro Funktion. Implementierungs-Detail, nicht Vertrag. -->

- `{{funktionName}}({{args}})` — {{beschreibung}}

## Abhängigkeiten

- **Pflicht:** {{abhaengigkeiten.pflicht}}
- **Optional:** {{abhaengigkeiten.optional}}

## Sicherheits-Aspekte
<!-- Welche OWASP-Top-10-Kategorien sind hier relevant? Welche personenbezogenen Daten? -->

- {{sicherheit1}}

## Pflicht-Tests
<!-- Was muss zwingend getestet werden? Unit / Integration / E2E. -->

- {{test1}}

## Logging / Audit
<!-- Welche Events werden erzeugt? Was kommt ins Audit-Log (sensitive Aktionen)? -->

- {{logging1}}
