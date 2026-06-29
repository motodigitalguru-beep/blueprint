package vault

import (
	"encoding/json"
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

func TestLoadRejectsInvalidNonceWithoutPanic(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "vault.json")

	file := encryptedFile{
		Version:    fileVersion,
		KDF:        "argon2id",
		Salt:       []byte("1234567890123456"),
		Nonce:      []byte("short"),
		Ciphertext: []byte("malformed-ciphertext"),
	}
	raw, err := json.Marshal(file)
	if err != nil {
		t.Fatalf("marshal malformed vault: %v", err)
	}
	if err := os.WriteFile(path, raw, 0o600); err != nil {
		t.Fatalf("write malformed vault: %v", err)
	}

	defer func() {
		if recovered := recover(); recovered != nil {
			t.Fatalf("load panicked for invalid nonce: %v", recovered)
		}
	}()
	if _, err := Load(path, "password"); err == nil {
		t.Fatalf("expected invalid nonce to fail")
	}
}

func TestSaveTightensExistingVaultPermissions(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "vault.json")
	if err := os.WriteFile(path, []byte("old vault"), 0o666); err != nil {
		t.Fatalf("pre-create permissive vault: %v", err)
	}

	if err := Save(path, "password", VaultData{}); err != nil {
		t.Fatalf("save failed: %v", err)
	}

	info, err := os.Stat(path)
	if err != nil {
		t.Fatalf("stat vault: %v", err)
	}
	if got := info.Mode().Perm(); got != 0o600 {
		t.Fatalf("expected vault mode 0600, got %o", got)
	}
}
