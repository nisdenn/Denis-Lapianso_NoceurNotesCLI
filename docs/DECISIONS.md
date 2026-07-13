# Architecture Decisions

## ADR-001: Store Notes as Markdown Files

Status: Accepted

Noceur Notes CLI stores notes as local `.md` files to keep notes portable, readable, and easy to back up.

## ADR-002: Keep Command, Service, and Storage Layers Separate

Status: Accepted

Commands handle user interaction, services handle business rules, and storage handles filesystem access. This keeps features easier to test and extend.

## ADR-003: Use Node.js Built-In Test Runner

Status: Accepted

The project uses `node:test` and `assert` to keep the test stack small while still supporting structured unit tests.

## ADR-004: Use Temporary Notes Directory During Tests

Status: Accepted

Tests set `NOCEUR_NOTES_DIR` so automated test runs never modify real notes in the project `notes/` folder.
