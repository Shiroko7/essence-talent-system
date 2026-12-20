import { useMemo, useState } from 'react';
import { ArrowRight, Megaphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import DamageDiagram from '../../components/DamageDiagram';
import { patchDate } from '../../data/patchNotes';
import { PATCH, SECTIONS } from '../../data/patchNotes/v2-2-4';
import { tint } from '../../talents/model';
import { buildV2System } from '../../talents/systems';
import { Found, makeLookup } from './lookup';
import { AbilityDialog, Chips, PathChip, Prose, Section } from './shared';

const rows = SECTIONS.flatMap(section => section.rows);
const summary = [
  [rows.filter(row => !row.updated).flatMap(r => r.names).length, 'new techniques'],
  [rows.filter(row => row.updated).flatMap(r => r.names).length, 'updated abilities'],
  [new Set(rows.map(row => row.path)).size, 'paths expanded']
] as const;

export default function PatchV2_2_4() {
  const system = useMemo(() => buildV2System(), []);
  const find = useMemo(() => makeLookup(system), [system]);
  const [open, setOpen] = useState<Found | null>(null);
  const path = (id: string) => system.paths.find(p => p.id === id);
  const ice = tint(path('water')?.accent ?? '#7dd3fc', 0.14);
  const wings = tint(path('providence')?.accent ?? '#fbbf24', 0.12);

  return (
    <>
      <header className="arcane-panel p-6 md:p-10 mb-8 overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(60% 90% at 15% 0%, ${ice}, transparent 70%), radial-gradient(50% 90% at 90% 0%, ${wings}, transparent 70%)` }} />
        <div className="relative">
          <p className="flex flex-wrap items-center gap-2 font-display text-[11px] tracking-[0.25em] uppercase text-gold">
            <Megaphone size={14} /> Patch {PATCH.version} · {PATCH.name} <span className="text-mist">· {patchDate(PATCH)}</span>
          </p>
          <h1 className="mt-3 font-display text-3xl md:text-5xl text-ivory leading-tight tracking-wide max-w-4xl">{PATCH.title}</h1>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {summary.map(([value, label]) => (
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
            {SECTIONS.map(({id, title}) => (
              <li key={id}>
                <a href={`#${id}`} className="block pl-4 py-1 text-sm text-fog hover:text-gold-bright -ml-px border-l border-transparent hover:border-gold">
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-14 min-w-0">
          {SECTIONS.map(section => (
            <Section key={section.id} id={section.id} kicker={section.kicker} title={section.title}>
              <Prose><p>{section.intro}</p></Prose>
              {section.id === 'conditions' && (
                <>
                  <DamageDiagram />
                  <Link className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-bright" to="/rules#damage-conditions">
                    Full condition rules <ArrowRight size={14} />
                  </Link>
                </>
              )}
              <div className="arcane-panel px-4">
                {section.rows.map(row => (
                  <div key={row.names[0]} className="py-4 border-t border-gold-subtle first:border-t-0 space-y-2.5">
                    {row.heading ? <h3 className="font-display text-lg text-ivory">{row.heading}</h3> : (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <PathChip path={path(row.path)} />
                        <Link to={`/?path=${row.path}`} className="inline-flex items-center gap-1 text-xs font-display tracking-wide text-gold-dim hover:text-gold-bright">
                          Open path <ArrowRight size={12} />
                        </Link>
                      </div>
                    )}
                    {row.note && <p className="text-sm text-parchment/85">{row.note}</p>}
                    <Chips pathId={row.path} names={row.names} lookup={find} onOpen={setOpen} />
                  </div>
                ))}
              </div>
            </Section>
          ))}
        </div>
      </div>

      <AbilityDialog found={open} onClose={() => setOpen(null)} />
    </>
  );
}
