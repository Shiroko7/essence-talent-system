/**
 * Homebrew classes and prestige classes. The markdown files in data/classes and
 * data/prestige-classes are the source of truth; this module only reads them.
 */
import changelogRaw from './classChangelog.json';
import type { SectionChange } from '../utils/classSections';

export type { SectionChange };

export type ClassKind = 'class' | 'prestige';

export interface ClassDoc {
  slug: string;
  kind: ClassKind;
  name: string;
  /** "Adapted from Pathfinder 1e", when the file says where it comes from. */
  source?: string;
  /** The italic one-liner near the top, if there is one. */
  tagline?: string;
  hitDie?: string;
  /** Headline traits (primary ability, saves, armor...) for classes; entry requirements for prestige classes. */
  attributes: { label: string; value: string }[];
  /** Markdown as written in the file. */
  markdown: string;
  /** Markdown cleaned up for the page: title, source and tagline lifted out, headings evened. */
  body: string;
}

export interface ClassChangelogEntry {
  id: string;
  commit: string;
  date: string;
  message: string;
  slug: string;
  kind: ClassKind;
  event: 'class-added' | 'class-removed' | 'changed';
  changes: SectionChange[];
}

const classFiles = import.meta.glob('/data/classes/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const prestigeFiles = import.meta.glob('/data/prestige-classes/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const titleCase = (slug: string) => slug.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');

/** Matches "(Adapted from Pathfinder's 1e)" or "_(Inspired by Pathfinder 2e)_" at the start of a line. */
const SOURCE_RE = /^[_*]?\(((?:Adapted|Inspired) from [^)]*|Inspired by [^)]*)\)[_*]?\s*/im;

function cleanSource(raw: string) {
  return raw.replace(/pathfinder(?:'s)?/i, 'Pathfinder').replace(/\s+/g, ' ').trim();
}

/** Obsidian tables sometimes come with an empty header row and the real header as the first row. */
function promoteEmptyTableHeaders(md: string) {
  return md.replace(/^(\|(?:\s*\|)+)\n(\|(?:\s*:?-+:?\s*\|)+)\n(\|.*\|)$/gm, (_m, _empty, divider, first) => `${first}\n${divider}`);
}

/**
 * Files nest their headings differently (## or ### or ####), so shift them to start at ##.
 * A heading above the first one (a "# Slayer Subclasses" after "## Core Traits") is a part divider and becomes #.
 */
function evenHeadings(md: string) {
  const found = [...md.matchAll(/^(#{1,6})\s/gm)].map(m => m[1].length);
  if (!found.length) return md;
  const first = found[0];
  const levels = [...new Set(found.filter(l => l >= first))].sort((a, b) => a - b);
  return md.replace(/^(#{1,6})(\s)/gm, (_m, hashes: string, space: string) =>
    '#'.repeat(hashes.length < first ? 1 : Math.min(6, 2 + levels.indexOf(hashes.length))) + space);
}

/** Plain text: no links, emphasis, or trailing period. */
const flat = (md: string) =>
  md.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+-\s+5etools/gi, '').replace(/\*\*|__|[*_]/g, '').replace(/\s+/g, ' ').trim().replace(/[.\s]+$/, '');

/** Every "**Label:** value" in a chunk; a value ends at the next bold label or line end. */
function boldFields(chunk: string) {
  const out: { label: string; value: string }[] = [];
  const re = /\*\*([A-Z][^*:\n]{1,40}?)(?::\*\*|\*\*\s*:)\s*([^\n]*?)(?=\s*\*\*[A-Z][^*:\n]{1,40}?(?::\*\*|\*\*\s*:)|\s*$)/gm;
  for (const m of chunk.matchAll(re)) out.push({ label: m[1].trim(), value: flat(m[2]) });
  return out;
}

const CLASS_TRAITS: [RegExp, string][] = [
  [/^primary ability/i, 'Primary Ability'],
  [/^saving throw/i, 'Saving Throws'],
  [/^armou?r/i, 'Armor'],
  [/^weapon/i, 'Weapons']
];

function attributesOf(markdown: string, kind: ClassKind) {
  const text = markdown.replace(/\r\n/g, '\n');
  if (kind === 'class') {
    const core = text.split(/^#+\s*Multiclassing/im)[0];
    const fields = boldFields(core);
    return CLASS_TRAITS.flatMap(([re, label]) => {
      const f = fields.find(x => re.test(x.label));
      return f && f.value ? [{ label, value: label === 'Armor' ? f.value.split('. ')[0] : f.value }] : [];
    });
  }
  // Prestige: the Requirements section, either as bold fields or as a bullet list.
  const req = text.match(/^#+\s*Requirements\s*\n([\s\S]*?)(?=^#+\s|^\|)/im)?.[1] ?? '';
  const fields = boldFields(req).filter(f => f.value && !/^proficiencies/i.test(f.label));
  if (fields.length) return fields;
  return [...req.matchAll(/^\s*[-*]\s+(.+)$/gm)].map(m => ({ label: 'Requires', value: flat(m[1]) }));
}

function parse(path: string, markdown: string, kind: ClassKind): ClassDoc {
  const slug = path.split('/').pop()!.replace(/\.md$/, '');
  let body = markdown.replace(/\r\n/g, '\n').trim();
  let name = titleCase(slug);

  const title = body.match(/^#\s+(.+?)\s*$/m);
  if (title && body.indexOf(title[0]) === 0) {
    name = title[1].trim();
    body = body.slice(title[0].length).trimStart();
  }

  let source: string | undefined;
  const src = body.match(SOURCE_RE);
  if (src && src.index !== undefined && src.index < 200) {
    source = cleanSource(src[1]);
    body = (body.slice(0, src.index) + body.slice(src.index + src[0].length)).trimStart();
  }

  let tagline: string | undefined;
  const tag = body.match(/^_([^_\n]+)_\s*$/m);
  if (tag && tag.index !== undefined && tag.index < 80) {
    tagline = tag[1].trim();
    body = (body.slice(0, tag.index) + body.slice(tag.index + tag[0].length)).trimStart();
  }

  const hd = markdown.match(/Hit (?:Point )?Die\W*\s*(?:1)?(d\d+)/i);
  body = evenHeadings(promoteEmptyTableHeaders(body));
  return { slug, kind, name, source, tagline, hitDie: hd?.[1], attributes: attributesOf(markdown, kind), markdown, body };
}

const byName = (a: ClassDoc, b: ClassDoc) => a.name.localeCompare(b.name);

export const CLASSES: ClassDoc[] = Object.entries(classFiles).map(([p, md]) => parse(p, md, 'class')).sort(byName);
export const PRESTIGE_CLASSES: ClassDoc[] = Object.entries(prestigeFiles).map(([p, md]) => parse(p, md, 'prestige')).sort(byName);
export const ALL_CLASSES = [...CLASSES, ...PRESTIGE_CLASSES];

export const classUrl = (doc: Pick<ClassDoc, 'kind' | 'slug'>) => `/${doc.kind === 'prestige' ? 'prestige-classes' : 'classes'}/${doc.slug}`;

export const CLASS_CHANGELOG = (changelogRaw as { entries: ClassChangelogEntry[] }).entries;

export const changesFor = (doc: Pick<ClassDoc, 'kind' | 'slug'>) =>
  CLASS_CHANGELOG.filter(e => e.slug === doc.slug && e.kind === doc.kind);
