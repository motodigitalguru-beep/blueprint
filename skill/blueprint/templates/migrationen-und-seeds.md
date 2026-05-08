> **Phase:** {{phase}} · **Stand:** {{stand}}

# Migrationen & Seeds

## Migrations-Tool

- Tool: {{tool}}  <!-- Drizzle Kit, Prisma Migrate, Alembic, Goose, Knex, Flyway -->
- Ablage: {{ablage}}  <!-- z. B. ./migrations/ -->
- Naming: {{naming}}  <!-- z. B. 0001_init.sql, YYYYMMDDHHMM_description.sql -->

## Initial-Migration

Was steht in der Initial-Migration drin? Welche Tabellen, welche Indizes, welche Seed-Daten.

{{initialMigration}}

## Seed-Strategie

- Dev-Seeds: {{devSeeds}}  <!-- Test-User, Beispiel-Daten -->
- Test-Seeds: {{testSeeds}}  <!-- deterministisch für E2E -->
- Prod-Seeds: {{prodSeeds}}  <!-- Stammdaten wie Länderliste, Plan-Tiers -->

## Migrations-Disziplin

- **Forward-Only?** {{forwardOnly}}
- **Mit Down-Migration?** {{down}}
- **Wer rollt zurück und wie?** {{rollbackProzess}}
- **Zero-Downtime-Anforderung?** {{zeroDowntime}}

### Pattern für riskante Migrationen

| Schritt | Wann | Wie |
|---------|------|-----|
| Add nullable column | Release N | additiv, kein App-Code |
| Backfill | Release N+0 | Hintergrund-Job |
| App schreibt neu + alt | Release N+1 | Dual-Write |
| Switch read | Release N+2 | App liest neu |
| Drop alt | Release N+3 | additiv-rückwärts |

## CI / Deployment-Integration

- Wann laufen Migrationen? {{wann}}  <!-- Pre-deploy, im Container-Start, separater Step -->
- Lock-Mechanismus: {{lock}}  <!-- damit nicht zwei Instanzen gleichzeitig migrieren -->
- Rollback-Strategie auf Migration-Fehler: {{rollback}}

## Backup vor Migration

{{backupVorMigration}}  <!-- Pflicht: ja/nein, Mechanismus -->
