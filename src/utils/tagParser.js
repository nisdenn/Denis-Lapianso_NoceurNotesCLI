const HEADING_LINE_PATTERN = /^\s{0,3}#{1,6}\s/;
const URL_PATTERN = /https?:\/\/\S+|www\.\S+/gi;
const TAG_PATTERN = /(?<![A-Za-z0-9_\/-])#([A-Za-z0-9][A-Za-z0-9_-]*)(?=$|[^A-Za-z0-9_-])/g;

function parseTags(markdownContent) {
  if (typeof markdownContent !== 'string' || !markdownContent.trim()) {
    return [];
  }

  const tags = [];
  const seen = new Set();
  const lines = markdownContent.split(/\r?\n/);

  for (const line of lines) {
    if (HEADING_LINE_PATTERN.test(line)) {
      continue;
    }

    const textWithoutUrls = line.replace(URL_PATTERN, ' ');

    for (const match of textWithoutUrls.matchAll(TAG_PATTERN)) {
      const tag = match[1].toLowerCase();

      if (!seen.has(tag)) {
        seen.add(tag);
        tags.push(tag);
      }
    }
  }

  return tags;
}

module.exports = {
  parseTags,
};
