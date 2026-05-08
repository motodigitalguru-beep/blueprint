> **Phase:** {{phase}} · **Stand:** {{stand}}

# Aufgaben

> **Konvention:** Claude trägt Fortschritt hier ein. `[ ]` = offen, `[x]` = erledigt, `[~]` = in Arbeit.
> Reihenfolge folgt `module-graph.md`. Vorbedingungen explizit angeben.

---

## Vorbereitung (modul-übergreifend)

- [ ] Repo initialisieren, Lint/Format-Setup
- [ ] CI-Pipeline (siehe `betrieb.md`)
- [ ] DB lokal lauffähig, Migration-Tool eingerichtet
- [ ] Secrets-Management (.env-Strategie, Vault wo nötig)
- [ ] {{weitereVorbereitung}}

---

## Modul: {{modulName}}

**Vorbedingung:** {{vorbedingung}}  <!-- z. B. "Auth-Modul fertig" -->

- [ ] {{aufgabe1}}
- [ ] {{aufgabe2}}
- [ ] Tests gemäß `tests-und-qualitaet.md` für dieses Modul
- [ ] Logging gemäß Modul-Datei eingerichtet

---

## Übergreifend (am Ende)

- [ ] E2E-Test-Suite grün
- [ ] Performance-Budgets gemessen, eingehalten
- [ ] Sicherheits-Review (OWASP-Checkliste durchgegangen)
- [ ] DSGVO-Pfad (Auskunft + Löschung) manuell verifiziert
- [ ] Deployment einmal komplett durchgespielt (Rollback-Test inklusive)
