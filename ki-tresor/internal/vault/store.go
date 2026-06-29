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
	if err := os.WriteFile(path, raw, 0o600); err != nil {
		return err
	}
	return os.Chmod(path, 0o600)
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
