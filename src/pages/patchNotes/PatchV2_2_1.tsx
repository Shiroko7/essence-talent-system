import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Megaphone } from 'lucide-react';
import { tint } from '../../talents/model';
import { buildV2System } from '../../talents/systems';
import { PATCH, SPELL_GROUPS } from '../../data/patchNotes/v2-2-1';
import { patchDate } from '../../data/patchNotes';
import { AbilityDialog, Chips, PathChip, Prose, Section } from './shared';
import { Found, makeLookup } from './lookup';

const TOC = [
  ['primordial', 'Primordial paths'],
  ['divine', 'Divine paths'],
  ['immortal', 'Immortal paths'],
  ['source', 'Sourcebook']
];

const totalSpells = SPELL_GROUPS.reduce((sum, g) => sum + g.paths.reduce((s, p) => s + p.spells.length, 0), 0);
const totalPaths = SPELL_GROUPS.reduce((sum, g) => sum + g.paths.length, 0);

/** V2.2.1: 38 spells from the official D&D World of Warcraft sourcebook across 12 V2 paths. */
const PatchV2_2_1: React.FC = () => {
  const { v2, find } = useMemo(() => {
    const v2 = buildV2System();
    return { v2, find: makeLookup(v2) };
  }, []);
  const [open, setOpen] = useState<Found | null>(null);
  const path = (id: string) => v2.paths.find(p => p.id === id);
  const glow = (id: string, fallback: string, alpha: number) => tint(path(id)?.accent ?? fallback, alpha);

  return (
    <>
      <header className="arcane-panel p-6 md:p-10 mb-8 overflow-hidden relative">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(60% 90% at 10% 0%, ${glow('fire', '#f97316', 0.14)}, transparent 70%), radial-gradient(50% 90% at 55% 0%, ${glow('providence', '#fbbf24', 0.1)}, transparent 70%), radial-gradient(50% 90% at 95% 0%, ${glow('shadow', '#a855f7', 0.14)}, transparent 70%)`
          }}
        />
        <div className="relative">
          <p className="flex flex-wrap items-center gap-2 font-display text-[11px] tracking-[0.25em] uppercase text-gold">
            <Megaphone size={14} /> Patch {PATCH.version} · {PATCH.name} <span className="text-mist">· {patchDate(PATCH)}</span>
          </p>
          <h1 className="mt-3 font-display text-3xl md:text-5xl text-ivory leading-tight tracking-wide max-w-4xl">{PATCH.title}</h1>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {[
              [String(totalSpells), 'new spells'],
              [String(totalPaths), 'paths expanded'],
              [String(SPELL_GROUPS.length), 'families updated'],
              ['Official', 'no homebrew needed']
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-2xl text-gold-bright tabular-nums">{value}</p>
                <p className="text-mist">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[200px_1fr] lg:gap-10">
        <nav className="hidden lg:block" aria-label="Patch notes sections">
          <ul className="sticky top-6 space-y-1 border-l border-gold-subtle">
            {TOC.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="block pl-4 py-1 text-sm text-fog hover:text-gold-bright -ml-px border-l border-transparent hover:border-gold">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-14 min-w-0">
          {SPELL_GROUPS.map(group => (
            <Section key={group.id} id={group.id} kicker={group.kicker} title={group.title}>
              <Prose>
                <p>{group.intro} Click any spell to read it.</p>
              </Prose>
              <div className="arcane-panel px-4">
                {group.paths.map(entry => {
                  const p = path(entry.pathId);
                  return (
                    <div key={entry.pathId} className="py-4 border-t border-gold-subtle first:border-t-0 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <PathChip path={p} />
                          <span className="text-xs font-display tracking-wide text-mist">
                            +{entry.spells.length} {entry.spells.length === 1 ? 'spell' : 'spells'}
                          </span>
                        </div>
                        <Link
                          to={`/?path=${entry.pathId}`}
                          className="inline-flex items-center gap-1 text-xs font-display tracking-wide text-gold-dim hover:text-gold-bright transition-colors"
                        >
                          Open path <ArrowRight size={12} />
                        </Link>
                      </div>
                      <p className="text-sm text-parchment/85">{entry.note}</p>
                      <Chips names={entry.spells} pathId={entry.pathId} lookup={find} onOpen={setOpen} />
                    </div>
                  );
                })}
              </div>
            </Section>
          ))}

          <Section id="source" kicker="For the table" title="Sourcebook">
            <Prose>
              <p>All thirty-eight spells come from the official D&amp;D <em>World of Warcraft</em> sourcebook, so their 5e.tools links work out of the box without loading extra homebrew files. Existing saved builds are unaffected.</p>
            </Prose>
            <Link to="/" className="arcane-btn !px-4 !py-2 text-sm inline-flex items-center gap-2">
              Open the talent tree <ArrowRight size={14} />
            </Link>
          </Section>
        </div>
      </div>
      <AbilityDialog found={open} onClose={() => setOpen(null)} />
    </>
  );
};

export default PatchV2_2_1;
