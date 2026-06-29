package main

import (
	"bufio"
	"flag"
	"fmt"
	"os"
	"os/exec"
	"strings"

	"golang.org/x/term"

	"ki-tresor/internal/vault"
)

var stdinScanner = newStdinScanner()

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
	password, err := readSecret("Master password: ")
	if err != nil {
		return err
	}
	confirm, err := readSecret("Repeat master password: ")
	if err != nil {
		return err
	}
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
	password, err := readSecret("Master password: ")
	if err != nil {
		return err
	}
	data, err := vault.Load(path, password)
	if err != nil {
		return err
	}
	id, err := readLine("ID: ")
	if err != nil {
		return err
	}
	name, err := readLine("Name: ")
	if err != nil {
		return err
	}
	category, err := readLine("Category: ")
	if err != nil {
		return err
	}
	url, err := readLine("URL or host: ")
	if err != nil {
		return err
	}
	username, err := readLine("Username: ")
	if err != nil {
		return err
	}
	secret, err := readSecret("Password or API key: ")
	if err != nil {
		return err
	}
	notes, err := readLine("Notes: ")
	if err != nil {
		return err
	}
	projectName, err := readLine("Project or customer: ")
	if err != nil {
		return err
	}
	entry := vault.Entry{
		ID:          slug(id),
		Name:        name,
		Category:    category,
		URL:         url,
		Username:    username,
		Secret:      secret,
		Notes:       notes,
		ProjectName: projectName,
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
	password, err := readSecret("Master password: ")
	if err != nil {
		return err
	}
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
	tool := fs.String("tool", "manual", "requesting tool")
	if err := fs.Parse(normalizeInterspersedFlags(args)); err != nil {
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
	password, err := readSecret("Master password: ")
	if err != nil {
		return err
	}
	data, err := vault.Load(path, password)
	if err != nil {
		return err
	}
	entry := findEntry(data, entryID)
	if entry == nil {
		return fmt.Errorf("entry %q not found", entryID)
	}
	fmt.Printf("%s wants to use %q.\nPurpose: %s\nAllow? [y/N]: ",
		vault.CleanAuditText(*tool),
		vault.CleanAuditText(entry.Name),
		vault.CleanAuditText(*purpose),
	)
	answer, err := readLine("")
	if err != nil {
		return err
	}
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

func cmdRun(args []string) error {
	requestArgs, commandArgs, hasCommand := splitCommandArgs(args)
	if !hasCommand || len(commandArgs) == 0 {
		return fmt.Errorf("usage: ki-tresor run <entry-id> --purpose <text> [--tool <tool>] -- <command>")
	}

	fs := flag.NewFlagSet("run", flag.ContinueOnError)
	purpose := fs.String("purpose", "", "purpose for access")
	tool := fs.String("tool", "manual", "requesting tool")
	if err := fs.Parse(normalizeInterspersedFlags(requestArgs)); err != nil {
		return err
	}
	if fs.NArg() != 1 || strings.TrimSpace(*purpose) == "" {
		return fmt.Errorf("usage: ki-tresor run <entry-id> --purpose <text> [--tool <tool>] -- <command>")
	}
	entryID := fs.Arg(0)

	path, err := vault.DefaultPath()
	if err != nil {
		return err
	}
	password, err := readSecret("Master password: ")
	if err != nil {
		return err
	}
	data, err := vault.Load(path, password)
	if err != nil {
		return err
	}
	entry := findEntry(data, entryID)
	if entry == nil {
		return fmt.Errorf("entry %q not found", entryID)
	}

	fmt.Printf("%s wants to run a command with %q.\nPurpose: %s\nCommand: %s\nAllow? [y/N]: ",
		vault.CleanAuditText(*tool),
		vault.CleanAuditText(entry.Name),
		vault.CleanAuditText(*purpose),
		vault.CleanAuditText(displayCommand(commandArgs)),
	)
	answer, err := readLine("")
	if err != nil {
		return err
	}
	allowed := strings.EqualFold(answer, "y") || strings.EqualFold(answer, "yes")
	data.Audit = append(data.Audit, vault.NewAuditEvent("run", *entry, *purpose, allowed, *tool))
	if err := vault.Save(path, password, data); err != nil {
		return err
	}
	if !allowed {
		return fmt.Errorf("access denied")
	}

	cmd := exec.Command(commandArgs[0], commandArgs[1:]...)
	cmd.Stdin = os.Stdin
	cmd.Stdout = os.Stdout
	cmd.Stderr = os.Stderr
	cmd.Env = append(os.Environ(),
		"KI_TRESOR_ENTRY_ID="+entry.ID,
		"KI_TRESOR_ENTRY_NAME="+entry.Name,
		"KI_TRESOR_USERNAME="+entry.Username,
		"KI_TRESOR_SECRET="+entry.Secret,
		"KI_TRESOR_URL="+entry.URL,
	)
	return cmd.Run()
}

func cmdAudit() error {
	path, err := vault.DefaultPath()
	if err != nil {
		return err
	}
	password, err := readSecret("Master password: ")
	if err != nil {
		return err
	}
	data, err := vault.Load(path, password)
	if err != nil {
		return err
	}
	for _, event := range data.Audit {
		fmt.Printf("%s\t%s\t%s\t%s\tallowed=%t\tpurpose=%s\ttool=%s\n",
			event.Time.Format("2006-01-02T15:04:05Z"),
			vault.CleanAuditText(event.Action),
			vault.CleanAuditText(event.EntryID),
			vault.CleanAuditText(event.EntryName),
			event.Allowed,
			vault.CleanAuditText(event.Purpose),
			vault.CleanAuditText(event.Tool),
		)
	}
	return nil
}

func newStdinScanner() *bufio.Scanner {
	scanner := bufio.NewScanner(os.Stdin)
	scanner.Buffer(make([]byte, 1024), 1024*1024)
	return scanner
}

func readLine(label string) (string, error) {
	value, err := readRawLine(label)
	if err != nil {
		return "", err
	}
	return strings.TrimSpace(value), nil
}

func readRawLine(label string) (string, error) {
	fmt.Print(label)
	if !stdinScanner.Scan() {
		if err := stdinScanner.Err(); err != nil {
			return "", fmt.Errorf("read %s: %w", inputName(label), err)
		}
		return "", fmt.Errorf("read %s: input ended", inputName(label))
	}
	return stdinScanner.Text(), nil
}

func readSecret(label string) (string, error) {
	fd := int(os.Stdin.Fd())
	if !term.IsTerminal(fd) {
		return readRawLine(label)
	}
	fmt.Print(label)
	password, err := term.ReadPassword(fd)
	fmt.Println()
	if err != nil {
		return "", fmt.Errorf("read %s: %w", inputName(label), err)
	}
	return string(password), nil
}

func inputName(label string) string {
	return strings.TrimSuffix(strings.TrimSpace(label), ":")
}

func normalizeInterspersedFlags(args []string) []string {
	var flags []string
	var positionals []string
	for i := 0; i < len(args); i++ {
		arg := args[i]
		if strings.HasPrefix(arg, "-") {
			flags = append(flags, arg)
			if i+1 < len(args) && !strings.HasPrefix(args[i+1], "-") {
				flags = append(flags, args[i+1])
				i++
			}
			continue
		}
		positionals = append(positionals, arg)
	}
	return append(flags, positionals...)
}

func splitCommandArgs(args []string) ([]string, []string, bool) {
	for i, arg := range args {
		if arg == "--" {
			return args[:i], args[i+1:], true
		}
	}
	return args, nil, false
}

func displayCommand(args []string) string {
	parts := make([]string, 0, len(args))
	for _, arg := range args {
		if arg == "" || strings.ContainsAny(arg, " \t\r\n") {
			parts = append(parts, fmt.Sprintf("%q", arg))
			continue
		}
		parts = append(parts, arg)
	}
	return strings.Join(parts, " ")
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
