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
