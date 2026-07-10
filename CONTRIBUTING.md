# Contributing

Thanks for taking the time to improve Noceur Notes CLI.

## Local Setup

```bash
npm install
npm test
npm start
```

## Development Guidelines

- Keep command-line interaction in `src/commands`.
- Keep business rules in `src/services`.
- Keep filesystem work in `src/storage`.
- Add or update tests when changing note behavior.
- Keep user-facing messages in `src/constants/messages.js`.

## Feature Workflow

Every feature should move through the same engineering flow:

```text
Planning
  |
  v
Requirement
  |
  v
Architecture
  |
  v
Implementation
  |
  v
Testing
  |
  v
Documentation
  |
  v
Review
  |
  v
Release
```

## Branch Naming

- Use `feature/<feature-name>` for new features.
- Use `fix/<bug-name>` for bug fixes.
- Use `docs/<topic>` for documentation-only updates.

Examples:

```text
feature/search-notes
feature/tags
fix/delete-missing-note
docs/update-readme
```

## Commit Convention

Use short conventional commit messages:

```text
feat: add note search
fix: handle empty note title
docs: update roadmap
test: add search coverage
chore: update metadata
```

## Pull Request Checklist

- Feature branch is used.
- Requirements are clear.
- Architecture still follows command, service, and storage layers.
- The app starts with `npm start`.
- Tests pass with `npm test`.
- README is updated when user-facing behavior changes.
- CHANGELOG is updated.
- PRD/SRS are updated when requirements change.
- Release tag is created after merge when the version changes.
