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
	kdfName     = "argon2id"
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
		KDF:        kdfName,
		Salt:       salt,
		Nonce:      nonce,
		Ciphertext: gcm.Seal(nil, nonce, plaintext, nil),
	}, nil
}

func decryptBytes(password string, file encryptedFile) ([]byte, error) {
	if err := validateEncryptedFile(file); err != nil {
		return nil, err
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
	if len(file.Ciphertext) < gcm.Overhead() {
		return nil, fmt.Errorf("malformed vault ciphertext")
	}
	plaintext, err := gcm.Open(nil, file.Nonce, file.Ciphertext, nil)
	if err != nil {
		return nil, fmt.Errorf("could not decrypt vault")
	}
	return plaintext, nil
}

func validateEncryptedFile(file encryptedFile) error {
	if file.Version != fileVersion {
		return fmt.Errorf("unsupported vault version %d", file.Version)
	}
	if file.KDF != kdfName {
		return fmt.Errorf("unsupported vault kdf %q", file.KDF)
	}
	if len(file.Salt) != saltLength {
		return fmt.Errorf("malformed vault salt")
	}
	if len(file.Nonce) != nonceLength {
		return fmt.Errorf("malformed vault nonce")
	}
	return nil
}

func randomBytes(length int) ([]byte, error) {
	out := make([]byte, length)
	if _, err := rand.Read(out); err != nil {
		return nil, err
	}
	return out, nil
}
