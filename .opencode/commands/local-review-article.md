---
description: Review a docs article as a tech writer and a subject-matter expert, report only
---

# /local-review-article

Review the article named in `$ARGUMENTS` and report findings. Do not edit anything.

## Inputs

1. `$ARGUMENTS` is one or more article paths under `docs/` or `tutorial/`. Review each separately.
2. If `$ARGUMENTS` is empty, review the docs files changed in the working tree: `git status --short -- docs/ tutorial/`.
3. Read the whole article first.
4. Read `AGENTS.md`, `.agents/skills/write-article/SKILL.md` and `scripts/tags-vocabulary.json`.
5. Read one or two sibling articles in the same folder to learn the house style.

## Review 1 - Tech writer

Check the article against the project conventions. Quote the exact line for every finding.

- **Frontmatter**: `title`, one or two sentence `description`, `tags` (1 to 4, all from the vocabulary), `sidebar_label` when the title is long, `last_update` date, no stray `sidebar_position` outside `AI-Development/Tools/`.
- **Structure**: one `#` matching the title, intro before the first `##`, no horizontal rules, `## References` last, every `###` under a `##` that owns it.
- **Links**: internal links resolve under `trailingSlash: true`. A `<Card href>` is resolved from the page URL and the component auto-prepends `../`, so it usually needs the folder prefix; markdown `.md` links resolve from the file system. No raw `<url>`.
- **Components**: every component used is imported, and no import is unused. `task check` does not catch this; `task build` does.
- **MDX safety**: no em dashes, no raw `<img>`, `<` and `>` escaped in prose, no two unescaped `$` before a digit.
- **Prose**: undefined jargon, filler steps, duplicated content, an admonition sitting under the wrong heading, overlong headings, inconsistent product names.
- **Translation**: if the article came from another language, the names, numbers, units and rewards must survive intact.

## Review 2 - Subject-matter expert

Check what the article claims, not how it reads. Mark anything you cannot verify as "verify" and never invent the correction.

- **Facts**: numbers, level ranges, rewards, prices, proper nouns, version numbers.
- **Contradictions**: description against body, table against prose, a note that contradicts the headline.
- **Added claims**: opinions the source did not make, especially rankings ("the strongest", "the best", "the damage ceiling") presented as fact.
- **Reversed mechanics**: a penalty or bonus applied in the wrong direction, a cause and effect that cannot both be true.
- **Names**: the spelling a reader would search for.

## Validation

Run `task check` and report pass or fail. If the article uses a component, say that only `task build` catches a missing import, and do not run it yourself.

## Output

```
## Tech writer
1. <finding> - line N. Fix: <suggested rewrite>. (must-fix|should-fix|nit)

## SME
1. <finding> - line N. Fix: <suggested rewrite>. (must-fix|should-fix|nit)

## Verdict
<the three things that must change before this ships, and what is already good>
```

## Rules

- Do not edit, stage or commit. This command reviews only.
- At most three must-fix findings in the verdict. Everything else is should-fix or nit.
- Be specific: a finding without a suggested rewrite is not a finding.
- If the article is clean, say so in one line instead of padding the report.
- End with one line offering to apply the fixes.
