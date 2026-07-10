const fs = require('fs');
const path = require('path');

const { NOTES_DIR, NOTE_EXTENSION } = require('../config/config');

function ensureNotesDirectory() {
  if (!fs.existsSync(NOTES_DIR)) {
    fs.mkdirSync(NOTES_DIR, { recursive: true });
  }
}

function getNotePath(fileName) {
  const notePath = path.join(NOTES_DIR, fileName);
  const relativePath = path.relative(NOTES_DIR, notePath);

  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    throw new Error('Invalid note path.');
  }

  return notePath;
}

function listNoteFiles() {
  ensureNotesDirectory();
  return fs
    .readdirSync(NOTES_DIR)
    .filter((file) => file.endsWith(NOTE_EXTENSION))
    .sort((a, b) => a.localeCompare(b));
}

function noteExists(fileName) {
  ensureNotesDirectory();
  return fs.existsSync(getNotePath(fileName));
}

function writeNote(fileName, content) {
  ensureNotesDirectory();
  fs.writeFileSync(getNotePath(fileName), content, 'utf8');
}

function readNote(fileName) {
  ensureNotesDirectory();
  return fs.readFileSync(getNotePath(fileName), 'utf8');
}

function deleteNote(fileName) {
  ensureNotesDirectory();
  fs.unlinkSync(getNotePath(fileName));
}

module.exports = {
  ensureNotesDirectory,
  listNoteFiles,
  noteExists,
  writeNote,
  readNote,
  deleteNote,
};
