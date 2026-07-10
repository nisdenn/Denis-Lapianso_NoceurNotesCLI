function info(message) {
  console.log(message);
}

function success(message) {
  console.log(`Success: ${message}`);
}

function warn(message) {
  console.log(`Warning: ${message}`);
}

function error(message) {
  console.error(`Error: ${message}`);
}

module.exports = {
  info,
  success,
  warn,
  error,
};
