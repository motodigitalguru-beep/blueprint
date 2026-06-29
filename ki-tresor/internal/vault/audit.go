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
