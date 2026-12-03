import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { ChevronLeft, FileText, History } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ClassMarkdown from '../components/classes/ClassMarkdown';
import ClassChangeList from '../components/classes/ClassChangeList';
import { ALL_CLASSES, ClassKind, changesFor } from '../data/classes';
import { classIdentity } from '../data/classIdentity';
import { tint } from '../talents/model';

type TocItem = { id: string; text: string; kind: 'part' | 'section' | 'feature'; level?: string };

/** Reads the headings the markdown rendered, and tracks which one is on screen. */
function useToc(container: React.RefObject<HTMLDivElement | null>, key: string) {
  const [items, setItems] = useState<TocItem[]>([]);
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const root = container.current;
    if (!root) return;
    const headings = [...root.querySelectorAll<HTMLElement>('h2[id], h3[id]')];
    setItems(headings.map(h => {
      const badge = h.querySelector('.class-level-badge');
      const kind: TocItem['kind'] = badge ? 'feature' : h.classList.contains('class-part') ? 'part' : 'section';
      return { id: h.id, kind, text: (badge ? badge.nextElementSibling?.textContent : h.textContent)?.trim() ?? '', level: badge?.textContent ?? undefined };
    }));
    const observer = new IntersectionObserver(
      seen => {
        const top = seen.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: '0px 0px -70% 0px' }
    );
    headings.forEach(h => observer.observe(h));
    return () => observer.disconnect();
  }, [container, key]);

  return { items, active };
}

const ClassPage: React.FC<{ kind: ClassKind }> = ({ kind }) => {
  const { slug } = useParams();
  const { hash } = useLocation();
  const [params, setParams] = useSearchParams();
  const doc = ALL_CLASSES.find(c => c.kind === kind && c.slug === slug);
  const history = useMemo(() => (doc ? changesFor(doc) : []), [doc]);
  const view = params.get('view') === 'history' && history.length ? 'history' : 'class';
  const contentRef = useRef<HTMLDivElement>(null);
  const { items, active } = useToc(contentRef, `${slug}-${view}`);

  useEffect(() => {
    if (!doc) return;
    const previous = document.title;
    document.title = `${doc.name} · ${kind === 'prestige' ? 'Prestige Class' : 'Class'} · Essence Talent System`;
    return () => { document.title = previous; };
  }, [doc, kind]);

  useEffect(() => {
    if (view === 'class' && hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [slug, view, hash]);

  if (!doc) return <Navigate to="/classes" replace />;

  const lastChange = history.find(e => e.event === 'changed');
  const { icon: Icon, accent } = classIdentity(doc.slug);
  const setView = (v: 'class' | 'history') => setParams(v === 'history' ? { view: 'history' } : {}, { replace: true });

  return (
    <Layout>
      <div className="max-w-[1200px] mx-auto">
        <Link to={`/classes${kind === 'prestige' ? '#prestige' : ''}`} className="inline-flex items-center gap-1 text-sm text-mist hover:text-gold">
          <ChevronLeft size={14} /> All classes
        </Link>

        <header className="mt-3 mb-6 border-b border-gold-subtle pb-6">
          <div className="flex items-center gap-4">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl border" style={{ borderColor: tint(accent, 0.5), background: tint(accent, 0.1), color: accent, boxShadow: `0 0 24px ${tint(accent, 0.18)}` }}>
              <Icon size={32} />
            </span>
            <div className="min-w-0">
              <p className="font-display text-[11px] uppercase tracking-[0.25em]" style={{ color: accent }}>{kind === 'prestige' ? 'Prestige Class' : 'Homebrew Class'}</p>
              <h1 className="font-display text-4xl md:text-5xl tracking-wide text-ivory">{doc.name}</h1>
            </div>
          </div>
          {doc.tagline && <p className="mt-4 max-w-2xl text-lg italic text-parchment/75">{doc.tagline}</p>}

          <dl className="mt-5 grid gap-px overflow-hidden rounded-lg border border-gold-subtle bg-gold/10 sm:grid-cols-2 lg:grid-cols-3">
            {[...(doc.hitDie ? [{ label: 'Hit Die', value: doc.hitDie }] : []), ...doc.attributes].map((a, i) => (
              <div key={`${a.label}-${i}`} className="bg-obsidian px-4 py-3">
                <dt className="font-display text-[10px] uppercase tracking-[0.2em] text-mist">{a.label}</dt>
                <dd className={`mt-0.5 text-parchment ${a.label === 'Hit Die' ? 'font-display text-xl' : 'text-[15px] leading-snug'}`} style={a.label === 'Hit Die' ? { color: accent } : undefined}>{a.value}</dd>
              </div>
            ))}
          </dl>

          {(doc.source || lastChange) && (
            <p className="mt-3 text-sm text-mist">
              {doc.source}{doc.source && lastChange && ' · '}
              {lastChange && `Last balanced ${new Date(lastChange.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}`}
            </p>
          )}
        </header>

        {history.length > 0 && (
          <div role="tablist" aria-label="View" className="mb-6 inline-flex rounded-md border border-gold-subtle bg-obsidian/60 p-1">
            {([['class', 'Class', FileText], ['history', `Balance history (${history.length})`, History]] as const).map(([id, label, TabIcon]) => (
              <button
                key={id} role="tab" aria-selected={view === id} onClick={() => setView(id)}
                className={`inline-flex items-center gap-2 rounded px-4 py-1.5 font-display text-sm tracking-wide transition-colors ${view === id ? 'bg-gold/15 text-gold-bright' : 'text-fog hover:text-parchment'}`}
              >
                <TabIcon size={15} /> {label}
              </button>
            ))}
          </div>
        )}

        {view === 'history' ? (
          <div className="max-w-[820px]"><ClassChangeList entries={history} /></div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[230px_minmax(0,1fr)]">
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto pr-2">
                <p className="mb-2 font-display text-[10px] uppercase tracking-[0.25em] text-mist">On this page</p>
                <ul className="space-y-0.5 border-l border-ash/40">
                  {items.map(item => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={e => { e.preventDefault(); document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' }); window.history.replaceState(null, '', `${window.location.search}#${item.id}`); }}
                        className={`-ml-px flex items-baseline gap-2 border-l py-0.5 text-sm leading-snug transition-colors ${{ part: 'mt-3 pl-3 font-display tracking-wide text-[15px]', section: 'mt-1 pl-3 font-display tracking-wide', feature: 'pl-4' }[item.kind]} ${active === item.id ? 'border-gold text-gold-bright' : 'border-transparent text-fog hover:text-parchment'}`}
                      >
                        {item.level && <span className="w-4 shrink-0 text-right font-display text-[10px] text-gold-dim">{item.level}</span>}
                        <span>{item.text}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
            <div ref={contentRef} className="min-w-0 max-w-[860px]">
              <ClassMarkdown content={doc.body} />
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ClassPage;
