const readline = require('readline');

const commands = require('./commands');
const messages = require('./constants/messages');
const { ensureNotesDirectory } = require('./storage/fileStorage');
const { printHeader } = require('./utils/formatter');
const logger = require('./utils/logger');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showMenu() {
  printHeader(messages.APP_TITLE);
  messages.MENU.forEach((item) => logger.info(item));
}

function closeApp() {
  logger.info('Goodbye.');
  rl.close();
}

function handleChoice(choice) {
  const done = () => start();

  switch (choice.trim()) {
    case '1':
      commands.createNote(rl, done);
      break;
    case '2':
      commands.listNotes(done);
      break;
    case '3':
      commands.readNote(rl, done);
      break;
    case '4':
      commands.deleteNote(rl, done);
      break;
    case '5':
      commands.searchNote(rl, done);
      break;
    case '6':
      closeApp();
      break;
    default:
      logger.warn(messages.ERRORS.INVALID_CHOICE);
      done();
  }
}

function start() {
  showMenu();
  rl.question(messages.PROMPTS.CHOICE, handleChoice);
}

ensureNotesDirectory();
start();
