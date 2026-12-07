# Algolia

The site search index (`loriencloud`) is built locally from the rendered site by
`scripts/algolia-index.mjs`. There is no crawler and no Docker image in the pipeline.

## Manual

### Running the index

```bash
yarn build                       # the script reads build/, so build first
node scripts/algolia-index.mjs --dry-run   # writes tmp/algolia-records.json, no network
make algolia                     # reads ~/.algoliaenv and pushes to the index
```

The env file `.algoliaenv` will have this format:

```
APPLICATION_ID=YOUR_APP_ID
API_KEY=YOUR_API_KEY
```

`make algolia` is safe to run locally but it does replace the live index. Use
`--dry-run` when you only want to inspect the records.

### Pointers

* [Record schema](https://docsearch.algolia.com/docs/v3/record-extractor)
* [Why the crawler is not an option here](https://docsearch.algolia.com/docs/migrating-from-legacy/)
