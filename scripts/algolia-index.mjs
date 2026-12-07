#!/usr/bin/env node
/**
 * Build DocSearch-shaped records from the rendered site and push them to the
 * loriencloud index. The upstream algolia/docsearch-scraper image is gone and
 * the Algolia Crawler is paywalled, see ALGOLIA.md.
 *
 * Usage:
 *   node scripts/algolia-index.mjs --dry-run  # write tmp/algolia-records.json, no network
 *   APPLICATION_ID=... API_KEY=... node scripts/algolia-index.mjs
 */
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { algoliasearch } from 'algoliasearch';
import * as cheerio from 'cheerio';

const ROOT = path.resolve(fileURLToPath(import.meta.url), '../..');
const BUILD_DIR = path.join(ROOT, 'build');
const DOCS_DIR = path.join(BUILD_DIR, 'docs');
const DRY_RUN_FILE = path.join(ROOT, 'tmp', 'algolia-records.json');
const INDEX_NAME = 'loriencloud';
const BATCH_SIZE = 1000;
const LEVELS = { lvl1: 90, lvl2: 80, lvl3: 70, content: 60 };

const text = (element) => element.text().replace(/\s+/g, ' ').trim();

/**
 * Extract DocSearch records from one rendered page.
 * Returns an empty list for pages without a canonical URL or a doc article.
 */
export function extractRecords(html) {
  const $ = cheerio.load(html);
  const url = $('link[rel="canonical"]').attr('href');
  const body = $('.theme-doc-markdown').first();
  const container = body.length ? body : $('article').first();
  if (!url || !container.length) return [];

  // The old scraper's last-active-link XPath resolved to the navbar item, so
  // every docs page carries the same top-level label today.
  const lvl0 =
    text($('.navbar__link--active').last()) ||
    text($('.menu__link--active').last()) ||
    'Documentation';
  const lvl1 = text($('header h1').first()) || null;

  const records = [];
  const record = (type, anchor, content, hierarchy, radio) => {
    const fullHierarchy = {
      lvl0,
      lvl1,
      lvl2: null,
      lvl3: null,
      lvl4: null,
      lvl5: null,
      lvl6: null,
      ...hierarchy,
    };
    const fullRadio = { lvl0: null, lvl1: null, lvl2: null, lvl3: null, ...radio };
    const recordUrl = anchor ? `${url}#${anchor}` : url;
    const position = records.length;
    return {
      // The per-page ordinal keeps siblings apart (several paragraphs of one
      // section, headings a component renders without an id); every run does a
      // full replace, so it only has to be stable for one build.
      objectID: createHash('sha1').update(`${url}#${anchor}:${type}:${position}`).digest('hex'),
      anchor,
      content,
      hierarchy: fullHierarchy,
      hierarchy_radio: fullRadio,
      hierarchy_camel: [fullHierarchy],
      hierarchy_radio_camel: fullRadio,
      content_camel: content,
      type,
      tags: [],
      weight: { page_rank: 0, level: LEVELS[type], position },
      url: recordUrl,
      url_without_anchor: url,
      // "variables" means query parameters, the anchor stays part of the URL.
      url_without_variables: recordUrl,
      no_variables: true,
      language: 'en',
      version: ['current'],
      docusaurus_tag: 'docs-default-current',
    };
  };

  if (lvl1) records.push(record('lvl1', null, null, {}, { lvl1 }));

  let lvl2 = null;
  let lvl3 = null;
  let anchor = null;
  container.find('h2, h3, p').each((_, element) => {
    const value = text($(element));
    // Component headings (card titles and similar) carry no id; the live index
    // keeps the enclosing section anchor for them instead of dropping to null.
    const id = $(element).attr('id');
    if (id) anchor = id;
    if (element.name === 'h2') {
      lvl2 = value || null;
      lvl3 = null;
      records.push(record('lvl2', anchor, null, { lvl2 }, { lvl2 }));
    } else if (element.name === 'h3') {
      lvl3 = value || null;
      records.push(record('lvl3', anchor, null, { lvl2, lvl3 }, { lvl3 }));
    } else if (value) {
      records.push(record('content', anchor, value, { lvl2, lvl3 }, {}));
    }
  });

  return records;
}

async function findPages(dir) {
  const pages = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) pages.push(...(await findPages(full)));
    else if (entry.name === 'index.html') pages.push(full);
  }
  return pages;
}

async function buildRecords() {
  if (!existsSync(DOCS_DIR)) {
    throw new Error(`missing ${path.relative(ROOT, DOCS_DIR)}/, run \`yarn build\` first`);
  }
  const tagsDir = path.join(DOCS_DIR, 'tags');
  const pages = (await findPages(DOCS_DIR)).filter(
    (page) => !page.startsWith(tagsDir + path.sep),
  );
  const records = [];
  for (const page of pages) {
    records.push(...extractRecords(await readFile(page, 'utf8')));
  }
  console.log(`[Info] ${records.length} records from ${pages.length} pages`);
  return records;
}

async function push(records) {
  const applicationId = process.env.APPLICATION_ID;
  const apiKey = process.env.API_KEY;
  if (!applicationId || !apiKey) {
    throw new Error('APPLICATION_ID and API_KEY must be set');
  }

  const client = algoliasearch(applicationId, apiKey);
  const guard = (settings) =>
    JSON.stringify([settings.attributesForFaceting, settings.customRanking]);

  const before = await client.getSettings({ indexName: INDEX_NAME });
  await client.replaceAllObjects({ indexName: INDEX_NAME, objects: records, batchSize: BATCH_SIZE });
  const after = await client.getSettings({ indexName: INDEX_NAME });

  if (guard(before) !== guard(after)) {
    throw new Error(
      'index settings changed during the push: attributesForFaceting or customRanking differ',
    );
  }
  console.log(`[Info] Push done, ${records.length} records, index settings unchanged`);
}

async function main() {
  const records = await buildRecords();

  if (process.argv.includes('--dry-run')) {
    await mkdir(path.dirname(DRY_RUN_FILE), { recursive: true });
    await writeFile(DRY_RUN_FILE, `${JSON.stringify(records, null, 2)}\n`);
    console.log(`[Info] Wrote ${path.relative(ROOT, DRY_RUN_FILE)}`);
    console.log('[Info] 3 sample records:');
    console.log(JSON.stringify(records.slice(0, 3), null, 2));
    return;
  }

  await push(records);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`[Error] ${error.message}`);
    process.exit(1);
  });
}
