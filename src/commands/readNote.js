const noteService = require('../services/noteService');
const messages = require('../constants/messages');
const logger = require('../utils/logger');
const { printHeader } = require('../utils/formatter');

function run(rl, done) {
  rl.question(messages.PROMPTS.FILENAME, (input) => {
    try {
      const note = noteService.readNote(input);
      printHeader(note.fileName);
      logger.info(note.content);
    } catch (error) {
      logger.error(messages.ERRORS[error.message] || error.message);
    }

    done();
  });
}

module.exports = run;
