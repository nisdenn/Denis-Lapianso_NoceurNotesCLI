const noteService = require('../services/noteService');
const messages = require('../constants/messages');
const logger = require('../utils/logger');

function run(done) {
  const notes = noteService.listNotes();

  if (notes.length === 0) {
    logger.warn(messages.ERRORS.NO_NOTES);
    done();
    return;
  }

  notes.forEach((note, index) => {
    logger.info(`${index + 1}. ${note}`);
  });

  done();
}

module.exports = run;
