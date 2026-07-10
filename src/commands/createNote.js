const noteService = require('../services/noteService');
const messages = require('../constants/messages');
const logger = require('../utils/logger');

function run(rl, done) {
  rl.question(messages.PROMPTS.TITLE, (title) => {
    rl.question(messages.PROMPTS.CONTENT, (content) => {
      try {
        const fileName = noteService.createNote(title, content);
        logger.success(`Note saved as ${fileName}`);
      } catch (error) {
        logger.error(messages.ERRORS[error.message] || error.message);
      }

      done();
    });
  });
}

module.exports = run;
