# KI-Tresor Design

## Kurzfassung

KI-Tresor ist ein lokaler, plattformuebergreifender Secret-Tresor fuer Freelancer und Einzelpersonen, die KI-Agenten oder lokale Automationen nutzen wollen, ohne Zugangsdaten in Chats, Prompts, `.env`-Dateien oder ungeschuetzte Notizen zu kopieren.

Das Produkt ist kein klassischer Passwortmanager. Der Kernnutzen ist die kontrollierte Freigabe von Zugangsdaten an KI-gestuetzte Arbeitsprozesse. Die KI soll Secrets nicht als Klartext erhalten, sondern nur berechtigte Aktionen ueber einen lokalen Broker anfragen koennen.

## Zielgruppe

Die erste Version richtet sich an Einzelpersonen und Freelancer, die regelmaessig mit Kunden- oder Projektzugangen arbeiten. Beispiele:

- Hosting- und Serverzugange
- Plesk-, WordPress-, Shop- oder CRM-Zugange
- API-Keys fuer KI-, Automations- oder SaaS-Dienste
- Projektbezogene Zugangsdaten fuer Wartung, Deployment oder Tests

Teams, Rollen, gemeinsame Tresore und zentrale Admin-Funktionen bleiben bewusst ausserhalb des ersten MVP.

## Produktversprechen

Freelancer koennen KI-Agenten sicherer arbeiten lassen, weil Zugangsdaten lokal bleiben und nur nach ausdruecklicher Freigabe fuer konkrete Aufgaben verwendet werden.

Positionierung:

> Der lokale KI-Tresor fuer Freelancer, die KI-Agenten arbeiten lassen wollen, ohne Zugangsdaten in Chats zu kopieren.

## Sicherheitsprinzipien

- Secrets werden lokal verschluesselt gespeichert.
- Secrets werden standardmaessig nicht im Chat, Terminal-Output oder Audit-Log angezeigt.
- Jede Nutzung eines Secrets braucht eine lokale Freigabe.
- Freigaben sind zeitlich begrenzt.
- Der Nutzer sieht, welcher Prozess oder welche KI welchen Zugang fuer welchen Zweck anfragt.
- Die KI darf nicht einfach "zeige mir das Passwort" ausfuehren.
- Erlaubt ist primaer: "nutze Zugang X fuer Prozess Y".
- Audit-Logs speichern Nutzung und Kontext, aber niemals geheime Werte.
- Backup und Export sind nur verschluesselt erlaubt.

## MVP-Funktionen

### Tresor

Der Nutzer kann einen lokalen Tresor anlegen, entsperren und sperren. Der Tresor speichert Eintraege mit diesen Feldern:

- Name
- Kategorie
- URL oder Host
- Benutzername
- Passwort oder API-Key
- optionale Notizen
- optionaler Projekt- oder Kundenname

### Freigabe

Wenn ein KI-Tool oder lokales Skript Zugriff anfragt, zeigt KI-Tresor eine lokale Freigabe:

```text
Codex moechte "Plesk Kunde A" verwenden.
Zweck: Deployment vorbereiten
Dauer: 10 Minuten

[Erlauben] [Ablehnen]
```

Die Freigabe kann fuer einen kurzen Zeitraum gelten, zum Beispiel 5, 10 oder 30 Minuten.

### Broker

Der Broker stellt ein Secret nur fuer den freigegebenen Prozess bereit. In der ersten Version reicht die Bereitstellung ueber:

- temporaere Umgebungsvariablen fuer einen gestarteten Prozess
- Einmal-Token fuer lokale Skripte
- kontrollierte CLI-Ausfuehrung, bei der das Secret nicht im Klartext ausgegeben wird

### Audit

Das Audit-Protokoll zeigt:

- welcher Zugang angefragt wurde
- welcher Zweck angegeben wurde
- ob die Anfrage erlaubt oder abgelehnt wurde
- wann die Nutzung stattgefunden hat
- welcher lokale Prozess oder welches Tool beteiligt war

Das Audit-Protokoll zeigt keine Passwoerter, API-Keys oder geheimen Token.

## Erste Bedienung

Beispielhafte Befehle fuer die erste CLI-Version:

```text
ki-tresor init
ki-tresor add
ki-tresor list
ki-tresor request "Plesk Kunde A" --purpose "Deployment vorbereiten"
ki-tresor run "Plesk Kunde A" -- ./deploy-script
ki-tresor audit
ki-tresor lock
```

Die spaetere Desktop-App kann dieselben Kernfunktionen ueber eine einfache Oberflaeche anbieten.

## Architektur

### Lokaler Kern

Der lokale Kern ist fuer Verschluesselung, Entsperren, Sperren, Lesen und Schreiben der Tresor-Daten verantwortlich. Er soll plattformuebergreifend sein.

Empfohlene technische Richtung:

- Rust oder Go fuer den sicheren lokalen Kern
- verschluesselte SQLite-Datenbank oder verschluesselte Datei
- optionaler Zugriff auf System-Keychains, aber kein harter Zwang
- CLI als erste Benutzeroberflaeche
- spaeter Tauri fuer eine Desktop-App

### Approval-Dienst

Ein lokaler Approval-Dienst nimmt Zugriffsanfragen entgegen und fragt den Nutzer. In der ersten Version kann die Freigabe im Terminal erfolgen. Spaeter kann daraus ein kleines Desktop-Popup werden.

### KI-Integration

Die erste Version braucht keinen vollstaendigen KI-Connector. Sie muss nur lokale Tools und Skripte kontrolliert starten koennen. Ein spaeterer MCP-Connector kann darauf aufsetzen und KI-Agenten eine sichere Schnittstelle anbieten:

- verfuegbare Zugangsnamen anzeigen
- Zugriff fuer einen Zweck beantragen
- erlaubte Nutzung ausfuehren
- keine Klartext-Secrets an den Chat zurueckgeben

## Ausserhalb des MVP

- Teamverwaltung
- zentrale Cloud-Synchronisierung
- geteilte Tresore
- Rollen und Berechtigungen
- Browser-Autofill
- automatische Website-Logins
- Passwortrotation
- Enterprise-Compliance

Diese Funktionen koennen spaeter sinnvoll werden, wuerden den Start aber unnoetig verlangsamen und die Sicherheitsoberflaeche vergroessern.

## Erfolgskriterien

Der MVP ist erfolgreich, wenn ein Freelancer:

1. Einen lokalen Tresor anlegen kann.
2. Mehrere Projektzugange sicher speichern kann.
3. Ein lokales Skript oder KI-gestuetztes Tool mit einem Zugang starten kann.
4. Vor der Nutzung eine klare Freigabe sieht.
5. Nachher nachvollziehen kann, welcher Zugang wofuer verwendet wurde.
6. Niemals ein Passwort in den Chat kopieren muss.

## Risiken

### Secret-Leakage

Das groesste Risiko ist, dass Secrets versehentlich in Logs, Fehlermeldungen oder Chat-Ausgaben erscheinen. Deshalb muessen alle Ausgabepfade bewusst gefiltert und getestet werden.

### Falsche Produktkategorie

Wenn das Produkt wie ein normaler Passwortmanager wirkt, verliert es seinen besonderen Nutzen. Die Kommunikation muss klar auf KI-Agenten, lokale Freigaben und sichere Nutzung statt Passwortanzeige fokussieren.

### Zu grosser Startumfang

Browser-Autofill, Teamfunktionen und Cloud-Sync sind verlockend, aber fuer die erste Version zu schwer. Der MVP bleibt lokal, klein und kontrollierbar.

## Naechster Schritt

Nach Freigabe dieser Spezifikation sollte ein technischer Umsetzungsplan entstehen. Der Plan sollte zuerst einen CLI-Prototypen bauen und danach pruefen, ob eine kleine Desktop-Oberflaeche oder ein MCP-Connector der sinnvollere zweite Schritt ist.
