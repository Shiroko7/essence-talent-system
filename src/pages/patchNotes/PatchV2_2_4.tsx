import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildV2System } from '../../talents/systems';
import { patchDate } from '../../data/patchNotes';
import { EXPANSIONS, PATCH, TOTEMS } from '../../data/patchNotes/v2-2-4';
import { AbilityChip, AbilityDialog, PathChip, Prose, Section } from './shared';
import { Found, makeLookup } from './lookup';

export default function PatchV2_2_4() {
  const system = useMemo(() => buildV2System(), []);
  const find = useMemo(() => makeLookup(system), [system]);
  const [open, setOpen] = useState<Found | null>(null);
  const chip = (path: string, name: string) => (
    <AbilityChip key={name} name={name} found={find(path, name)} onOpen={setOpen} />
  );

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

      <Section id="earth" kicker="Earth · Grandmaster" title="Endless Mountains Beyond Mountains">
        <Prose>
          <p>Raise a mountain range across your entire Favored Domain for one hour. Draw the ridges and passes yourself. Lift a fortress up to 1,000 feet above the valley or leave a road open between two peaks.</p>
          <p>The technique requires an existing Earth domain. The peaks rise and settle safely, carrying everything on the surface with them.</p>
        </Prose>
        {chip('earth', 'Endless Mountains Beyond Mountains')}
      </Section>

      <Section id="expansions" kicker="Favored Domain" title="Eight Earth techniques gain new effects">
        <p className="text-fog">These bonuses apply in your Earth domain. Open a technique to read its full effect.</p>
        <div className="divide-y divide-gold-subtle">
          {EXPANSIONS.map(name => (
            <div key={name} className="grid sm:grid-cols-[240px_1fr] gap-2 items-center py-3">
              <div>{chip('earth', name)}</div>
              <p className="text-parchment">{find('earth', name)?.ability.domainText}</p>
            </div>
          ))}
        </div>
        <Link className="inline-block text-gold hover:text-ivory" to="/?path=earth">Open the Earth path →</Link>
      </Section>

      <Section id="techniques" kicker="Earth · Grandmaster" title="Go Geon’s techniques">
        <Prose>
          <p>{chip('earth', 'Middle Mountain')} Shake a mountain in your Favored Domain, including one you raised yourself. On a failed Strength save, grounded creatures take 10d10 bludgeoning damage and fall prone with their speed reduced to 0.</p>
          <p>{chip('earth', 'Severing Mountain')} Sweep any weapon to cut a 90-foot line through the earth. Choose which creatures the salt blade strikes.</p>
          <p>{chip('earth', 'Avatar of the Mountain')} In your Favored Domain, grow to 100 feet tall for up to one minute with concentration. Gain 30 feet of melee reach, an extra 2d10 damage on weapon hits and advantage on Strength checks and saves.</p>
        </Prose>
      </Section>

      <Section id="totems" kicker="Primordial" title="Halgrim’s nine totems">
        <Prose>
          <p>Each path has its own sequence. Learn its totems in order. Pay talent points for the highest stage you know and keep every earlier totem available. Each stage counts toward progression and contributes to your Primordial Essence.</p>
          <p>Place a totem within 20 feet as a bonus action. You can keep one per path. A new Sky totem immediately replaces your previous Sky totem, for example. Each lasts up to one minute without concentration.</p>
          <p>Each totem has AC 10 + your proficiency bonus, hit points equal to three times your level and an effect radius of 10 feet per level. At level 17, that’s 51 hit points and a 170-foot radius.</p>
        </Prose>
        <div className="divide-y divide-gold-subtle">
          {TOTEMS.map(({ path, names }) => (
            <div key={path} className="grid sm:grid-cols-[100px_1fr] gap-2 items-center py-3">
              <PathChip path={system.paths.find(p => p.id === path)} />
              <div className="flex gap-2 flex-wrap">{names.map(name => chip(path, name))}</div>
            </div>
          ))}
        </div>
        <Prose>
          <p>Grounding can also interrupt a hostile effect as a reaction. If Windfury is active, Grounding replaces it, absorbs the effect and breaks. Your Sky slot is then empty.</p>
        </Prose>
      </Section>

      <Section id="shocks" kicker="Fire and Water" title="Shocks and Burning">
        <div className="flex gap-2 flex-wrap">{chip('fire', 'Flame Shock')}{chip('water', 'Frost Shock')}{chip('fire', 'Lava Burst')}</div>
        <Prose>
          <p>Use one Shock per turn as a bonus action. Flame Shock adds Burning on a failed Dexterity save. Frost Shock halves speed and prevents reactions on a failed Constitution save.</p>
          <p>Flame Shock, Searing Totem, Magma Totem, Blazing Trail and Emberstorm can each add Burning. At the start of the target’s turn, roll 1d6 fire damage per stack together. A successful Constitution save at the end of its turn clears every stack.</p>
          <p>Lava Burst needs an attack roll. A hit against a Burning target critically strikes and consumes all its stacks. A miss leaves them intact.</p>
        </Prose>
      </Section>

      <Section id="wards" kicker="Adept" title="Weapon enchantments and shields">
        <div className="flex gap-2 flex-wrap">{chip('fire', 'Flametongue')}{chip('water', 'Frostbrand')}{chip('sky', 'Lightning Shield')}{chip('earth', 'Earth Shield')}</div>
        <Prose>
          <p>Flametongue adds 1d8 fire damage on each hit. Frostbrand adds 1d8 cold damage. Each enchants one weapon, and each weapon can carry only one enchantment. The matching Supremacy applies once per hit.</p>
          <p>Lightning Shield strikes a melee attacker for 3d8 lightning damage. Earth Shield restores 3d8 hit points to the protected creature when an attack hits it. Each shield lasts 10 minutes or six triggers.</p>
        </Prose>
      </Section>

      <Section id="supremacy" kicker="Great Grandmaster" title="Supremacy of Fire and Cold">
        <div className="flex gap-2 flex-wrap">{chip('fire', 'Supremacy of Fire')}{chip('water', 'Supremacy of Cold')}</div>
        <Prose>
          <p>Add your level to each damage roll from the matching path. Fire covers all Fire abilities and Cold covers all Water abilities. Apply the bonus once to a shared area roll before saves. Each new roll of recurring damage gets the bonus again.</p>
        </Prose>
      </Section>

      <Section id="table" kicker="Since V2.2.3" title="Playing at the table">
        <Prose>
          <p>All 19 paths now publish actions, passive effects or manual cards to the <a className="text-gold" href="/reference/v2/catalog.json">tabletop catalog</a>. The ability book uses the planner’s point costs, level gates and prerequisites. Spells can also be learned independently of a path.</p>
          <p>Table entries now include shaped areas, sustained attacks, summons, transformations, portals, concealment and barriers. Upcasting uses a spell slot. The catalog distinguishes recurring effects from damage on placement.</p>
          <p>Domain expansions and clashes are optional in each combat. Declare a clash at the start of a round. The DM assigns sides before anyone rolls. See the <Link className="text-gold" to="/rules">Attunement rules</Link> for the matchups.</p>
          <p>In Puzzle Slop, placing a new totem replaces the previous one on that path. Track Burning stacks and shield charges by hand. Resolve totem pulses, terrain changes and Stone Camouflage’s invisibility at the table.</p>
        </Prose>
      </Section>

      <Section id="clarifications" kicker="Since V2.2.3" title="Rules clarifications">
        <Prose>
          <p><strong>Alchemy.</strong> Miasmic Cloud moves with you and stays centered on you.</p>
          <p><strong>Fire.</strong> Green-Flame Blade and Produce Flame now show level scaling. Flame Blade and Immolation explain duration and repeat effects. Spellfire Flare and Scorching Ray specify how to split attacks. Flaming Sphere, Wall of Fire, Fire Storm and Meteor Swarm explain placement and overlap. Continual Flame specifies its ruby dust cost.</p>
          <p><strong>Water.</strong> Shape Water specifies how many effects can last at once. Wall of Water and Wall of Ice now describe their dimensions, what happens when a section breaks and how creatures interact with the wall.</p>
        </Prose>
      </Section>
      <AbilityDialog found={open} onClose={() => setOpen(null)} />
    </article>
  );
}
