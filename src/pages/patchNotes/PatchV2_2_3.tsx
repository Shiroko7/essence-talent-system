import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Megaphone } from 'lucide-react';
import { tint } from '../../talents/model';
import { buildV2System } from '../../talents/systems';
import { LOOM_STAGES, PATCH, PHASES_BEFORE, PHASES_OLD_DOMAIN } from '../../data/patchNotes/v2-2-3';
import { patchDate } from '../../data/patchNotes';
import SectionDiff from '../../components/classes/SectionDiff';
import { AbilityChip, AbilityDialog, Chips, PathChip, Prose, Section } from './shared';
import { Found, makeLookup } from './lookup';

const TOC = [
  ['loom', 'Loom of the Bronze Conduit'],
  ['phases', 'Phases of the Moon']
];

/** V2.2.3: Metal's Loom of the Bronze Conduit, and the Phases of the Moon rework. */
const PatchV2_2_3: React.FC = () => {
  const { v2, find } = useMemo(() => {
    const v2 = buildV2System();
    return { v2, find: makeLookup(v2) };
  }, []);
  const [open, setOpen] = useState<Found | null>(null);
  const metal = v2.paths.find(p => p.id === 'metal');
  const lunar = v2.paths.find(p => p.id === 'lunar');
  const phases = find('lunar', 'Phases of the Moon');

  return (
    <>
      <header className="arcane-panel p-6 md:p-10 mb-8 overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(60% 90% at 15% 0%, ${tint(metal?.accent ?? '#c9a959', 0.14)}, transparent 70%), radial-gradient(50% 90% at 90% 0%, ${tint(lunar?.accent ?? '#c7d2fe', 0.12)}, transparent 70%)` }} />
        <div className="relative">
          <p className="flex flex-wrap items-center gap-2 font-display text-[11px] tracking-[0.25em] uppercase text-gold">
            <Megaphone size={14} /> Patch {PATCH.version} · {PATCH.name} <span className="text-mist">· {patchDate(PATCH)}</span>
          </p>
          <h1 className="mt-3 font-display text-3xl md:text-5xl text-ivory leading-tight tracking-wide max-w-4xl">{PATCH.title}</h1>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {[
              [String(LOOM_STAGES.length), 'new Metal stages'],
              ['1', 'Lunar technique reworked']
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
              <li key={id}><a href={`#${id}`} className="block pl-4 py-1 text-sm text-fog hover:text-gold-bright -ml-px border-l border-transparent hover:border-gold">{label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="space-y-14 min-w-0">
          <Section id="loom" kicker="New technique" title="Loom of the Bronze Conduit">
            <PathChip path={metal} />
            <Prose>
              <p>A mysterious new ability of unknown potential, from the least expected lorekeeper.</p>
            </Prose>
            <div className="arcane-panel px-4 py-3">
              <Chips names={LOOM_STAGES} pathId="metal" lookup={find} onOpen={setOpen} />
            </div>
            <Link to="/?path=metal" className="arcane-btn !px-4 !py-2 text-sm inline-flex items-center gap-2">Open the Metal path <ArrowRight size={14} /></Link>
          </Section>

          <Section id="phases" kicker="Rework" title="Phases of the Moon">
            <PathChip path={lunar} />
            <Prose>
              <p>A much stronger, high-risk, high-reward ability that no longer overlaps with <AbilityChip name="Fount of Moonlight" found={find('lunar', 'Fount of Moonlight')} onOpen={setOpen} />.</p>
              <p className="text-sm text-mist">Red lines are gone, green lines are new, and highlighted words are what changed inside a line.</p>
            </Prose>
            <div className="flex flex-wrap items-center gap-2">
              <AbilityChip name="Phases of the Moon" found={phases} onOpen={setOpen} />
            </div>
            <SectionDiff before={PHASES_BEFORE} after={phases?.ability.description ?? ''} />
            <div className="arcane-panel px-4">
              <div className="grid md:grid-cols-[150px_1fr] gap-1 md:gap-4 py-3 text-sm">
                <p className="font-display text-[11px] tracking-[0.2em] uppercase text-gold-dim md:pt-0.5">Domain Expansion</p>
                <p className="text-mist">Removed. It was: <span className="line-through">{PHASES_OLD_DOMAIN}</span></p>
              </div>
            </div>
          </Section>
        </div>
      </div>

      <AbilityDialog found={open} onClose={() => setOpen(null)} />
    </>
  );
};

export default PatchV2_2_3;
