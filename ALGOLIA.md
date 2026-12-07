# Algolia Indexing

The `loriencloud` index is built from the rendered site by
`scripts/algolia-index.mjs` and pushed with `algoliasearch@5`. No crawler, no
Docker, no third-party image.

## Pipeline

```text
yarn build                -> build/docs/**/index.html
node scripts/algolia-index.mjs --dry-run  -> tmp/algolia-records.json, no network
node scripts/algolia-index.mjs            -> replaceAllObjects on loriencloud
```

- Scope: `build/docs/**/index.html` only. `build/docs/tags/**` and pages
  without an `<article>` are skipped.
- Credentials: `APPLICATION_ID` and `API_KEY` from the environment.
- Push: `replaceAllObjects` with `batchSize: 1000`, so records that disappear
  from the site disappear from the index.
- Safety: `getSettings` runs before and after the push and the script fails if
  `attributesForFaceting` or `customRanking` changed. Index settings, rules and
  synonyms survive the replace.
- `--dry-run` writes `tmp/algolia-records.json`, prints the count and three
  samples, and makes no network call. Use it for review.

## Record Shape

One record per extracted element: the h1, every h2, every h3 and every
non-empty paragraph. `objectID` is
`sha1(url + '#' + anchor + ':' + type + ':' + position)`, where `position` is
the record index inside the page. Every run starts from a full
`replaceAllObjects`, so the ordinal only has to be stable for one build, and it
keeps siblings apart: several paragraphs of one section, and the headings that
a component renders without an `id` (card titles and the like, about 900 `h3`
elements in the build), share the same anchor but never the same id.

```json
{
  "objectID": "5199a3ec8d6558255eda23e901c264fe8a632631",
  "anchor": "basic-setup",
  "content": null,
  "hierarchy": { "lvl0": "Documents", "lvl1": "Corsair Overclock on Ryzen", "lvl2": "Basic Setup", "lvl3": null, "lvl4": null, "lvl5": null, "lvl6": null },
  "hierarchy_radio": { "lvl0": null, "lvl1": null, "lvl2": "Basic Setup", "lvl3": null },
  "hierarchy_camel": [{ "lvl0": "Documents", "lvl1": "Corsair Overclock on Ryzen", "lvl2": "Basic Setup", "lvl3": null, "lvl4": null, "lvl5": null, "lvl6": null }],
  "hierarchy_radio_camel": { "lvl0": null, "lvl1": null, "lvl2": "Basic Setup", "lvl3": null },
  "content_camel": null,
  "type": "lvl2",
  "tags": [],
  "weight": { "page_rank": 0, "level": 80, "position": 1 },
  "url": "https://www.lorien.cloud/docs/OS-and-Hardware/OS/GNU-Linux/Hardware/Overclock/oc-corsair/#basic-setup",
  "url_without_anchor": "https://www.lorien.cloud/docs/OS-and-Hardware/OS/GNU-Linux/Hardware/Overclock/oc-corsair/",
  "url_without_variables": "https://www.lorien.cloud/docs/OS-and-Hardware/OS/GNU-Linux/Hardware/Overclock/oc-corsair/#basic-setup",
  "no_variables": true,
  "language": "en",
  "version": ["current"],
  "docusaurus_tag": "docs-default-current"
}
```

| Field | Source |
|-------|--------|
| `lvl0` | Last active navbar link, `Documentation` when there is none |
| `lvl1` | `header h1` |
| `lvl2` / `lvl3` | `h2` / `h3` inside the page body |
| `type` | `lvl1`, `lvl2`, `lvl3` or `content` |
| `anchor` | Heading `id`, inherited by the paragraphs of that section and by headings that carry no `id`. `null` only before the first heading with an `id` |
| `content` | Paragraph text, `null` for heading records |
| `weight.level` | 90 / 80 / 70 for `lvl1` / `lvl2` / `lvl3`, 60 for `content` |
| `weight.position` | Record index inside the page |
| `url_without_anchor` | Page URL. `url_without_variables` keeps the anchor, it only drops query parameters |
| `hierarchy_*_camel` | Camel duplicates of the snake_case fields, kept for the v5 UI |

The camel duplicates are stored, not computed at query time, so the indexer
writes them directly.

## Selector Rationale

Carried over from the old scraper config, they still explain the record count:

- `lvl0` is the category label from the active navigation item. Docusaurus only
  wraps the h1 in `<header>`, so `lvl1` is `header h1`; using `header h2` would
  match nothing.
- `lvl2` and `lvl3` stop at h3. Every added heading level is another record per
  heading, and h1 to h3 covers the search use cases.
- Paragraphs are indexed, list items are not. `article li` produced one record
  per bullet and inflated the index dramatically.
- `lvl0` is the same on every docs page (`Documents`), which is what the old
  last-active-link XPath resolved to.

## Record Count History

| Metric | Records | Note |
|--------|---------|------|
| Original scraper config | 46,250 | `article li` as text selector |
| After 2026-07-08 config change | 5,808 | `text` switched to `article p`, h4 to h6 dropped |
| Live index, stored records | 8,507 | indexed by the last successful scrape |
| Live index, query results | 3,269 | the index returns one hit per page, `distinct` is on |
| Fresh local run | 8,577 | 1,787 `lvl2`, 1,914 `lvl3`, 4,491 `content`, 385 pages |

The 5,808 and 3,269 numbers only look small because those queries counted
deduplicated hits. The index itself holds one record per element.

If the count needs to come down again, reduce coverage in that order: drop
`lvl3`, then exclude whole sections by path, then stop indexing paragraphs.
Do not lower coverage blindly.

## Reindexing

| Where | How |
|-------|-----|
| CI | Every push to `master`, right after the gh-pages deploy in `.github/workflows/master.yml`. Reuses the build folder, so there is no second build. |
| Local | `make algolia` (or `task index:algolia`), which sources `~/.algoliaenv` and runs the script. Run `yarn build` first. |

The first CI run after a merge is the real test. Watch the workflow, then check
the record count in the Algolia dashboard.

## Free Plan Limits

The index fits the Algolia free plan with room to spare:

- 50,000 records (8,577 in use, about 17% of the quota)
- 10,000 search requests per month
- 5,000 Recommend requests per month
- 10 KB per record
- The Algolia Crawler is not part of the free plan, which is why the records are
  built locally.

## Dead Scraper History

The previous pipeline ran `algolia/docsearch-scraper` from Docker Hub:

- The Docker Hub repository and its tags return **404**. The image is gone, not
  renamed.
- The GitHub repository has had no push since **2024-04-24**, with the last
  release at **v1.12.0 (2020)**. There is no npm package and no container
  package under the `algolia` org.
- The official replacement is the Algolia Crawler, which is paywalled on this
  plan, and the site was rejected from the free DocSearch program.
- The old `.algolia.docsearch.json` config was deleted with the scraper. Its
  selector intent lives in `scripts/algolia-index.mjs`.

The result was a frozen index, last built from an older version of the site.
The first run of the new indexer replaces it with a full set of records.
