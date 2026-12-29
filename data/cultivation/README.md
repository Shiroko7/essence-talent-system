# Cultivation paths

The canonical catalog intended for V2 groups campaign-relevant paths into **Primordial**, **Divine**, and **Immortal** families. Markdown under `v2/` is the source of truth; `bun run generate:cultivation` builds the TypeScript modules and checks the roster. Family sizes are intentionally uneven. Each family shares one Essence pool: every learned path in it adds to the pool, and any learned ability in the family can spend from it. Tier prerequisites still apply per path. The family's internal ID stays `human` for the Immortal family, so saved builds keep loading. The pre-redesign sixteen-path source is retained in [`archive/v2.2/`](archive/v2.2/) for reference.

Each named spell or cantrip belongs to exactly one path. The generator rejects duplicate spell and cantrip titles and duplicate ability IDs. Spellcasting paths need at least one cantrip and one leveled spell; Heart is explicitly marked as a custom-talent path without a spell list.

The catalog contains 377 custom talent entries (254 active and 123 passive), 51 cantrips, and 521 leveled spells, for 949 entries. Path totals range from 24 to 78 entries. These counts measure available choices; they do not rate mechanical power.

| Family | Path | Active / passive | Cantrips | Spells | Total |
| --- | --- | ---: | ---: | ---: | ---: |
| Primordial | Wood | 6 / 5 | 4 | 31 | 46 |
| Primordial | Fire | 11 / 5 | 5 | 27 | 48 |
| Primordial | Earth | 14 / 9 | 2 | 23 | 48 |
| Primordial | Metal | 15 / 1 | 2 | 15 | 33 |
| Primordial | Water | 17 / 6 | 3 | 32 | 58 |
| Primordial | Sky | 16 / 5 | 4 | 29 | 54 |
| Divine | Lunar | 13 / 4 | 3 | 24 | 44 |
| Divine | Navigation | 12 / 6 | 1 | 13 | 32 |
| Divine | Providence | 8 / 2 | 3 | 28 | 41 |
| Divine | Love | 2 / 0 | 2 | 20 | 24 |
| Divine | Tempest | 11 / 1 | 1 | 18 | 31 |
| Divine | Undertow | 7 / 3 | 2 | 20 | 32 |
| Divine | Ruin | 16 / 3 | 1 | 27 | 47 |
| Divine | Crypt | 9 / 2 | 3 | 24 | 38 |
| Divine | Tyranny (sealed) | 6 / 2 | 2 | 23 | 33 |
| Divine | Pestilence | 9 / 4 | 2 | 25 | 40 |
| Divine | Shadow | 6 / 6 | 1 | 35 | 48 |
| Immortal | Alchemy | 26 / 12 | 2 | 38 | 78 |
| Immortal | Crafting | 6 / 31 | 2 | 22 | 61 |
| Immortal | Heart | 28 / 12 | 1 | 0 | 41 |
| Immortal | Mysteries | 4 / 1 | 2 | 26 | 33 |
| Immortal | Wisdom | 12 / 3 | 3 | 21 | 39 |

## Path boundaries

- **Sky and Tempest:** Sky governs local air, pressure, flight, mist, sound carried through air, and direct lightning such as Lightning Bolt and Chain Lightning. Tempest governs weather systems, storm fronts, rain, thunder, dangerous seas, and lightning channeled as a storm’s strike, such as Call Lightning, Stormshot, and Ride the Lightning.
- **Tempest, Water, and Undertow:** Tempest is the sea you can see: Umberlee's weather, waves, and wrath at the surface. Undertow is the sea that takes you: Yhal'etsu's lightless deep below the last light, with ink, crushing pressure, tentacles, and drowning. Water is the element that runs through both, so water that is simply conjured or shaped stays in Water (Control Water, Watery Sphere, Wall of Water), and Maelstrom stays in Tempest with the sea in upheaval.
- **Shadow and Undertow:** Shadow's darkness is absence and the Shadow Weave, so Hunger of Hadar stays there. Undertow's darkness is ink: it blinds, stains, and hides a predator.
- **Crafting** teaches six independent lines of creation from Initiate to Great Grandmaster. Each rank lets a maker build projects of that tier or lower with the appropriate tools and materials. Melee weapons, armor, ranged weapons and spell items also gain enhancement limits of +1 through +5, rising to +6 at level 20. Vehicles and Constructs have their own lines. The six lines, Field Repair and six active techniques occupy 37 cards. Field Repair doubles only HP restored by a repair tool check. Steady Hand stays in Navigation. Metalcrafting and Woodcraft stay with their elements. Crafting shares the Immortal pool and has no domain.
- **Alchemy and Pestilence:** Alchemy transforms and refines substances, including acids, medicines, crafted poisons, and body grafts; restorative cures such as Lesser and Greater Restoration live here. Pestilence governs venom, disease, contagion, curses, and resistance to them.
- **Poison and venom:** if it grows in a body or spreads like a sickness, it is Pestilence's **venom** (Toxic Skin Secretion, Venomous Touch, contagion). If it was brewed, measured, and delivered by needle, vial, or a dose in food, it is Alchemy's **poison** (Lethargy Draught, Mindfog, Purple Worm Extract).
- **Lunar and Navigation:** Both belong to Selûne. Lunar holds moonlight, falling stars, tides, dreams, and foresight. Navigation reads constellations, charts routes, and guides travelers and vehicles across land, sea, sky, and underground. Its Great Grandmaster ritual guides a vehicle through open space and across existing Astral crossings. Locate Creature moved from Lunar and Storm Navigator from Tempest.
- **Navigation, Tempest, and Water:** Tempest raises the storm and Water is the sea itself; Navigation holds the course through both. Water Walk stays in Water and Wind Walk in Sky, because they are that element at work, and Phantom Steed stays in Shadow. Tempest keeps Lightning Insight, because weather-sense is its own portfolio.
- **Lunar and Shadow:** Lunar covers Selûne’s moon, stars, cycles, dreams, reflection, and celestial foresight. Shadow covers Shar’s darkness, concealment, absence, and the Shadow Weave. Neither path absorbs the other.
- **Love and Providence:** Love concerns affection, attraction, beauty, devotion, and emotional bonds, including kinship with beasts (Animal Friendship, Speak with Animals, Dominate Beast). Providence concerns endurance, hope, martyrdom, protection, and freedom from restraint.
- **Love and Heart:** Love is about bonds between people, and between people and beasts. Heart is personal discipline made physical through martial arts, unarmed practice, weapon technique, and trained movement. Heart Exchange, taught by Ha Yeon-ae in Sirius, is a Heart technique even though it binds two people. Techniques may channel Essence without becoming spells.
- **Immortal paths:** Alchemy is a learned craft of formulas and material transformation, so it stays distinct from the Primordial and Divine families. Its alchemical spells remain with Alchemy, along with transformation spells such as Enlarge/Reduce, Animal Shapes, True Polymorph, and Mass Polymorph, and volatile reactions such as Chromatic Orb and Chaos Bolt. Heart contains Stone Fist I–V (d4 through d12), Radiant Vein Blade I–V, and other martial talents, along with True Strike as an exceptional strike cantrip; it has no leveled spells.
- **Mysteries:** Mysteries is the human grasp of what cannot be put into words: space folded, time pried loose, and the illusory made real. It holds teleportation and planar travel (Dimension Door, Teleport, Plane Shift, Gate), extradimensional spaces (Rope Trick, Magnificent Mansion, Demiplane), gravity turned upside down (Reverse Gravity), and time (Haste, Slow, Temporal Shunt, Time Stop, Paradox, Time Ravage). Its Grandmaster technique, Fishing the Moon from the Well, is inspired by Er Gen's novels, where a hand neither illusory nor real draws a soul out of its reflection. The talents below it each hold one part of that technique, following Xu Qing's breakdown of it: space (Mouth of the Well), illusory reality (Illusory and Real), and conviction (Unshaken Conviction). All four are taught by the Shadow Sect in Sirius.
- **Mysteries and Lunar:** Lunar keeps Selûne's real moon, stars, dreams, and foresight, including Foresight, Moment of Prescience, and Dream of the Blue Veil. Mysteries takes the moon only as a reflection in a well. Teleport, Time Stop, and Paradox moved from Lunar to Mysteries.
- **Mysteries and Sky:** Sky keeps flight and moving through the air, including Misty Step, which carries you on silvery mist. Haste moved to Mysteries, because speeding up time is not about air.
- **Mysteries, Shadow, and Pestilence:** Shadow keeps concealment, illusion made of darkness, and the Ethereal (Etherealness, Sequester, Creation). Pestilence keeps disease and decay, but Time Ravage moved to Mysteries because it ages its target through time. Magic itself (Counterspell, Dispel Magic) is Mystra's Weave and stays out of the catalog.
- **Mysteries and Alchemy:** Alchemy turns something into something else. Mysteries makes something from nothing, moves it elsewhere, or moves it in time.
- **Heart and Shadow:** Netherdark Fist stays in Shadow because its defining theme is void and darkness, despite its martial form. Heart holds techniques whose defining identity is embodied martial discipline.
- **Ruin:** Murder and assassination (Bhaal), pain (Loviatar), and strife (Cyric) share one portfolio. There is no separate Pain path; Loviatar’s suffering-based talents are assigned here. Ruin also holds death and retribution spells such as Speak with Dead, Antilife Shell, and Hellish Rebuke.
- **Ruin, Crypt, and Tyranny:** Ruin is the killing: murder, pain, and strife. Crypt is Myrkul’s death as an ending, what comes after: corpses, bones, the dead who serve, decay, and the weariness of the grave. Its necromancy spells moved there from Ruin, Pestilence, and Wood: Chill Touch, Toll the Dead, Speak with Dead, Blight, Circle of Death, Finger of Death, Abi-Dalzim’s Horrid Wilting, and Wail of the Banshee. Tyranny is Bane’s rule by fear and command. It is sealed: the tree shows it, but no one can learn it until it opens in the campaign.
- **Mysteries and Ruin:** Mage Hand is Mysteries, as space moved at a distance; Ruin keeps no utility cantrip.
- **Wisdom:** Memory, names, history, and deduction. Following Reverend Insanity's wisdom path, deduction needs evidence: Wisdom works from what the cultivator has already seen, never from information the DM has to invent. Mysteries is what cannot be put into words; Wisdom is what has been. Lunar keeps the future (foresight and prophecy), and Wisdom keeps the past. Names define what a thing is: they can strengthen an ally or shackle an enemy, as with the oaths and titles of the Naming Supreme Deity in *A Regressor's Tale of Cultivation*, but they never grant full control. Befuddlement moved from Pestilence to Wisdom, because it wipes out what a mind holds.
- **Lunar and Alchemy:** Lunar holds lycanthropy as Selûne's gift to good and neutral lycanthropes: wolf-kin hybrid forms such as Aspect of the Moon, and the pack's howl. Alchemy keeps general animal shaping by craft, such as Animal Shapes and Polymorph.
- **Wood:** Wood focuses on plants, growth, and the wild spirits of the land, such as Commune with Nature, Conjure Woodland Beings, and Find Familiar. Spells about bonding with animals belong to Love and animal-shaping to Alchemy, so Wood does not become a catch-all nature path. Shapechange is the one exception: as the druid’s capstone, it stays with Wood, where V1 also placed it.

Sun is not a separate path in this model. Explicitly solar spells were left out instead of being placed under Lunar. The retained Flame Strike belongs to Fire, while Crown of Stars belongs to Lunar. General occult-knowledge spells without a clear fit were also pruned rather than gathered under a catch-all path. Wisdom later took only the ones about memory, names, history, and knowledge put to use, such as Identify, Legend Lore, and Modify Memory.

The former Void label is now **Shadow**, matching Shar’s darkness and shadow portfolio. The former Moon label is now **Lunar**, broad enough to include Selûne’s stars, cycles, dreams, and prophecy. Reading the stars has its own path, **Navigation**.

## Sources and saved builds

The 5e spell entries link to 5e.tools and include concise effect summaries with their source. Spells from partnered and community books, such as Grim Hollow, Kobold Press, or The Elements and Beyond, only open on 5e.tools once that homebrew is loaded in its Homebrew manager. Every custom talent names an author and a location, so players know who taught it and where: a sect, tribe, person, or deity, and Sirius, Leatrux, or Phudara / Isle of Whispers. Deity and portfolio techniques (Bhaal, Cyric, Loviatar, Ilmater, Talona, Shar, Selûne, and Kelemvor) are learned in Leatrux. Undertow's techniques come from Yhal'etsu, a god candidate beneath the Forbidden Sea in Sirius. Wisdom is taught by Harphonia "Harpy" in Sirius. Spells and cantrips instead name their sourcebook as the author and have no location. The current cultivation build uses the shared Essence budget. It reconciles saved V2.3 configurations by surviving ability IDs and shows a notice for retired selections. Abilities that changed tier or moved path keep their IDs; `RETIERED_TALENT_IDS` and `MOVED_TALENT_IDS` in `src/utils/cultivationUtils.ts` list them, and a saved build holding one is re-checked on load. Anything whose tier no longer opens is removed with a notice and its Essence refunded. The moved abilities are Haste, Teleport, Time Stop, Paradox, Time Ravage, and Mage Hand (now Mysteries), eight necromancy spells (now Crypt, listed under Path boundaries), Heart Exchange (now Heart), Locate Creature and Storm Navigator (now Navigation), and Befuddlement (now Wisdom). Water's Echoes of the Deep talent was renamed Tidespeech and kept its ID, since Echoes of the Deep is now an Undertow spell.

Spells restored from the V1 essences keep their V1 IDs so V1 characters carry them over. When V2 knows a V1 ability under a different ID (a spell that moved path, or one V1 listed under two essences), `RENAMED_V1_IDS` in `src/utils/cultivationUtils.ts` maps the old ID to the new one. Eight V1 spells are retired in V2: Dragon’s Breath, Ember Belly, Elemental Exhalation, Songal’s Elemental Suffusion, Conjure Minor Elementals, Draconic Transformation, Primordial Power, and Lightning Arrow. Reverse Gravity, which V1 listed under Air and Earth, returns in Mysteries.

Run `bun run generate:cultivation` to validate and regenerate the catalog. `bun run build` runs the complete project generation and production build.

## Tags

Optional YAML fields show as tags beside an ability's kind:

```yaml
activation: action     # bonus action, reaction; techniques also: free, attack, on hit
concentration: true
ritual: true
oncePerTurn: true      # techniques only, never on a reaction
```

A spell's tags and summary come from its 5etools entry, linked in its `Source reference` line. The generator rejects spell-style stat blocks (Casting Time, Range, Components…) in a technique's text.

## Table fields

Optional fields tell a virtual tabletop how to resolve an ability. [Puzzle Slop](https://github.com/Shiroko7/puzzle-slop) reads them from the catalog. Write formulas against the table's 5e stat list, such as `@spellAttack`, `@spellDc`, `@castMod`, `dexSave` and `level`:

```yaml
icon: sandstorm            # a game-icons.net icon name
use: save                  # attack, save, effect or roll
toHit: 1d20 + @spellAttack # attack: the roll to hit; roll: what is rolled
dc: "@spellDc"             # save: the difficulty (default: @spellDc)
save: conSave              # save: the stat the target rolls; attack, effect: a save it asks once it lands
damage: 3d6                # attack, save, effect: what it takes off (formulas too: 10 * @prof + 10)
damageType: slashing
onSave: half               # half or none
heal: true                 # an effect that gives hit points back
tempHp: true               # an effect that gives temporary hit points
self: true                 # an effect used on its user, with no target to pick
range: 60                  # feet
area: sphere 20            # sphere, cone, cube or line, in feet (line 60x5 sets its width)
duration: 10               # rounds the area stays; none: until the end of the user's turn
condition: Blinded 1       # a condition it puts on, and for how many rounds (1 to 14400; none: until taken off)
note: 1d12 instead if it is missing any hit points   # what the table cannot count by itself
```

How each kind is resolved on the table:

- **attack**: the user rolls `toHit` against the target's AC, then the damage on a hit. With `save`, a creature it hits then owes that save against its `condition`.
- **save**: the user rolls the damage; each target owes the save, and the DM resolves it.
- **effect**: it always lands: damage, healing (`heal`) or temporary hit points (`tempHp`). An effect with only a `condition` is a buff or a mark (`self: true` puts it on the user). An effect with only an `area` marks a zone out, such as burning ground. With `save`, a creature it lands on then owes that save against its `condition`.
- **roll**: `toHit` is rolled in the tray and logged, nothing more (a damage reduction, a check, a table to roll on).

Weapon techniques give only their extra damage, as an effect used on the creature the weapon hit. An attack without `damage` rolls only to hit, with a note to roll the weapon's own damage.

An ability without these fields still shows on the table, as a card that its owner resolves by hand. That suits abilities with nothing to roll: utility cantrips, rituals, senses and movement.

### Reusing mechanics across paths

See the [Fire test guide and source differences](../../docs/fire-table.md). Author these fields on an ability in the path Markdown. The board receives the compiled catalog.

- `afterHit: {"trait":"weapon"}` targets the creature just hit. Add `"adjacent":true` to choose a second creature within `range` of it. A passive with `slotDice: 1d12` and matching `damage` spends a slot for one die per level.
- `upcast: {"attacks":3}` gives three attacks at base level and one more per higher level. `speedStep` increases a condition's speed bonus per level. `scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d8"}` adds dice as a stat increases.
- `sustain: true` and `focusRounds` turn a concentration attack into an activation followed by attacks. For a self condition, `options` can offer an array of alternative names and modifiers.
- `zoneTrigger: later` defers a timed area's first save until the player chooses occupants. Use `again` to save at placement too, or `detonate` to resolve once on demand. `turnStartDamage` is an automatic damage roll at turn entry. `@groupMax` reads the path maximum.
- `attackAdvantage` and `nextAttackDisadvantage` accept a trait or `*`. Use `acBonus` for an additive bonus. A passive can specify `onDamage` with a type, condition name, duration and attack advantage.

### Placed areas

A ranged save or effect can offer up to 16 named `layouts` in `action.layouts`. Supply a basic `area` of type cube or sphere as a fallback. The caster chooses a layout and places it within `range`. Measurements use feet.

```yaml
use: effect
range: 60
area: cube 5
duration: 100
layouts:
  - { label: Straight wall, kind: wall, size: 30, width: 1, height: 10, color: "#24bce7" }
  - { label: Ring, kind: ring, size: 10, width: 1, height: 20, color: "#24bce7" }
```

- For a `wall`, `size` is maximum length. Add `step` for fixed panel lengths. For a `ring`, `dome` or `sphere` it is maximum radius. Use `width` for thickness and `height` for wall or ring height.
- A timed wall or ring with `zoneTrigger: again` can define `side` as the distance a damaging side reaches. The initial save applies on the wall itself. Later damage on that side uses the same amount without another save.
- For a `cube`, `size` is the edge length. Use `cubes` for a connected group or `bursts` for several spheres, each of radius `size`. Set `count` and `transientArea: true` for these multi-part layouts.

### Icon colours and shapes

The tabletop uses the same palette for every path. In `scripts/catalog.ts`, `iconPalette` maps the first listed damage type to a colour. Keep the main hit first for mixed damage. The secondary hit does not add another colour. Healing is green, protection gold, movement teal, control violet, summons pink and utility silver. If a non-damaging ability needs an explicit category, add `iconRole: protection` or another role (`healing`, `movement`, `control`, `summon`, `utility`). This field has no rules effect.

Use `icon` to choose the silhouette. For custom artwork, supply SVG paths in a 32-unit square following `scripts/water-art.ts`. Give each ability a distinctive silhouette legible at 24 pixels. The first path is filled, then optional light linework, coloured strokes and light highlights. Leave colour out of the geometry. Illustrated icons and game-icons.net masks both take the same palette.

### Field validation

Fields other than `icon`, `iconRole`, `passive` and `shell` need `use`. Only a save or an effect covers an area, and a duration needs an area. `heal`, `tempHp` and `self` are for effects. A `save` on an attack or an effect needs a `condition`. Keep a condition's name under 40 characters and a note under 500. Write values without `: ` or ` #`, since the block is YAML.

### Passive abilities, conditions and action choices

Set `shell: true` for an explicitly manual card, including a passive that should be posted to the Combat log. A mechanical passive instead has a `passive` block. Its modifiers apply while learned. An action can apply the same fields through a `condition` and a `modifiers` block. These examples are separate entries.

```yaml
passive:
  swimAsWalk: true
```

```yaml
use: effect
self: true
condition: Protective aura 10
modifiers:
  aura: 120
  resistDamage: [fire, force]
  saveAdvantage: [explosion, concussion]
```

Use ordinary YAML indentation inside structured fields and quote a formula that starts with `@`. Distances are in feet. The generator checks the structure before publishing.

- A timed condition normally ends at the start of its bearer's turn. Set `endsOn` to `source`, `sourceEnd` or `targetEnd` for the source's turn start, source's turn end or target's turn end. Use `evenOnSave: true` for a condition that also applies on a successful save.
- Defenses use damage type lists in `resistDamage`, `immuneDamage` or `vulnerableDamage`. An `aura` shares defenses with friendly creatures in its radius. `saveAdvantage` lists action traits, and `nextAttackDisadvantage` names one attack trait. Give the triggering action its own `traits` list, such as `[weapon]` or `[explosion]`.
- Movement fields are `speedDelta`, `speedFactor`, `speedCap`, `swimAsWalk` and `swimSpeed`. Set `ac` for an armour class override.
- For a leveled spell, add `upcast: {"dice":"1d8"}` to increase the main roll and all distance bands by 1d8 per level above base. For an effect resolved by hand, supply `upcast: {"details":["2 soldiers","3 soldiers","4 soldiers"]}` with one label per level from the base through ninth. Combine both fields to describe a secondary effect alongside the scaled roll. Omit `upcast` for fixed effects.
- The catalog publishes one shared counter per family. `essenceCost` overrides the normal activation cost without changing what a learned ability contributes or reserves. Essence can pay the tier cost for a spell at base level only. Upcasting requires a spell slot of the chosen level. Ritual casting waives the payment. A passive can still have a clickable action and its own payment.
- On an area, `alliesOnly: true` filters by side. Use `includeSelf: true` to allow the caster in a self-centered area. `chooseTargets` lets the player pick up to the given number of creatures in the area, capped at 100. `turnStartHeal` heals at turn entry. `followsUser: true` makes a timed healing circle move with its caster. Set `durationFormula` instead of `duration` to calculate rounds from a formula. `"@groupMax"` gives the learned path's maximum Essence. The catalog supplies `groupValue` when a free lower active stage still adds its full cost.
- A ranged effect with `teleport: true` moves the user to a point. A self effect with `negateHit: true` reverses a recent damaging attack. A self effect can spend one unit of a ranked resource. `@rank` is the selected stat's one-based index. Temporary hit points can expire after `tempHpRounds`.

```yaml
use: effect
self: true
tempHp: true
tempHpRounds: 600
damage: 10 * @rank + @castMod
resource:
  label: Spell slot
  stats: [slots1, slots2, slots3]
```

- An attack's `distanceAmounts` is a list of `{range: 10, amount: 5d6}` entries in increasing range order. The first band containing the target wins. Beyond the last band use the normal `damage`.
- A creation can include `strength`, writable `stats`, condition immunities in `blockConditions` and a short `description`. Set `boundToLife` for a companion that vanishes if its maker dies. A `mount` uses the board’s riding rules and `mount.timed` makes its duration apply.
- To offer different bodies, give each option a name and a complete `summon` with the same key. The catalog publishes them as `summonOptions`, leaving the base creature usable on older tables. For groups, `count` pieces cost `count × limit.units` against `limit.stat`. Puzzle Slop can combine up to three different weights from the same summon, such as one Large and one smaller object for a modifier of +3. The normal simultaneous maximum still applies. Use `upcast.summonStep` to add creatures per slot level or `upcast.summonDice` to add damage dice.
- For a `summon`, reuse a `key` across `op: create`, `op: swap` and `op: burst`. Creation takes a name, rounds, simultaneous maximum (`max`), formulas for `ac`, `maxHp` and `speed`, and an `attacks` list. Optional `utilities` give the summon self effects with an ID, name and nested condition. Set damage types in `immune`, `resist` and `vulnerable`. `channel` lists the kinds of learned abilities usable through the summon. An upgrade names a `learned` ID and can change `max`, `rounds`, add `paired` attacks or a `dim` radius. A burst uses an area save with an `amount` formula evaluated on the consumed summon. See [Tide's Reflection Art](v2/water.md#tides-reflection-art-i-thalassios) for all three operations.

[Water testing checklist and rules questions](../../docs/water-table.md)

## The catalog for tabletops

The build publishes the whole V2 catalog as `/reference/v2/catalog.json` (`scripts/catalog.ts`, format `puzzle-slop-addon/1`). For each ability it gives:

- the kind and the text;
- the cost in Essence points and the lowest level the ability opens at;
- its prerequisites, as groups of ids of which one must be learned (the tier before it in the path, the stage before it in a series);
- the higher stages that make it free (`freeWith`);
- the action built from its table fields.

It also gives the Essence points a character has at each level. A table enforces learning from those numbers, so a change here reaches it with the next deploy and nothing is copied by hand.

## Facets

A path can declare facets, its sub-themes, in its header. The talent tree then shows a filter chip for each:

```markdown
Tradition: Immortal
Concept: The transformation, refinement, and recombination of substances.
Facets: Acid, Medicine, Poison, Explosives, Transmutation
```

Every entry in that file, spells and cantrips included, then names one or more of them in its YAML:

```yaml
facets: acid, explosives
```

Tags are the facet labels in lowercase with spaces and symbols as hyphens: "Body & Mind" is `body-mind`. The generator rejects an untagged entry in a faceted path, a tag that isn't in the path's list, and tags in a path without a Facets line. There is no "Other" chip. The facets of each path and the rules for choosing them are in [`docs/cultivation-paths-design.md`](../../docs/cultivation-paths-design.md#facets).

## Staged techniques

A technique learned in stages (Stone Fist I to V) names its series and how its stages relate, in every stage's YAML:

```yaml
series: stone_fist
stages: replace        # or add
```

Stages number themselves in tier order, one per tier with no gaps. Each stage needs the one before it: a later stage stays locked until the earlier one is learned, and unlearning a stage also removes every stage after it. A series is one technique, so only its highest learned stage costs points: Stone Fist I through III cost 3 together. Learning Radiant Vein Blade IV raises the series cost from 3 to 4. Each active stage adds its own cost to the Essence pool. Radiant Vein Blade I through IV contribute 10 Immortal Essence, and learning V brings the total to 15. Only the highest stage holds Essence, and only if it is a passive. With `stages: replace`, each stage is a stronger copy of the one before (Stone Fist, Toxic Skin Secretion), so the character sheet shows only the highest learned stage. With `stages: add`, each stage is its own ability (Netherdark Fist, Radiant Vein Blade, Tide's Reflection Art, Vital Essence Sublimation I–IV), and the sheet shows them all. On the talent tree, each series gets its own row, so its stages line up across the tier columns. The generator rejects a series with one stage, a gap between tiers, a series id used in two paths, and stages that mix `replace` and `add`. A saved build holding a stage without the ones before it gets them added if it can afford them; otherwise the later stages are removed with a notice.

For a sequence of weapon attacks, `play.strike.chain` lists the ordered IDs. A hit opens the next stage on the next turn. Set `chainTiming` to `attack` for sequences that may also advance on the same turn. Each stage costs one existing attack and its own Essence. A miss or a skipped turn breaks the sequence. Extra saves never decide which form opens.

## Domain lines

For paths that have a domain, at least 40% of techniques below Grandmaster answer it (Favored Domain, Consecrated Ground, or Sanctum). Two optional fields in an entry's YAML block mark them:

```yaml
domain: expansion      # or: restore, bound
domainText: Its damage dice are d10s.
```

A **Domain Expansion** works everywhere and adds its `domainText` line on the domain; a **restore** is a nerfed technique whose `domainText` gives back its full strength there; the app prints it under the ability with the family's domain label. A **bound** technique works only on the domain. Spells and cantrips never get a domain line. The generator rejects a domain line on a spell or cantrip, a Domain Expansion or restore without text, text without a kind, and anything domain-bound below Grandmaster. Undertow is the first path with domain lines; the design and its modifier catalogue are in [`docs/domain-expansion-design.md`](../../docs/domain-expansion-design.md). Essence left is still stored per path, and each family pool shows the sum, so older saves need no conversion.

### Learned upgrades and combat modifiers

- `upgrades` is a list keyed by `learned` ability ID. Each learned entry adds `radius` feet to a circle, multiplies the base range by `rangeFactor`, or adds `bonusDice` to the main amount. The base values remain valid on their own.
- `attacks` declares a fixed volley of 2 to 10 attack rolls. Pick one target per attack. A repeated target is allowed.
- The optional `play` object supplies additional table rules. Use `mobileSave` for a moving start-of-turn save area, `confirmArea` for a range preview before committing, and `protectSave` for reducing damage on a pending save.
- `link` describes a concentration network with a formula for the recipient limit and learned upgrades to reach, duration and granted actions. `linkedAction` uses that network. `summonGroup` lets a single cast create several separately controlled summons.
- `phases` names the steps shown on a timed condition. `form` supplies a new HP pool, AC, physical stats and actions. Only the source path and its passives remain available alongside those actions.
- Use a shared `menu` label to collect independently learned abilities on one button. Each can still have its own `toggleCondition`.
- `halfOnMiss` halves only the initial attack damage. `zeroBurst` defines a lethal hit save, the blast save, ordered scaling stats, a die, damage type and a radius per step. See Suicide Fuse.
- On a delayed concentration area, `growthDie` adds one die per caster turn and makes ending concentration detonate the area.
- A condition may set `appearance` to a game icon, `absent` to hide its bearer from players, `sizeFactor` to change its footprint, or `advantageStats` and `disadvantageStats` for checks and saves. A strike bonus can use `penalty` for a damage die to subtract.
- `endDamage` contains dice and damageType, with optional perRank scaling. A failed save can set `repeatSave` to start or end and optionally set `repeatDisadvantage`.
- A condition can set `walkSpeed` in feet, `statSet` (fixed sheet values), `statDelta` (a map from sheet IDs to signed adjustments), or `strikeBonus` with a required attack `trait`, an optional integer `hit` bonus and optional `damage` such as `"1"` or `"2d4"`. Extra dice use the attack's damage type.
- `incomingAdvantage` and `incomingDisadvantage` match an attack trait or `*` on attacks against the bearer. `saveAdvantage` also accepts `*` for every save and `concentration` for checks to sustain an effect.
- A timed attack may set `sustainStatus.uses` to 1 through 100. Activation pays once. Each subsequent attack spends one use, hit or miss.
