# Software Requirements Specification

## Functional Requirements

- The app shall create Markdown notes from a title and content.
- The app shall search notes by filename.
- The app shall match search results without case sensitivity.
- The app shall support partial search queries.
- The app shall list saved Markdown notes.
- The app shall read a note by title or filename.
- The app shall delete a note only after user confirmation.
- The app shall store notes in the local `notes/` directory.

## Non-Functional Requirements

- The app should run without external runtime dependencies.
- The app should prevent path traversal outside the notes directory.
- The app should keep CLI, service, and storage logic separated.
- The app should be testable with `npm test`.

## Constraints

- Notes are stored as `.md` files.
- The CLI runs in Node.js 18 or newer.
