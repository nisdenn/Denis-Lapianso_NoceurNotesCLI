const assert = require('assert');
const { after, before, test } = require('node:test');

const { cleanupTempNotesDir, useTempNotesDir } = require('./helpers/testNotesDir');

let tempDir;
let noteService;

before(() => {
  tempDir = useTempNotesDir();
  noteService = require('../src/services/noteService');
});

after(() => {
  cleanupTempNotesDir(tempDir);
});

test('deletes an existing note', () => {
  noteService.createNote('Temporary Note', 'remove me');

  assert.strictEqual(noteService.deleteNote('Temporary Note'), 'Temporary Note.md');
  assert.deepStrictEqual(noteService.listNotes(), []);
});

test('throws when deleting a missing note', () => {
  assert.throws(() => noteService.deleteNote('Missing'), /NOTE_NOT_FOUND/);
});
