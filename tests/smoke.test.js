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

test('runs the core note workflow from create to delete', () => {
  const title = `Smoke Test ${Date.now()}`;
  const content = 'This note was created by the smoke test.';
  const fileName = `${title}.md`;
  const createdFile = noteService.createNote(title, content);
  assert.strictEqual(createdFile, fileName);

  const notes = noteService.listNotes();
  assert.ok(notes.includes(fileName));

  assert.ok(noteService.searchNotes('smoke').includes(fileName));
  assert.ok(noteService.searchNotes('SMOKE').includes(fileName));
  assert.ok(noteService.searchNotes('Test').includes(fileName));
  assert.deepStrictEqual(noteService.searchNotes(''), []);

  const note = noteService.readNote(title);
  assert.strictEqual(note.fileName, fileName);
  assert.ok(note.content.includes(content));

  const deletedFile = noteService.deleteNote(title);
  assert.strictEqual(deletedFile, fileName);

  assert.throws(() => noteService.readNote(title), /NOTE_NOT_FOUND/);
});
