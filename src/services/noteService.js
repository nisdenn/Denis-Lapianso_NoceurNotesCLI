const { NOTE_EXTENSION } = require('../config/config');
const storage = require('../storage/fileStorage');
const { formatNote, normalizeTitle, toFileName } = require('../utils/formatter');
const { parseTags } = require('../utils/tagParser');

function createNote(titleInput, contentInput) {
  const title = normalizeTitle(titleInput);
  const content = contentInput.trim();
  const fileName = toFileName(title, NOTE_EXTENSION);

  if (!title || !fileName) {
    throw new Error('EMPTY_TITLE');
  }

  if (!content) {
    throw new Error('EMPTY_CONTENT');
  }

  if (storage.noteExists(fileName)) {
    throw new Error('NOTE_EXISTS');
  }

  storage.writeNote(fileName, formatNote(title, content));
  return fileName;
}

function listNotes() {
  return storage.listNoteFiles();
}

function searchNotes(queryInput) {
  const query = queryInput.trim().toLowerCase();

  if (!query) {
    return [];
  }

  return storage.listNoteFiles().filter((fileName) => fileName.toLowerCase().includes(query));
}

function readNote(titleOrFileName) {
  const fileName = toFileName(titleOrFileName, NOTE_EXTENSION);

  if (!fileName || !storage.noteExists(fileName)) {
    throw new Error('NOTE_NOT_FOUND');
  }

  return {
    fileName,
    content: storage.readNote(fileName),
  };
}

function getNoteTags(titleOrFileName) {
  return parseTags(readNote(titleOrFileName).content);
}

function deleteNote(titleOrFileName) {
  const fileName = toFileName(titleOrFileName, NOTE_EXTENSION);

  if (!fileName || !storage.noteExists(fileName)) {
    throw new Error('NOTE_NOT_FOUND');
  }

  storage.deleteNote(fileName);
  return fileName;
}

module.exports = {
  createNote,
  listNotes,
  searchNotes,
  readNote,
  getNoteTags,
  deleteNote,
};
