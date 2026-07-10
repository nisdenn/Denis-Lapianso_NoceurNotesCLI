const assert = require('assert');

const noteService = require('../src/services/noteService');

const title = `Smoke Test ${Date.now()}`;
const content = 'This note was created by the smoke test.';
const fileName = `${title}.md`;

try {
  const createdFile = noteService.createNote(title, content);
  assert.strictEqual(createdFile, fileName);

  const notes = noteService.listNotes();
  assert.ok(notes.includes(fileName));

  const note = noteService.readNote(title);
  assert.strictEqual(note.fileName, fileName);
  assert.ok(note.content.includes(content));

  const deletedFile = noteService.deleteNote(title);
  assert.strictEqual(deletedFile, fileName);

  assert.throws(() => noteService.readNote(title), /NOTE_NOT_FOUND/);
  console.log('Smoke test passed.');
} catch (error) {
  if (noteService.listNotes().includes(fileName)) {
    noteService.deleteNote(title);
  }

  throw error;
}
