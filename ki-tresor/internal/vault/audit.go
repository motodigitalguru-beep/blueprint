package vault

import (
	"strings"
	"time"
	"unicode"
)

const maxAuditTextRunes = 240

func CleanAuditText(value string) string {
	value = strings.Map(func(r rune) rune {
		if unicode.IsControl(r) {
			return ' '
		}
		return r
	}, value)
	value = strings.Join(strings.Fields(value), " ")
	runes := []rune(value)
	if len(runes) > maxAuditTextRunes {
		return string(runes[:maxAuditTextRunes])
	}
	return value
}

func NewAuditEvent(action string, entry Entry, purpose string, allowed bool, tool string) AuditEvent {
	return AuditEvent{
		Time:      time.Now().UTC(),
		Action:    CleanAuditText(action),
		EntryID:   CleanAuditText(entry.ID),
		EntryName: CleanAuditText(entry.Name),
		Purpose:   CleanAuditText(purpose),
		Allowed:   allowed,
		Tool:      CleanAuditText(tool),
	}
}
