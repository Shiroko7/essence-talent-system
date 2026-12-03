/**
 * Splits class markdown into sections (a heading and the text under it, up to the next heading)
 * and compares two versions section by section. Used by the patch notes and by
 * scripts/generate-class-changelog.js.
 */

export interface SectionChange {
  type: 'added' | 'removed' | 'modified' | 'renamed';
  /** Heading chain, e.g. "Slayer Subclasses › Apex Hunter › Level 3: Apex Prey". */
  section: string;
  previousSection?: string;
  before?: string;
  after?: string;
}

export function parseSections(markdown: string): Map<string, string> {
  const sections = new Map<string, string>();
  const stack: { level: number; text: string }[] = [];
  let key = 'Introduction';
  let body: string[] = [];
  let inFence = false;
  const flush = () => {
    const text = body.join('\n').trim();
    if (text || key !== 'Introduction') {
      let unique = key;
      for (let n = 2; sections.has(unique); n++) unique = `${key} (${n})`;
      sections.set(unique, text);
    }
    body = [];
  };
  for (const line of markdown.replace(/\r\n/g, '\n').split('\n')) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    const heading = !inFence && line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (heading) {
      flush();
      const level = heading[1].length;
      while (stack.length && stack[stack.length - 1].level >= level) stack.pop();
      stack.push({ level, text: heading[2].replace(/\s+/g, ' ').trim() });
      key = stack.map(s => s.text).join(' › ');
    } else {
      body.push(line);
    }
  }
  flush();
  return sections;
}

/** Section changes from `before` to `after`, in the order they appear in `after` (removals last). */
export function diffSections(before: Map<string, string>, after: Map<string, string>): SectionChange[] {
  const changes: SectionChange[] = [];
  const added = [...after.keys()].filter(k => !before.has(k));
  const removed = [...before.keys()].filter(k => !after.has(k));
  // A heading that changed name but kept its text is a rename, not a removal plus an addition.
  for (const oldKey of [...removed]) {
    const match = added.find(k => after.get(k) === before.get(oldKey) && after.get(k) !== '');
    if (match) {
      changes.push({ type: 'renamed', section: match, previousSection: oldKey });
      removed.splice(removed.indexOf(oldKey), 1);
      added.splice(added.indexOf(match), 1);
    }
  }
  for (const k of added) changes.push({ type: 'added', section: k, after: after.get(k) });
  for (const k of removed) changes.push({ type: 'removed', section: k, before: before.get(k) });
  for (const [k, text] of after) {
    if (before.has(k) && before.get(k) !== text) changes.push({ type: 'modified', section: k, before: before.get(k), after: text });
  }
  const order = [...after.keys()];
  const rank = (c: SectionChange) => (c.type === 'removed' ? Number.MAX_SAFE_INTEGER : order.indexOf(c.section));
  return changes.sort((a, b) => rank(a) - rank(b));
}

export const diffMarkdown = (before: string, after: string) => diffSections(parseSections(before), parseSections(after));

/** One line of markdown as readable text: no emphasis or link syntax, table rows as cells. */
function plainLine(line: string) {
  const t = line.trim();
  if (!t || /^[|\s:-]+$/.test(t)) return null; // blank, empty table header, or table divider
  return t
    .replace(/^\|(.*)\|$/, (_m, cells: string) => cells.split('|').map(c => c.trim()).join('  │  '))
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*|__/g, '')
    .replace(/(^|[\s(])[*_]([^*_\n]+)[*_](?=[\s).,;:]|$)/g, '$1$2')
    .replace(/^[-*]\s+/, '• ');
}

/** A section's markdown as plain lines, for showing diffs. Formatting-only edits vanish. */
export const plainText = (md = '') => md.replace(/\r\n/g, '\n').split('\n').map(plainLine).filter((l): l is string => !!l).join('\n');

/** Changes a reader would notice: formatting-only edits (italics style, table padding) are dropped. */
export const visibleChanges = (before: string, after: string) =>
  diffMarkdown(before, after).filter(c => c.type !== 'modified' || plainText(c.before) !== plainText(c.after));
