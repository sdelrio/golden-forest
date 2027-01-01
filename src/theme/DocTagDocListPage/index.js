import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {
  PageMetadata,
  HtmlClassNameProvider,
  ThemeClassNames,
  usePluralForm,
} from '@docusaurus/theme-common';
import Translate, { translate } from '@docusaurus/Translate';
import SearchMetadata from '@theme/SearchMetadata';
import Unlisted from '@theme/ContentVisibility/Unlisted';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

// Very simple pluralization: probably good enough for now
function useNDocsTaggedPlural() {
  const { selectMessage } = usePluralForm();
  return (count) =>
    selectMessage(
      count,
      translate(
        {
          id: 'theme.docs.tagDocListPageTitle.nDocsTagged',
          description:
            'Pluralized label for "{count} docs tagged". Use as much plural forms (separated by "|") as your language support (see https://www.unicode.org/cldr/cldr-aux/charts/34/supplemental/language_plural_rules.html)',
          message: 'One doc tagged|{count} docs tagged',
        },
        { count },
      ),
    );
}

function usePageTitle(props) {
  const nDocsTaggedPlural = useNDocsTaggedPlural();
  return translate(
    {
      id: 'theme.docs.tagDocListPageTitle',
      description: 'The title of the page for a docs tag',
      message: '{nDocsTagged} with "{tagName}"',
    },
    {
      nDocsTagged: nDocsTaggedPlural(props.tag.count),
      tagName: props.tag.label,
    },
  );
}

function DocItem({ doc }) {
  return (
    <li className={styles.item}>
      <Link className={styles.entry} to={doc.permalink}>
        <Heading as="h2" className={styles.entryTitle}>
          {doc.title}
        </Heading>
        {doc.description && (
          <span className={styles.entryBlurb}>{doc.description}</span>
        )}
      </Link>
    </li>
  );
}

function DocTagDocListPageMetadata({ title, tag }) {
  return (
    <>
      <PageMetadata title={title} description={tag.description} />
      <SearchMetadata tag="doc_tag_doc_list" />
    </>
  );
}

function DocTagDocListPageContent({ tag, title }) {
  return (
    <HtmlClassNameProvider
      className={clsx(ThemeClassNames.page.docsTagDocListPage)}
    >
      <div className="container margin-vert--lg">
        <div className="row">
          <main className={clsx('col col--8 col--offset-2', styles.page)}>
            {tag.unlisted && <Unlisted />}
            <header className={styles.head}>
              <Heading as="h1">{title}</Heading>
              {tag.description && (
                <p className={styles.deck}>{tag.description}</p>
              )}
              <Link className={styles.trailLink} href={tag.allTagsPath}>
                <Translate
                  id="theme.tags.tagsPageLink"
                  description="The label of the link targeting the tag list page"
                >
                  View all tags
                </Translate>
              </Link>
            </header>
            <hr className={styles.rule} />
            <ul className={styles.ledger}>
              {tag.items.map((doc) => (
                <DocItem key={doc.id} doc={doc} />
              ))}
            </ul>
          </main>
        </div>
      </div>
    </HtmlClassNameProvider>
  );
}

export default function DocTagDocListPage(props) {
  const title = usePageTitle(props);
  return (
    <>
      <DocTagDocListPageMetadata {...props} title={title} />
      <DocTagDocListPageContent {...props} title={title} />
    </>
  );
}
