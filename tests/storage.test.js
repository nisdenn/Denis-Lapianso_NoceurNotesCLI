const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { after, before, test } = require('node:test');

const { cleanupTempNotesDir, useTempNotesDir } = require('./helpers/testNotesDir');

let tempDir;
let storage;

before(() => {
  tempDir = useTempNotesDir();
  storage = require('../src/storage/fileStorage');
});

after(() => {
  cleanupTempNotesDir(tempDir);
});

test('writes, reads, lists, and deletes note files', () => {
  storage.writeNote('Storage Note.md', '# Storage Note');

  assert.deepStrictEqual(storage.listNoteFiles(), ['Storage Note.md']);
  assert.strictEqual(storage.noteExists('Storage Note.md'), true);
  assert.strictEqual(storage.readNote('Storage Note.md'), '# Storage Note');

  storage.deleteNote('Storage Note.md');

  assert.strictEqual(storage.noteExists('Storage Note.md'), false);
});

test('ignores non-markdown files when listing notes', () => {
  fs.writeFileSync(path.join(tempDir, 'raw.txt'), 'plain text', 'utf8');

  assert.deepStrictEqual(storage.listNoteFiles(), []);
});

test('rejects paths outside the notes directory', () => {
  assert.throws(() => storage.writeNote('../escape.md', 'nope'), /Invalid note path/);
});
