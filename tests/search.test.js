const assert = require('assert');
const { after, before, test } = require('node:test');

const { cleanupTempNotesDir, useTempNotesDir } = require('./helpers/testNotesDir');

let tempDir;
let noteService;

before(() => {
  tempDir = useTempNotesDir();
  noteService = require('../src/services/noteService');
  noteService.createNote('Learning Node', 'node');
  noteService.createNote('Belajar React', 'react');
  noteService.createNote('Shopping List', 'milk');
});

after(() => {
  cleanupTempNotesDir(tempDir);
});

test('searches notes by filename without case sensitivity', () => {
  assert.deepStrictEqual(noteService.searchNotes('node'), ['Learning Node.md']);
  assert.deepStrictEqual(noteService.searchNotes('NODE'), ['Learning Node.md']);
});

test('supports partial filename matching', () => {
  assert.deepStrictEqual(noteService.searchNotes('learn'), ['Learning Node.md']);
});

test('returns an empty list for empty or missing results', () => {
  assert.deepStrictEqual(noteService.searchNotes(''), []);
  assert.deepStrictEqual(noteService.searchNotes('flutter'), []);
});
