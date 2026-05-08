> **Phase:** {{phase}} · **Stand:** {{stand}}

# Risiken

> **Schwere:** niedrig / mittel / hoch / kritisch
> **Akzeptiert?** Ja, wenn der User das Risiko bewusst in Kauf genommen hat.

## Top-Risiken

| # | Risiko | Kategorie | Schwere | Betroffene Module | Minderung | Akzeptiert |
|---|--------|-----------|---------|-------------------|-----------|------------|
| 1 | {{risiko}} | {{kategorie}} | {{schwere}} | {{module}} | {{minderung}} | {{akzeptiert}} |

## Kategorien

### Kopplung / Interne Architektur
{{kopplungsRisiken}}

### Externe Abhängigkeiten
{{externeRisiken}}  <!-- Drittsysteme, deren Ausfall oder Policy-Änderung das Projekt trifft -->

### Regulatorisch / Rechtlich
{{regulatorischeRisiken}}  <!-- DSGVO, JuSchG, AI-Act, OSA, Telemediengesetz, branchenspezifisch -->

### Content-spezifisch
{{contentRisiken}}  <!-- Bei Adult-/UGC-Content: Klassifikation, Moderation, Werbung-Sperren, Hosting-Sperren -->

### Performance / Skalierung
{{performanceRisiken}}

### Betriebs-Risiken
{{betriebsRisiken}}  <!-- Single-Person-Bus-Faktor, Fehlende Backups, fehlendes Monitoring -->

## Kritische Schnitte

> Stellen, an denen ein späterer Refactor besonders teuer wird.

{{kritischeSchnitte}}
