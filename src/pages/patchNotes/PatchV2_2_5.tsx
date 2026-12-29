import { useMemo, useState } from 'react';
import { ArrowRight, Megaphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { patchDate } from '../../data/patchNotes';
import { ORACLE, PATCH, SECTIONS } from '../../data/patchNotes/v2-2-5';
import { classIdentity } from '../../data/classIdentity';
import { slugify } from '../../utils/classHeadings';
import { tint } from '../../talents/model';
import { buildV2System } from '../../talents/systems';
import { Found, makeLookup } from './lookup';
import { AbilityChip, AbilityDialog, Chips, PathChip, Section } from './shared';

const contents = [ORACLE, ...SECTIONS.map(({ id, title, navTitle }) => ({ id, title: navTitle ?? title }))];
const rows = SECTIONS.flatMap(section => section.rows);
const summary = [
  [1, 'new class'],
  [3, 'new paths'],
  [rows.filter(row => !row.updated).flatMap(r => r.names).length, 'new abilities'],
  [rows.filter(row => row.updated && row.path === 'heart').flatMap(r => r.names).length, 'updated techniques'],
  [rows.filter(row => row.updated && row.path === 'crypt').flatMap(r => r.names).length, 'spells moved to Crypt'],
  [rows.filter(row => row.updated && row.path === 'crafting').flatMap(r => r.names).length, 'abilities moved to Crafting']
] as const;

function OracleNotes() {
  const { icon: Icon, accent } = classIdentity(ORACLE.id);
  const href = '/classes/' + ORACLE.id;
  return (
    <Section id={ORACLE.id} kicker={ORACLE.kicker} title={ORACLE.title}>
      <p className="max-w-3xl leading-relaxed text-parchment/90">{ORACLE.intro}</p>
      <div className="arcane-panel p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="inline-flex items-center gap-2 font-display text-lg text-ivory">
            <Icon size={18} style={{ color: accent }} /> Choose a mystery
          </h3>
          <Link to={href} className="inline-flex items-center gap-1 text-sm text-gold hover:text-gold-bright">
            Read the Oracle class <ArrowRight size={14} />
          </Link>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ORACLE.mysteries.map(name => (
            <Link key={name} to={`${href}#${slugify(name)}`}
              className="rounded border px-2.5 py-1 text-sm text-parchment hover:text-ivory"
              style={{ borderColor: tint(accent, 0.3), background: tint(accent, 0.07) }}>
              {name}
            </Link>
          ))}
        </div>
        <p className="max-w-3xl border-t border-gold-subtle pt-3 text-sm leading-relaxed text-parchment/90">{ORACLE.example}</p>
      </div>
    </Section>
  );
}

export default function PatchV2_2_5() {
  const system = useMemo(() => buildV2System(), []);
  const find = useMemo(() => makeLookup(system), [system]);
  const [open, setOpen] = useState<Found | null>(null);
  const path = (id: string) => system.paths.find(p => p.id === id);
  const crypt = tint(path('crypt')?.accent ?? '#34d399', 0.12);
  const tyranny = tint(path('tyranny')?.accent ?? '#dc143c', 0.14);

  return (
    <>
      <header className="arcane-panel p-6 md:p-10 mb-8 overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(60% 90% at 15% 0%, ${crypt}, transparent 70%), radial-gradient(50% 90% at 90% 0%, ${tyranny}, transparent 70%)` }} />
        <div className="relative">
          <p className="flex flex-wrap items-center gap-2 font-display text-[11px] tracking-[0.25em] uppercase text-gold">
            <Megaphone size={14} /> Patch {PATCH.version} · {PATCH.name} <span className="text-mist">· {patchDate(PATCH)}</span>
          </p>
          <h1 className="mt-3 font-display text-3xl md:text-5xl text-ivory leading-tight tracking-wide max-w-4xl">{PATCH.title}</h1>
          <p className="mt-3 max-w-3xl leading-relaxed text-parchment/90">{PATCH.summary}</p>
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
            {contents.map(({id, title}) => (
              <li key={id}>
                <a href={`#${id}`} className="block pl-4 py-1 text-sm text-fog hover:text-gold-bright -ml-px border-l border-transparent hover:border-gold">
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-10 min-w-0">
          <OracleNotes />
          {SECTIONS.map(section => (
            <Section key={section.id} id={section.id} kicker={section.kicker} title={section.title}>
              {section.intro && <p className="max-w-3xl leading-relaxed text-parchment/90">{section.intro}</p>}
              {section.rows.length > 0 && (
                <div className="arcane-panel px-4">
                  {section.rows.map((row, index) => (
                    <div key={row.names[0]} className="py-4 border-t border-gold-subtle first:border-t-0 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {row.heading ? <h3 className="font-display text-lg text-ivory">{row.heading}</h3> : <PathChip path={path(row.path)} />}
                        {section.rows[index - 1]?.path !== row.path && <Link to={`/?path=${row.path}`} className="inline-flex items-center gap-1 text-xs font-display tracking-wide text-gold-dim hover:text-gold-bright">
                          Open path <ArrowRight size={12} />
                        </Link>}
                      </div>
                      {section.id === 'heart-sanctum' ? (
                        <dl className="grid gap-x-5 gap-y-2 sm:grid-cols-[fit-content(45%)_1fr] sm:items-baseline">
                          {row.names.map(name => {
                            const found = find(row.path, name);
                            return (
                              <div key={name} className="space-y-1 sm:contents">
                                <dt><AbilityChip name={name} found={found} onOpen={setOpen} /></dt>
                                <dd className="text-sm leading-relaxed text-parchment/90">{found?.ability.domainText}</dd>
                              </div>
                            );
                          })}
                        </dl>
                      ) : <Chips pathId={row.path} names={row.names} lookup={find} onOpen={setOpen} />}
                    </div>
                  ))}
                </div>
              )}
            </Section>
          ))}
        </div>
      </div>

      <AbilityDialog found={open} onClose={() => setOpen(null)} />
    </>
  );
}
