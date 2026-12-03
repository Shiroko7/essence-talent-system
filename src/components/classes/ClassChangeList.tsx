import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GitCommitHorizontal, ChevronDown } from 'lucide-react';
import { ALL_CLASSES, ClassChangelogEntry, SectionChange, classUrl } from '../../data/classes';
import SectionDiff from './SectionDiff';
import { featureHeading, slugify } from '../../utils/classHeadings';

const REPO = 'https://github.com/shiroko7/essence-talent-system';

const formatDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

const TYPE_STYLE: Record<SectionChange['type'], { label: string; className: string }> = {
  added: { label: 'New', className: 'text-emerald-300 border-emerald-400/40 bg-emerald-500/10' },
  removed: { label: 'Removed', className: 'text-red-300 border-red-400/40 bg-red-500/10' },
  modified: { label: 'Changed', className: 'text-gold-bright border-gold/40 bg-gold/10' },
  renamed: { label: 'Renamed', className: 'text-sky-300 border-sky-400/40 bg-sky-500/10' }
};

/** "Slayer Subclasses › Apex Hunter › Level 3: Apex Prey" → trail + "Apex Prey" with level. */
const SectionName: React.FC<{ path: string }> = ({ path }) => {
  const parts = path.split(' › ');
  const last = parts.pop()!;
  const feature = featureHeading(last.replace(/\s\(\d+\)$/, ''));
  return (
    <span className="min-w-0">
      {parts.length > 0 && <span className="text-mist text-sm">{parts.join(' › ')} › </span>}
      <span className="font-display tracking-wide text-ivory">
        {feature ? <>{feature.name} <span className="text-gold-dim text-xs">Lv {feature.level}</span></> : last}
      </span>
    </span>
  );
};

const ChangeItem: React.FC<{ change: SectionChange; href?: string }> = ({ change, href }) => {
  const [open, setOpen] = useState(change.type === 'modified');
  const style = TYPE_STYLE[change.type];
  const anchor = href && change.type !== 'removed' ? `${href}#${slugify(change.section.split(' › ').pop()!)}` : undefined;
  const hasBody = change.type !== 'renamed';
  return (
    <li className="rounded-md border border-ash/30 bg-obsidian/40">
      <button type="button" onClick={() => hasBody && setOpen(o => !o)} className={`flex w-full items-center gap-3 px-3 py-2 text-left ${hasBody ? 'cursor-pointer' : 'cursor-default'}`} aria-expanded={hasBody ? open : undefined}>
        <span className={`shrink-0 rounded border px-1.5 py-0.5 font-display text-[10px] uppercase tracking-wider ${style.className}`}>{style.label}</span>
        <span className="flex-1 min-w-0">
          {change.type === 'renamed' && <><span className="text-mist line-through">{change.previousSection?.split(' › ').pop()}</span> → </>}
          <SectionName path={change.section} />
        </span>
        {hasBody && <ChevronDown size={16} className={`shrink-0 text-mist transition-transform ${open ? 'rotate-180' : ''}`} />}
      </button>
      {open && hasBody && (
        <div className="border-t border-ash/30 px-3 py-3 space-y-2">
          <SectionDiff before={change.before} after={change.after} />
          {anchor && <Link to={anchor} className="inline-block text-sm text-gold-dim hover:text-gold">Read it in full →</Link>}
        </div>
      )}
    </li>
  );
};

/** Balance history, newest first. `showClass` labels each entry with its class (for the all-classes view). */
const ClassChangeList: React.FC<{ entries: ClassChangelogEntry[]; showClass?: boolean }> = ({ entries, showClass }) => {
  if (!entries.length) {
    return <p className="arcane-panel px-4 py-6 text-center text-fog">No balance changes yet. Edits to the markdown show up here once they're committed.</p>;
  }
  return (
    <ol className="relative space-y-6 border-l border-gold/20 pl-5">
      {entries.map(entry => {
        const doc = ALL_CLASSES.find(c => c.slug === entry.slug && c.kind === entry.kind);
        const href = doc ? classUrl(doc) : undefined;
        return (
          <li key={entry.id} className="relative">
            <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border border-gold/60 bg-void" />
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <time dateTime={entry.date} className="font-display text-xs uppercase tracking-[0.2em] text-gold-dim">{formatDate(entry.date)}</time>
              {showClass && doc && href && (
                <Link to={`${href}?view=history`} className="font-display text-sm tracking-wide text-gold hover:text-gold-bright">{doc.name}</Link>
              )}
              <a href={`${REPO}/commit/${entry.commit}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-xs text-mist hover:text-fog">
                <GitCommitHorizontal size={12} />{entry.commit.slice(0, 7)}
              </a>
            </div>
            <p className="mt-1 text-parchment">{entry.message}</p>
            {entry.event === 'class-added' && <p className="mt-1 text-sm text-fog">Added to the site.</p>}
            {entry.event === 'class-removed' && <p className="mt-1 text-sm text-red-300/80">Removed from the site.</p>}
            {entry.changes.length > 0 && (
              <ul className="mt-3 space-y-2">
                {entry.changes.map(change => <ChangeItem key={`${change.type}-${change.section}`} change={change} href={href} />)}
              </ul>
            )}
          </li>
        );
      })}
    </ol>
  );
};

export default ClassChangeList;
