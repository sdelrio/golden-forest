import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { extractRecords } from './algolia-index.mjs';

const FIXTURES = path.join(fileURLToPath(import.meta.url), '../__fixtures__/algolia-index');
const read = (name) => readFile(path.join(FIXTURES, name), 'utf8');

test('emits one record per h1, heading and paragraph', async () => {
  const records = await read('page.html').then(extractRecords);

  assert.deepEqual(
    records.map((record) => record.type),
    [
      'lvl1',
      'content',
      'lvl2',
      'content',
      'content',
      'lvl3',
      'content',
      'lvl2',
      'lvl3',
      'content',
      'lvl3',
    ],
  );
  assert.deepEqual(
    records.map((record) => record.weight.position),
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  );
  assert.deepEqual(
    records.map((record) => record.weight.level),
    [90, 60, 80, 60, 60, 70, 60, 80, 70, 60, 70],
  );
});

test('nests hierarchy and anchors like the live index', async () => {
  const records = await read('page.html').then(extractRecords);
  const [lvl1, intro, firstSection, firstParagraph, , nestedHeading, nestedParagraph, secondSection] =
    records;

  assert.deepEqual(lvl1.hierarchy, {
    lvl0: 'Documents',
    lvl1: 'Example Page',
    lvl2: null,
    lvl3: null,
    lvl4: null,
    lvl5: null,
    lvl6: null,
  });
  assert.deepEqual(lvl1.hierarchy_radio, {
    lvl0: null,
    lvl1: 'Example Page',
    lvl2: null,
    lvl3: null,
  });
  assert.deepEqual(lvl1.hierarchy_camel, [lvl1.hierarchy]);
  assert.equal(lvl1.anchor, null);
  assert.equal(lvl1.url, 'https://www.lorien.cloud/docs/Example/page/');

  assert.equal(intro.anchor, null);
  assert.equal(intro.content, 'Intro paragraph.');
  assert.equal(intro.content_camel, 'Intro paragraph.');
  assert.equal(intro.url_without_variables, 'https://www.lorien.cloud/docs/Example/page/');

  assert.equal(firstSection.anchor, 'first-section');
  assert.equal(firstSection.hierarchy.lvl2, 'First Section');
  assert.equal(firstSection.url, 'https://www.lorien.cloud/docs/Example/page/#first-section');
  assert.equal(
    firstSection.url_without_variables,
    'https://www.lorien.cloud/docs/Example/page/#first-section',
  );
  assert.equal(firstSection.url_without_anchor, 'https://www.lorien.cloud/docs/Example/page/');

  assert.equal(firstParagraph.anchor, 'first-section');
  assert.equal(firstParagraph.content, 'First paragraph.');

  assert.equal(nestedHeading.hierarchy.lvl2, 'First Section');
  assert.equal(nestedHeading.hierarchy.lvl3, 'Nested');
  assert.deepEqual(nestedHeading.hierarchy_radio, {
    lvl0: null,
    lvl1: null,
    lvl2: null,
    lvl3: 'Nested',
  });
  assert.equal(nestedParagraph.anchor, 'nested');
  assert.equal(nestedParagraph.hierarchy.lvl3, 'Nested');

  assert.equal(secondSection.hierarchy.lvl2, 'Second Section');
  assert.equal(secondSection.hierarchy.lvl3, null);
  assert.equal(secondSection.url, 'https://www.lorien.cloud/docs/Example/page/#second-section');
});

test('keeps every paragraph of a section', async () => {
  const records = await read('page.html').then(extractRecords);
  const contents = records
    .filter((record) => record.anchor === 'first-section' && record.type === 'content')
    .map((record) => record.content);

  assert.deepEqual(contents, ['First paragraph.', 'Second paragraph of the same section.']);
});

test('keeps anchorless headings apart', async () => {
  const records = await read('page.html').then(extractRecords);
  const anchorless = records.filter((record) => record.type === 'lvl3' && record.anchor === 'second-section');

  assert.deepEqual(
    anchorless.map((record) => record.hierarchy.lvl3),
    ['Anchorless one', 'Anchorless two'],
  );
  assert.deepEqual(
    anchorless.map((record) => record.url),
    [
      'https://www.lorien.cloud/docs/Example/page/#second-section',
      'https://www.lorien.cloud/docs/Example/page/#second-section',
    ],
  );
  assert.notEqual(anchorless[0].objectID, anchorless[1].objectID);
});

test('objectIDs are stable across runs and unique', async () => {
  const first = await read('page.html').then(extractRecords);
  const second = await read('page.html').then(extractRecords);

  assert.deepEqual(
    first.map((record) => record.objectID),
    second.map((record) => record.objectID),
  );
  assert.equal(new Set(first.map((record) => record.objectID)).size, first.length);
});

test('ignored pages produce no records', async () => {
  assert.deepEqual(await read('ignored.html').then(extractRecords), []);
});
