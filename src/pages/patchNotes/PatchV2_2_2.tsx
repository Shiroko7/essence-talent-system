import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Megaphone } from 'lucide-react';
import { tint } from '../../talents/model';
import { PATCH } from '../../data/patchNotes/v2-2-2';
import { patchDate } from '../../data/patchNotes';
import { ALL_CLASSES, CLASSES, PRESTIGE_CLASSES, classUrl } from '../../data/classes';
import { classIdentity } from '../../data/classIdentity';
import { SectionChange, visibleChanges } from '../../utils/classSections';
import { featureHeading, slugify } from '../../utils/classHeadings';
import SectionDiff from '../../components/classes/SectionDiff';
import { Prose, Section } from './shared';
import dharmaBefore from '../../../data/prestige-classes/archive/v2.2.1/dharma-protector.md?raw';

const TOC = [
  ['classes', 'Classes on the site'],
  ['dharma-protector', 'Dharma Protector']
];

const ClassLink: React.FC<{ slug: string }> = ({ slug }) => {
  const doc = ALL_CLASSES.find(c => c.slug === slug);
  if (!doc) return null;
  const { icon: Icon, accent } = classIdentity(slug);
  return (
    <Link to={classUrl(doc)} className="inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-sm text-parchment hover:text-ivory" style={{ borderColor: tint(accent, 0.3), background: tint(accent, 0.07) }}>
      <Icon size={13} style={{ color: accent }} /> {doc.name}
    </Link>
  );
};

const LABEL: Record<SectionChange['type'], string> = { added: 'New', removed: 'Removed', modified: 'Changed', renamed: 'Renamed' };

/** One changed section of a class: its heading (linked to the class page) and the diff. */
const ChangedSection: React.FC<{ change: SectionChange; href: string; accent: string }> = ({ change, href, accent }) => {
  const heading = change.section.split(' › ').pop()!;
  const feature = featureHeading(heading);
  return (
    <li className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {feature && <span className="grid h-6 min-w-6 place-items-center rounded-full border px-1 font-display text-[11px]" style={{ borderColor: tint(accent, 0.45), color: accent }}>{feature.level}</span>}
        {change.type === 'removed'
          ? <span className="font-display tracking-wide text-ivory">{feature?.name ?? heading}</span>
          : <Link to={`${href}#${slugify(heading)}`} className="font-display tracking-wide text-ivory hover:text-gold-bright">{feature?.name ?? heading}</Link>}
        <span className="font-display text-[10px] uppercase tracking-[0.2em] text-mist">{LABEL[change.type]}</span>
      </div>
      {change.type === 'renamed'
        ? <p className="text-sm text-fog">Was <span className="line-through">{change.previousSection?.split(' › ').pop()}</span>.</p>
        : <SectionDiff before={change.before} after={change.after} />}
    </li>
  );
};

/** V2.2.2: homebrew classes join the site, and the Dharma Protector's first balance pass. */
const PatchV2_2_2: React.FC = () => {
  const dharma = classIdentity('dharma-protector');
  const DharmaIcon = dharma.icon;
  const dharmaDoc = ALL_CLASSES.find(c => c.slug === 'dharma-protector' && c.kind === 'prestige')!;
  const dharmaUrl = classUrl(dharmaDoc);
  const dharmaChanges = useMemo(() => visibleChanges(dharmaBefore, dharmaDoc.markdown), [dharmaDoc]);

  return (
    <>
      <header className="arcane-panel p-6 md:p-10 mb-8 overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(60% 90% at 15% 0%, ${tint(dharma.accent, 0.14)}, transparent 70%), radial-gradient(50% 90% at 90% 0%, ${tint('#c9a959', 0.08)}, transparent 70%)` }} />
        <div className="relative">
          <p className="flex flex-wrap items-center gap-2 font-display text-[11px] tracking-[0.25em] uppercase text-gold">
            <Megaphone size={14} /> Patch {PATCH.version} · {PATCH.name} <span className="text-mist">· {patchDate(PATCH)}</span>
          </p>
          <h1 className="mt-3 font-display text-3xl md:text-5xl text-ivory leading-tight tracking-wide max-w-4xl">{PATCH.title}</h1>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {[
              [String(CLASSES.length), 'classes'],
              [String(PRESTIGE_CLASSES.length), 'prestige classes'],
              [String(dharmaChanges.length), 'Dharma Protector sections changed']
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
          <Section id="classes" kicker="New page" title="Classes on the site">
            <Prose>
              <p>The homebrew classes and prestige classes have moved here from the vault. Each class page lists its core traits or entry requirements at the top.</p>
            </Prose>
            <div className="arcane-panel px-4">
              <div className="grid md:grid-cols-[150px_1fr] gap-2 md:gap-4 py-3">
                <p className="font-display text-[11px] tracking-[0.2em] uppercase text-gold-dim md:pt-1">Classes</p>
                <div className="flex flex-wrap gap-1.5">{CLASSES.map(c => <ClassLink key={c.slug} slug={c.slug} />)}</div>
              </div>
              <div className="grid md:grid-cols-[150px_1fr] gap-2 md:gap-4 py-3 border-t border-gold-subtle">
                <p className="font-display text-[11px] tracking-[0.2em] uppercase text-gold-dim md:pt-1">Prestige classes</p>
                <div className="flex flex-wrap gap-1.5">{PRESTIGE_CLASSES.map(c => <ClassLink key={c.slug} slug={c.slug} />)}</div>
              </div>
            </div>
            <Link to="/classes" className="arcane-btn !px-4 !py-2 text-sm inline-flex items-center gap-2">Open Classes <ArrowRight size={14} /></Link>
          </Section>

          <Section id="dharma-protector" kicker="Prestige class" title="Dharma Protector">
            <Prose>
              <p>Every change to the class text, old against new. Red lines are gone, green lines are new, and highlighted words are what changed inside a line.</p>
            </Prose>
            <ul className="space-y-8">
              {dharmaChanges.map(change => <ChangedSection key={`${change.type}-${change.section}`} change={change} href={dharmaUrl} accent={dharma.accent} />)}
            </ul>
            <Link to={dharmaUrl} className="arcane-btn !px-4 !py-2 text-sm inline-flex items-center gap-2">
              <DharmaIcon size={14} style={{ color: dharma.accent }} /> Open the Dharma Protector <ArrowRight size={14} />
            </Link>
          </Section>
        </div>
      </div>
    </>
  );
};

export default PatchV2_2_2;
