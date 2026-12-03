export type DiffPart = { kind: 'same' | 'added' | 'removed'; text: string };

/** Longest-common-subsequence diff of two token lists. */
function lcsDiff<T>(a: T[], b: T[]): { kind: DiffPart['kind']; value: T }[] {
  const n = a.length;
  const m = b.length;
  const lcs: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }
  const out: { kind: DiffPart['kind']; value: T }[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { out.push({ kind: 'same', value: a[i] }); i++; j++; }
    else if (lcs[i + 1][j] >= lcs[i][j + 1]) out.push({ kind: 'removed', value: a[i++] });
    else out.push({ kind: 'added', value: b[j++] });
  }
  while (i < n) out.push({ kind: 'removed', value: a[i++] });
  while (j < m) out.push({ kind: 'added', value: b[j++] });
  return out;
}

/** Word-level diff, merged into runs. */
export function wordDiff(before: string, after: string): DiffPart[] {
  const parts: DiffPart[] = [];
  for (const { kind, value } of lcsDiff(before.match(/\s+|[^\s]+/g) ?? [], after.match(/\s+|[^\s]+/g) ?? [])) {
    const last = parts[parts.length - 1];
    if (last && last.kind === kind) last.text += value;
    else parts.push({ kind, text: value });
  }
  return parts;
}

export type DiffLine =
  | { kind: 'same'; text: string }
  | { kind: 'removed'; text: string; words?: DiffPart[] }
  | { kind: 'added'; text: string; words?: DiffPart[] };

/** How alike two lines are, 0 to 1: the share of words they have in the same order. */
function similarity(a: string, b: string) {
  const wa = a.split(/\s+/);
  const wb = b.split(/\s+/);
  const kept = lcsDiff(wa, wb).filter(p => p.kind === 'same').length;
  const overall = (2 * kept) / (wa.length + wb.length || 1);
  // A short line that grew a long clause keeps most of its own words; count that as an edit too.
  const contained = kept / (Math.min(wa.length, wb.length) || 1) - 0.3;
  return Math.max(overall, contained);
}

/**
 * Line diff in the style of `git diff --word-diff`: whole lines removed or added, and where a
 * removed line was rewritten into an added one, the words that changed inside it.
 */
export function lineDiff(before: string, after: string): DiffLine[] {
  const raw = lcsDiff(before.split('\n'), after.split('\n'));
  const out: DiffLine[] = [];
  for (let k = 0; k < raw.length;) {
    if (raw[k].kind === 'same') { out.push({ kind: 'same', text: raw[k].value }); k++; continue; }
    const removed: string[] = [];
    const added: string[] = [];
    while (k < raw.length && raw[k].kind !== 'same') (raw[k].kind === 'removed' ? removed : added).push(raw[k++].value);
    // Pair each removed line with the added line it most resembles, in order.
    const pairs = new Map<number, number>();
    let from = 0;
    removed.forEach((line, r) => {
      let best = -1;
      // Below this, the line was rewritten rather than edited, and word highlights would be noise.
      let score = 0.4;
      for (let a = from; a < added.length; a++) {
        const s = similarity(line, added[a]);
        if (s > score) { score = s; best = a; }
      }
      if (best >= 0) { pairs.set(r, best); from = best + 1; }
    });
    // Each edited line shows old then new, side by side; unpaired additions keep their place.
    let next = 0;
    const addUpTo = (end: number) => { for (; next < end; next++) out.push({ kind: 'added', text: added[next] }); };
    removed.forEach((text, r) => {
      const a = pairs.get(r);
      if (a === undefined) { out.push({ kind: 'removed', text }); return; }
      addUpTo(a);
      const words = wordDiff(text, added[a]);
      out.push({ kind: 'removed', text, words: words.filter(p => p.kind !== 'added') });
      out.push({ kind: 'added', text: added[a], words: words.filter(p => p.kind !== 'removed') });
      next = a + 1;
    });
    addUpTo(added.length);
  }
  return out;
}
