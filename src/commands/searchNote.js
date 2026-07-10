const noteService = require('../services/noteService');
const messages = require('../constants/messages');
const logger = require('../utils/logger');

function run(rl, done) {
  rl.question(messages.PROMPTS.SEARCH, (query) => {
    const notes = noteService.searchNotes(query);

    if (notes.length === 0) {
      logger.warn(messages.ERRORS.NO_SEARCH_RESULTS);
      done();
      return;
    }

    logger.info('Found:');
    notes.forEach((note) => logger.info(`- ${note}`));
    done();
  });
}

module.exports = run;
