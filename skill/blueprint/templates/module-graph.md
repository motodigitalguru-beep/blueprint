> **Phase:** {{phase}} · **Stand:** {{stand}}

# Modul-Graph & Bau-Reihenfolge

## Abhängigkeiten

```mermaid
graph TD
{{kantenMermaid}}
```

<!-- Beispiel:
  auth --> profile
  auth --> marketplace
  marketplace --> payment
-->

## Tabellarisch

| Modul | Hängt ab von (Pflicht) | Hängt ab von (Optional) |
|-------|------------------------|--------------------------|
| {{modul}} | {{pflicht}} | {{optional}} |

## Empfohlene Bau-Reihenfolge

> Reihenfolge nach Abhängigkeiten + Risiko (riskante / blockierende Module früh).

1. {{modul1}} — {{warum}}
2. {{modul2}} — {{warum}}
3. ...

## Zyklen-Check

{{zyklen}}  <!-- "Keine Zyklen erkannt." oder konkrete Zyklen mit Auflösungs-Vorschlag -->

## Lose Kopplungen / Kritische Schnitte

{{kritischeSchnitte}}  <!-- Stellen, an denen ein Refactoring schmerzhaft wäre -->
