# Architecture

Noceur Notes CLI uses a layered architecture to keep user interaction, business logic, and filesystem access separate.

```text
Terminal
  |
  v
src/app.js
  |
  v
src/commands/
  |
  v
src/services/
  |
  v
src/storage/
  |
  v
notes/*.md
```

## Layers

### App

`src/app.js` owns the menu loop and routes user choices to commands.

### Commands

Commands collect CLI input and print CLI output. They do not read or write files directly.

### Services

Services contain note behavior such as create, search, read, and delete.

### Storage

Storage owns filesystem operations and path validation.

## Testing Strategy

Tests use a temporary notes directory through `NOCEUR_NOTES_DIR`, so local user notes are not touched during test runs.
