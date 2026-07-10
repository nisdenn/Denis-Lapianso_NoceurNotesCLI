# Engineering Workflow

Noceur Notes CLI uses a repeatable workflow for each feature so the repository history shows both the product and the process.

## Feature Lifecycle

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
  |
  v
Next Release
```

## Definition of Done

- Create a feature branch with `feature/<name>`.
- Write or update requirements.
- Keep the command, service, and storage layers separate.
- Implement the feature.
- Run `npm test`.
- Update README and CHANGELOG.
- Update PRD/SRS when requirements change.
- Open a pull request.
- Review before merging to `main`.
- Tag the release with `vX.Y.Z` when the version changes.

## Open Source Flow

```text
Issue
  |
  v
Milestone
  |
  v
Pull Request
  |
  v
Review
  |
  v
Merge
  |
  v
Release
```

## Versioning

- Patch versions fix bugs or documentation issues.
- Minor versions add features.
- Major versions introduce breaking changes or major product shifts.

## Release Example

```bash
git checkout main
git merge feature/search-notes
git tag v1.1.0
git push origin main --tags
```
