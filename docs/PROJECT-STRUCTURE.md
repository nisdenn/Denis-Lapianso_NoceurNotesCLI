# Project Structure

Noceur Notes CLI uses a layered structure so each part has one clear responsibility.

```text
src/
  app.js              CLI entry point and menu loop
  commands/           User actions from the terminal
  config/             Shared configuration
  constants/          User-facing messages
  services/           Business logic
  storage/            Filesystem access
  utils/              Formatting and logging helpers
```

## Layers

### Commands

Commands read user input and print user-facing output.

### Services

Services contain note behavior such as create, list, read, and delete.

### Storage

Storage reads and writes Markdown files in the `notes/` directory.
