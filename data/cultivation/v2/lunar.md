# Lunar Cultivation Path

Tradition: Divine
Concept: Selûne’s moon and stars themselves: moonlight, starfire, cycles, dreams, and celestial foresight.
Facets: Moonlight, Stars, Visions, Lycanthropy

### Moonlit Verdant Beam

```yaml
id: water_adept_moonlit_verdant_beam
tier: adept
facets: moonlight
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lesbian Dragons
location: Leatrux
activation: action
use: attack
toHit: 1d20 + @spellAttack
save: conSave
damage: 6d6
damageType: radiant and poison
range: 60
condition: Blinded and poisoned 1
endsOn: sourceEnd
icon: moon-orbit
```

As an action, you fire a beam of toxic moonlight at a creature within 60 feet. Make a ranged spell attack:
- **On a hit:** The target takes 3d6 radiant damage + 3d6 poison damage and must make a Constitution saving throw against your spell save DC.
- **On a failed save:** The target is blinded and poisoned until the end of your next turn.

## Master Tier

---

### Lunar Tide

```yaml
id: water_master_lunar_tide
tier: adept
facets: moonlight
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Netherdark Emperor "Yuji" (Shadow Sect)
location: Leatrux
activation: reaction
icon: low-tide
use: effect
area: sphere 30
damage: 2d8 + @castMod
transientArea: true
includeSelf: true
note: Choose a pending Dexterity save. The wave reduces damage after the save.
play: {"confirmArea":true,"protectSave":"dexSave"}
```

As a reaction when you or creatures within 30 feet are subjected to a Dexterity saving throw against an ability that deals damage, you summon a protective wave of water guided by lunar force. All affected creatures reduce the damage taken by 2d8 + your spellcasting modifier. The water then dissipates harmlessly.

---

### Moonfall Condemnation

```yaml
id: water_master_moonfall_condemnation
tier: grandmaster
facets: moonlight
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Netherdark Emperor "Yuji" (Shadow Sect)
location: Leatrux
domain: bound
activation: action
use: save
save: dexSave
damage: 9d8
damageType: radiant and cold
onSave: half
range: 120
condition: Restrained 1
note: At 50 hit points or fewer after it, a failed Constitution save petrifies it.
endsOn: targetEnd
modifiers: {"speedCap":0}
icon: moon-claws
iconRole: control
```

As an action, you target one creature within 120 feet. A pillar of concentrated moonlight descends, requiring a Dexterity saving throw against your essence ability save DC:
- **On a failed save:** The target takes 6d8 radiant damage and 3d8 cold damage, and is restrained until the end of its next turn as lunar energy begins to calcify its limbs.
- **On a successful save:** The target takes half damage and is not restrained.

**Lunar Petrification:**
If this damage reduces the target to 50 hit points or fewer, it must immediately make a Constitution saving throw against your essence ability save DC. On a failed save, the creature is petrified into moonstone.

---

### Lunar Wind Spiral

```yaml
id: wind_master_essence_lunar_wind_spiral
tier: grandmaster
facets: moonlight
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Netherdark Emperor "Yuji" (Shadow Sect)
location: Leatrux
activation: action
use: save
save: conSave
damage: 6d8
damageType: radiant
onSave: half
range: 150
area: sphere 30
duration: 10
condition: Lifted 1
icon: swirl-ring
areaColor: "#c9bdff"
includeSelf: true
```

As an action, you target a point within 150 feet. A cylinder of swirling, moonlight-infused winds erupts in a 30-foot radius and 60-foot height for 1 minute.

**Initial Eruption:**
When the spiral appears, each creature in the area must make a Constitution saving throw against your essence ability save DC:
- **On a failed save:** The creature takes 6d8 radiant damage and is lifted 20 feet into the air until the start of its next turn.
- **On a successful save:** The creature takes half damage and is not lifted.

**Ongoing Hazard:**
Any creature that starts its turn in the area or enters it for the first time on a turn must make a Constitution saving throw, taking 3d6 radiant damage on a failed save, or half as much on a successful one (it is not lifted).

**Repositioning:**
You can use a bonus action on a subsequent turn to move the cylinder up to 30 feet.

---

### Waning Moon Sabers

```yaml
id: wind_master_essence_waning_moon_sabers
tier: master
facets: moonlight
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Netherdark Emperor "Yuji" (Shadow Sect)
location: Leatrux
domain: restore
domainText: You can use it as a bonus action instead.
domainBonus: {"activation":"bonus action"}
activation: action
use: attack
toHit: 1d20 + @spellAttack
save: conSave
damage: 1d4 + 1
damageType: radiant
range: 150
condition: Blinded 1
attacks: 3
endsOn: targetEnd
note: On a critical hit mark the save as failed.
icon: crescent-blade
```

As an action, launch up to three crescent-shaped energy blades that travel up to 150 feet. The sabers curve around cover, ignoring half and three-quarters cover.

Make a ranged spell attack for each saber:
- **On a hit:** The target takes 1d4 + 1 radiant damage and must make a Constitution saving throw or be blinded until the end of its next turn as moonlight sears its vision.
- **Critical Hit:** The target automatically fails the saving throw.

## Cantrips

## Spells

---

### Faerie Fire

```yaml
id: moon_1st_faerie_fire
tier: 1st
facets: moonlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Twilight Domain) / Druid
activation: action
concentration: true
use: save
save: dexSave
range: 60
onSave: none
condition: Faerie Fire 10
area: cube 20
icon: fairy-wand
traits: ["spell"]
areaColor: "#c9bdff"
transientArea: true
includeSelf: true
iconRole: control
modifiers: {"incomingAdvantage":"*","revealInvisible":true}
```

Creatures in a 20-foot cube within 60 feet that fail a Dexterity save glow for up to 1 minute. Attacks against them have advantage and they can't be invisible.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#faerie%20fire_xphb).

---

### Moonbeam

```yaml
id: moon_2nd_moonbeam
tier: 2nd
facets: moonlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Twilight Domain) / Paladin (Ancients)
activation: action
concentration: true
use: save
save: conSave
range: 120
damage: 2d10
damageType: radiant
onSave: half
area: sphere 5
duration: 10
zoneTrigger: again
upcast: {"dice":"1d10"}
icon: moon
traits: ["spell"]
areaColor: "#c9bdff"
includeSelf: true
```

A 5-foot-radius beam of moonlight within 120 feet deals 2d10 radiant damage on a failed Constitution save, or half on a success. You can move it each turn.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#moonbeam_xphb).

---

### See Invisibility

```yaml
id: moon_2nd_see_invisibility
tier: 2nd
facets: visions
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Twilight Domain) / Divination
activation: action
use: effect
condition: See Invisibility 600
self: true
icon: light-bulb
traits: ["spell"]
modifiers: {"detectInvisible":10000}
```

For 1 hour you see invisible creatures and objects, and into the Ethereal Plane.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#see%20invisibility_xphb).

---

### Clairvoyance

```yaml
id: v2_lunar_clairvoyance
tier: 3rd
facets: visions
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB)
concentration: true
use: effect
condition: Clairvoyance 100
self: true
icon: eyeball
traits: ["spell"]
```

An invisible sensor appears at a place within 1 mile that you know or can see, and you see or hear through it for up to 10 minutes.

Source reference: [D&D 5e (PHB) on 5e.tools](https://5e.tools/spells.html#clairvoyance_phb).

---

### Alustriel's Mooncloak

```yaml
id: moon_5th_alustriels_mooncloak
tier: 5th
facets: moonlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Alustriel / Selûne
activation: action
concentration: true
use: effect
condition: Mooncloak 10
self: true
modifiers: {"aura":20,"resistDamage":["cold","lightning","radiant"]}
icon: cloak
traits: ["spell"]
iconRole: protection
```

Moonlight fills a 20-foot emanation for up to 1 minute. You and allies there have cover and resistance to cold, lightning and radiant damage.

Source reference: [D&D 5e (Heroes of Faerûn) on 5e.tools](https://5e.tools/spells.html#alustriel's%20mooncloak_frhof).

---

### True Seeing

```yaml
id: moon_6th_true_seeing
tier: 6th
facets: visions
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Divination
activation: action
use: effect
condition: Truesight 600
range: 5
icon: all-seeing-eye
traits: ["spell"]
modifiers: {"detectInvisible":120}
```

A willing creature you touch has truesight out to 120 feet for 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#true%20seeing_xphb).

---

### Dancing Lights

```yaml
id: v2_moon_dancing_lights
tier: cantrip
facets: stars
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: D&D 5e (PHB)
activation: action
concentration: true
use: effect
range: 120
area: sphere 10
duration: 10
icon: sparkles
traits: ["spell"]
areaColor: "#c9bdff"
includeSelf: true
```

You create up to four hovering lights within 120 feet and move them each turn.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#dancing%20lights_phb).

---

### Foresight

```yaml
id: moon_9th_foresight
tier: 9th
facets: visions
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: Cleric / Divination
use: effect
condition: Foresight 4800
range: 5
modifiers: {"attackAdvantage":"*","incomingDisadvantage":"*","saveAdvantage":["*"]}
icon: eye-of-horus
traits: ["spell"]
iconRole: protection
```

For 8 hours a willing creature you touch has advantage on D20 Tests, and attacks against it have disadvantage.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#foresight_xphb).

---

### Divination

```yaml
id: moon_4th_divination
tier: 4th
facets: visions
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Divination
activation: action
ritual: true
icon: crystal-ball
shell: true
```

You ask a god one question about an event within the next 7 days and receive a truthful, possibly cryptic answer.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#divination_xphb).

---

### Dream

```yaml
id: moon_5th_dream
tier: 5th
facets: visions
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: Cleric (Twilight Domain) / Illusion
use: save
save: wisSave
damage: 3d6
damageType: psychic
onSave: none
icon: night-sleep
traits: ["spell"]
```

You enter a creature's dreams to speak with it, or to give it a nightmare that deals 3d6 psychic damage and denies it rest.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#dream_xphb).

---


### Arcane Aegis

```yaml
id: metal_1st_level_arcane_aegis
tier: 1st
facets: moonlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
use: effect
damage: 2d10
self: true
tempHp: true
icon: shield-echoes
traits: ["spell"]
```

You gain 2d10 temporary hit points. A creature that hits you in melee takes force damage equal to the temporary hit points lost.

Source reference: [Grim Hollow: Player's Guide (2024) on 5e.tools](https://5e.tools/spells.html#arcane%20aegis_grimhollowpg24).

---

### Draconic Regeneration of the Emerald Moon

```yaml
id: water_master_draconic_regeneration_emerald_moon
tier: master
facets: moonlight
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Lesbian Dragons
location: Leatrux
use: effect
range: 60
damage: 1
heal: true
essenceCost: 1
icon: regeneration
```

While under direct moonlight, you regain 1 hit point at the start of each of your turns. You can extend this regeneration to any creature within 60 feet by spending 1 essence point per creature at the start of your turn.

---

## Spells restored from V1

---


### Magic Mirror

```yaml
id: acid_5th_level_magic_mirror
tier: 5th
facets: moonlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: reaction
icon: shinto-shrine-mirror
shell: true
```

When you're targeted by a spell, you redirect it to another creature within 60 feet. A spell of 6th level or higher needs a spellcasting check.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#magic%20mirror_grimhollowpg24).

---

### Prismatic Spray

```yaml
id: acid_7th_level_prismatic_spray
tier: 7th
facets: moonlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
use: save
save: dexSave
onSave: none
area: cone 60
icon: rainbow-star
traits: ["spell"]
areaColor: "#c9bdff"
transientArea: true
```

Eight colored rays fill a 60-foot cone. Each creature that fails a Dexterity save takes 12d6 damage of a random type or suffers a random effect.

Source reference: [D&D 5e (PHB) on 5e.tools](https://5e.tools/spells.html#prismatic%20spray_phb).

---

### Prismatic Wall

```yaml
id: acid_9th_level_prismatic_wall
tier: 9th
facets: moonlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
use: effect
range: 60
area: sphere 15
duration: 100
layouts: [{"label":"Wall","kind":"wall","size":90,"height":30,"width":1},{"label":"Sphere","kind":"sphere","size":15,"width":1}]
icon: radiations
traits: ["spell"]
areaColor: "#c9bdff"
includeSelf: true
```

An opaque wall or sphere of seven colored layers rises within 60 feet. Each layer deals damage or a condition to creatures that pass through it.

Source reference: [D&D 5e (PHB) on 5e.tools](https://5e.tools/spells.html#prismatic%20wall_phb).

---

### Dream of the Blue Veil

```yaml
id: v2_lunar_dream_of_the_blue_veil
tier: 7th
facets: visions
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (TCE)
use: effect
condition: Dream of the Blue Veil 3600
self: true
icon: night-sky
traits: ["spell"]
```

You and up to eight willing creatures fall asleep and wake on another world of the Material Plane after 6 hours.

Source reference: [D&D 5e (TCE) on 5e.tools](https://5e.tools/spells.html#dream%20of%20the%20blue%20veil_tce).

---

### Moment of Prescience

```yaml
id: v2_lunar_moment_of_prescience
tier: 8th
facets: visions
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Arcana Unleashed)
activation: reaction
icon: crystal-eye
use: effect
self: true
condition: Prescience 1
options: [{"name":"Your failed test","condition":"Treat as a natural 20"},{"name":"Incoming attack","condition":"Treat as a natural 1"}]
note: Announce the replacement and correct the result at the table.
```

As a reaction, you turn your failed D20 Test into a 20, or an attack roll against you into a 1.

Source reference: [D&D 5e (Arcana Unleashed) on 5e.tools](https://5e.tools/spells.html#moment%20of%20prescience_au).

---

## The moon and the stars

---

### Moonsight

```yaml
id: lunar_initiate_moonsight
tier: initiate
facets: moonlight
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: expansion
domainText: Both ranges double.
icon: night-vision
use: effect
self: true
condition: Moonsight
modifiers: {"sightFeet":60,"extendSightFeet":30}
domainBonus: {"modifiers":{"sightFeet":120,"extendSightFeet":60}}
note: Extends radius vision. Resolve magical darkness by hand.
```

You have darkvision out to 60 feet, or 30 feet farther if you already have it, and you can see through magical darkness out to 10 feet.

---

### Shower of Stars

```yaml
id: lunar_initiate_shower_of_stars
tier: initiate
facets: stars
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
activation: action
domain: expansion
domainText: The cone is 60 feet.
domainBonus: {"size":60}
use: save
save: dexSave
damage: 3d6
damageType: radiant
onSave: half
area: cone 15
condition: Disadvantage on next attack 1
endsOn: targetEnd
modifiers: {"nextAttackDisadvantage":"*"}
icon: falling-star
areaColor: "#c9bdff"
transientArea: true
iconRole: control
```

As an action, you fling a spray of tiny shooting stars in a 15-foot cone. Each creature there makes a Dexterity saving throw against your essence ability save DC. On a failure, it takes 3d6 radiant damage and has disadvantage on its next attack roll before the end of its next turn. On a success, it takes half as much damage only.

---

### Phases of the Moon

```yaml
id: lunar_master_phases_of_the_moon
tier: master
facets: moonlight
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
activation: bonus action
concentration: true
icon: concentric-crescents
use: effect
self: true
condition: Phases of the Moon 4
endsOn: targetEnd
play: {"phases":[{"name":"New Moon","icon":"moon","detail":"Become invisible at turn start until attacking, dealing damage or casting a spell."},{"name":"Crescent Moon","icon":"moon","detail":"Fly at walking speed, hover, and Dash, Disengage or Dodge as a bonus action."},{"name":"Half Moon","icon":"moon","detail":"On your turn, regain HP equal to half the damage you deal."},{"name":"Full Moon","icon":"moon","detail":"Take one extra action. The effect ends after this turn."}]}
modifiers: {"invisible":"turn"}
```

As a bonus action, you mark yourself with the rising moon for up to 1 minute. You start at New Moon and move to the next phase at the end of each of your turns, other than the turn you mark yourself. You keep what each earlier phase gave you. The technique ends at the end of your Full Moon turn.
- **New Moon:** At the start of each of your turns, you have the Invisible condition. The condition ends immediately after you make an attack roll, deal damage, or cast a spell.
- **Crescent Moon:** You have a flying speed equal to your walking speed and can hover. You can take the Dash, Disengage, or Dodge action as a bonus action.
- **Half Moon:** When you deal damage on your turn, you regain hit points equal to half the damage dealt.
- **Full Moon:** You can take one additional action on your turn.

---

### Moonburst

```yaml
id: lunar_master_moonburst
tier: master
facets: moonlight
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: expansion
domainText: You choose which creatures in the area it affects.
domainBonus: {"choose":100}
activation: action
use: save
save: dexSave
damage: 6d8
damageType: radiant
onSave: half
range: 120
area: sphere 20
icon: star-struck
areaColor: "#c9bdff"
transientArea: true
includeSelf: true
```

As an action, a globe of chilling moonlight explodes in a 20-foot-radius sphere centered on a point within 120 feet. Each creature there makes a Dexterity saving throw against your essence ability save DC, taking 6d8 radiant damage on a failure or half as much on a success. Magical darkness in the area ends.

---

### Selûne's Unveiling

```yaml
id: lunar_grandmaster_full_moon
tier: grandmaster
facets: moonlight
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: bound
activation: bonus action
use: effect
self: true
condition: Full Moon 10
icon: sunbeams
```

As a bonus action on your Consecrated Ground, you flood the entire domain with moonlight for 1 minute. While it shines, nothing there can stay hidden: no creature can benefit from the Invisible condition or hide, illusions are visibly false, magical darkness ends, creatures on the Ethereal Plane are visible, and shapechangers return to their true form and can't change shape. Any number of allies you can see there are exempt from any of these effects you choose.

---

### Great Wolf of Selûne

```yaml
id: lunar_grandmaster_great_wolf_of_selune
tier: grandmaster
facets: lycanthropy
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
activation: action
icon: wolf-head
use: effect
self: true
toggleCondition: true
condition: Great Wolf of Selune 600
modifiers: {"appearance":"wolf-head","sightFeet":120}
note: You occupy a 50-foot square. Use again to revert. Only your wolf actions and Lunar abilities and passives remain available.
play: {"form":{"ac":"13 + @prof","maxHp":"10 * @level","size":10,"sizeFeet":50,"speed":60,"strength":28,"values":{"str":28,"dex":16,"con":24},"actions":[{"id":"wolf-bite","name":"Bite","kind":"attack","range":10,"roll":"1d20 + @prof + max(@strMod, @castMod)","amount":"2d10 + 2d6 + max(@strMod, @castMod)","damageType":"piercing + radiant","condition":{"name":"Grappled"},"note":"The 2d6 are radiant. Escape against your essence save DC.","traits":["weapon"],"icon":"fangs"},{"id":"wolf-claw","name":"Claw","kind":"attack","range":10,"roll":"1d20 + @prof + max(@strMod, @castMod)","amount":"2d6 + max(@strMod, @castMod)","damageType":"slashing","note":"You may push the target up to 10 feet. Multiattack is one Bite and two Claws.","traits":["weapon"],"icon":"claw-slashes"},{"id":"wolf-howl","name":"Howl of the Hunted Moon","kind":"save","dc":"@spellDc","save":"wisSave","amount":"6d8","damageType":"psychic","onSave":"half","area":{"shape":"circle","size":120},"condition":{"name":"Frightened","rounds":1,"endsOn":"sourceEnd"},"transientArea":true,"chooseTargets":100,"icon":"wolf-howl","note":"Bonus action. Recharge 5-6."}]}}
```

As an action, you transform into the Great Wolf of Selûne, a Gargantuan celestial wolf that occupies a 50-foot square, for 1 hour, or until you revert as a bonus action. You use the statistics below, but you keep your Intelligence, Wisdom, and Charisma scores, your personality, and your memories.

| AC | Hit Points | Speed | Str | Dex | Con |
|---|---|---|---|---|---|
| 13 + your PB | 10 × your level | 60 ft. | 28 | 16 | 24 |

**Senses.** Darkvision 120 ft. You have advantage on Wisdom (Perception) checks that rely on smell.

**Multiattack.** As an action, you make one Bite and two Claw attacks. Each uses your Strength or essence ability modifier, whichever is higher, for its attack and damage rolls, and bonuses to attack and damage rolls from your weapons and magic items apply to it.

| Attack | Reach | Damage | On a Hit |
|---|---|---|---|
| Bite | 10 ft. | 2d10 piercing + 2d6 radiant | The target has the Grappled condition (escape DC equals your essence ability save DC). |
| Claw | 10 ft. | 2d6 slashing | You can push the target up to 10 feet away from you. |

**Howl of the Hunted Moon (Recharge 5–6).** As a bonus action, you howl. Each creature you choose within 120 feet makes a Wisdom saving throw against your essence ability save DC. On a failure, it takes 6d8 psychic damage and has the Frightened condition until the end of your next turn. On a success, it takes half as much damage only.

**Reverting.** When the form drops to 0 hit points, you revert with the hit points you had before you transformed, and any excess damage carries over to you. You also revert if you fall unconscious or die.

**Limits.** While transformed, you can use only what this form gives you, the weapon and magic item bonuses above, and abilities from the Lunar path.

---

### Starburst

```yaml
id: v2_lunar_starburst
tier: cantrip
facets: stars
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Kobold Press Deep Magic
activation: action
use: save
save: chaSave
damage: 1d8
damageType: radiant
onSave: none
range: 60
area: cube 5
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d8"}
icon: star-prominences
traits: ["spell"]
areaColor: "#c9bdff"
transientArea: true
includeSelf: true
```

A mote of starlight explodes in a 5-foot cube within 60 feet for 1d8 radiant damage on a failed Charisma save.

Source reference: [Kobold Press Deep Magic on 5e.tools](https://5e.tools/spells.html#starburst_kpdm).

---

### Moonbeam Form

```yaml
id: v2_lunar_moonbeam_form
tier: 3rd
facets: moonlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Expanding Codex
activation: reaction
use: effect
condition: Moonbeam Form 1
self: true
iconRole: movement
icon: ghost
traits: ["spell"]
```

As a reaction when you take damage or are restrained, you become a beam of moonlight for 1 round, immune to nonmagical weapons, passing through tiny openings, and flying 90 feet.

Source reference: [Kobold Press Expanding Codex on 5e.tools](https://5e.tools/spells.html#moonbeam%20form_expccodex).

---

### Fount of Moonlight

```yaml
id: v2_lunar_fount_of_moonlight
tier: 4th
facets: moonlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
condition: Fount of Moonlight 100
self: true
modifiers: {"resistDamage":["radiant"],"strikeBonus":{"trait":"melee","damage":"2d6"}}
icon: shining-sword
traits: ["spell"]
iconRole: protection
```

For up to 10 minutes you resist radiant damage and your melee attacks deal an extra 2d6 radiant damage. As a reaction when hurt, you can blind the attacker on a failed Constitution save.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#fount%20of%20moonlight_xphb).

---

### Field of Stars

```yaml
id: v2_lunar_field_of_stars
tier: 4th
facets: stars
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Belzor's Magical Manifesto
activation: action
use: save
save: dexSave
range: 60
damage: 2d6
damageType: radiant
onSave: half
area: sphere 5
layouts: [{"label":"Four motes","kind":"bursts","size":5,"count":4}]
icon: stars-stack
traits: ["spell"]
areaColor: "#c9bdff"
transientArea: true
includeSelf: true
```

Four motes of starlight float within 60 feet for 1 minute. A creature moving near one sets it off for 2d6 radiant damage on a failed Dexterity save, or half on a success.

Source reference: [Belzor's Magical Manifesto on 5e.tools](https://5e.tools/spells.html#field%20of%20stars_belzormm).

---

### Crown of Stars

```yaml
id: v2_sun_crown_of_stars
tier: 7th
facets: stars
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 4d12
damageType: radiant
range: 120
icon: crown
sustain: true
sustainStatus: {"rounds":600,"activation":"bonus action","uses":7}
traits: ["spell"]
```

Seven motes of light orbit you for 1 hour. As a bonus action you hurl one as a ranged spell attack within 120 feet for 4d12 radiant damage.

Source reference: [D&D 5e XGE on 5e.tools](https://5e.tools/spells.html#crown%20of%20stars_xge).

---

### Summon Star

```yaml
id: v2_lunar_summon_star
tier: 8th
facets: stars
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Deep Magic
activation: action
concentration: true
use: save
save: wisSave
range: 90
onSave: none
condition: Charmed 10
area: sphere 60
chooseTargets: 100
icon: moebius-star
traits: ["spell"]
areaColor: "#c9bdff"
transientArea: true
includeSelf: true
```

A star in humanoid form, equal to a deva, appears within 90 feet and obeys you for up to 1 minute. Others who see it are charmed on a failed Wisdom save.

Source reference: [Kobold Press Deep Magic on 5e.tools](https://5e.tools/spells.html#summon%20star_kpdm).

---

### Moonfall

```yaml
id: v2_lunar_moonfall
tier: 8th
facets: moonlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Belzor's Magical Manifesto
activation: action
use: effect
damage: 12d12
damageType: bludgeoning
range: 500
area: sphere 100
icon: falling-boulder
traits: ["spell"]
areaColor: "#c9bdff"
transientArea: true
includeSelf: true
```

A stone moon appears 1,500 feet above a point within 500 feet and falls 500 feet each turn, crushing creatures in its path. Its impact deals 12d12 bludgeoning damage within 100 feet.

Source reference: [Belzor's Magical Manifesto on 5e.tools](https://5e.tools/spells.html#moonfall_belzormm).

---

### Supernova

```yaml
id: v2_lunar_supernova
tier: 9th
facets: stars
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Belzor's Magical Manifesto
activation: action
use: save
save: conSave
damage: 30d8
damageType: radiant
onSave: half
condition: Blinded 1
area: sphere 60
icon: sun-radiations
range: 10000
includeSelf: true
traits: ["spell"]
areaColor: "#c9bdff"
transientArea: true
```

A point of light you can see explodes for 30d8 radiant damage in a 60-foot radius, blinding creatures on a failed Constitution save, or half on a success.

Source reference: [Belzor's Magical Manifesto on 5e.tools](https://5e.tools/spells.html#supernova_belzormm).

---

### Keen Scent

```yaml
id: lunar_initiate_moonblood
tier: initiate
facets: lycanthropy
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: expansion
domainText: The range is 300 feet.
icon: snout
use: roll
toHit: 1d20 + @perception
play: {"rollAdvantage":true}
note: Smell within 120 ft. Ask the DM about unseen creatures.
range: 120
domainBonus: {"range":300}
```

You have advantage on Wisdom (Perception) checks that rely on smell. You can smell creatures within 120 feet of you: you know the location of any creature you can smell, even if it's invisible or hidden.

---

### Aspect of the Moon

```yaml
id: lunar_adept_moonbound_form
tier: master
facets: lycanthropy
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: expansion
domainText: You're one size larger, and your reach is 10 feet longer.
domainBonus: {"modifiers":{"sizeFactor":2,"speedDelta":15},"reach":10}
activation: bonus action
use: effect
self: true
condition: Moonbound Form 600
toggleCondition: true
modifiers: {"speedDelta":15}
icon: falcon-moon
iconRole: utility
```

As a bonus action, you take the hybrid shape of a wolf for 1 hour, or until you end it (no action required) or are knocked unconscious. Your speed increases by 15 feet, your unarmed strikes become claws and fangs that deal 2d8 slashing or piercing damage, and your carrying capacity and the weight you can push, drag, or lift are doubled.

---

### Moonblood

```yaml
id: lunar_adept_moonblood
tier: adept
facets: lycanthropy
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
use: effect
self: true
damage: 2 * @level
tempHp: true
icon: pierced-heart
```

When you take a hybrid shape, you gain temporary hit points equal to twice your character level. Whenever you finish a short rest in that shape, you regain them. Any of these temporary hit points that remain disappear when the shape ends.

---

### Hunter's Moon

```yaml
id: lunar_adept_hunters_moon
tier: adept
facets: lycanthropy
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: expansion
domainText: The range is 5 miles.
domainBonus: {"range":26400}
activation: bonus action
use: effect
range: 60
condition: Scented 600
icon: wolf-trap
```

As a bonus action, you take the scent of a creature you can see or smell. For 1 hour, you know the direction and distance to it while it's within 1 mile of you.

---

### Howl of the Pack

```yaml
id: lunar_master_selunes_pack
tier: master
facets: lycanthropy
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: expansion
domainText: The range is 300 feet.
domainBonus: {"size":300}
activation: bonus action
alliesOnly: true
endsOn: source
icon: love-howl
areaColor: "#c9bdff"
includeSelf: true
iconRole: protection
use: effect
area: sphere 120
condition: Selune's Pack 1
note: You and allies within 120 feet have advantage on saves.
transientArea: true
modifiers: {"saveAdvantage":["*"]}
play: {"confirmArea":true}
```

As a bonus action, you howl. You and each ally within 120 feet of you who can hear you have advantage on saving throws until the start of your next turn.

---

### Howl

```yaml
id: v2_lunar_howl
tier: cantrip
facets: lycanthropy
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Heliana's Guide to Monster Hunting
activation: action
icon: hound
use: effect
range: 1000
condition: Howl 1
note: Choose the recipient. Exchange the message at the table.
```

A howl carries for 1,000 feet. One creature you're familiar with understands your meaning if it hears it, and can answer the same way.

Source reference: [Heliana's Guide to Monster Hunting on 5e.tools](https://5e.tools/spells.html#howl_helianasguidetomonsterhunting).

---

### Labyrinthine Howl

```yaml
id: v2_lunar_labyrinthine_howl
tier: 5th
facets: lycanthropy
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Deep Magic
activation: action
use: save
save: wisSave
damage: 7d8
damageType: psychic
onSave: none
area: sphere 60
chooseTargets: 100
icon: maze
traits: ["spell"]
areaColor: "#c9bdff"
transientArea: true
```

Enemies within 60 feet that fail a Wisdom save believe savage beasts are hunting them in a labyrinth. Each either takes 7d8 psychic damage, or falls prone and is stunned until the end of your next turn.

Source reference: [Kobold Press Deep Magic on 5e.tools](https://5e.tools/spells.html#labyrinthine%20howl_kpdm).

---

### Moonfire

```yaml
id: v2_lunar_moonfire
tier: 1st
facets: moonlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: bonus action
use: save
save: dexSave
range: 60
damage: 2d8
damageType: radiant
onSave: half
condition: Moonfire 1
endsOn: targetEnd
upcast: {"dice":"1d8"}
icon: lunar-wand
traits: ["spell"]
modifiers: {"revealInvisible":true}
```

A beam of lunar light strikes a creature within 60 feet. On a failed Dexterity save, it takes 2d8 radiant damage, sheds dim light, can't benefit from invisibility until the end of its next turn, and takes 1d8 more radiant damage then (half the initial damage on a success).

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#moonfire_wow).

