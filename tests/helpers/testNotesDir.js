const fs = require('fs');
const os = require('os');
const path = require('path');

function useTempNotesDir() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'noceur-notes-'));
  process.env.NOCEUR_NOTES_DIR = tempDir;
  return tempDir;
}

function cleanupTempNotesDir(tempDir) {
  fs.rmSync(tempDir, { recursive: true, force: true });
  delete process.env.NOCEUR_NOTES_DIR;
}

module.exports = {
  useTempNotesDir,
  cleanupTempNotesDir,
};
