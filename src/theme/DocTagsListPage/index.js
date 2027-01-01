import React, { useMemo, useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {
  HtmlClassNameProvider,
  PageMetadata,
  ThemeClassNames,
  listTagsByLetters,
  translateTagsPageTitle,
} from '@docusaurus/theme-common';
import Heading from '@theme/Heading';
import SearchMetadata from '@theme/SearchMetadata';
import styles from './styles.module.css';

function DocTagsListPageMetadata({ title }) {
  return (
    <>
      <PageMetadata title={title} />
      <SearchMetadata tag="doc_tags_list" />
    </>
  );
}

function matchesQuery(tag, query) {
  return !query || tag.label.toLowerCase().includes(query);
}

function DocTagsListPageContent({ tags, title }) {
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLowerCase();
  const total = tags.length;

  const topTags = useMemo(
    () => [...tags].sort((a, b) => b.count - a.count).slice(0, 12),
    [tags],
  );
  const letterEntries = useMemo(() => listTagsByLetters(tags), [tags]);

  const visibleTags = tags.filter((tag) => matchesQuery(tag, normalizedQuery));
  const visibleTopTags = topTags.filter((tag) =>
    matchesQuery(tag, normalizedQuery),
  );
  const visibleLetters = letterEntries
    .map((entry) => ({
      ...entry,
      tags: entry.tags.filter((tag) =>
        matchesQuery(tag, normalizedQuery),
      ),
    }))
    .filter((entry) => entry.tags.length > 0);

  return (
    <HtmlClassNameProvider
      className={clsx(ThemeClassNames.page.docsTagsListPage)}
    >
      <div className="container margin-vert--lg">
        <div className="row">
          <main className={clsx('col col--8 col--offset-2', styles.page)}>
            <header className={styles.head}>
              <Heading as="h1">{title}</Heading>
              <p className={styles.deck}>
                {total} {total === 1 ? 'tag' : 'tags'} across the notes. Search
                the index, or start with the trails the most notes walk.
              </p>
            </header>

            <div className={styles.searchWrap}>
              <label className={styles.label} htmlFor="tags-search">
                Find a tag
              </label>
              <div className={styles.searchRow}>
                <input
                  id="tags-search"
                  className={styles.input}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={`Search ${total} tags...`}
                  autoComplete="off"
                  spellCheck={false}
                />
                <output className={styles.count} aria-live="polite">
                  {normalizedQuery
                    ? `${visibleTags.length} of ${total} tags`
                    : `${total} tags`}
                </output>
              </div>
            </div>

            <hr className={styles.rule} />

            {visibleTopTags.length > 0 && (
              <section className={styles.top}>
                <Heading as="h2">Most walked</Heading>
                <div className={styles.topGrid}>
                  {visibleTopTags.map((tag) => (
                    <Link
                      key={tag.permalink}
                      className={styles.trail}
                      to={tag.permalink}
                    >
                      <span className={styles.trailName}>{tag.label}</span>
                      <span className={styles.trailN}>{tag.count}</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className={styles.all}>
              <Heading as="h2">All tags A-Z</Heading>
              <div className={styles.dir}>
                {visibleLetters.map((entry) => (
                  <article key={entry.letter} className={styles.letter}>
                    <Heading
                      as="h3"
                      id={entry.letter}
                      className={styles.letterHead}
                    >
                      {entry.letter}
                    </Heading>
                    <ul className={styles.tags}>
                      {entry.tags.map((tag) => (
                        <li key={tag.permalink}>
                          <Link className={styles.tag} to={tag.permalink}>
                            {tag.label}
                            <span className={styles.tagN}>{tag.count}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              {visibleTags.length === 0 && (
                <p className={styles.empty}>
                  No tag matches. Try a shorter fragment, or clear the search to
                  see all {total}.
                </p>
              )}
            </section>
          </main>
        </div>
      </div>
    </HtmlClassNameProvider>
  );
}

export default function DocTagsListPage({ tags }) {
  const title = translateTagsPageTitle();
  return (
    <>
      <DocTagsListPageMetadata title={title} />
      <DocTagsListPageContent tags={tags} title={title} />
    </>
  );
}
