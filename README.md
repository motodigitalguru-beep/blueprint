# blueprint

Ein Claude-Code-Skill, der vor jedem Coding einen vollständigen, modulorientierten Bauplan für Web-Apps erstellt — damit Claude beim Implementieren nichts mehr improvisieren muss.

## Status

🟡 **Konzept-Phase.** Der vollständige Plan liegt in [KONZEPT.md](./KONZEPT.md). Implementierung des Skills steht aus.

## Was es löst

Claude Code ist gut im Coden, aber improvisiert oft Schnittstellen, Datenmodelle und Architektur on-the-fly. Folge: Crashes, Refactoring, Debugging.

`/blueprint` macht den Konzept-Schritt vorher: adaptiver Dialog → strukturierter Maßanzug aus Modulen mit Schnittstellen-Verträgen, Datenbankstruktur, Sicherheits-Spec, Tests, Risiken, Hosting, Kosten und Bau-Reihenfolge. Erst danach baut Claude.

## Output (Skizze)

`/blueprint` schreibt nach `./docs/konzept/`:

- `vision.md`, `architektur.md`, `datenbankstruktur.md`
- `module/<name>.md` — pro Modul mit Schnittstellen-Vertrag
- `module-graph.md`, `aufgaben.md`, `risiken.md`
- `sicherheit.md`, `tests-und-qualitaet.md`, `betrieb.md`
- `hosting-und-tools.md`, `kosten-und-zeit.md`
- `konzept.json` (maschinenlesbar)
- bei Bedarf: `compliance.md`, `migrationen-und-seeds.md`

Details in [KONZEPT.md](./KONZEPT.md).

## Roadmap

1. Skill `/blueprint` bauen (auf Basis von KONZEPT.md)
2. An echtem Projekt testen
3. Erweiterung auf weitere Projekt-Typen (CLI, Mobile, Browser-Extension)
