package vault

import (
	"strings"
	"testing"
)

func TestAuditEventDoesNotContainSecret(t *testing.T) {
	entry := Entry{
		ID:       "plesk-kunde-a",
		Name:     "Plesk Kunde A",
		Username: "admin",
		Secret:   "never-log-this",
	}

	event := NewAuditEvent("request", entry, "Deployment", true, "codex")
	text := event.EntryID + event.EntryName + event.Purpose + event.Tool + event.Action

	if strings.Contains(text, "never-log-this") {
		t.Fatalf("audit event contains secret")
	}
	if event.EntryID != "plesk-kunde-a" {
		t.Fatalf("wrong entry id")
	}
	if !event.Allowed {
		t.Fatalf("expected allowed event")
	}
}
