const assert = require('assert');
const { test } = require('node:test');

const { parseTags } = require('../src/utils/tagParser');

test('parses a valid single tag', () => {
  assert.deepStrictEqual(parseTags('This note uses #Node.'), ['node']);
});

test('parses multiple tags and preserves order', () => {
  assert.deepStrictEqual(parseTags('Tags: #node #backend-api #web_dev #node18'), [
    'node',
    'backend-api',
    'web_dev',
    'node18',
  ]);
});

test('deduplicates tags and normalizes case', () => {
  assert.deepStrictEqual(parseTags('#Node\n\n#backend\n\n#NODE\n\n#Backend'), ['node', 'backend']);
});

test('returns an empty array for empty content and plain text without tags', () => {
  assert.deepStrictEqual(parseTags(''), []);
  assert.deepStrictEqual(parseTags('No tags here.'), []);
});

test('ignores markdown heading lines', () => {
  assert.deepStrictEqual(
    parseTags('# Heading\n## Subheading\n### Another heading\nParagraph with #tag'),
    ['tag'],
  );
});

test('ignores URL fragments and C# style text', () => {
  assert.deepStrictEqual(parseTags('Visit https://github.com/test#readme and C# with #valid-tag'), [
    'valid-tag',
  ]);
});

test('extracts multiple tags from one sentence', () => {
  assert.deepStrictEqual(parseTags('Work on #api, #backend, and #web_dev today.'), [
    'api',
    'backend',
    'web_dev',
  ]);
});
