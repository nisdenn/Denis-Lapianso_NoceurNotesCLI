const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..', '..');
const NOTES_DIR = process.env.NOCEUR_NOTES_DIR || path.join(ROOT_DIR, 'notes');

module.exports = {
  ROOT_DIR,
  NOTES_DIR,
  NOTE_EXTENSION: '.md',
};
