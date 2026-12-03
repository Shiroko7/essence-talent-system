import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Swords, Crown } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { CLASSES, ClassDoc, PRESTIGE_CLASSES, classUrl } from '../data/classes';
import { classIdentity } from '../data/classIdentity';
import { tint } from '../talents/model';

/** The tagline, or else the first plain paragraph, cut to a sentence or two. */
function blurb(doc: ClassDoc) {
  if (doc.tagline) return doc.tagline;
  const para = doc.body.split(/\n{2,}/).map(p => p.trim()).find(p => p.length > 60 && !/^([#|>*_-]|\d)/.test(p));
  if (!para) return undefined;
  const text = para.replace(/\*\*|__|[*_]/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  return text.length > 150 ? `${text.slice(0, 150).replace(/\s+\S*$/, '')}…` : text;
}

const short = (value: string, max = 60) => (value.length > max ? `${value.slice(0, max).replace(/\s+\S*$/, '')}…` : value);

/** Classes show their core traits; prestige classes the first two entry requirements. */
const cardStats = (doc: ClassDoc) => {
  const stats = doc.kind === 'class'
    ? doc.attributes.filter(a => a.label === 'Primary Ability' || a.label === 'Saving Throws')
    : doc.attributes.slice(0, 2).map(a => ({ label: a.label === 'Requires' ? 'Requires' : a.label, value: a.value }));
  return [...(doc.hitDie ? [{ label: 'Hit Die', value: doc.hitDie }] : []), ...stats];
};

const ClassCard: React.FC<{ doc: ClassDoc }> = ({ doc }) => {
  const { icon: Icon, accent } = classIdentity(doc.slug);
  const text = blurb(doc);
  return (
    <Link
      to={classUrl(doc)}
      className="arcane-card arcane-card-hover group flex flex-col p-5 text-parchment hover:text-parchment"
      style={{ borderColor: tint(accent, 0.25) }}
    >
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border" style={{ borderColor: tint(accent, 0.45), background: tint(accent, 0.1), color: accent }}>
          <Icon size={22} />
        </span>
        <h3 className="font-display text-xl tracking-wide text-ivory transition-colors group-hover:text-gold-bright">{doc.name}</h3>
      </div>
      {text && <p className="mt-3 text-[15px] leading-snug text-fog">{text}</p>}
      <dl className="mt-4 flex-1 space-y-1 border-t border-ash/30 pt-3 text-sm">
        {cardStats(doc).map(s => (
          <div key={s.label + s.value} className="flex gap-2">
            <dt className="w-24 shrink-0 font-display text-[10px] uppercase leading-5 tracking-wider text-mist">{s.label}</dt>
            <dd className="text-parchment/90">{short(s.value)}</dd>
          </div>
        ))}
      </dl>
      {doc.source && <p className="mt-3 text-xs text-mist">{doc.source}</p>}
    </Link>
  );
};

const Group: React.FC<{ id: string; title: string; icon: React.ElementType; blurb: string; docs: ClassDoc[] }> = ({ id, title, icon: Icon, blurb: text, docs }) => (
  <section id={id} className="scroll-mt-6 space-y-4">
    <div>
      <h2 className="flex items-center gap-2 font-display text-2xl tracking-wide text-ivory"><Icon size={20} className="text-gold" /> {title}</h2>
      <p className="mt-1 text-fog">{text}</p>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {docs.map(doc => <ClassCard key={doc.slug} doc={doc} />)}
    </div>
  </section>
);

const ClassesPage: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    const previous = document.title;
    document.title = 'Classes · Essence Talent System';
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    return () => { document.title = previous; };
  }, [hash]);

  return (
    <Layout>
      <div className="max-w-[1100px] mx-auto space-y-12">
        <header>
          <p className="flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.25em] text-gold"><Swords size={14} /> Homebrew</p>
          <h1 className="font-display text-3xl md:text-4xl tracking-wide text-ivory">Classes</h1>
        </header>

        <Group id="classes" title="Classes" icon={Swords} blurb="Full 20-level classes." docs={CLASSES} />
        <Group id="prestige" title="Prestige Classes" icon={Crown} blurb="Ten-level classes you multiclass into once you meet their requirements." docs={PRESTIGE_CLASSES} />
      </div>
    </Layout>
  );
};

export default ClassesPage;
