package vault

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestSaveAndLoadEncryptedVault(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "vault.json")
	password := "correct horse battery staple"

	data := VaultData{
		Entries: []Entry{
			{
				ID:       "plesk-kunde-a",
				Name:     "Plesk Kunde A",
				Category: "Hosting",
				URL:      "https://plesk.example.test",
				Username: "admin",
				Secret:   "super-secret-password",
			},
		},
	}

	if err := Save(path, password, data); err != nil {
		t.Fatalf("save failed: %v", err)
	}

	raw, err := os.ReadFile(path)
	if err != nil {
		t.Fatalf("read raw vault: %v", err)
	}
	if strings.Contains(string(raw), "super-secret-password") {
		t.Fatalf("vault file contains plaintext secret")
	}

	loaded, err := Load(path, password)
	if err != nil {
		t.Fatalf("load failed: %v", err)
	}
	if len(loaded.Entries) != 1 {
		t.Fatalf("expected 1 entry, got %d", len(loaded.Entries))
	}
	if loaded.Entries[0].Secret != "super-secret-password" {
		t.Fatalf("secret did not round trip")
	}
}

func TestLoadRejectsWrongPassword(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "vault.json")

	if err := Save(path, "right-password", VaultData{}); err != nil {
		t.Fatalf("save failed: %v", err)
	}

	_, err := Load(path, "wrong-password")
	if err == nil {
		t.Fatalf("expected wrong password to fail")
	}
}
