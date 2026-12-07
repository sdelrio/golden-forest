import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { extractRecords } from './algolia-index.mjs';

const FIXTURES = path.join(fileURLToPath(import.meta.url), '../__fixtures__/algolia-index');
const read = (name) => readFile(path.join(FIXTURES, name), 'utf8');

test('extracts one record per h1, heading and paragraph', async () => {
  const records = await read('page.html').then(extractRecords);

  assert.deepEqual(
    records.map((record) => record.type),
    ['lvl1', 'content', 'lvl2', 'content', 'lvl3', 'content', 'lvl2', 'content'],
  );
  assert.deepEqual(
    records.map((record) => record.weight.position),
    [0, 1, 2, 3, 4, 5, 6, 7],
  );
  assert.deepEqual(
    records.map((record) => record.weight.level),
    [90, 60, 80, 60, 70, 60, 80, 60],
  );
});

test('nests hierarchy and anchors like the live index', async () => {
  const [lvl1, intro, firstSection, firstParagraph, nestedHeading, nestedParagraph, secondSection] =
    await read('page.html').then(extractRecords);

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

  assert.equal(firstSection.anchor, 'first-section');
  assert.equal(firstSection.hierarchy.lvl2, 'First Section');
  assert.equal(firstSection.url, 'https://www.lorien.cloud/docs/Example/page/#first-section');

  assert.equal(firstParagraph.anchor, 'first-section');
  assert.equal(firstParagraph.content, 'First paragraph.');
  assert.deepEqual(firstParagraph.hierarchy_radio, {
    lvl0: null,
    lvl1: null,
    lvl2: null,
    lvl3: null,
  });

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

test('objectIDs are stable across runs and unique', async () => {
  const first = await read('page.html').then(extractRecords);
  const second = await read('page.html').then(extractRecords);

  assert.deepEqual(
    first.map((record) => record.objectID),
    second.map((record) => record.objectID),
  );
  assert.equal(new Set(first.map((record) => record.objectID)).size, first.length);
});

test('keeps only the first paragraph of a section', async () => {
  const records = await read('page.html').then(extractRecords);
  const contents = records.map((record) => record.content);

  assert.ok(contents.includes('First paragraph.'));
  assert.ok(!contents.includes('Second paragraph of the same section is collapsed.'));
});

test('ignored pages produce no records', async () => {
  assert.deepEqual(await read('ignored.html').then(extractRecords), []);
});
