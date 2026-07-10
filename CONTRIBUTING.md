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

## Pull Request Checklist

- The app starts with `npm start`.
- Tests pass with `npm test`.
- Documentation is updated when behavior changes.
