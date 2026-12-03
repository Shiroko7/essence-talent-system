# CLAUDE.md

## After changing abilities

Whenever you change an ability (anything under `data/essences/` or `data/cultivation/v2/`), run:

```bash
bun run generate:all
```

This regenerates the TypeScript consts and the changelog from the markdown and validates the V2 roster. Never edit the generated files in `src/components/essences/consts/` or `src/components/cultivation/consts/v2/` by hand.

## Classes and prestige classes

Homebrew classes live in `data/classes/` and `data/prestige-classes/`, one markdown file each, edited directly (the file name is the URL slug). The site renders them at `/classes`.

The balance history on each class page is built from git: every commit touching those files is diffed section by section (a section is a heading and its text), and the commit subject becomes the change note. So commit each balance change with a player-readable subject, e.g. `balance(slayer): Studied Target reaches 90 feet`, then run `bun run generate:class-changelog` and commit `src/data/classChangelog.json`. Never edit that JSON by hand.

Class balance changes are announced in the patch notes as a diff, old text against new. Before changing a class, copy its current file to `data/<classes|prestige-classes>/archive/<last version>/` and import that copy `?raw` in the patch page, which diffs it against the live file with `visibleChanges` and `SectionDiff` (see `src/pages/patchNotes/PatchV2_2_2.tsx`). Don't paraphrase the changes.

## Design references

Before designing or changing cultivation abilities, read:

- [`docs/cultivation-paths-design.md`](docs/cultivation-paths-design.md): technique design rules, path boundaries, and facets.
- [`docs/domain-expansion-design.md`](docs/domain-expansion-design.md): Domain Expansions, restores, and domain-bound techniques.
- [`data/cultivation/README.md`](data/cultivation/README.md): the markdown format, tags, facets, and how saved builds migrate when an ability moves path or tier.

When an ability moves to another path or tier, keep its ID and add it to `MOVED_TALENT_IDS` or `RETIERED_TALENT_IDS` in `src/utils/cultivationUtils.ts`, so saved builds are re-checked automatically. Record player-facing changes in the current patch notes under `src/data/patchNotes/`.
