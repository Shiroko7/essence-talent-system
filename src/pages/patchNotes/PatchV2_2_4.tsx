import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildV2System } from '../../talents/systems';
import { patchDate } from '../../data/patchNotes';
import { EXPANSIONS, HALGRIM, PATCH } from '../../data/patchNotes/v2-2-4';
import { AbilityDialog, Chips, PathChip, Prose, Section } from './shared';
import { Found, makeLookup } from './lookup';

export default function PatchV2_2_4() {
  const system = useMemo(() => buildV2System(), []);
  const find = useMemo(() => makeLookup(system), [system]);
  const [open, setOpen] = useState<Found | null>(null);

  return (
    <article className="mx-auto max-w-4xl space-y-12 pb-12">
      <header className="arcane-panel relative overflow-hidden px-6 py-9 md:px-10 md:py-12">
        <svg aria-hidden="true" viewBox="0 0 900 240" preserveAspectRatio="none" className="absolute inset-0 w-full h-full text-gold">
          <path fill="currentColor" opacity=".09" d="M0 240L180 181 270 214 405 154 476 184 630 95 667 114 778 18 900 145V240Z" />
          <path fill="currentColor" opacity=".08" d="M250 240L590 169 650 198 739 129 768 146 860 88 900 104V240Z" />
          <path fill="none" stroke="currentColor" opacity=".35" d="M405 154L476 184 630 95 667 114 778 18 900 145M778 18L751 91 702 129" />
        </svg>
        <div className="relative">
          <p className="text-xs tracking-widest uppercase text-gold">Patch {PATCH.version} · {patchDate(PATCH)}</p>
          <h1 className="font-display text-3xl md:text-5xl leading-tight text-ivory mt-3 max-w-lg">{PATCH.title}</h1>
          <p className="mt-4 text-parchment">22 new techniques across Earth, Fire, Water and Sky.</p>
        </div>
      </header>

      <Section id="techniques" kicker="Earth · Grandmaster" title="Go Geon’s techniques">
        <Chips pathId="earth" names={['Middle Mountain', 'Severing Mountain', 'Avatar of the Mountain']} lookup={find} onOpen={setOpen} />
      </Section>

      <Section id="halgrim" kicker="Primordial" title="Halgrim’s techniques">
        <div className="divide-y divide-gold-subtle">
          {HALGRIM.map(({ path, names }) => (
            <div key={path} className="grid sm:grid-cols-[100px_1fr] gap-2 items-center py-3">
              <PathChip path={system.paths.find(p => p.id === path)} />
              <Chips pathId={path} names={names} lookup={find} onOpen={setOpen} />
            </div>
          ))}
        </div>
        <p className="text-parchment">Burning now stacks. Each stack deals 1d6 fire damage at the start of the target’s turn.</p>
      </Section>

      <Section id="earth" kicker="Earth · Grandmaster" title="New domain technique">
        <p className="text-parchment">Raise a mountain range across your Favored Domain for one hour.</p>
        <Chips pathId="earth" names={['Endless Mountains Beyond Mountains']} lookup={find} onOpen={setOpen} />
      </Section>

      <Section id="expansions" kicker="Earth" title="New Favored Domain bonuses">
        <Chips pathId="earth" names={EXPANSIONS} lookup={find} onOpen={setOpen} />
      </Section>

      <Section id="table" kicker="Since V2.2.3" title="Tabletop and rules">
        <Prose>
          <p>All 19 paths are in the <a className="text-gold" href="/reference/v2/catalog.json">tabletop catalog</a>. Domain expansions and <Link className="text-gold" to="/rules">clashes</Link> are optional.</p>
          <p>Totems follow a separate sequence for each path. Placing a totem replaces your previous one on that path.</p>
          <p>Clarified Alchemy cloud movement, Fire spell scaling and targeting, and Water wall dimensions and damage.</p>
        </Prose>
      </Section>
      <AbilityDialog found={open} onClose={() => setOpen(null)} />
    </article>
  );
}
