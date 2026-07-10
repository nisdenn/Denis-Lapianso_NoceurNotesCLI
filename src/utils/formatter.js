function printHeader(title) {
  console.log(`\n=== ${title} ===`);
}

function formatNote(title, content) {
  return `# ${title}\n\n${content.trim()}\n`;
}

function normalizeTitle(input) {
  return input.trim().replace(/\s+/g, ' ');
}

function toFileName(title, extension) {
  const baseName = normalizeTitle(title)
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, '')
    .replace(/\.+$/g, '')
    .trim();

  if (!baseName) {
    return '';
  }

  return baseName.toLowerCase().endsWith(extension)
    ? baseName
    : `${baseName}${extension}`;
}

module.exports = {
  printHeader,
  formatNote,
  normalizeTitle,
  toFileName,
};
