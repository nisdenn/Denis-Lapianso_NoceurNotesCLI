const noteService = require('../services/noteService');
const messages = require('../constants/messages');
const logger = require('../utils/logger');

function run(rl, done) {
  rl.question(messages.PROMPTS.FILENAME, (input) => {
    rl.question(messages.PROMPTS.DELETE_CONFIRM, (answer) => {
      if (answer.trim().toLowerCase() !== 'y') {
        logger.info('Delete cancelled.');
        done();
        return;
      }

      try {
        const fileName = noteService.deleteNote(input);
        logger.success(`Deleted ${fileName}`);
      } catch (error) {
        logger.error(messages.ERRORS[error.message] || error.message);
      }

      done();
    });
  });
}

module.exports = run;
