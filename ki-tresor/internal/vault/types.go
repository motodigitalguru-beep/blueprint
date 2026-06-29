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
	Entries []Entry      `json:"entries"`
	Audit   []AuditEvent `json:"audit"`
}

type encryptedFile struct {
	Version    int    `json:"version"`
	KDF        string `json:"kdf"`
	Salt       []byte `json:"salt"`
	Nonce      []byte `json:"nonce"`
	Ciphertext []byte `json:"ciphertext"`
}
