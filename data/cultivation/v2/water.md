# Water Cultivation Path

Tradition: Primordial
Concept: Water, ice, mist, tides, and fluid adaptation.
Facets: Water, Ice

### Frost Shock

```yaml
id: water_initiate_frost_shock
tier: initiate
facets: ice
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
icon: frost-shock
activation: bonus action
use: save
play: {"damageMark":{"name":"Frostbite","stacks":1,"die":6,"type":"cold"}}
save: conSave
damage: 2d8
damageType: cold
onSave: half
range: 60
condition: Frost Shock 1
endsOn: targetEnd
modifiers: {"speedFactor":0.5}
note: On failure, add one Frostbite after damage. The target cannot take reactions until the end of its next turn. You can use only one Shock per turn.
```

As a bonus action, choose a creature within 60 feet. On a failed Constitution save it takes 2d8 cold damage, its speed is halved and it cannot take reactions until the end of its next turn. On a success it takes half damage only. On a failed save, add one stack of Frostbite after dealing damage. You can use only one Shock per turn.

---

### Tidespeech

```yaml
id: water_initiate_echoes_of_the_deep
icon: circling-fish
tier: initiate
facets: water
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
use: effect
self: true
condition: Tidespeech
toggleCondition: true
```

You can communicate with aquatic creatures or spirits of water, allowing you to understand their language and gain information about underwater locations or hidden treasures.

---

### Ice Form

```yaml
id: water_initiate_ice_form
icon: ice-golem
iconRole: protection
tier: initiate
facets: ice
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
activation: bonus action
use: effect
self: true
condition: Ice Form 10
modifiers:
  resistDamage: [cold, fire]
  speedDelta: -10
```

As a bonus action, you can turn your body into ice for 1 minute. You gain resistance to cold and fire damage and your movement speed is reduced by 10 feet.

---

### Tide's Reflection Art I (Thalassios)

```yaml
id: water_adept_tides_reflection_art_i
icon: mirror-mirror
tier: initiate
series: tides_reflection_art
stages: add
facets: water
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Phudara / Isle of Whispers
activation: bonus action
use: effect
range: 30
summon:
  op: create
  key: water-clone
  name: Water Clone
  rounds: 10
  max: 1
  ac: "@spellDc"
  maxHp: floor(@maxHp / 2)
  speed: "@swim"
  immune: [cold]
  resist: [fire]
  vulnerable: [lightning]
  channel: [spell, cantrip]
  attacks:
    - id: melee
      name: Melee
      range: 10
      roll: 1d20 + @spellAttack
      amount: 1d8 + @castMod
      damageType: cold
    - id: ranged
      name: Ranged
      range: 60
      roll: 1d20 + @spellAttack
      amount: 1d6 + @castMod
      damageType: cold
  utilities:
    - id: dash
      name: Dash
      condition:
        name: Dash
        rounds: 1
        modifiers: {speedFactor: 2}
    - id: dodge
      name: Dodge
      condition: {name: Dodge, rounds: 1}
    - id: disengage
      name: Disengage
      condition: {name: Disengage, rounds: 1}
  upgrades:
    - learned: water_adept_tides_reflection_art_ii
      max: 2
      paired: true
    - learned: water_adept_tides_reflection_art_iii
      max: 3
      rounds: 100
      dim: 60
note: Choose a visible, unoccupied space. Command the clone as a bonus action.
```

As a bonus action, you summon a Water Clone in an unoccupied space you can see within 30 feet. The clone lasts for 1 minute or until destroyed. The clone is linked to your senses, allowing you to cast spells through it as if you were in its space.

**Clone Statistics:**
- **Armor Class:** Your spell save DC (8 + proficiency bonus + spellcasting modifier)
- **Hit Points:** Equal to half your hit point maximum
- **Speed:** Equal to your swimming speed
- **Damage Resistances:** Fire
- **Damage Immunities:** Cold
- **Damage Vulnerabilities:** Lightning

**Commanding the Clone:**
As a bonus action, you can command the clone to move and take one of the following actions:
- **Melee Spell Attack:** Reach 10 ft., dealing 1d8 + your spellcasting modifier cold damage.
- **Ranged Spell Attack:** Range 60 ft., dealing 1d6 + your spellcasting modifier cold damage.
- **Utility:** Take the Dash, Dodge, or Disengage action.

### Restorative Rain

```yaml
id: water_initiate_restorative_rain
icon: heavy-rain
tier: initiate
facets: water
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
activation: action
use: effect
area: sphere 20
durationFormula: "@groupMax"
turnStartHeal: 1
followsUser: true
note: Follows you for one round per point of maximum Water Essence. Heals every creature in the rain at the start of its turn.
```

As an action, you create a 20-foot radius of gentle rain centered on you that lasts for a number of rounds equal to your maximum Water essences. At the start of each of their turns while in the rain, they regain 1 hit point.


---

## Adept Tier

---

### Frostbrand

```yaml
id: water_adept_frostbrand
tier: adept
facets: ice
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
icon: frostbrand
activation: bonus action
use: effect
self: true
enchantRounds: 300
damage: 1d8
damageType: cold
note: Choose an equipped weapon. Replaces its previous enchantment.
```

As a bonus action, enchant one equipped weapon for 30 minutes. Every hit with that weapon deals an extra 1d8 cold damage. This damage comes from the Water path. A new enchantment replaces the previous one on that weapon.

---

### Aqua Agility

```yaml
id: water_adept_aqua_agility
icon: swimfins
iconRole: movement
tier: adept
facets: water
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
passive:
  swimAsWalk: true
```

Your swimming speed equals your walking speed. Additionally, you gain the ability to breathe underwater and move through water at your normal speed without penalty.

---

### Tidal Surge

```yaml
id: water_adept_tidal_surge
icon: heart-drop
tier: adept
facets: water
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
activation: action
use: effect
damage: 3d8 + @castMod
heal: true
transientArea: true
area: sphere 30
alliesOnly: true
```

You can summon a powerful wave of water that heals and revitalizes. As an action, you create a wave that washes over allies in a 30-foot radius, restoring hit points equal to 3d8 + your spellcasting ability modifier.

---

### Glacial Shield

```yaml
id: water_adept_glacial_shield
icon: ice-shield
tier: adept
facets: ice
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
activation: reaction
use: effect
damage: 10 * @rank + @castMod
tempHp: true
self: true
tempHpRounds: 600
resource:
  label: Spell slot
  stats: [slots1, slots2, slots3, slots4, slots5, slots6, slots7, slots8, slots9]
```

As a reaction, you can spend one spell slot and encase yourself in a barrier of ice, granting you temporary hit points equal to ten times the spell level used plus your spell casting modifier. This lasts for 1 hour.

---

### Hydroportation

```yaml
id: water_adept_hydroportation
icon: water-splash
tier: adept
facets: water
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
activation: bonus action
use: effect
range: 60
teleport: true
note: Check that you touch water or mist and can see the destination within water or mist.
```

As a bonus action, you can teleport up to 60 feet to a space you can see within a body of water or mist. You must be in contact with the water or mist to use this ability.

---

### Misty Escape

```yaml
id: wind_adept_misty_escape
icon: fog
tier: adept
facets: water
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
activation: reaction
use: effect
self: true
negateHit: true
resource:
  label: Spell slot
  stats: [slots1, slots2, slots3, slots4, slots5, slots6, slots7, slots8, slots9]
```

When you take damage, you can use your reaction to turn into a cloud of mist, causing the attack to miss. You must spend a spell slot of 1st level or higher to use this ability.

---

### Tide's Reflection Art II (Thalassios)

```yaml
id: water_adept_tides_reflection_art_ii
icon: ice-bomb
tier: adept
series: tides_reflection_art
stages: add
facets: water
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Phudara / Isle of Whispers
activation: reaction
use: save
save: dexSave
damage: floor(@maxHp / 4)
damageType: cold
onSave: half
transientArea: true
area: sphere 10
traits: [explosion]
summon:
  op: burst
  key: water-clone
  amount: floor(@maxHp / 2)
note: Pick one of your clones. The burst deals half of that clone's maximum hit points before saves.
```

As a reaction, you can cause one of your Water Clones to detonate in a 10-foot radius burst of frigid water. Each creature in range must make a Dexterity saving throw, taking cold damage equal to half the clone's maximum hit points on a failed save, or half as much on a successful one.

In addition, you can now summon up to two Water Clones simultaneously. When they attack together, their attack damage increases by one damage die.

## Master Tier

---

### Aura of the Deep Bulwark

```yaml
id: water_master_aura_of_the_deep_bulwark
icon: trident-shield
iconRole: protection
tier: master
facets: water
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Kwon Jae-Hwan
location: Sirius
activation: action
use: effect
self: true
condition: Aura of the Deep Bulwark 10
modifiers:
  aura: 120
  resistDamage: [fire, force]
  saveAdvantage: [explosion, concussion]
note: Check untagged sources for an explosion or concussive blast.
```

As an action, you radiate a massive, pressurized sphere of dampening aqueous vapor extending from you in a 120-foot radius for 1 minute.

While inside this aura, you and friendly creatures gain resistance to fire damage and force damage. In addition, affected creatures have advantage on saving throws against spells, traps, munitions, and hazards that produce an explosion or concussive blast (such as *Fireball*, *Shatter*, explosive barrels, or demolition charges).

---

### Tide's Reflection Art III (Thalassios)

```yaml
id: water_adept_tides_reflection_art_iii
icon: twin-shell
tier: master
series: tides_reflection_art
stages: add
facets: water
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Selûne
location: Phudara / Isle of Whispers
activation: bonus action
use: effect
summon:
  op: swap
  key: water-clone
```

As a bonus action, you can instantly swap places with one of your Water Clones without provoking opportunity attacks.

In addition, your mastery deepens:
- You can now summon up to three Water Clones simultaneously.
- Your Water Clones last for 10 minutes.
- Your Water Clones emit dim moonlight in a 60-foot radius around them.

## Adept Tier

---

### Cleansing Totem

```yaml
id: water_adept_cleansing_totem
tier: adept
series: water_totems
stages: add
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
facets: water
activation: bonus action
icon: cleansing-totem
use: effect
range: 20
summon: {"op":"create","key":"totem-water","replaceExisting":true,"name":"Cleansing Totem","rounds":10,"max":1,"ac":"10 + @prof","maxHp":"3 * @level","speed":"0","immune":["poison","psychic"],"attacks":[],"pulse":{"id":"pulse","name":"Cleansing · Pulse","radius":"10 * @level","mode":"cleanse","icon":"healing-shield","activation":"initiative 20","note":"Remove one random harmful condition from each chosen ally.","harmful":["Blinded","Burning","Frostbite","Charmed","Deafened","Frightened","Grappled","Incapacitated","Paralyzed","Petrified","Poisoned","Prone","Restrained","Stunned","Unconscious","Slowed","Silenced","Bleeding","Confused","Weakened","Dazed","Exhaustion","Cursed","Diseased","Chilled","Frozen"]}}
note: On initiative count 20, end one random harmful condition on each ally in range. Determine the condition separately for each ally.
```

As a bonus action, place this totem in an unoccupied space within 20 feet. It immediately replaces your previous Water totem and lasts for 1 minute, until destroyed, or until you die.

**Cleansing Totem** · Small object

| AC | Hit points | Speed | Effect radius |
| --- | --- | --- | --- |
| 10 + your PB | 3 × your level | 0 ft. | 10 ft. × your level |

The totem is immune to poison and psychic damage and all conditions. It automatically fails Strength and Dexterity saving throws. You count as an ally.

**Pulse.** On initiative count 20, end one random harmful condition on each ally in range. Determine the condition separately for each ally.

## Master Tier

---

### Healing Stream Totem

```yaml
id: water_master_healing_stream_totem
tier: master
series: water_totems
stages: add
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
facets: water
activation: bonus action
icon: healing-stream-totem
use: effect
range: 20
summon: {"op":"create","key":"totem-water","replaceExisting":true,"name":"Healing Stream Totem","rounds":10,"max":1,"ac":"10 + @prof","maxHp":"3 * @level","speed":"0","immune":["poison","psychic"],"attacks":[],"pulse":{"id":"pulse","name":"Healing Stream · Pulse","radius":"10 * @level","mode":"heal","icon":"splashy-stream","activation":"initiative 20","note":"Choose allies to heal.","amount":"1d6 + @castMod"}}
note: On initiative count 20, roll 1d6 + your Essence ability modifier. Each ally in range regains that many hit points.
```

As a bonus action, place this totem in an unoccupied space within 20 feet. It immediately replaces your previous Water totem and lasts for 1 minute, until destroyed, or until you die.

**Healing Stream Totem** · Small object

| AC | Hit points | Speed | Effect radius |
| --- | --- | --- | --- |
| 10 + your PB | 3 × your level | 0 ft. | 10 ft. × your level |

The totem is immune to poison and psychic damage and all conditions. It automatically fails Strength and Dexterity saving throws. You count as an ally.

**Pulse.** On initiative count 20, roll 1d6 + your Essence ability modifier. Each ally in range regains that many hit points.

## Grandmaster Tier

---

### Spirit Link Totem

```yaml
id: water_grandmaster_spirit_link_totem
tier: grandmaster
series: water_totems
stages: add
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
facets: water
activation: bonus action
icon: spirit-link-totem
use: effect
range: 20
summon: {"op":"create","key":"totem-water","replaceExisting":true,"name":"Spirit Link Totem","rounds":10,"max":1,"ac":"10 + @prof","maxHp":"3 * @level","speed":"0","immune":["poison","psychic"],"attacks":[],"pulse":{"id":"pulse","name":"Spirit Link · Pulse","radius":"10 * @level","mode":"equalize","icon":"linked-rings","activation":"initiative 20","note":"Choose two willing allies to divide their current hit points equally."}}
note: On initiative count 20, choose two willing allies in range. Divide their combined current hit points equally between them. The ally with fewer hit points receives any odd point. If either share exceeds an ally’s maximum, give the excess to the other ally.
```

As a bonus action, place this totem in an unoccupied space within 20 feet. It immediately replaces your previous Water totem and lasts for 1 minute, until destroyed, or until you die.

**Spirit Link Totem** · Small object

| AC | Hit points | Speed | Effect radius |
| --- | --- | --- | --- |
| 10 + your PB | 3 × your level | 0 ft. | 10 ft. × your level |

The totem is immune to poison and psychic damage and all conditions. It automatically fails Strength and Dexterity saving throws. You count as an ally.

**Pulse.** On initiative count 20, choose two willing allies in range. Divide their combined current hit points equally between them. The ally with fewer hit points receives any odd point. If either share exceeds an ally’s maximum, give the excess to the other ally.

## Great Grandmaster Tier

---

### Supremacy of Cold

```yaml
id: water_greatgrandmaster_supremacy_of_cold
tier: greatgrandmaster
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
facets: water, ice
icon: supremacy-of-cold
shell: true
```

Add your level to each damage roll you make with a Water Essence ability, including recurring damage. Apply the bonus once per roll before saving throws, even when several creatures share the roll.

## Cantrips

---

### Frostbite

```yaml
id: water_cantrip_frostbite
icon: brain-freeze
tier: cantrip
facets: ice
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: action
use: save
save: conSave
damage: 1d6
damageType: cold
onSave: none
range: 60
condition: Disadvantage on next weapon attack
modifiers:
  nextAttackDisadvantage: weapon
```

A creature within 60 feet takes 1d6 cold damage on a failed Constitution save and has disadvantage on its next weapon attack.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#frostbite_xge).

---

### Ray of Frost

```yaml
id: water_cantrip_ray_of_frost
icon: ice-bolt
tier: cantrip
facets: ice
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 1d8
damageType: cold
range: 60
condition: Speed -10 ft 1
endsOn: source
modifiers:
  speedDelta: -10
```

A ranged spell attack within 60 feet deals 1d8 cold damage and reduces the target's speed by 10 feet until your next turn.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#ray%20of%20frost_xphb).

---

### Shape Water

```yaml
id: water_cantrip_shape_water
icon: water-recycling
tier: cantrip
facets: water, ice
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: action
use: effect
range: 30
area: cube 5
layouts:
  - { label: Water cube, kind: cube, size: 5, color: "#24bce7" }
includeSelf: true
duration: 600
note: The cube marks the affected water. Remove it after instantaneous movement or when dismissing the effect. Track the two-effect limit by hand.
```

Choose visible water within 30 feet that fits in a 5-foot cube. Move it up to 5 feet or redirect its flow instantly without dealing damage. Alternatively, animate it into simple shapes, change its color or opacity uniformly, or freeze it if no creatures are in it. These changes last 1 hour. You can maintain up to two lasting effects at once and dismiss one as an action.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#shape%20water_xge).

## Spells

---

### Create or Destroy Water

```yaml
id: water_1st_level_create_or_destroy_water
upcast: {"details":["10 gallons or 30 ft cube","20 gallons or 35 ft cube","30 gallons or 40 ft cube","40 gallons or 45 ft cube","50 gallons or 50 ft cube","60 gallons or 55 ft cube","70 gallons or 60 ft cube","80 gallons or 65 ft cube","90 gallons or 70 ft cube"]}
icon: water-gallon
tier: 1st
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
use: effect
self: true
condition: Draw the effect 1
play: {"interaction":{"kind":"draw"}}
note: Opens the drawing tool. Mark the affected region or edit a piece by hand.
```

You create up to 10 gallons of water or rain in a 30-foot cube within 30 feet, or destroy as much water or fog.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#create%20or%20destroy%20water_xphb).

---

### Rime's Binding Ice

```yaml
id: water_2nd_level_rimes_binding_ice
upcast: {"dice":"1d8"}
icon: ice-cubes
tier: 2nd
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
use: save
save: conSave
damage: 3d8
damageType: cold
onSave: half
transientArea: true
area: cone 30
condition: Frozen
modifiers:
  speedCap: 0
note: Remove the condition when the ice breaks.
```

A 30-foot cone of cold deals 3d8 cold damage and freezes creatures in place (speed 0) on a failed Constitution save, or half damage on a success.

Source reference: [D&D 5e (FTD) on 5e.tools](https://5e.tools/spells.html#rime's%20binding%20ice_ftd).

---

### Water Walk

```yaml
id: water_3rd_level_water_walk
icon: wave-surfer
iconRole: movement
tier: 3rd
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
ritual: true
use: effect
transientArea: true
area: sphere 30
chooseTargets: 10
includeSelf: true
condition: Water Walk 600
note: Choose willing creatures. Adjudicate footing on water, mud, snow and lava.
```

Up to ten willing creatures within 30 feet can walk on water, mud, snow and lava as if it were solid ground for 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#water%20walk_xphb).

---

### Control Water

```yaml
id: water_4th_level_control_water
icon: water-diviner-stick
iconRole: control
tier: 4th
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
use: effect
range: 300
area: cube 100
duration: 100
note: Marks the maximum area. Resolve the water movement by hand.
```

You control water in a cube up to 100 feet on a side within 300 feet for up to 10 minutes: flood, part, redirect or whirlpool.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#control%20water_xphb).

---

### Cone of Cold

```yaml
id: tempest_5th_cone_of_cold
upcast: {"dice":"1d8"}
icon: ice-spell-cast
tier: 5th
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Evocation / Glacial Squall
activation: action
use: save
save: conSave
damage: 8d8
damageType: cold
onSave: half
transientArea: true
area: cone 60
note: A creature killed becomes a frozen statue.
```

A 60-foot cone of cold deals 8d8 cold damage on a failed Constitution save, or half on a success. A creature it kills becomes a frozen statue.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#cone%20of%20cold_xphb).

---

### Wall of Water

```yaml
id: water_3rd_level_wall_of_water
icon: waterfall
iconRole: protection
tier: 3rd
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
use: effect
range: 60
area: cube 5
layouts:
  - { label: Straight wall, kind: wall, size: 30, height: 10, width: 1, color: "#24bce7" }
  - { label: Ring, kind: ring, size: 10, height: 20, width: 1, color: "#24bce7" }
includeSelf: true
duration: 100
note: Apply terrain, ranged attack and fire adjustments by hand. Track frozen sections and breaches separately.
```

Choose visible ground within 60 feet. Raise a wall up to 30 feet long and 10 feet high, or a ring up to 20 feet in diameter and 20 feet high. Both are 1 foot thick and last up to 10 minutes with concentration. The water is difficult terrain. Ranged weapon attacks entering it have disadvantage, and fire effects passing through it deal half damage. Cold spells freeze the sections they cross, at least one 5-foot square. Each frozen square has AC 5 and 15 HP. Destroying one leaves a gap.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#wall%20of%20water_xge).

---

### Water Breathing

```yaml
id: water_3rd_level_water_breathing
icon: bubbles
tier: 3rd
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
ritual: true
use: effect
transientArea: true
area: sphere 30
chooseTargets: 10
includeSelf: true
condition: Water Breathing 14400
note: Choose willing creatures. They can breathe underwater.
```

Up to ten willing creatures within 30 feet can breathe underwater for 24 hours.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#water%20breathing_xphb).

---

### Conjure Ocean

```yaml
id: water_3rd_level_conjure_ocean
icon: wave-crest
iconRole: control
tier: 3rd
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
use: effect
range: 60
area: cube 20
note: Marks the deep water. Carry affected creatures 30 feet when it ends.
```

A 20-foot cube of deep-ocean water appears within 60 feet and holds its shape. When the spell ends it crashes down and carries creatures 30 feet.

Source reference: [Obojima: Tales from the Tall Grass on 5e.tools](https://5e.tools/spells.html#conjure%20ocean_obojimatallgrass).

---

## Spells restored from V1

---

### Bubble Lift

```yaml
id: water_1st_level_bubble_lift
upcast: {"details":["Up to 500 lb","Up to 1000 lb","Up to 1500 lb","Up to 2000 lb","Up to 2500 lb","Up to 3000 lb","Up to 3500 lb","Up to 4000 lb","Up to 4500 lb"]}
icon: bubble-field
iconRole: movement
tier: 1st
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Obojima: Tales from the Tall Grass
activation: action
use: effect
range: 60
condition: Bubble Lift
play: {"interaction":{"kind":"piece"}}
```

A bubble lifts an object of up to 500 pounds within 60 feet 4 feet off the ground, so it can be pushed along.

Source reference: [Obojima: Tales from the Tall Grass on 5e.tools](https://5e.tools/spells.html#bubble%20lift_obojimatallgrass).

---

### Frost Fingers

```yaml
id: water_1st_level_frost_fingers
upcast: {"dice":"1d8"}
icon: frostfire
tier: 1st
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (IDRotF)
activation: action
use: save
save: conSave
damage: 2d8
damageType: cold
onSave: half
transientArea: true
area: cone 15
note: Freeze liquids in the area by hand.
```

A 15-foot cone of cold deals 2d8 cold damage on a failed Constitution save, or half on a success, and freezes liquids.

Source reference: [D&D 5e (IDRotF) on 5e.tools](https://5e.tools/spells.html#frost%20fingers_idrotf).

---

### Ice Knife

```yaml
id: water_1st_level_ice_knife
upcast: {"details":["2d6 cold explosion","3d6 cold explosion","4d6 cold explosion","5d6 cold explosion","6d6 cold explosion","7d6 cold explosion","8d6 cold explosion","9d6 cold explosion","10d6 cold explosion"]}
icon: ice-spear
tier: 1st
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
use: attack
toHit: 1d20 + @spellAttack
range: 60
damage: 1d10
damageType: piercing
note: Hit or miss, resolve a separate 5-foot explosion. Roll the selected level’s cold damage and apply on failed Dexterity saves.
```

A ranged spell attack within 60 feet deals 1d10 piercing damage. Hit or miss, the shard explodes for 2d6 cold damage within 5 feet on a failed Dexterity save.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#ice%20knife_xge).

---

### Water Bullet

```yaml
id: water_1st_level_water_bullet
upcast: {"dice":"1d6"}
icon: water-bolt
tier: 1st
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Obojima: Tales from the Tall Grass
activation: action
use: attack
toHit: 1d20 + @spellAttack
range: 90
damage: 3d6
damageType: bludgeoning
distanceAmounts:
  - range: 10
    amount: 5d6
  - range: 60
    amount: 4d6
```

A ranged spell attack within 90 feet deals 5d6 bludgeoning damage within 10 feet, 4d6 within 60 feet, or 3d6 beyond.

Source reference: [Obojima: Tales from the Tall Grass on 5e.tools](https://5e.tools/spells.html#water%20bullet_obojimatallgrass).

---

### Whelm Weapon

```yaml
id: water_1st_level_whelm_weapon
upcast: {"details":["Up to 3 weapons","Up to 5 weapons","Up to 7 weapons","Up to 9 weapons","Up to 11 weapons","Up to 13 weapons","Up to 15 weapons","Up to 17 weapons","Up to 19 weapons"]}
icon: drop-weapon
iconRole: control
tier: 1st
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Obojima: Tales from the Tall Grass
activation: action
concentration: true
use: roll
toHit: 1d4
range: 60
note: Choose weapons up to the selected level’s limit. Roll the reduction here and subtract it from weapon damage by hand.
```

Up to three weapons within 60 feet are wrapped in water. Their damage is reduced by 1d4.

Source reference: [Obojima: Tales from the Tall Grass on 5e.tools](https://5e.tools/spells.html#whelm%20weapon_obojimatallgrass).

---

### Snilloc's Snowball Swarm

```yaml
id: water_2nd_level_snillocs_snowball_swarm
upcast: {"dice":"1d6"}
icon: snowing
tier: 2nd
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
use: save
save: dexSave
damage: 3d6
damageType: cold
onSave: half
range: 90
transientArea: true
area: sphere 5
```

Snowballs burst in a 5-foot-radius sphere within 90 feet for 3d6 cold damage on a failed Dexterity save, or half on a success.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#snilloc's%20snowball%20swarm_xge).

---

### Freedom of the Waves

```yaml
id: water_3rd_level_freedom_of_the_waves
icon: wave-strike
tier: 3rd
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Tal'Dorei Campaign Setting Reborn
activation: action
use: save
save: strSave
damage: 2d8
damageType: bludgeoning
onSave: none
range: 120
transientArea: true
area: sphere 15
condition: Prone
```

A 15-foot-radius deluge within 120 feet deals 2d8 bludgeoning damage and knocks creatures prone on a failed Strength save.

Source reference: [Tal'Dorei Campaign Setting Reborn on 5e.tools](https://5e.tools/spells.html#freedom%20of%20the%20waves_taldoreicampaignsettingreborn).

---

### Watery Sphere

```yaml
id: water_4th_level_watery_sphere
icon: water-drop
tier: 4th
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
use: save
save: strSave
range: 90
area: sphere 5
condition: Restrained
note: Move the sphere up to 30 feet per turn and adjudicate later captures and releases.
```

A 5-foot-radius sphere of water within 90 feet restrains creatures that fail a Strength save, and you can roll it 30 feet each turn.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#watery%20sphere_xge).

---

### Crustacean Form

```yaml
id: water_6th_level_crustacean_form
icon: fish-scales
iconRole: protection
tier: 6th
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Obojima: Tales from the Tall Grass
activation: action
concentration: true
use: effect
self: true
condition: Crustacean Form
modifiers:
  ac: 20
  swimSpeed: 40
note: Handle blindsight and the bonus-action claw attack by hand.
```

An ethereal crustacean shell gives you AC 20, a 40-foot swim speed, blindsight and a claw attack as a bonus action.

Source reference: [Obojima: Tales from the Tall Grass on 5e.tools](https://5e.tools/spells.html#crustacean%20form_obojimatallgrass).

---

### Investiture of Ice

```yaml
id: water_6th_level_investiture_of_ice
icon: icicles-aura
iconRole: protection
tier: 6th
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
use: effect
self: true
condition: Investiture of Ice 100
play: {"grants":[{"icon":"thermometer-cold","id":"investiture_ice","name":"Cone of cold","kind":"save","save":"conSave","dc":"@spellDc","onSave":"half","amount":"4d6","damageType":"cold","area":{"shape":"cone","size":15},"transientArea":true,"condition":{"name":"Chilled","rounds":1,"modifiers":{"speedFactor":0.5}}}]}
note: Use Cone of cold while active. Treat the 10-foot ring as difficult terrain by hand.
modifiers: {"immuneDamage":["cold"],"resistDamage":["fire"],"aura":10}
```

For up to 10 minutes you're immune to cold and resist fire, the ground around you freezes, and you can blast a 15-foot cone of cold for 4d6 damage.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#investiture%20of%20ice_xge).

---

### Otiluke's Freezing Sphere

```yaml
id: wind_6th_level_otilukes_freezing_sphere
upcast: {"dice":"1d6"}
icon: snow-bottle
tier: 6th
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: save
save: conSave
damage: 10d6
damageType: cold
onSave: half
range: 300
transientArea: true
area: sphere 60
traits: [explosion]
```

A frigid globe explodes in a 60-foot-radius sphere within 300 feet for 10d6 cold damage on a failed Constitution save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#otiluke's%20freezing%20sphere_xphb).

---

### Wall of Ice

```yaml
id: water_6th_level_wall_of_ice
upcast: {"dice":"2d6","details":["10d6 wall, 5d6 air","12d6 wall, 6d6 air","14d6 wall, 7d6 air","16d6 wall, 8d6 air"]}
icon: ice-cube
tier: 6th
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: save
save: dexSave
damage: 10d6
damageType: cold
onSave: half
range: 120
area: cube 5
layouts:
  - { label: Wall up to 100 × 10 ft, kind: wall, size: 100, height: 10, width: 1, step: 10, color: "#5ecbff" }
  - { label: Wall up to 50 × 20 ft, kind: wall, size: 50, height: 20, width: 1, step: 10, color: "#5ecbff" }
  - { label: Wall up to 30 × 30 ft, kind: wall, size: 30, height: 30, width: 1, step: 10, color: "#5ecbff" }
  - { label: Wall up to 20 × 40 ft, kind: wall, size: 20, height: 40, width: 1, step: 10, color: "#5ecbff" }
  - { label: Wall up to 20 × 50 ft, kind: wall, size: 20, height: 50, width: 1, step: 10, color: "#5ecbff" }
  - { label: Wall up to 10 × 100 ft, kind: wall, size: 10, height: 100, width: 1, step: 10, color: "#5ecbff" }
  - { label: Dome, kind: dome, size: 10, width: 1, color: "#5ecbff" }
  - { label: Globe, kind: sphere, size: 10, width: 1, color: "#5ecbff" }
includeSelf: true
duration: 100
note: For a flat wall, pick a height and extend in 10-foot panels. Push creatures to one side and track breaches and freezing air by hand.
```

On a solid surface within 120 feet, create a dome or globe of up to 10 feet in radius, or a flat wall of ten adjoining 10-foot-square panels. The ice is 1 foot thick and lasts up to 10 minutes with concentration. Push creatures cut by the wall to a side you choose. They take 10d6 cold damage on a failed Dexterity save, half on success.

Each 10-foot section has AC 12 and 30 HP, immunity to cold, poison and psychic damage, and vulnerability to fire. A destroyed section leaves freezing air. Crossing it for the first time on a turn deals 5d6 cold damage on a failed Constitution save, half on success. Each slot level above 6th adds 2d6 to the wall damage and 1d6 to the air damage.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#wall%20of%20ice_xphb).

---

### Ice Soldiers

```yaml
id: v2_water_ice_soldiers
upcast: {"details":["2 soldiers","3 soldiers","4 soldiers"]}
icon: snowman
iconRole: summon
tier: 7th
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Deep Magic
activation: action
use: effect
range: 30
play: {"summonIcon":"ice-golem","summonCount":2}
note: Placeholder stats. Edit the summoned sheet and end it manually when appropriate.
summon: {"op":"create","key":"ice-golem","name":"Ice Soldier","rounds":10000,"max":2,"ac":"10","maxHp":"10","speed":"30","attacks":[{"id":"basic","name":"Ice sword","roll":"1d20 + 4","amount":"1d8 + 2","damageType":"cold","range":5}]}
```

Two ice soldiers appear within 30 feet and fight a target you name until it dies.

Source reference: [Kobold Press Deep Magic on 5e.tools](https://5e.tools/spells.html#ice%20soldiers_kpdm).

---

### Triumph of Ice

```yaml
id: v2_water_triumph_of_ice
icon: ice-iris
iconRole: control
tier: 7th
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Deep Magic
activation: action
concentration: true
use: effect
range: 100
condition: Transmuted to ice
play: {"interaction":{"kind":"piece"}}
```

You turn one element within 100 feet into ice or snow, harming creatures of that element and neutralizing related magic.

Source reference: [Kobold Press Deep Magic on 5e.tools](https://5e.tools/spells.html#triumph%20of%20ice_kpdm).

---

### Glacial Cascade

```yaml
id: v2_water_glacial_cascade
icon: droplet-splash
tier: 8th
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Deep Magic
activation: action
use: save
save: conSave
damage: 10d8
damageType: cold
onSave: half
transientArea: true
area: sphere 30
```

Pure cold fills a 30-foot-radius sphere around you for 10d8 cold damage on a failed Constitution save, or half on a success.

Source reference: [Kobold Press Deep Magic on 5e.tools](https://5e.tools/spells.html#glacial%20cascade_kpdm).

---

### Great Wave

```yaml
id: v2_water_great_wave
icon: big-wave
iconRole: control
tier: 8th
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Spells That Don't Suck
activation: action
concentration: true
use: effect
range: 100
area: cube 5
layouts: [{"kind":"wall","label":"50 ft wave","size":50,"height":50,"width":5,"step":10,"color":"#3798de"},{"kind":"wall","label":"100 ft wave","size":100,"height":50,"width":5,"step":10,"color":"#3798de"},{"kind":"wall","label":"150 ft wave","size":150,"height":50,"width":5,"step":10,"color":"#3798de"}]
duration: 1
note: Extend the wave with casting time. Resolve the impact by hand.
includeSelf: true
```

A wall of water at least 50 feet long and high crashes down on everything in its path. Taking longer to cast makes it bigger.

Source reference: [Spells That Don't Suck on 5e.tools](https://5e.tools/spells.html#great%20wave_spellsthatdontsuck).

---

### Grand Flood

```yaml
id: v2_water_grand_flood
icon: flood
iconRole: control
tier: 9th
facets: water
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: The Elements and Beyond
activation: action
use: effect
area: sphere 5280
duration: 1
note: Mark the flood. Raise the water 20 ft per round by hand.
```

Water rises 20 feet a round across a 1-mile area until it equals 20 feet of rainfall, flooding the land.

Source reference: [The Elements and Beyond on 5e.tools](https://5e.tools/spells.html#grand%20flood_teb).

---

### Glacial Tide

```yaml
id: v2_water_glacial_tide
icon: waves
tier: 9th
facets: water, ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: The Elements and Beyond: Spell Variants
activation: action
use: save
save: conSave
damage: 11d10
damageType: cold
onSave: half
transientArea: true
area: line 500
condition: Prone
note: Also roll 11d10 force damage, halved on success. Push failures 50 feet. Check the line width before rolling.
```

A 500-foot line of ice and water deals 11d10 cold and 11d10 force damage, pushes creatures 50 feet and knocks them prone on a failed Constitution save, or half on a success.

Source reference: [The Elements and Beyond: Spell Variants on 5e.tools](https://5e.tools/spells.html#glacial%20tide_teb:sv).

---

### Deep Freeze

```yaml
id: v2_water_deep_freeze
icon: melting-ice-cube
tier: 9th
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: The Elements and Beyond
activation: action
concentration: true
use: save
save: conSave
damage: 7d10 + 30
damageType: cold
onSave: half
range: 60
condition: Paralyzed
note: Repeat the saving throw each turn.
```

A creature within 60 feet is paralyzed and takes 7d10 + 30 cold damage on a failed Constitution save, or half on a success, repeating the save each turn.

Source reference: [The Elements and Beyond on 5e.tools](https://5e.tools/spells.html#deep%20freeze_teb).

---

### Ice Mountain

```yaml
id: v2_water_ice_mountain
icon: snowflake-2
iconRole: control
tier: 9th
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: The Elemental Spellbook
activation: action
use: effect
area: sphere 100
range: 5280
duration: 1
note: Approximate footprint for a 200 ft mountain. Resolve the impact by hand.
```

A 200-foot mountain of ice erupts within 1 mile, wrecking structures and burying or hurling creatures where it rises.

Source reference: [The Elemental Spellbook on 5e.tools](https://5e.tools/spells.html#ice%20mountain_theelementalspellbookspellsoficefireandlightning).

---

### Chains of Ice

```yaml
id: v2_water_chains_of_ice
upcast: {"dice":"1d10"}
icon: tension-snowflake
tier: 1st
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: save
save: dexSave
damage: 1d10
damageType: cold
onSave: half
range: 30
condition: Chains of Ice 1
endsOn: targetEnd
modifiers:
  speedFactor: 0.5
```

Chains of ice bind a creature within 30 feet for 1d10 cold damage and halve its speed until the end of its next turn on a failed Dexterity save, or half damage on a success.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#chains%20of%20ice_wow).

---

### Freezing Trap

```yaml
id: v2_water_freezing_trap
icon: fishing-net
tier: 1st
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
concentration: true
use: save
save: conSave
range: 60
condition: Restrained 10
note: Use on the first creature within 5 feet of the hidden trap. Track its 1-minute lifetime and remove the restraint on damage.
```

An invisible frost trap waits on the ground within 60 feet for up to 1 minute. The first creature to come within 5 feet sets it off and is restrained for 1 minute on a failed Constitution save, ending early if it takes any damage.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#freezing%20trap_wow).

---

### Frost Nova

```yaml
id: v2_water_frost_nova
upcast: {"dice":"1d6"}
icon: snowflake-1
tier: 1st
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: save
save: conSave
damage: 2d6
damageType: cold
onSave: half
transientArea: true
area: sphere 15
chooseTargets: 100
condition: Restrained 1
endsOn: sourceEnd
```

A burst of frost fills a 15-foot emanation around you. Creatures of your choice take 2d6 cold damage and are restrained until the end of your next turn on a failed Constitution save, or half damage on a success.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#frost%20nova_wow).

---

### Remorseless Winter

```yaml
id: v2_water_remorseless_winter
upcast: {"dice":"1d6"}
icon: grouped-drops
tier: 3rd
facets: ice
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: save
save: conSave
damage: 6d6
damageType: cold
onSave: half
transientArea: true
area: sphere 30
chooseTargets: 100
condition: Clinging frost 1
endsOn: targetEnd
evenOnSave: true
modifiers:
  speedCap: 10
```

You drain the warmth from creatures of your choice in a 30-foot emanation for 6d6 cold damage on a failed Constitution save, or half on a success. Pass or fail, clinging frost cuts their speed to 10 feet until the end of their next turn.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#remorseless%20winter_wow).




---

### Glass Nerves

```yaml
id: water_adept_glass_nerves
tier: adept
facets: ice
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lee Yeon-hwa
location: Sirius
icon: glass-heart
activation: action
use: effect
range: 30
condition: Glass Nerves 10
modifiers: {"singleDamage":{"faces":8,"type":"cold","cost":{"name":"Frostbite","stacks":1,"die":6,"type":"cold"}},"repeatCheck":{"save":"conSave","dc":"@spellDc"}}
play: {"endSave":{"save":"conSave","dc":"@spellDc","stat":"exhaustion"}}
note: Each damaging single-target attack or ability adds 1d8 cold and gives its user one Frostbite. When the buff ends, save against exhaustion.
```

Choose yourself or one willing creature within 30 feet. For 1 minute, ice runs through the recipient’s nerves. Whenever the recipient deals damage with a single-target attack or ability, it deals an extra 1d8 cold damage and the recipient gains one Frostbite. Area damage, multiple targets and recurring damage do not qualify. The extra die cannot trigger itself or double on a critical hit.

When the effect ends for any reason, including early removal or replacement, the recipient makes a Constitution save against your Essence save DC. On failure, it gains one level of exhaustion.

---

### Shattered Winter

```yaml
id: water_master_shattered_winter
tier: master
facets: ice
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lee Yeon-hwa
location: Sirius
icon: rime-burst
activation: action
use: effect
damageType: cold
area: sphere 120
chooseTargets: 100
includeSelf: true
transientArea: true
play: {"detonate":{"name":"Frostbite","radius":30}}
note: Choose visible creatures with Frostbite within 120 feet. Each spends all stacks in a 30-foot-radius burst for 1d6 cold per stack. Overlapping bursts add together and can hit allies.
```

As an action, choose any number of creatures you can see within 120 feet that have Frostbite. Ice splinters outward from each of them. All bursts happen simultaneously.

Spend all Frostbite on each chosen creature. Roll 1d6 cold damage for each stack it spent. That creature and every creature within 30 feet of it take the rolled damage, including you and your allies. There is no saving throw.

A creature caught in several bursts takes damage from each. Each stack is spent only once. A creature you did not choose that takes damage from a burst consumes its own Frostbite normally, without creating another burst.

---

### Red Snow

```yaml
id: water_master_red_snow
tier: grandmaster
facets: ice
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lee Yeon-hwa
location: Sirius
icon: cut-palm
activation: bonus action
domain: bound
use: effect
area: sphere 5280
chooseTargets: 100
includeSelf: true
transientArea: true
sustain: true
sustainStatus: {"rounds":10,"activation":"start of round"}
play: {"roundMark":{"mark":{"name":"Frostbite","stacks":1,"die":6,"type":"cold"},"save":"conSave","dc":"@spellDc"}}
note: Activate in your Favored Domain. At the start of each of the next ten rounds, use this again for free to choose visible creatures in the domain. Each gains one Frostbite.
```

As a bonus action in your Favored Domain, call down crimson snow across the entire domain for 1 minute. Domain Manifestation covers a 1-mile radius. The snow requires no concentration.

At the start of each of the next ten rounds, choose any number of creatures you can see within the domain. Each gains one Frostbite without a saving throw. You can change your choices each round without spending an action or more Essence.

The snow deals no direct damage. Each affected creature can make the usual Constitution save against your Essence save DC at the end of its turn to remove one stack.

---

### Winter Marrow

```yaml
id: water_grandmaster_winter_marrow
tier: grandmaster
facets: ice
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lee Yeon-hwa
location: Sirius
icon: backbone-shell
activation: action
use: effect
range: 30
damage: 15 * @prof
tempHp: true
tempHpRounds: 10
play: {"endSave":{"save":"conSave","dc":"@spellDc","stat":"exhaustion"}}
note: When the ice breaks, expires or is replaced, the bearer owes a Constitution save against your Essence save DC. Failure adds one level of exhaustion.
```

Encapsulate one willing creature within 30 feet in a second skeleton of ice. It gains temporary hit points equal to 15 times your proficiency bonus for 1 minute. When the effect ends for any reason, including damage, expiry, early removal or replacement, the bearer must make a Constitution save against your Essence save DC or gain one level of exhaustion.

---

### Drowning Grasp

```yaml
id: water_grandmaster_drowning_grasp
tier: grandmaster
facets: water
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: The sects of Gyeongju
location: Sirius
activation: action
use: save
save: conSave
damage: 10d8
damageType: bludgeoning
onSave: half
range: 60
condition: Drowning 10
modifiers: {"speedCap":0,"incomingAdvantage":"*","disadvantageStats":["dexSave"],"startDamage":{"dice":"4d8","damageType":"bludgeoning"},"repeatSave":"end"}
note: On a failure it is restrained, cannot speak or cast verbal spells, and takes 4d8 bludgeoning at the start of each turn. Repeat the Constitution save at the end of each turn.
icon: lungs
```

As an action, you close your hand and the water in a creature you can see within 60 feet turns on it. It makes a Constitution saving throw against your essence ability save DC. On a failure, it takes 10d8 bludgeoning damage and is drowning for 1 minute: crushing water restrains it, fills its throat so it can't speak or cast spells with verbal components, and deals 4d8 bludgeoning damage at the start of each of its turns. It repeats the saving throw at the end of each of its turns, ending the effect on a success. On a success against the initial save, it takes half as much damage only.

---
