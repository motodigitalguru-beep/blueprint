package vault

import (
	"encoding/json"
	"strings"
	"testing"
	"unicode"
)

func TestAuditEventDoesNotContainSecret(t *testing.T) {
	entry := Entry{
		ID:       "plesk-kunde-a",
		Name:     "Plesk Kunde A",
		Username: "admin",
		Secret:   "never-log-this",
	}

	event := NewAuditEvent("request", entry, "Deployment", true, "codex")
	data, err := json.Marshal(event)
	if err != nil {
		t.Fatalf("marshal audit event: %v", err)
	}
	text := string(data)

	if strings.Contains(text, "never-log-this") {
		t.Fatalf("audit event contains secret")
	}
	if strings.Contains(text, "admin") {
		t.Fatalf("audit event contains username")
	}
	if event.EntryID != "plesk-kunde-a" {
		t.Fatalf("wrong entry id")
	}
	if !event.Allowed {
		t.Fatalf("expected allowed event")
	}
}

func TestNewAuditEventCleansDisplayText(t *testing.T) {
	entry := Entry{
		ID:     "plesk\rkunde-a",
		Name:   "Plesk\nKunde \x1b[31mA",
		Secret: "never-log-this",
	}

	event := NewAuditEvent("request\x1b[2J", entry, "Deploy\nprod\rnow", true, "codex\tcli\x1b[0m")

	if event.Action != "request [2J" {
		t.Fatalf("action was not cleaned: %q", event.Action)
	}
	if event.EntryID != "plesk kunde-a" {
		t.Fatalf("entry id was not cleaned: %q", event.EntryID)
	}
	if event.EntryName != "Plesk Kunde [31mA" {
		t.Fatalf("entry name was not cleaned: %q", event.EntryName)
	}
	if event.Purpose != "Deploy prod now" {
		t.Fatalf("purpose was not cleaned: %q", event.Purpose)
	}
	if event.Tool != "codex cli [0m" {
		t.Fatalf("tool was not cleaned: %q", event.Tool)
	}
	assertNoControlCharacters(t, event.Action, event.EntryID, event.EntryName, event.Purpose, event.Tool)
}

func TestCleanAuditTextCapsLength(t *testing.T) {
	value := CleanAuditText(strings.Repeat("a", 241))

	if got := len([]rune(value)); got != 240 {
		t.Fatalf("expected 240 runes, got %d", got)
	}
}

func assertNoControlCharacters(t *testing.T, values ...string) {
	t.Helper()
	for _, value := range values {
		for _, r := range value {
			if unicode.IsControl(r) {
				t.Fatalf("value %q contains control character %q", value, r)
			}
		}
	}
}
