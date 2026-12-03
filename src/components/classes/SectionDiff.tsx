import React, { useMemo } from 'react';
import { DiffLine, lineDiff } from '../../utils/wordDiff';
import { plainText } from '../../utils/classSections';

type Row = DiffLine | { kind: 'skip'; count: number };

/** Unchanged runs longer than this fold to their first and last line. */
const CONTEXT = 1;

function fold(lines: DiffLine[]): Row[] {
  const rows: Row[] = [];
  for (let i = 0; i < lines.length;) {
    if (lines[i].kind !== 'same') { rows.push(lines[i++]); continue; }
    let j = i;
    while (j < lines.length && lines[j].kind === 'same') j++;
    const run = lines.slice(i, j);
    const keepHead = i === 0 ? 0 : CONTEXT;
    const keepTail = j === lines.length ? 0 : CONTEXT;
    if (run.length > keepHead + keepTail + 1) {
      rows.push(...run.slice(0, keepHead), { kind: 'skip', count: run.length - keepHead - keepTail }, ...run.slice(run.length - keepTail));
    } else {
      rows.push(...run);
    }
    i = j;
  }
  return rows;
}

const STYLE = {
  removed: { sign: '−', row: 'bg-red-500/[0.07]', text: 'text-red-200/75', sign_: 'text-red-400', mark: 'bg-red-500/30 text-red-100 line-through decoration-red-300/60' },
  added: { sign: '+', row: 'bg-emerald-500/[0.07]', text: 'text-emerald-100/85', sign_: 'text-emerald-400', mark: 'bg-emerald-500/30 text-emerald-50' }
};

/**
 * Before and after of one section, read like `git diff --word-diff`: removed lines in red,
 * added lines in green, the words that changed inside a rewritten line highlighted.
 * Pass only `after` for a new section, only `before` for a removed one.
 */
const SectionDiff: React.FC<{ before?: string; after?: string }> = ({ before = '', after = '' }) => {
  const rows = useMemo(() => fold(lineDiff(plainText(before), plainText(after))), [before, after]);
  return (
    <div className="overflow-hidden rounded-md border border-ash/40 bg-obsidian/70 text-[15px] leading-relaxed">
      {rows.map((row, i) => {
        if (row.kind === 'skip') {
          return <div key={i} className="border-y border-ash/20 bg-charcoal/30 px-3 py-0.5 text-xs text-mist">⋯ {row.count} unchanged line{row.count === 1 ? '' : 's'}</div>;
        }
        if (row.kind === 'same') {
          return <div key={i} className="flex gap-3 px-3 py-1 text-parchment/50"><span className="w-3 shrink-0 select-none" /><span className="min-w-0 whitespace-pre-wrap">{row.text}</span></div>;
        }
        const s = STYLE[row.kind];
        return (
          <div key={i} className={`flex gap-3 px-3 py-1 ${s.row}`}>
            <span className={`w-3 shrink-0 select-none font-mono ${s.sign_}`} aria-label={row.kind}>{s.sign}</span>
            <span className={`min-w-0 whitespace-pre-wrap ${s.text}`}>
              {row.words
                ? row.words.map((w, k) => (w.kind === 'same' ? <span key={k}>{w.text}</span> : <span key={k} className={`rounded-sm px-0.5 ${s.mark}`}>{w.text}</span>))
                : row.text}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default SectionDiff;
