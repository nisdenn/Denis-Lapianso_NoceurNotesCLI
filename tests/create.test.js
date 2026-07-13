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

test('creates a markdown note from title and content', () => {
  const fileName = noteService.createNote('Learning Node', 'File system basics');

  assert.strictEqual(fileName, 'Learning Node.md');
  assert.deepStrictEqual(noteService.listNotes(), ['Learning Node.md']);
});

test('rejects empty title and empty content', () => {
  assert.throws(() => noteService.createNote('', 'content'), /EMPTY_TITLE/);
  assert.throws(() => noteService.createNote('Empty Content', ''), /EMPTY_CONTENT/);
});

test('rejects duplicate note titles', () => {
  noteService.createNote('Duplicate', 'first');

  assert.throws(() => noteService.createNote('Duplicate', 'second'), /NOTE_EXISTS/);
});
