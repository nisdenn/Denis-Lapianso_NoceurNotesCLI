# Roadmap

## v1.0.0 - Initial Release

Status: Released

- Project setup.
- Clean architecture refactor.
- README and documentation.
- GitHub Actions CI.
- Smoke test.
- Release `v1.0.0`.

## v1.1.0 - Search Notes

Status: In review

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

## Future Releases

- v1.2.0 Tags.
- v1.3.0 Favorite notes.
- v1.4.0 Archive notes.
- v1.5.0 Statistics.
- v2.0.0 Markdown preview with styled CLI output.
- v2.1.0 Configuration file.
- v2.2.0 Themes.
- v3.0.0 Plugin system.
- v4.0.0 Cloud sync.
- Future: global install with `npm install -g noceur-notes-cli` and the `nnote` command.
