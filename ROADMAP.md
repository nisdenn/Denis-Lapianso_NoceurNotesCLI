# Roadmap

## Sprint 1 - v1.0.0

Status: Done

- Project setup.
- Clean architecture refactor.
- README and documentation.
- GitHub Actions CI.
- Smoke test.
- Release `v1.0.0`.

## Sprint 2 - v1.1.0

Status: Current

Target: Search Notes

### User Story

As a user, I want to search notes by title so I do not need to open Markdown files one by one.

### Acceptance Criteria

- Search is case-insensitive.
- Search allows partial filename matching.
- Empty search input does not crash the CLI.
- Missing results display `No notes found.`

### Architecture

```text
src/commands/searchNote.js
  |
  v
src/services/noteService.js
  |
  v
src/storage/fileStorage.js
```

## Future Sprints

- v1.2.0 Tags.
- v1.3.0 Favorite notes.
- v1.4.0 Archive notes.
- v1.5.0 Statistics.
- v2.0.0 Markdown preview with styled CLI output.
- Future: global install with `npm install -g noceur-notes-cli` and the `nnote` command.
