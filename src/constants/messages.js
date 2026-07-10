module.exports = {
  APP_TITLE: 'Noceur Notes CLI',
  MENU: [
    '1. Create note',
    '2. List notes',
    '3. Read note',
    '4. Delete note',
    '5. Search notes',
    '6. Exit',
  ],
  PROMPTS: {
    CHOICE: 'Choose an option: ',
    TITLE: 'Title: ',
    CONTENT: 'Content: ',
    FILENAME: 'Filename or title: ',
    SEARCH: 'Search query: ',
    DELETE_CONFIRM: 'Delete this note? (y/N): ',
  },
  ERRORS: {
    EMPTY_TITLE: 'Title cannot be empty.',
    EMPTY_CONTENT: 'Content cannot be empty.',
    NOTE_EXISTS: 'A note with that title already exists.',
    NOTE_NOT_FOUND: 'Note not found.',
    NO_NOTES: 'No notes yet.',
    NO_SEARCH_RESULTS: 'No notes found.',
    INVALID_CHOICE: 'Invalid choice. Please choose 1-6.',
  },
};
