# KI-Tresor CLI Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first local, cross-platform KI-Tresor CLI prototype for encrypted secret storage, explicit access approval, controlled process execution, and audit logging.

**Architecture:** The prototype is a Go CLI with a small internal vault package. Secrets are stored in an encrypted JSON vault file under the user's config directory, decrypted only in memory after entering the master password, and never printed by normal commands. The first approval flow is terminal-based and gates `run`, while the design leaves room for a later desktop approval service and MCP connector.

**Tech Stack:** Go 1.22+, Cobra-style command parsing via the standard `flag` package for MVP simplicity, `golang.org/x/crypto/argon2` for key derivation, `crypto/aes` with GCM for authenticated encryption, JSON persistence, Go unit tests.

---

## File Structure

- `ki-tresor/go.mod`: Go module definition for the CLI prototype.
- `ki-tresor/cmd/ki-tresor/main.go`: CLI entry point and command dispatch.
- `ki-tresor/internal/vault/types.go`: Vault data structures and public interfaces.
- `ki-tresor/internal/vault/crypto.go`: Master-key derivation, encryption, and decryption.
- `ki-tresor/internal/vault/store.go`: Vault file loading, saving, locking semantics, and path handling.
- `ki-tresor/internal/vault/audit.go`: Append-only audit event creation without secret values.
- `ki-tresor/internal/vault/store_test.go`: Storage and encryption tests.
- `ki-tresor/internal/vault/audit_test.go`: Audit redaction tests.
- `ki-tresor/README.md`: Prototype usage and security boundaries.

## Task 1: Bootstrap Go CLI Skeleton

**Files:**
- Create: `ki-tresor/go.mod`
- Create: `ki-tresor/cmd/ki-tresor/main.go`
- Create: `ki-tresor/README.md`

- [ ] **Step 1: Create the Go module**

Create `ki-tresor/go.mod`:

```go
module ki-tresor

go 1.22

require golang.org/x/crypto v0.25.0
```

- [ ] **Step 2: Create the CLI entry point**

Create `ki-tresor/cmd/ki-tresor/main.go`:

```go
package main

import (
	"fmt"
	"os"
)

func main() {
	if len(os.Args) < 2 {
		printUsage()
		os.Exit(1)
	}

	switch os.Args[1] {
	case "init":
		fmt.Println("init command is not implemented yet")
	case "add":
		fmt.Println("add command is not implemented yet")
	case "list":
		fmt.Println("list command is not implemented yet")
	case "request":
		fmt.Println("request command is not implemented yet")
	case "run":
		fmt.Println("run command is not implemented yet")
	case "audit":
		fmt.Println("audit command is not implemented yet")
	default:
		printUsage()
		os.Exit(1)
	}
}

func printUsage() {
	fmt.Println(`KI-Tresor CLI prototype

Usage:
  ki-tresor init
  ki-tresor add
  ki-tresor list
  ki-tresor request <name> --purpose <text>
  ki-tresor run <name> --purpose <text> -- <command>
  ki-tresor audit`)
}
```

- [ ] **Step 3: Add prototype README**

Create `ki-tresor/README.md`:

```markdown
# KI-Tresor CLI Prototype

KI-Tresor is a local prototype vault for AI-assisted work. It stores secrets encrypted on the user's machine and gates secret use through explicit local approval.

The prototype does not print stored passwords or API keys. Secrets are only passed to a child process after approval.

## Planned MVP Commands

```text
ki-tresor init
ki-tresor add
ki-tresor list
ki-tresor request "Plesk Kunde A" --purpose "Deployment vorbereiten"
ki-tresor run "Plesk Kunde A" --purpose "Deployment vorbereiten" -- ./deploy-script
ki-tresor audit
```
```

- [ ] **Step 4: Run the skeleton**

Run:

```bash
cd ki-tresor
go run ./cmd/ki-tresor
```

Expected: exits with usage text and status `1`.

- [ ] **Step 5: Commit**

```bash
git add ki-tresor/go.mod ki-tresor/cmd/ki-tresor/main.go ki-tresor/README.md
git commit -m "feat: bootstrap ki-tresor cli"
```

## Task 2: Implement Encrypted Vault Storage

**Files:**
- Create: `ki-tresor/internal/vault/types.go`
- Create: `ki-tresor/internal/vault/crypto.go`
- Create: `ki-tresor/internal/vault/store.go`
- Create: `ki-tresor/internal/vault/store_test.go`

- [ ] **Step 1: Write failing storage tests**

Create `ki-tresor/internal/vault/store_test.go`:

```go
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
```

- [ ] **Step 2: Run tests to verify they fail**

Run:

```bash
cd ki-tresor
go test ./internal/vault
```

Expected: FAIL because `VaultData`, `Entry`, `Save`, and `Load` are undefined.

- [ ] **Step 3: Add vault types**

Create `ki-tresor/internal/vault/types.go`:

```go
package vault

import "time"

type Entry struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	Category    string `json:"category"`
	URL         string `json:"url"`
	Username    string `json:"username"`
	Secret      string `json:"secret"`
	Notes       string `json:"notes,omitempty"`
	ProjectName string `json:"project_name,omitempty"`
}

type AuditEvent struct {
	Time      time.Time `json:"time"`
	Action    string    `json:"action"`
	EntryID   string    `json:"entry_id,omitempty"`
	EntryName string    `json:"entry_name,omitempty"`
	Purpose   string    `json:"purpose,omitempty"`
	Allowed   bool      `json:"allowed"`
	Tool      string    `json:"tool,omitempty"`
}

type VaultData struct {
	Version int          `json:"version"`
	Entries []Entry     `json:"entries"`
	Audit   []AuditEvent `json:"audit"`
}

type encryptedFile struct {
	Version    int    `json:"version"`
	KDF        string `json:"kdf"`
	Salt       []byte `json:"salt"`
	Nonce      []byte `json:"nonce"`
	Ciphertext []byte `json:"ciphertext"`
}
```

- [ ] **Step 4: Add crypto implementation**

Create `ki-tresor/internal/vault/crypto.go`:

```go
package vault

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"fmt"

	"golang.org/x/crypto/argon2"
)

const (
	fileVersion = 1
	keyLength   = 32
	saltLength  = 16
	nonceLength = 12
)

func deriveKey(password string, salt []byte) []byte {
	return argon2.IDKey([]byte(password), salt, 1, 64*1024, 4, keyLength)
}

func encryptBytes(password string, plaintext []byte) (encryptedFile, error) {
	salt, err := randomBytes(saltLength)
	if err != nil {
		return encryptedFile{}, err
	}
	nonce, err := randomBytes(nonceLength)
	if err != nil {
		return encryptedFile{}, err
	}
	key := deriveKey(password, salt)
	block, err := aes.NewCipher(key)
	if err != nil {
		return encryptedFile{}, err
	}
	gcm, err := cipher.NewGCM(block)
	if err != nil {
		return encryptedFile{}, err
	}
	return encryptedFile{
		Version:    fileVersion,
		KDF:        "argon2id",
		Salt:       salt,
		Nonce:      nonce,
		Ciphertext: gcm.Seal(nil, nonce, plaintext, nil),
	}, nil
}

func decryptBytes(password string, file encryptedFile) ([]byte, error) {
	if file.Version != fileVersion {
		return nil, fmt.Errorf("unsupported vault version %d", file.Version)
	}
	key := deriveKey(password, file.Salt)
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	gcm, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}
	plaintext, err := gcm.Open(nil, file.Nonce, file.Ciphertext, nil)
	if err != nil {
		return nil, fmt.Errorf("could not decrypt vault")
	}
	return plaintext, nil
}

func randomBytes(length int) ([]byte, error) {
	out := make([]byte, length)
	if _, err := rand.Read(out); err != nil {
		return nil, err
	}
	return out, nil
}
```

- [ ] **Step 5: Add store implementation**

Create `ki-tresor/internal/vault/store.go`:

```go
package vault

import (
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
)

func DefaultPath() (string, error) {
	configDir, err := os.UserConfigDir()
	if err != nil {
		return "", err
	}
	return filepath.Join(configDir, "ki-tresor", "vault.json"), nil
}

func Save(path string, password string, data VaultData) error {
	if password == "" {
		return errors.New("master password is required")
	}
	if data.Version == 0 {
		data.Version = fileVersion
	}
	plaintext, err := json.MarshalIndent(data, "", "  ")
	if err != nil {
		return err
	}
	file, err := encryptBytes(password, plaintext)
	if err != nil {
		return err
	}
	raw, err := json.MarshalIndent(file, "", "  ")
	if err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		return err
	}
	return os.WriteFile(path, raw, 0o600)
}

func Load(path string, password string) (VaultData, error) {
	if password == "" {
		return VaultData{}, errors.New("master password is required")
	}
	raw, err := os.ReadFile(path)
	if err != nil {
		return VaultData{}, err
	}
	var file encryptedFile
	if err := json.Unmarshal(raw, &file); err != nil {
		return VaultData{}, err
	}
	plaintext, err := decryptBytes(password, file)
	if err != nil {
		return VaultData{}, err
	}
	var data VaultData
	if err := json.Unmarshal(plaintext, &data); err != nil {
		return VaultData{}, err
	}
	return data, nil
}
```

- [ ] **Step 6: Run tests to verify storage passes**

Run:

```bash
cd ki-tresor
go test ./internal/vault
```

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add ki-tresor/internal/vault ki-tresor/go.mod ki-tresor/go.sum
git commit -m "feat: add encrypted vault storage"
```

## Task 3: Add Init, Add, and List Commands

**Files:**
- Modify: `ki-tresor/cmd/ki-tresor/main.go`

- [ ] **Step 1: Replace command skeleton with vault-aware CLI**

Modify `ki-tresor/cmd/ki-tresor/main.go`:

```go
package main

import (
	"bufio"
	"flag"
	"fmt"
	"os"
	"strings"

	"ki-tresor/internal/vault"
)

func main() {
	if len(os.Args) < 2 {
		printUsage()
		os.Exit(1)
	}

	var err error
	switch os.Args[1] {
	case "init":
		err = cmdInit()
	case "add":
		err = cmdAdd()
	case "list":
		err = cmdList()
	case "request":
		err = cmdRequest(os.Args[2:])
	case "run":
		err = cmdRun(os.Args[2:])
	case "audit":
		err = cmdAudit()
	default:
		printUsage()
		os.Exit(1)
	}
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error: %v\n", err)
		os.Exit(1)
	}
}

func cmdInit() error {
	path, err := vault.DefaultPath()
	if err != nil {
		return err
	}
	if _, err := os.Stat(path); err == nil {
		return fmt.Errorf("vault already exists at %s", path)
	}
	password := readLine("Master password: ")
	confirm := readLine("Repeat master password: ")
	if password != confirm {
		return fmt.Errorf("master passwords do not match")
	}
	if err := vault.Save(path, password, vault.VaultData{Version: 1}); err != nil {
		return err
	}
	fmt.Printf("Created vault at %s\n", path)
	return nil
}

func cmdAdd() error {
	path, err := vault.DefaultPath()
	if err != nil {
		return err
	}
	password := readLine("Master password: ")
	data, err := vault.Load(path, password)
	if err != nil {
		return err
	}
	entry := vault.Entry{
		ID:          slug(readLine("ID: ")),
		Name:        readLine("Name: "),
		Category:    readLine("Category: "),
		URL:         readLine("URL or host: "),
		Username:    readLine("Username: "),
		Secret:      readLine("Password or API key: "),
		Notes:       readLine("Notes: "),
		ProjectName: readLine("Project or customer: "),
	}
	if entry.ID == "" || entry.Name == "" || entry.Secret == "" {
		return fmt.Errorf("id, name, and secret are required")
	}
	if findEntry(data, entry.ID) != nil {
		return fmt.Errorf("entry id %q already exists", entry.ID)
	}
	data.Entries = append(data.Entries, entry)
	if err := vault.Save(path, password, data); err != nil {
		return err
	}
	fmt.Printf("Saved entry %q\n", entry.Name)
	return nil
}

func cmdList() error {
	path, err := vault.DefaultPath()
	if err != nil {
		return err
	}
	password := readLine("Master password: ")
	data, err := vault.Load(path, password)
	if err != nil {
		return err
	}
	for _, entry := range data.Entries {
		fmt.Printf("%s\t%s\t%s\t%s\n", entry.ID, entry.Name, entry.Category, entry.URL)
	}
	return nil
}

func cmdRequest(args []string) error {
	fs := flag.NewFlagSet("request", flag.ContinueOnError)
	purpose := fs.String("purpose", "", "purpose for access")
	if err := fs.Parse(args); err != nil {
		return err
	}
	if fs.NArg() != 1 || *purpose == "" {
		return fmt.Errorf("usage: ki-tresor request <entry-id> --purpose <text>")
	}
	return fmt.Errorf("request command will be implemented in Task 4")
}

func cmdRun(args []string) error {
	return fmt.Errorf("run command will be implemented in Task 5")
}

func cmdAudit() error {
	return fmt.Errorf("audit command will be implemented in Task 4")
}

func readLine(label string) string {
	fmt.Print(label)
	scanner := bufio.NewScanner(os.Stdin)
	if !scanner.Scan() {
		return ""
	}
	return strings.TrimSpace(scanner.Text())
}

func slug(value string) string {
	value = strings.TrimSpace(strings.ToLower(value))
	value = strings.ReplaceAll(value, " ", "-")
	return value
}

func findEntry(data vault.VaultData, id string) *vault.Entry {
	for i := range data.Entries {
		if data.Entries[i].ID == id {
			return &data.Entries[i]
		}
	}
	return nil
}

func printUsage() {
	fmt.Println(`KI-Tresor CLI prototype

Usage:
  ki-tresor init
  ki-tresor add
  ki-tresor list
  ki-tresor request <entry-id> --purpose <text>
  ki-tresor run <entry-id> --purpose <text> -- <command>
  ki-tresor audit`)
}
```

- [ ] **Step 2: Manually test init**

Run:

```bash
cd ki-tresor
go run ./cmd/ki-tresor init
```

Expected: prompts for a master password twice and creates the vault file.

- [ ] **Step 3: Manually test add and list**

Run:

```bash
cd ki-tresor
go run ./cmd/ki-tresor add
go run ./cmd/ki-tresor list
```

Expected: `add` saves an entry; `list` shows ID, name, category, and URL but does not show the secret.

- [ ] **Step 4: Run unit tests**

Run:

```bash
cd ki-tresor
go test ./...
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add ki-tresor/cmd/ki-tresor/main.go
git commit -m "feat: add vault init add and list commands"
```

## Task 4: Add Approval Request and Audit Logging

**Files:**
- Create: `ki-tresor/internal/vault/audit.go`
- Create: `ki-tresor/internal/vault/audit_test.go`
- Modify: `ki-tresor/cmd/ki-tresor/main.go`

- [ ] **Step 1: Write failing audit test**

Create `ki-tresor/internal/vault/audit_test.go`:

```go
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
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```bash
cd ki-tresor
go test ./internal/vault
```

Expected: FAIL because `NewAuditEvent` is undefined.

- [ ] **Step 3: Add audit helper**

Create `ki-tresor/internal/vault/audit.go`:

```go
package vault

import "time"

func NewAuditEvent(action string, entry Entry, purpose string, allowed bool, tool string) AuditEvent {
	return AuditEvent{
		Time:      time.Now().UTC(),
		Action:    action,
		EntryID:   entry.ID,
		EntryName: entry.Name,
		Purpose:   purpose,
		Allowed:   allowed,
		Tool:      tool,
	}
}
```

- [ ] **Step 4: Implement request and audit commands**

Modify only `cmdRequest` and `cmdAudit` in `ki-tresor/cmd/ki-tresor/main.go`:

```go
func cmdRequest(args []string) error {
	fs := flag.NewFlagSet("request", flag.ContinueOnError)
	purpose := fs.String("purpose", "", "purpose for access")
	tool := fs.String("tool", "manual", "requesting tool")
	if err := fs.Parse(args); err != nil {
		return err
	}
	if fs.NArg() != 1 || *purpose == "" {
		return fmt.Errorf("usage: ki-tresor request <entry-id> --purpose <text>")
	}
	entryID := fs.Arg(0)
	path, err := vault.DefaultPath()
	if err != nil {
		return err
	}
	password := readLine("Master password: ")
	data, err := vault.Load(path, password)
	if err != nil {
		return err
	}
	entry := findEntry(data, entryID)
	if entry == nil {
		return fmt.Errorf("entry %q not found", entryID)
	}
	fmt.Printf("%s wants to use %q.\nPurpose: %s\nAllow? [y/N]: ", *tool, entry.Name, *purpose)
	answer := readLine("")
	allowed := strings.EqualFold(answer, "y") || strings.EqualFold(answer, "yes")
	data.Audit = append(data.Audit, vault.NewAuditEvent("request", *entry, *purpose, allowed, *tool))
	if err := vault.Save(path, password, data); err != nil {
		return err
	}
	if !allowed {
		return fmt.Errorf("access denied")
	}
	fmt.Println("Access approved for this request.")
	return nil
}

func cmdAudit() error {
	path, err := vault.DefaultPath()
	if err != nil {
		return err
	}
	password := readLine("Master password: ")
	data, err := vault.Load(path, password)
	if err != nil {
		return err
	}
	for _, event := range data.Audit {
		fmt.Printf("%s\t%s\t%s\tallowed=%t\tpurpose=%s\ttool=%s\n",
			event.Time.Format("2006-01-02T15:04:05Z"),
			event.Action,
			event.EntryName,
			event.Allowed,
			event.Purpose,
			event.Tool,
		)
	}
	return nil
}
```

- [ ] **Step 5: Run tests**

Run:

```bash
cd ki-tresor
go test ./...
```

Expected: PASS.

- [ ] **Step 6: Manually test request and audit**

Run:

```bash
cd ki-tresor
go run ./cmd/ki-tresor request plesk-kunde-a --purpose "Deployment vorbereiten" --tool codex
go run ./cmd/ki-tresor audit
```

Expected: request prompts for approval; audit shows request metadata but no secret.

- [ ] **Step 7: Commit**

```bash
git add ki-tresor/internal/vault/audit.go ki-tresor/internal/vault/audit_test.go ki-tresor/cmd/ki-tresor/main.go
git commit -m "feat: add approval request audit log"
```

## Task 5: Add Controlled Secret Use Through Run Command

**Files:**
- Modify: `ki-tresor/cmd/ki-tresor/main.go`
- Modify: `ki-tresor/README.md`

- [ ] **Step 1: Add imports**

Ensure `ki-tresor/cmd/ki-tresor/main.go` imports include:

```go
import (
	"bufio"
	"flag"
	"fmt"
	"os"
	"os/exec"
	"strings"

	"ki-tresor/internal/vault"
)
```

- [ ] **Step 2: Implement run command**

Replace `cmdRun` in `ki-tresor/cmd/ki-tresor/main.go`:

```go
func cmdRun(args []string) error {
	separator := -1
	for i, arg := range args {
		if arg == "--" {
			separator = i
			break
		}
	}
	if separator == -1 {
		return fmt.Errorf("usage: ki-tresor run <entry-id> --purpose <text> -- <command>")
	}

	left := args[:separator]
	commandArgs := args[separator+1:]
	if len(commandArgs) == 0 {
		return fmt.Errorf("command is required after --")
	}

	fs := flag.NewFlagSet("run", flag.ContinueOnError)
	purpose := fs.String("purpose", "", "purpose for access")
	tool := fs.String("tool", "manual", "requesting tool")
	if err := fs.Parse(left); err != nil {
		return err
	}
	if fs.NArg() != 1 || *purpose == "" {
		return fmt.Errorf("usage: ki-tresor run <entry-id> --purpose <text> -- <command>")
	}

	entryID := fs.Arg(0)
	path, err := vault.DefaultPath()
	if err != nil {
		return err
	}
	password := readLine("Master password: ")
	data, err := vault.Load(path, password)
	if err != nil {
		return err
	}
	entry := findEntry(data, entryID)
	if entry == nil {
		return fmt.Errorf("entry %q not found", entryID)
	}

	fmt.Printf("%s wants to run a command using %q.\nPurpose: %s\nCommand: %s\nAllow? [y/N]: ",
		*tool, entry.Name, *purpose, strings.Join(commandArgs, " "))
	answer := readLine("")
	allowed := strings.EqualFold(answer, "y") || strings.EqualFold(answer, "yes")
	data.Audit = append(data.Audit, vault.NewAuditEvent("run", *entry, *purpose, allowed, *tool))
	if err := vault.Save(path, password, data); err != nil {
		return err
	}
	if !allowed {
		return fmt.Errorf("access denied")
	}

	cmd := exec.Command(commandArgs[0], commandArgs[1:]...)
	cmd.Stdout = os.Stdout
	cmd.Stderr = os.Stderr
	cmd.Stdin = os.Stdin
	cmd.Env = append(os.Environ(),
		"KI_TRESOR_ENTRY_ID="+entry.ID,
		"KI_TRESOR_ENTRY_NAME="+entry.Name,
		"KI_TRESOR_USERNAME="+entry.Username,
		"KI_TRESOR_SECRET="+entry.Secret,
		"KI_TRESOR_URL="+entry.URL,
	)
	return cmd.Run()
}
```

- [ ] **Step 3: Update README security note**

Append to `ki-tresor/README.md`:

```markdown
## Security Boundary

The prototype does not reveal secrets through `list`, `request`, or `audit`.

The `run` command passes the selected secret to a child process through environment variables:

```text
KI_TRESOR_ENTRY_ID
KI_TRESOR_ENTRY_NAME
KI_TRESOR_USERNAME
KI_TRESOR_SECRET
KI_TRESOR_URL
```

Only run trusted commands. A command can still print the secret if it is designed to do so. Later versions should add stricter command policies and redacted output filtering.
```

- [ ] **Step 4: Run tests**

Run:

```bash
cd ki-tresor
go test ./...
```

Expected: PASS.

- [ ] **Step 5: Manually test controlled run**

Run:

```bash
cd ki-tresor
go run ./cmd/ki-tresor run plesk-kunde-a --purpose "Test secret handoff" -- sh -c 'test -n "$KI_TRESOR_SECRET" && echo secret-present'
```

Expected: prompts for approval, then prints `secret-present`. It must not print the actual secret.

- [ ] **Step 6: Commit**

```bash
git add ki-tresor/cmd/ki-tresor/main.go ki-tresor/README.md
git commit -m "feat: add controlled secret run command"
```

## Task 6: Final Verification and Packaging Notes

**Files:**
- Modify: `ki-tresor/README.md`

- [ ] **Step 1: Add build instructions**

Append to `ki-tresor/README.md`:

```markdown
## Build

```bash
go build -o ki-tresor ./cmd/ki-tresor
```

Cross-platform builds can be produced with `GOOS` and `GOARCH`, for example:

```bash
GOOS=windows GOARCH=amd64 go build -o ki-tresor.exe ./cmd/ki-tresor
GOOS=darwin GOARCH=arm64 go build -o ki-tresor-macos-arm64 ./cmd/ki-tresor
GOOS=linux GOARCH=amd64 go build -o ki-tresor-linux-amd64 ./cmd/ki-tresor
```
```

- [ ] **Step 2: Run full verification**

Run:

```bash
cd ki-tresor
go test ./...
go build -o ki-tresor ./cmd/ki-tresor
./ki-tresor
```

Expected: tests pass, build succeeds, and `./ki-tresor` prints usage text.

- [ ] **Step 3: Commit**

```bash
git add ki-tresor/README.md
git commit -m "docs: add ki-tresor build notes"
```

## Self-Review

Spec coverage:

- Local encrypted vault: covered by Task 2.
- Freelancer-focused CLI MVP: covered by Tasks 1, 3, and README updates.
- Explicit approval before use: covered by Tasks 4 and 5.
- Controlled use without normal plaintext display: covered by Tasks 3, 4, and 5.
- Audit log without secrets: covered by Task 4.
- Cross-platform direction: covered by Go implementation and Task 6 build notes.
- Desktop app, MCP connector, browser autofill, teams, and cloud sync: intentionally outside this plan per MVP scope.

Placeholder scan:

- No `TBD`, `TODO`, or unresolved implementation placeholders remain in the plan.

Type consistency:

- `Entry`, `AuditEvent`, `VaultData`, `Save`, `Load`, `DefaultPath`, and `NewAuditEvent` are defined before later tasks use them.
- CLI commands use entry IDs consistently for lookup and names for user-facing display.
