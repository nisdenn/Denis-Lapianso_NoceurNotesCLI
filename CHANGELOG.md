# Changelog

All notable changes to this project will be documented in this file.

## [1.2.0] - 2026-07-13

### Added

- Pure tag parser for Markdown notes with normalization and deduplication.
- Note service helper for extracting tags from note content.
- Unit tests for tag parsing edge cases and normalization rules.

## [1.1.1] - 2026-07-13

### Added

- ESLint and Prettier quality tooling.
- Husky and lint-staged pre-commit checks.
- Unit tests for create, search, delete, and storage behavior.
- Coverage threshold with `c8`.
- CI lint and coverage steps.
- EditorConfig for cross-editor formatting defaults.
- Dependabot configuration for npm and GitHub Actions.
- CodeQL security analysis workflow.

## [1.1.0] - 2026-07-10

### Added

- Search notes by filename.
- Case-insensitive and partial search matching.
- CLI menu option for searching notes.
- Smoke test coverage for note search.

## [1.0.0] - 2026-07-10

### Added

- Markdown note creation.
- Note listing, reading, and deletion.
- Layered CLI architecture with commands, services, and storage modules.
- Basic smoke test for the core note workflow.
- Project documentation, license, and GitHub Actions workflow.
