import React, { useEffect, useRef, useState } from 'react';
import {
  Check, ChevronDown, Copy, Download, History, Info, Lock, Minus, Moon, Network, Pencil, Plus, RotateCcw, Search, Sparkles, Trash2, Upload, X, Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Ability } from '../types/essence';
import AbilityMarkdown from '../components/essences/AbilityMarkdown';
import { DOMAIN_LABELS } from '../data/attunementRules';
import {
  AbilityStatus, KIND_META, SystemPath, TalentController, costOf, facetOptions, kindLabel, kindOf, matchesFacet, previewText, reservesEssence,
  tierInfo, tierOf, tint
} from './model';
import { iconFor } from './abilityIcons';
import { pagePath } from './routes';
import { calculateBuildEssenceSummary } from './characters/characterStorage';
import type { CharacterBuild } from './characters/characterTypes';

/* ---------------------------------------------------------------- atoms */

export const PathSigil: React.FC<{ path: SystemPath; size?: number; active?: boolean; className?: string }> = ({
  path, size = 36, active = false, className = ''
}) => (
  <span
    className={`inline-flex items-center justify-center rounded-lg flex-shrink-0 transition-shadow ${className}`}
    style={{
      width: size,
      height: size,
      background: tint(path.accent, active ? 0.22 : 0.1),
      border: `1px solid ${tint(path.accent, active ? 0.6 : 0.25)}`,
      boxShadow: active ? `0 0 18px ${tint(path.accent, 0.35)}` : undefined
    }}
  >
    {path.icon(Math.round(size * 0.5))}
  </span>
);

export const KindTag: React.FC<{ ability: Ability; compact?: boolean }> = ({ ability, compact }) => {
  const meta = KIND_META[kindOf(ability)];
  return (
    <span
      className={`inline-flex items-center rounded font-display tracking-wide whitespace-nowrap ${compact ? 'px-1.5 py-0 text-[10px]' : 'px-2 py-0.5 text-[11px]'}`}
      style={{ color: meta.color, background: tint(meta.color, 0.12), border: `1px solid ${tint(meta.color, 0.35)}` }}
    >
      {compact ? (ability.isSpell ? ability.tier : meta.label) : kindLabel(ability)}
    </span>
  );
};

const ACTIVATION_LABELS: Record<NonNullable<Ability['activation']>, string> = {
  action: 'Action',
  'bonus action': 'Bonus action',
  reaction: 'Reaction',
  free: 'Free action',
  attack: 'Attack replacement',
  'on hit': 'On hit', extended: 'Extended casting', special: 'Special', ritual: 'Ritual'
};

/** How an ability is used, and whether it needs concentration, is a ritual or works only once per turn. */
export const ActivationTags: React.FC<{ ability: Ability; compact?: boolean }> = ({ ability, compact }) => {
  const tags = [
    ability.activation && ability.activation !== 'ritual' && ACTIVATION_LABELS[ability.activation],
    ability.alternateActivation && ACTIVATION_LABELS[ability.alternateActivation],
    ability.concentration && 'Concentration',
    ability.oncePerTurn && 'Once per turn',
    ability.ritual && 'Ritual'
  ].filter(Boolean) as string[];
  return (
    <>
      {tags.map(tag => (
        <span
          key={tag}
          className={`inline-flex items-center rounded font-display tracking-wide whitespace-nowrap text-fog border border-ash/60 bg-charcoal/40 ${compact ? 'px-1.5 py-0 text-[10px]' : 'px-2 py-0.5 text-[11px]'}`}
        >
          {tag}
        </span>
      ))}
    </>
  );
};

export const SearchField: React.FC<{
  value: string; onChange: (v: string) => void; placeholder?: string; autoFocus?: boolean; inputRef?: React.Ref<HTMLInputElement>;
}> = ({ value, onChange, placeholder = 'Search abilities…', autoFocus, inputRef }) => (
  <label className="relative flex items-center w-full">
    <Search size={15} className="absolute left-3 text-mist pointer-events-none" />
    <input
      ref={inputRef}
      autoFocus={autoFocus}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="arcane-input w-full pl-9 pr-8 py-2 text-sm"
    />
    {value && (
      <button onClick={() => onChange('')} className="absolute right-2 p-1 text-mist hover:text-parchment" aria-label="Clear search">
        <X size={14} />
      </button>
    )}
  </label>
);

export const Segmented = <T extends string>({ value, options, onChange, size = 'sm' }: {
  value: T; options: { id: T; label: React.ReactNode }[]; onChange: (v: T) => void; size?: 'xs' | 'sm';
}) => (
  <div className="inline-flex rounded-md bg-void/60 border border-gold-subtle p-0.5">
    {options.map(option => (
      <button
        key={option.id}
        onClick={() => onChange(option.id)}
        className={`rounded font-display tracking-wide transition-colors whitespace-nowrap ${size === 'xs' ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-xs'} ${
          value === option.id ? 'bg-gold/20 text-gold-bright' : 'text-fog hover:text-parchment'
        }`}
      >
        {option.label}
      </button>
    ))}
  </div>
);

/** Facet chips for a path with sub-themes (Alchemy's acid, poison…). Renders nothing for other paths. */
export const FacetChips: React.FC<{
  path: SystemPath; abilities: Ability[]; value: string; onChange: (facet: string) => void;
}> = ({ path, abilities, value, onChange }) => {
  const options = facetOptions(path);
  if (!options.length) return null;
  const chip = (id: string, label: string, count: number) => {
    const active = value === id;
    return (
      <button
        key={id}
        onClick={() => onChange(active && id !== 'all' ? 'all' : id)}
        aria-pressed={active}
        className={`rounded-full border px-3 py-1 text-xs font-display tracking-wide transition-colors whitespace-nowrap ${active ? 'text-ivory' : 'text-fog hover:text-parchment border-gold-subtle'}`}
        style={active ? { borderColor: tint(path.accent, 0.6), background: tint(path.accent, 0.18) } : undefined}
      >
        {label} <span className="text-mist">{count}</span>
      </button>
    );
  };
  return (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={`Filter ${path.name}`}>
      {chip('all', 'All', abilities.length)}
      {options.map(o => chip(o.id, o.label, abilities.filter(a => matchesFacet(a, o.id)).length))}
    </div>
  );
};

/* ------------------------------------------------------- character state */

export const LevelStepper: React.FC<{ ctl: TalentController; compact?: boolean }> = ({ ctl, compact }) => (
  <div className="inline-flex items-center gap-1.5">
    {!compact && <span className="font-display text-[11px] tracking-widest uppercase text-mist">Level</span>}
    <button
      onClick={() => ctl.setLevel(Math.max(1, ctl.level - 1))}
      disabled={ctl.level <= 1}
      className="w-6 h-6 rounded border border-gold-subtle text-fog hover:text-gold hover:border-gold/50 disabled:opacity-30 flex items-center justify-center"
      aria-label="Decrease level"
    >
      <Minus size={12} />
    </button>
    <span className="font-display text-lg text-ivory w-7 text-center tabular-nums">{ctl.level}</span>
    <button
      onClick={() => ctl.setLevel(Math.min(20, ctl.level + 1))}
      disabled={ctl.level >= 20}
      className="w-6 h-6 rounded border border-gold-subtle text-fog hover:text-gold hover:border-gold/50 disabled:opacity-30 flex items-center justify-center"
      aria-label="Increase level"
    >
      <Plus size={12} />
    </button>
  </div>
);

/** Talent budget: points spent from the level-based total. */
export const BudgetMeter: React.FC<{ ctl: TalentController; className?: string }> = ({ ctl, className = '' }) => {
  const pct = ctl.pointsTotal ? Math.min(100, (ctl.pointsSpent / ctl.pointsTotal) * 100) : 0;
  return (
    <div className={`min-w-[140px] ${className}`}>
      <div className="flex items-baseline justify-between gap-2 mb-1">
        <span className="font-display text-[11px] tracking-widest uppercase text-mist whitespace-nowrap">Talent points</span>
        <span className="font-display text-sm tabular-nums whitespace-nowrap">
          <span className={ctl.pointsLeft === 0 ? 'text-gold-bright' : 'text-gold'}>{ctl.pointsLeft}</span>
          <span className="text-mist"> left of {ctl.pointsTotal}</span>
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-void/80 overflow-hidden border border-gold-subtle/50">
        <div className="h-full rounded-full bg-gradient-to-r from-gold-dim to-gold transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};

/** A one-line name prompt. Enter confirms, Escape cancels; an empty name never commits. */
const NameField: React.FC<{
  initial?: string; placeholder: string; commitOnBlur?: boolean; onCommit: (name: string) => void; onCancel: () => void;
}> = ({ initial = '', placeholder, commitOnBlur = false, onCommit, onCancel }) => {
  const [value, setValue] = useState(initial);
  // Confirming unmounts the input, which can blur it a second time.
  const done = useRef(false);
  const finish = (commit: boolean) => {
    if (done.current) return;
    done.current = true;
    const name = value.trim();
    if (commit && name) onCommit(name); else onCancel();
  };

  return (
    <form className="flex items-center gap-1.5" onSubmit={e => { e.preventDefault(); finish(true); }}>
      <input
        autoFocus
        required
        value={value}
        onChange={e => setValue(e.target.value)}
        onFocus={e => e.target.select()}
        onBlur={() => finish(commitOnBlur)}
        onKeyDown={e => { if (e.key === 'Escape') finish(false); }}
        maxLength={40}
        placeholder={placeholder}
        aria-label={placeholder}
        className="arcane-input flex-1 min-w-0 px-2 py-1 text-sm"
      />
      <button
        type="submit"
        onMouseDown={e => e.preventDefault()}
        className="w-7 h-7 flex-shrink-0 rounded border border-gold/40 text-gold hover:text-gold-bright hover:border-gold flex items-center justify-center"
        aria-label="Confirm name"
      >
        <Check size={14} />
      </button>
    </form>
  );
};

/**
 * The build switcher on the dock. The open build sits in a card with everything
 * that acts on it; the other builds stored in this browser are listed below.
 */
export const CharacterMenu: React.FC<{ ctl: TalentController; align?: 'left' | 'right'; direction?: 'down' | 'up' }> = ({
  ctl, align = 'right', direction = 'down'
}) => {
  const [open, setOpen] = useState(false);
  /** The one prompt or confirmation showing, if any. */
  const [mode, setMode] = useState<'rename' | 'duplicate' | 'new' | 'reset' | 'delete' | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const name = ctl.activeCharacter?.name || 'Character';
  const others = ctl.characters.filter(build => build.id !== ctl.activeCharacterId);
  const pathsOf = (build: CharacterBuild) => calculateBuildEssenceSummary(build, ctl.system).learnedPathNames.join(', ') || 'No talents yet';

  const dismiss = () => { setOpen(false); setMode(null); };

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (rootRef.current?.contains(e.target as Node)) return;
      // Blur first so a name being edited is saved before the menu goes.
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      dismiss();
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const label = 'px-2 pb-1 font-display text-[11px] tracking-widest uppercase text-mist';
  const item = 'w-full flex items-center gap-2.5 px-2 py-2 text-sm font-body text-parchment hover:bg-charcoal/80 rounded text-left';
  const action = 'flex items-center gap-2 px-2 py-1.5 text-xs font-body text-parchment hover:bg-gold/10 rounded text-left disabled:opacity-40 disabled:hover:bg-transparent';
  const danger = 'arcane-btn !px-3 !py-1 text-xs !text-essence-fire !border-essence-fire/50';

  return (
    <div className="relative" ref={rootRef}>
      <button
        onClick={() => (open ? dismiss() : setOpen(true))}
        aria-expanded={open}
        title="Builds stored in this browser"
        className="arcane-btn !px-3 !py-1.5 text-xs flex items-center gap-1.5 max-w-[140px] sm:max-w-[220px]"
      >
        <span className="truncate">{name}</span>
        <ChevronDown size={13} className={`flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div
          className={`absolute z-50 w-80 max-w-[calc(100vw-2rem)] max-h-[calc(100vh-5rem)] overflow-y-auto p-3 arcane-tooltip animate-fade-in ${align === 'right' ? 'right-0' : 'left-0'} ${direction === 'down' ? 'top-full mt-2' : 'bottom-full mb-2'}`}
        >
          <div className={label}>Current build</div>
          <div className="rounded-md border border-gold/30 bg-gold/5">
            <div className="px-3 py-2.5">
              {mode === 'rename' ? (
                <NameField initial={name} placeholder="Build name" commitOnBlur
                  onCommit={next => { if (next !== name) ctl.renameCharacter(ctl.activeCharacterId, next); setMode(null); }}
                  onCancel={() => setMode(null)} />
              ) : (
                <div className="flex items-baseline justify-between gap-3">
                  <span className="truncate font-display text-base tracking-wide text-gold-bright">{name}</span>
                  <span className="font-display text-xs text-gold-dim tabular-nums whitespace-nowrap">Lvl {ctl.level}</span>
                </div>
              )}
              <div className="mt-0.5 truncate text-[11px] text-mist">
                {ctl.learnedPaths.map(path => path.name).join(', ') || 'No talents yet'}
              </div>
            </div>
            <div className="border-t border-gold/20 p-1.5">
              {mode === 'duplicate' ? (
                <div className="p-1.5">
                  <p className="text-xs text-fog mb-2">Name the copy of this build.</p>
                  <NameField initial={`${name} (Copy)`} placeholder="Name of the copy"
                    onCommit={next => { ctl.duplicateCharacter(undefined, next); dismiss(); }}
                    onCancel={() => setMode(null)} />
                </div>
              ) : mode === 'reset' || mode === 'delete' ? (
                <div className="p-1.5">
                  <p className="text-xs text-fog mb-2">
                    {mode === 'reset'
                      ? 'Forget every learned ability and reset the level?'
                      : `Delete "${name}" from this browser? This cannot be undone.`}
                  </p>
                  <div className="flex gap-2">
                    <button
                      className={danger}
                      onClick={() => {
                        if (mode === 'reset') ctl.reset();
                        else ctl.deleteCharacter(ctl.activeCharacterId);
                        dismiss();
                      }}
                    >
                      {mode === 'reset' ? 'Reset' : 'Delete'}
                    </button>
                    <button className="arcane-btn !px-3 !py-1 text-xs" onClick={() => setMode(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-0.5">
                  <button className={action} onClick={() => setMode('rename')}>
                    <Pencil size={14} className="text-gold" /> Rename
                  </button>
                  <button className={action} onClick={() => setMode('duplicate')}>
                    <Copy size={14} className="text-gold" /> Duplicate
                  </button>
                  <button className={action} onClick={() => { ctl.save(); dismiss(); }}>
                    <Download size={14} className="text-gold" /> Save to file
                  </button>
                  <button className={action} onClick={() => fileRef.current?.click()}>
                    <Upload size={14} className="text-gold" /> Load from file
                  </button>
                  {ctl.canUndo ? (
                    <button className={action} onClick={() => { ctl.undo(); dismiss(); }}>
                      <RotateCcw size={14} className="text-gold" /> Undo reset
                    </button>
                  ) : (
                    <button className={action} disabled={ctl.selectedIds.length === 0} onClick={() => setMode('reset')}>
                      <RotateCcw size={14} className="text-essence-fire" /> Reset
                    </button>
                  )}
                  <button className={action} disabled={others.length === 0} onClick={() => setMode('delete')}
                    title={others.length === 0 ? 'This is the only build' : undefined}>
                    <Trash2 size={14} className="text-essence-fire" /> Delete
                  </button>
                </div>
              )}
            </div>
          </div>

          {others.length > 0 && (
            <>
              <div className={`${label} mt-4`}>Switch to</div>
              <div className="max-h-48 overflow-y-auto">
                {others.map(build => (
                  <button key={build.id} className="w-full px-2 py-1.5 rounded text-left hover:bg-charcoal/80"
                    onClick={() => { ctl.selectCharacter(build.id); dismiss(); }}>
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate font-display text-sm tracking-wide text-parchment">{build.name}</span>
                      <span className="font-display text-xs text-gold-dim tabular-nums whitespace-nowrap">Lvl {build.level}</span>
                    </span>
                    <span className="block truncate text-[11px] text-mist">{pathsOf(build)}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="mt-3 pt-2 border-t border-gold-subtle">
            {mode === 'new' ? (
              <div className="px-2 py-1.5">
                <p className="text-xs text-fog mb-2">Name the new build.</p>
                <NameField placeholder="e.g. Boss phase 1"
                  onCommit={next => { ctl.createCharacter(next); dismiss(); }}
                  onCancel={() => setMode(null)} />
              </div>
            ) : (
              <button className={item} onClick={() => setMode('new')}>
                <Plus size={15} className="text-gold" /> New build
              </button>
            )}
            {ctl.system.version === 'v2' ? (
              <>
                <Link className={item} to={pagePath('v2', 'migration')} onClick={dismiss}>
                  <History size={15} className="text-gold" /> V1 migration guide
                </Link>
                <Link className={item} to={pagePath('v1', 'talents')} onClick={dismiss}>
                  <Sparkles size={15} className="text-gold" /> Open V1 talents
                </Link>
              </>
            ) : (
              <Link className={item} to={pagePath('v2', 'talents')} onClick={dismiss}>
                <Sparkles size={15} className="text-gold" /> Back to V2 talents
              </Link>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept=".json"
            className="hidden"
            onChange={e => {
              const file = e.target.files?.[0];
              if (file) ctl.load(file);
              e.target.value = '';
              dismiss();
            }}
          />
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------- pools */

export const RestButtons: React.FC<{ ctl: TalentController; compact?: boolean }> = ({ ctl, compact }) => (
  <div className="flex gap-2">
    <button
      onClick={ctl.fullRest}
      disabled={ctl.learnedPaths.length === 0}
      className={`arcane-btn flex items-center gap-1.5 whitespace-nowrap !text-essence-wood !border-essence-wood/40 hover:!border-essence-wood disabled:opacity-40 ${compact ? '!px-2.5 !py-1 text-[11px]' : '!px-3 !py-1.5 text-xs'}`}
      title="Refill every essence pool"
    >
      <Moon size={13} /> Long rest
    </button>
    <button
      onClick={ctl.emptyPools}
      disabled={ctl.learnedPaths.length === 0}
      className={`arcane-btn flex items-center gap-1.5 whitespace-nowrap disabled:opacity-40 ${compact ? '!px-2.5 !py-1 text-[11px]' : '!px-3 !py-1.5 text-xs'}`}
      title="Empty every essence pool"
    >
      Empty all
    </button>
  </div>
);

/* -------------------------------------------------------- ability detail */

export const LearnButton: React.FC<{ ctl: TalentController; ability: Ability; path: SystemPath; className?: string }> = ({
  ctl, ability, path, className = ''
}) => {
  const status = ctl.statusOf(ability, path.id);
  if (status === 'learned') {
    return (
      <button onClick={() => ctl.toggle(ability, path.id)} className={`arcane-btn !py-2 text-xs !text-essence-fire !border-essence-fire/40 hover:!border-essence-fire ${className}`}>
        Unlearn
      </button>
    );
  }
  return (
    <button
      onClick={() => ctl.toggle(ability, path.id)}
      disabled={status !== 'available'}
      className={`arcane-btn arcane-btn-primary !py-2 text-xs disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
    >
      {status === 'locked' ? 'Locked' : status === 'unaffordable' ? 'Not enough points' : 'Learn'}
    </button>
  );
};

export const UseButton: React.FC<{ ctl: TalentController; ability: Ability; path: SystemPath; compact?: boolean }> = ({ ctl, ability, path, compact }) => {
  if (reservesEssence(ability) || !ctl.isLearned(ability.id)) return null;
  const cost = costOf(ability);
  const pool = ctl.poolOf(path.id);
  const canUse = ctl.pool(pool.id).current >= cost;
  return (
    <button
      onClick={() => ctl.spend(ability, path.id)}
      disabled={!canUse}
      className={`rounded font-display tracking-wide inline-flex items-center gap-1 transition-all disabled:opacity-35 disabled:cursor-not-allowed ${compact ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1.5 text-xs'}`}
      style={{ color: path.accent, border: `1px solid ${tint(path.accent, 0.5)}`, background: tint(path.accent, 0.08) }}
      title={`Spend ${cost} ${pool.label} essence`}
    >
      <Zap size={compact ? 10 : 12} /> Use · {cost}
    </button>
  );
};

/** What an ability does on its path's domain: its Domain Expansion line, or that it works only there. */
export const DomainLine: React.FC<{ ability: Ability; path: SystemPath; searchTerm?: string }> = ({ ability, path, searchTerm }) => {
  if (!ability.domain) return null;
  const label = DOMAIN_LABELS[path.groupId] ?? 'Domain';
  const content = ability.domain === 'bound'
    ? `**Domain-bound.** You can use it only ${path.groupId === 'divine' ? 'on' : 'in'} your ${label}.`
    : `**${label}.** ${ability.domainText ?? ''}`;
  return (
    <div className="border-l-2 pl-3" style={{ borderColor: tint(path.accent, 0.7) }}>
      <AbilityMarkdown content={content} searchTerm={searchTerm} className="text-[15px]" />
    </div>
  );
};

/** Everything about one ability: meta row, full text, provenance. */
export const AbilityBody: React.FC<{ ctl: TalentController; ability: Ability; path: SystemPath; searchTerm?: string }> = ({
  ctl, ability, path, searchTerm
}) => {
  const tier = tierInfo(tierOf(ability));
  const lock = ctl.statusOf(ability, path.id) === 'locked' ? ctl.lockReason(ability, path.id) : null;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <KindTag ability={ability} />
        <ActivationTags ability={ability} />
        <span className="text-[11px] font-display tracking-wide text-fog">{tier.name} · Lv {tier.levelRequirement}+</span>
      </div>
      {lock && (
        <div className="flex items-center gap-2 text-xs text-fog bg-void/50 border border-gold-subtle rounded px-3 py-2">
          <Lock size={13} className="text-gold" /> {lock}
        </div>
      )}
      <AbilityMarkdown content={ability.description} searchTerm={searchTerm} className="text-[15px]" />
      <DomainLine ability={ability} path={path} searchTerm={searchTerm} />
      {(ability.author || ability.location) && (
        <p className="text-xs text-mist font-body border-t border-gold-subtle pt-3">
          {ability.author && <span className="text-gold/80">{ability.author}</span>}
          {ability.author && ability.location && ' · '}
          {ability.location}
        </p>
      )}
    </div>
  );
};

/** Centered detail window, used wherever the full text is not already on screen. */
export const AbilityModal: React.FC<{
  ctl: TalentController; ability: Ability | null; onClose: () => void;
}> = ({ ctl, ability, onClose }) => {
  useEffect(() => {
    if (!ability) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ability, onClose]);

  if (!ability) return null;
  const path = ctl.pathOf(ability.id)!;
  const status = ctl.statusOf(ability, path.id);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-void/75 backdrop-blur-[3px]" />
      <div
        className="relative w-full max-w-xl max-h-[85vh] rounded-xl border bg-obsidian shadow-arcane-lg flex flex-col animate-fade-in"
        style={{ borderColor: tint(path.accent, 0.35) }}
        onClick={e => e.stopPropagation()}
      >
        <header
          className="p-5 pb-4 flex flex-col items-center text-center border-b border-gold-subtle rounded-t-xl"
          style={{ background: `radial-gradient(90% 120% at 50% 0%, ${tint(path.accent, 0.16)}, transparent 70%)` }}
        >
          <button onClick={onClose} className="absolute top-3 right-3 p-1.5 text-mist hover:text-parchment rounded hover:bg-charcoal" aria-label="Close">
            <X size={18} />
          </button>
          <AbilityIcon ability={ability} path={path} status={status} size={64} />
          <p className="mt-3 text-[11px] font-display tracking-[0.2em] uppercase" style={{ color: path.accent }}>
            {path.name}
            {/* Its sub-themes within the path, e.g. "Alchemy · Acid · Explosives" */}
            {ability.facets?.map(id => path.facets?.find(f => f.id === id)?.label).filter(Boolean).map(label => (
              <span key={label} className="text-fog"> · {label}</span>
            ))}
          </p>
          <h2 className="font-display text-2xl text-ivory leading-tight">{ability.name}</h2>
        </header>
        <div className="flex-1 overflow-y-auto p-5">
          <AbilityBody ctl={ctl} ability={ability} path={path} />
        </div>
        <footer className="p-4 border-t border-gold-subtle flex items-center justify-center gap-3">
          <UseButton ctl={ctl} ability={ability} path={path} />
          <LearnButton ctl={ctl} ability={ability} path={path} className="min-w-[140px]" />
        </footer>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------- chrome */

export const Toast: React.FC<{ ctl: TalentController }> = ({ ctl }) => {
  if (!ctl.notice) return null;
  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[60] max-w-md w-[calc(100%-2rem)] animate-fade-in">
      <div className="arcane-tooltip px-4 py-3 flex items-start gap-3">
        <Sparkles size={16} className="text-gold mt-0.5 flex-shrink-0" />
        <p className="text-sm text-parchment flex-1">{ctl.notice}</p>
        <button onClick={ctl.dismissNotice} className="text-mist hover:text-parchment" aria-label="Dismiss"><X size={14} /></button>
      </div>
    </div>
  );
};

export const EmptyState: React.FC<{ title: string; children?: React.ReactNode }> = ({ title, children }) => (
  <div className="text-center py-10 px-4">
    <Sparkles size={22} className="text-gold/50 mx-auto mb-3" />
    <p className="font-display text-sm text-fog tracking-wide">{title}</p>
    {children && <div className="text-sm text-mist mt-1.5 max-w-sm mx-auto">{children}</div>}
  </div>
);

/* ------------------------------------------------------------- icons */

/**
 * A talent icon in a game-style frame. Passives and cantrips get round frames,
 * actives and spells square ones; the frame colour is the ability type and the
 * glow is the path colour once learned.
 */
export const AbilityIcon: React.FC<{
  ability: Ability; path: SystemPath; status?: AbilityStatus; size?: number; className?: string;
}> = ({ ability, path, status = 'available', size = 40, className = '' }) => {
  const Icon = iconFor(ability);
  const kindColor = KIND_META[kindOf(ability)].color;
  const learned = status === 'learned';
  const locked = status === 'locked';
  const round = reservesEssence(ability);
  return (
    <span
      className={`relative inline-flex items-center justify-center flex-shrink-0 transition-all duration-200 ${round ? 'rounded-full' : 'rounded-md'} ${className}`}
      style={{
        width: size,
        height: size,
        border: `${size >= 48 ? 2 : 1.5}px solid ${learned ? path.accent : tint(kindColor, locked ? 0.25 : 0.6)}`,
        background: learned
          ? `radial-gradient(circle at 50% 35%, ${tint(path.accent, 0.55)}, ${tint(path.accent, 0.12)} 70%)`
          : `radial-gradient(circle at 50% 35%, ${tint(path.accent, locked ? 0.04 : 0.14)}, rgba(10,10,15,0.95) 75%)`,
        boxShadow: learned
          ? `0 0 ${Math.round(size / 3)}px ${tint(path.accent, 0.55)}, inset 0 0 ${Math.round(size / 4)}px rgba(255,255,255,0.15)`
          : 'inset 0 1px 0 rgba(255,255,255,0.05)'
      }}
    >
      <Icon size={Math.round(size * 0.5)} style={{ color: learned ? '#faf8f2' : locked ? '#55556a' : path.accent }} strokeWidth={1.75} />
      {locked && size >= 32 && (
        <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-void border border-ash flex items-center justify-center">
          <Lock size={9} className="text-mist" />
        </span>
      )}
    </span>
  );
};

/** Section heading for a tradition, used in path lists. */
export const GroupLabel: React.FC<{ label: string; accent: string; className?: string }> = ({ label, accent, className = '' }) => (
  <h3 className={`flex items-center gap-2 font-display text-[10px] tracking-[0.2em] uppercase ${className}`} style={{ color: accent }}>
    <span className="w-1.5 h-1.5 rotate-45" style={{ background: accent }} />
    {label}
  </h3>
);

/**
 * A clickable talent node: icon, name and type. Click learns or unlearns, and the
 * info button opens the full text.
 */
export const AbilityTile: React.FC<{
  ctl: TalentController; ability: Ability; path: SystemPath; onInfo: (ability: Ability) => void; showPath?: boolean;
}> = ({ ctl, ability, path, onInfo, showPath }) => {
  const [hover, setHover] = useState(false);
  const status = ctl.statusOf(ability, path.id);
  const learned = status === 'learned';
  const kindColor = KIND_META[kindOf(ability)].color;
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => ctl.toggle(ability, path.id)}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ctl.toggle(ability, path.id); } }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`relative flex items-center gap-2.5 rounded-lg border p-2 pr-7 text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
        status === 'available' ? 'hover:-translate-y-0.5' : ''
      } ${status === 'locked' ? 'opacity-55' : ''}`}
      style={{
        borderColor: learned ? tint(path.accent, 0.7) : 'rgba(201,169,89,0.14)',
        background: learned ? `linear-gradient(135deg, ${tint(path.accent, 0.16)}, rgba(18,18,26,0.9) 70%)` : 'rgba(12,12,18,0.7)'
      }}
    >
      <AbilityIcon ability={ability} path={path} status={status} size={38} />
      <span className="flex-1 min-w-0">
        <span className={`block text-[13px] leading-snug ${learned ? 'text-ivory font-semibold' : status === 'unaffordable' ? 'text-mist' : 'text-parchment'}`}>
          {ability.name}
        </span>
        <span className="flex items-center gap-2 mt-0.5">
          <span className="text-[10px] font-display tracking-wide" style={{ color: kindColor }}>
            {ability.isSpell ? `${ability.tier} spell` : KIND_META[kindOf(ability)].label}
          </span>
          {showPath && <span className="text-[10px] font-display tracking-wide truncate" style={{ color: path.accent }}>{path.name}</span>}
        </span>
      </span>
      <button
        onClick={e => { e.stopPropagation(); onInfo(ability); }}
        className="absolute top-1.5 right-1.5 p-0.5 text-mist hover:text-gold"
        aria-label={`Read ${ability.name}`}
      >
        <Info size={13} />
      </button>
      {hover && (
        <div className="hidden lg:block absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 arcane-tooltip pointer-events-none animate-fade-in text-center">
          <p className="font-display text-sm text-ivory mb-1">{ability.name}</p>
          <p className="text-sm text-parchment/90 leading-snug">{previewText(ability.description, 200)}</p>
          {status === 'locked' && <p className="text-xs text-gold mt-2">{ctl.lockReason(ability, path.id)}</p>}
          <p className="text-[11px] text-mist mt-2">Click to {learned ? 'unlearn' : 'learn'} · ⓘ for the full text</p>
        </div>
      )}
    </div>
  );
};

/** Shortcut from a tracker to the path's full talent tree. */
export const PathLinkButton: React.FC<{ path: SystemPath; onOpenPath?: (pathId: string) => void; compact?: boolean }> = ({
  path, onOpenPath, compact
}) => {
  if (!onOpenPath) return null;
  return (
    <button
      onClick={() => onOpenPath(path.id)}
      title={`See every ${path.name} ability`}
      aria-label={`See every ${path.name} ability`}
      className={`inline-flex items-center gap-1 rounded border font-display tracking-wide whitespace-nowrap transition-colors hover:bg-charcoal ${
        compact ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-1 text-[11px]'
      }`}
      style={{ borderColor: tint(path.accent, 0.4), color: path.accent }}
    >
      <Network size={compact ? 10 : 12} /> {compact ? 'Tree' : 'All abilities'}
    </button>
  );
};

/** Opens an ability's full details. */
export const InfoButton: React.FC<{ ability: Ability; onInfo?: (ability: Ability) => void; className?: string }> = ({ ability, onInfo, className = '' }) => {
  if (!onInfo) return null;
  return (
    <button
      onClick={e => { e.stopPropagation(); onInfo(ability); }}
      className={`p-1 rounded text-mist hover:text-gold hover:bg-charcoal transition-colors flex-shrink-0 ${className}`}
      title={`Read ${ability.name}`}
      aria-label={`Read ${ability.name}`}
    >
      <Info size={14} />
    </button>
  );
};

/** Learned passives and cantrips as chips that open their details. */
export const AlwaysOnChips: React.FC<{ abilities: Ability[]; path: SystemPath; onInfo?: (ability: Ability) => void; className?: string }> = ({
  abilities, path, onInfo, className = ''
}) => {
  if (!abilities.length) return null;
  return (
    <div className={className}>
      <span className="block mb-1 text-[10px] font-display tracking-widest uppercase text-mist">Passives</span>
      <div className="flex flex-wrap items-center gap-1.5">
        {abilities.map(a => (
          <button
            key={a.id}
            onClick={() => onInfo?.(a)}
            disabled={!onInfo}
            className="inline-flex items-center gap-1 rounded-full border border-gold-subtle bg-void/40 pl-0.5 pr-2 py-0.5 text-[11px] text-fog hover:text-parchment hover:border-gold/40 disabled:hover:text-fog"
            title={onInfo ? `Read ${a.name}` : a.name}
          >
            <AbilityIcon ability={a} path={path} status="learned" size={16} />
            {a.name}
            {onInfo && <Info size={10} className="opacity-60" />}
          </button>
        ))}
      </div>
    </div>
  );
};
