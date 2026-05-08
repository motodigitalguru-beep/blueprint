> **Phase:** {{phase}} · **Stand:** {{stand}}

# Datenbankstruktur

## Übersicht
Welche DB, welche Engine, welcher ORM, welches Migrations-Tool.

{{dbUebersicht}}

## Entities

> Pro Entity: Felder mit Typ und Constraints, Indizes, Relationen.
> Reihenfolge: Stammdaten zuerst, abhängige Entities danach.

### {{entityName}}

| Feld | Typ | Constraints | Anmerkung |
|------|-----|-------------|-----------|
| id | uuid | pk, default gen_random_uuid() | |
| ... | ... | ... | ... |

**Indizes:**
- {{index1}}

**Relationen:**
- {{relation1}}

---

## Naming-Konventionen
- Tabellen: `snake_case`, Plural
- Spalten: `snake_case`, Singular
- Primärschlüssel: `id` (uuid)
- Foreign Keys: `<entity>_id`
- Timestamps: `created_at`, `updated_at`, ggf. `deleted_at` (Soft-Delete)

## Soft-Delete vs. Hard-Delete
{{softDeletePolicy}}

## Migrationen-Strategie
Siehe `migrationen-und-seeds.md`.
