# Noceur Notes CLI

![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?logo=node.js&logoColor=white)
![CI](https://github.com/nisdenn/NoceurNotesCLI/actions/workflows/ci.yml/badge.svg)
![CodeQL](https://github.com/nisdenn/NoceurNotesCLI/actions/workflows/codeql.yml/badge.svg)
![Coverage](https://img.shields.io/badge/Coverage-80%25%2B-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![Status](https://img.shields.io/badge/Status-v1.1.0-success)
![Platform](https://img.shields.io/badge/Platform-Terminal-lightgrey)

Modern Markdown notes manager for the terminal.

Noceur Notes CLI helps you create, search, list, read, and delete local Markdown notes with a clean Node.js architecture that is easy to extend.

```text
 _   _                         _   _       _
| \ | | ___   ___ ___ _   _ _ __ | \ | | ___ | |_ ___  ___
|  \| |/ _ \ / __/ _ \ | | | '__||  \| |/ _ \| __/ _ \/ __|
| |\  | (_) | (_|  __/ |_| | |   | |\  | (_) | ||  __/\__ \
|_| \_|\___/ \___\___|\__,_|_|   |_| \_|\___/ \__\___||___/
```

## Demo

```bash
npm start
```

```text
=== Noceur Notes CLI ===
1. Create note
2. List notes
3. Read note
4. Delete note
5. Search notes
6. Exit
Choose an option:
```

## Features

- Create Markdown notes with a title and body.
- List existing `.md` notes from the `notes/` folder.
- Search notes by filename with case-insensitive partial matching.
- Read a note by title or filename.
- Delete notes with confirmation.
- Guard note paths against path traversal.
- Keep CLI, business logic, and filesystem storage separated.

## Installation

```bash
git clone https://github.com/nisdenn/NoceurNotesCLI.git
cd NoceurNotesCLI
npm install
```

## Usage

```bash
npm start
```

Run the smoke test:

```bash
npm test
```

Run quality checks:

```bash
npm run lint
npm run format:check
npm run coverage
```

Notes are saved as Markdown files in:

```text
notes/
```

## Architecture

```text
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

## Project Structure

```text
NoceurNotesCLI/
  .github/workflows/
  docs/
  notes/
  src/
    commands/
    config/
    constants/
    services/
    storage/
    utils/
  tests/
```

## Roadmap

- [x] v1.0.0 Basic Markdown note CRUD
- [x] v1.1.0 Search notes
- [ ] v1.2.0 Tags
- [ ] v1.3.0 Favorite notes
- [ ] v1.4.0 Archive notes
- [ ] v1.5.0 Statistics
- [ ] v2.0.0 Markdown preview with styled CLI output
- [ ] Future Global install with `nnote`

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Product Requirements](docs/PRD.md)
- [Software Requirements](docs/SRS.md)
- [Business Requirements](docs/BRD.md)
- [Project Structure](docs/PROJECT-STRUCTURE.md)
- [Tech Stack](docs/TECH-STACK.md)
- [Architecture Decisions](docs/DECISIONS.md)
- [AI Assistant Notes](docs/AI-ASSISTANT.md)
- [Engineering Workflow](docs/ENGINEERING-WORKFLOW.md)
- [Skills](docs/SKILLS.md)

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

This project follows a lightweight open-source workflow with issues, milestones, pull requests, reviews, and tagged releases.

## License

This project is licensed under the [MIT License](LICENSE).
