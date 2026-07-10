# Release Process

## Checklist

- Confirm the feature branch has been reviewed.
- Run `npm run lint`.
- Run `npm test`.
- Run `npm run coverage`.
- Confirm README and CHANGELOG are updated.
- Merge into `main`.
- Create an annotated tag.
- Push `main` and tags.
- Publish the GitHub Release.

## Commands

```bash
git checkout main
git merge --no-ff feature/example -m "merge: release vX.Y.Z example"
npm run lint
npm test
npm run coverage
git tag -a vX.Y.Z -m "vX.Y.Z"
git push origin main --tags
```
