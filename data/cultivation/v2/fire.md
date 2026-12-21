# Fire Cultivation Path

Tradition: Primordial
Concept: Flame, heat, combustion, and the release of energy.

### Flame Shock

```yaml
id: fire_initiate_flame_shock
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
icon: flame-shock
activation: bonus action
use: save
save: dexSave
damage: 2d6
damageType: fire
onSave: half
range: 60
condition: Burning
stackable: true
modifiers: {"startDamage":{"dice":"1d6","damageType":"fire","perStack":true,"applyStacks":1},"repeatSave":"end","recoverOne":true,"repeatCheck":{"save":"dexSave","dc":"@spellDc"}}
note: Add one stack on a failed save. Each stack of Burning deals 1d6 fire damage at the start of the creature’s turn. Roll all its stacks together. At the end of each turn, a successful Dexterity save against your Essence save DC removes one stack. You can use only one Shock per turn.
```

As a bonus action, choose a creature within 60 feet. It takes 2d6 fire damage and gains one stack of Burning on a failed Dexterity save. On a success, it takes half damage and gains no stacks. You can use only one Shock per turn.

**Burning.** Each stack of Burning deals 1d6 fire damage at the start of the creature’s turn. Roll all its stacks together. At the end of each turn, a successful Dexterity save against your Essence save DC removes one stack.

---

### Flame Ward

```yaml
id: fire_initiate_flame_ward
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: fire-ring
use: effect
self: true
condition: Flame Ward
toggleCondition: true
iconRole: protection
modifiers: {"saveAdvantage":["frightened","charmed"]}
note: Toggle while within 10 feet of fire or heat. Advantage requires a matching save trait.
```

You have advantage on saving throws against being frightened or charmed while within 10 feet of a source of fire or heat.

---

### Flame Kinship

```yaml
id: fire_initiate_flame_kinship
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: spark-spirit
use: effect
self: true
condition: Flame Kinship
toggleCondition: true
note: Toggle while communicating. Resolve the conversation at the table.
```

You gain the ability to communicate with creatures of fire, such as Fire Elementals and Magmin, as if you shared a common language. This does not grant you the ability to control or command them but allows for basic communication and understanding.

---

### Ember Strike

```yaml
id: fire_initiate_ember_strike
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: fire-punch
use: effect
activation: on hit
afterHit: {"trait":"weapon"}
damage: 1d12
damageType: fire
slotDice: 1d12
save: wisSave
condition: Frightened 1
endsOn: targetEnd
traits: ["frightened"]
```

When you hit a creature with a weapon attack, you can expend a spell slot to deal an additional 1d12 fire damage per level of the spell slot expended. Additionally, the target must succeed on a Wisdom saving throw against your spell save DC or become frightened of you until the end of its next turn.

---

### Flame Lash

```yaml
id: fire_initiate_flame_lash
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: action
icon: whiplash
use: attack
toHit: 1d20 + @spellAttack
damageType: fire
traits: ["spell"]
damage: 4d6 + @castMod
range: 15
condition: Dazzled
modifiers: {"nextAttackDisadvantage":"*"}
```

You can use your action to create a whip-like tendril of fire that extends up to 15 feet. Make a melee spell attack against a creature within range. On a hit, the target takes fire damage equal to 4d6 + your spellcasting ability modifier. The intense heat also causes the target to become dazzled, giving them disadvantage on their next attack roll.

---

### Inferno Disengage

```yaml
id: fire_initiate_inferno_disengage
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: free
icon: afterburn
use: effect
damage: 2d6
damageType: fire
area: sphere 5
transientArea: true
note: Use when you Disengage. Check the trigger at the table.
```

When you use the Disengage action, you create a burst of fire around you. Each creature within 5 feet of you takes 2d6 fire damage.

---

### Ember's Resilience

```yaml
id: fire_adept_embers_resilience
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: reaction
icon: burning-passion
use: effect
self: true
damage: 2d6
damageType: fire
note: After a failed save, have the DM reroll the save manually. This applies the fire cost only.
```

As a reaction when you fail a saving throw, you can reroll the saving throw die. If you do so, you take 2d6 fire damage.

---

### Blazing Trail

```yaml
id: fire_adept_blazing_trail
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: free
icon: fire-tail
use: save
save: dexSave
damageType: fire
area: sphere 5
movementTrail: true
condition: Burning
stackable: true
modifiers: {"startDamage":{"dice":"1d6","damageType":"fire","perStack":true,"applyStacks":2},"repeatSave":"end","recoverOne":true,"repeatCheck":{"save":"dexSave","dc":"@spellDc"}}
duration: 10
damage: @groupMax
zoneTrigger: later
note: Activate when you Dash. Move to leave fire until your turn ends. Select this again to resolve saves on entry or at turn end. On a failed save add 2 Burning stacks per creature at most once per turn.
```

When you take the Dash action, you can leave a trail of fire in your wake. For the duration of your movement, any creature that enters or ends its turn within the 10-foot-wide line of fire you create takes fire damage equal to your total fire essences. The creature must make a Dexterity saving throw, taking half damage on a success. A failed save also adds 2 stacks of Burning, at most once per creature per turn. This trail lasts for 1 minute or until you choose to end it.

---

### Scorched Ground

```yaml
id: fire_adept_scorched_ground
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: action
icon: fire-zone
use: effect
range: 120
area: sphere 20
duration: 10
turnStartDamage: 4d6 + @castMod
damageType: fire
note: Apply difficult terrain manually.
```

As an action, you can cause a 20-foot radius area on the ground to become superheated within 120 feet of you for 1 minute. Creatures that start their turn in this area take fire damage equal to 4d6 + your spellcasting ability modifier. The area is difficult terrain, and the fire persists even if you move away from it.

---

### Burning Fury

```yaml
id: fire_adept_burning_fury
tier: adept
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: burning-eye
passive: {"onDamage":{"type":"fire","name":"Burning Fury","rounds":1,"endsOn":"targetEnd","attackAdvantage":"*"}}
iconRole: utility
```

Immediately after you take fire damage, you gain advantage on attack rolls made before the end of your next turn.

---

## Adept Tier

---

### Flametongue

```yaml
id: fire_adept_flametongue
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
icon: flametongue
activation: bonus action
use: effect
self: true
enchantRounds: 300
damage: 1d8
damageType: fire
note: Choose an equipped weapon. Replaces its previous enchantment.
```

As a bonus action, enchant one equipped weapon for 30 minutes. Every hit with that weapon deals an extra 1d8 fire damage. This damage comes from the Fire path. A new enchantment replaces the previous one on that weapon.

---

### Searing Totem

```yaml
id: fire_adept_searing_totem
tier: adept
series: fire_totems
stages: add
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
activation: bonus action
icon: searing-totem
use: effect
range: 20
summon: {"op":"create","key":"totem-fire","replaceExisting":true,"name":"Searing Totem","rounds":10,"max":1,"ac":"10 + @prof","maxHp":"3 * @level","speed":"0","immune":["poison","psychic"],"attacks":[],"pulse":{"id":"pulse","name":"Searing · Pulse","radius":"10 * @level","mode":"attack","icon":"fire-ray","activation":"initiative 20","note":"One enemy. A hit adds 2 Burning stacks.","roll":"1d20 + @spellAttack","amount":"2d8 + @castMod","damageType":"fire","condition":{"name":"Burning","stackable":true,"modifiers":{"startDamage":{"dice":"1d6","damageType":"fire","perStack":true,"applyStacks":2},"repeatSave":"end","recoverOne":true,"repeatCheck":{"save":"dexSave","dc":"@spellDc"}}}}}
note: On initiative count 20, make a ranged spell attack using your Essence attack bonus against one enemy in range. On a hit, the target takes 2d8 + your Essence ability modifier in fire damage and gains 2 stacks of Burning.
```

As a bonus action, place this totem in an unoccupied space within 20 feet. It immediately replaces your previous Fire totem and lasts for 1 minute, until destroyed, or until you die.

**Searing Totem** · Small object

| AC | Hit points | Speed | Effect radius |
| --- | --- | --- | --- |
| 10 + your PB | 3 × your level | 0 ft. | 10 ft. × your level |

The totem is immune to poison and psychic damage and all conditions. It automatically fails Strength and Dexterity saving throws.

**Pulse.** On initiative count 20, make a ranged spell attack using your Essence attack bonus against one enemy in range. On a hit, the target takes 2d8 + your Essence ability modifier in fire damage and gains 2 stacks of Burning.

## Master Tier

---

### Magma Totem

```yaml
id: fire_master_magma_totem
tier: master
series: fire_totems
stages: add
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
activation: bonus action
icon: magma-totem
use: effect
range: 20
summon: {"op":"create","key":"totem-fire","replaceExisting":true,"name":"Magma Totem","rounds":10,"max":1,"ac":"10 + @prof","maxHp":"3 * @level","speed":"0","immune":["poison","psychic"],"attacks":[],"pulse":{"id":"pulse","name":"Magma · Pulse","radius":"10 * @level","mode":"save","icon":"eruption","activation":"initiative 20","note":"Choose enemies. A failed Dexterity save adds 3 Burning stacks.","save":"dexSave","dc":"@spellDc","amount":"2d6 + @castMod","damageType":"fire","condition":{"name":"Burning","stackable":true,"modifiers":{"startDamage":{"dice":"1d6","damageType":"fire","perStack":true,"applyStacks":3},"repeatSave":"end","recoverOne":true,"repeatCheck":{"save":"dexSave","dc":"@spellDc"}}}}}
note: On initiative count 20, each enemy in range makes a Dexterity saving throw against your Essence save DC. Roll 2d6 + your Essence ability modifier once. On a failure, the enemy takes that much fire damage and gains 3 stacks of Burning. On a success, it takes half damage only.
```

As a bonus action, place this totem in an unoccupied space within 20 feet. It immediately replaces your previous Fire totem and lasts for 1 minute, until destroyed, or until you die.

**Magma Totem** · Small object

| AC | Hit points | Speed | Effect radius |
| --- | --- | --- | --- |
| 10 + your PB | 3 × your level | 0 ft. | 10 ft. × your level |

The totem is immune to poison and psychic damage and all conditions. It automatically fails Strength and Dexterity saving throws.

**Pulse.** On initiative count 20, each enemy in range makes a Dexterity saving throw against your Essence save DC. Roll 2d6 + your Essence ability modifier once. On a failure, the enemy takes that much fire damage and gains 3 stacks of Burning. On a success, it takes half damage only.

## Grandmaster Tier

---

### Lava Burst

```yaml
id: fire_grandmaster_lava_burst
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
icon: lava-burst
activation: action
use: attack
toHit: 1d20 + @spellAttack
traits: ["spell"]
damage: 8d10 + @castMod
damageType: fire
range: 150
targetCondition: {"name":"Burning","critical":true,"consume":true}
note: A hit against a Burning target is a critical hit and removes all stacks.
```

Make a ranged Essence attack against a creature within 150 feet. A hit deals 8d10 fire damage plus your Essence ability modifier. If the target is Burning, the hit is a critical hit and consumes all its Burning stacks. A miss leaves the stacks intact.

---

### Pyre Bloom

```yaml
id: fire_grandmaster_pyre_bloom
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: The sects of Gyeongju
location: Sirius
activation: action
use: save
save: dexSave
damage: 10d8
damageType: fire
onSave: half
range: 120
area: sphere 120
duration: 10
condition: Burning
stackable: true
modifiers: {"startDamage":{"dice":"1d6","damageType":"fire","perStack":true,"applyStacks":4},"repeatSave":"end","recoverOne":true,"repeatCheck":{"save":"dexSave","dc":"@spellDc"}}
play: {"zoneEndCondition":true}
note: On a failed save add 4 stacks of Burning. For 1 minute the 120-foot-radius area burns, and any creature that ends its turn there gains 4 stacks of Burning.
icon: fire-flower
```

As an action, a flower of fire opens at a point you can see within 120 feet, engulfing a 120-foot-radius sphere in flames. Each creature in the area makes a Dexterity saving throw against your essence ability save DC. On a failure, it takes 10d8 fire damage and gains 4 stacks of Burning. On a success, it takes half as much damage and gains no Burning stacks.

The 120-foot-radius area stays in flames for 1 minute. Any creature that ends its turn in the area gains 4 stacks of Burning.

---

## Great Grandmaster Tier

---

### Supremacy of Fire

```yaml
id: fire_greatgrandmaster_supremacy_of_fire
tier: greatgrandmaster
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
icon: supremacy-of-fire
shell: true
```

Add your level to each damage roll you make with a Fire Essence ability, including recurring damage. Apply the bonus once per roll before saving throws, even when several creatures share the roll.

## Cantrips

---

### Control Flames

```yaml
id: fire_cantrip_control_flames
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: action
icon: flame-spin
iconRole: control
use: effect
self: true
condition: Draw the effect 1
play: {"interaction":{"kind":"draw"}}
note: Opens the drawing tool. Mark the affected region or edit a piece by hand.
```

You expand, extinguish, brighten or shape nonmagical flame in a 5-foot cube within 60 feet.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#control%20flames_xge).

---

### Create Bonfire

```yaml
id: fire_cantrip_create_bonfire
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: action
concentration: true
icon: campfire
use: save
save: dexSave
damageType: fire
traits: ["spell"]
damage: 1d8
onSave: none
range: 60
area: cube 5
duration: 10
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d8"}
zoneTrigger: again
note: Use again for entry and end-of-turn saves. Handle ignition by hand.
```

A bonfire fills a 5-foot cube within 60 feet and deals 1d8 fire damage to creatures in or entering it on a failed Dexterity save.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#create%20bonfire_xge).

---

### Fire Bolt

```yaml
id: fire_cantrip_fire_bolt
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: action
icon: ember-shot
use: attack
toHit: 1d20 + @spellAttack
damageType: fire
traits: ["spell"]
damage: 1d10
range: 120
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d10"}
note: Ignite unattended flammable objects by hand.
```

A ranged spell attack within 120 feet deals 1d10 fire damage and ignites flammable objects.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#fire%20bolt_xphb).

---

### Green-Flame Blade

```yaml
id: fire_cantrip_green_flame_blade
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: action
icon: sparkling-sabre
use: effect
damageType: fire
damage: @castMod
range: 5
weaponCast: {"trait":"weapon","reach":5,"reachTrait":"melee","excludeTrait":"ranged"}
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d8"}
note: Choose a melee weapon and attack. On a hit, optionally target a different creature within 5 feet of the first.
```

Attack a creature within 5 feet using the melee weapon you cast with (worth at least 1 sp). On a hit it suffers the weapon’s normal effects. You may also send green fire to a different creature you can see within 5 feet of the first for fire damage equal to your spellcasting ability modifier.

At level 5 the hit also deals 1d8 fire damage, and the leap deals 1d8 plus the modifier. Both fire amounts gain another 1d8 at levels 11 and 17.

Source reference: [D&D 5e (TCE) on 5e.tools](https://5e.tools/spells.html#green-flame%20blade_tce).

---

### Meteor Swarm

```yaml
id: fire_9th_level_meteor_swarm
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
icon: fragmented-meteor
use: save
save: dexSave
damageType: fire
traits: ["spell","explosion"]
damage: 20d6
range: 5280
area: sphere 40
layouts:
  - { label: Four impacts, kind: bursts, size: 40, count: 4, color: "#ff7145" }
includeSelf: true
transientArea: true
onSave: half
note: Place four different centers. Roll 20d6 bludgeoning separately using the same save. Count each creature only once.
```

Choose four different points you can see within 1 mile. Each meteor strikes a 40-foot-radius sphere for 20d6 fire and 20d6 bludgeoning damage on a failed Dexterity save, or half on a success. Overlapping spheres affect a creature only once.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#meteor%20swarm_xphb).

---

### Burning Hands

```yaml
id: fire_1st_level_burning_hands
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
icon: fire-spell-cast
use: save
save: dexSave
damageType: fire
traits: ["spell"]
damage: 3d6
area: cone 15
transientArea: true
upcast: {"dice":"1d6"}
```

A 15-foot cone of flame deals 3d6 fire damage on a failed Dexterity save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#burning%20hands_xphb).

---

### Aganazzar's Scorcher

```yaml
id: fire_2nd_level_aganazzars_scorcher
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
icon: fire-ray
use: save
save: dexSave
damageType: fire
traits: ["spell"]
damage: 3d8
area: line 30x5
transientArea: true
upcast: {"dice":"1d8"}
```

A 30-foot line of flame deals 3d8 fire damage on a failed Dexterity save, or half on a success.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#aganazzar's%20scorcher_xge).

---

### Flame Blade

```yaml
id: fire_2nd_level_flame_blade
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: bonus action
concentration: true
icon: saber-slash
use: attack
toHit: 1d20 + @spellAttack
damageType: fire
traits: ["spell"]
damage: 3d6 + @castMod
range: 5
sustain: true
focusRounds: 100
upcast: {"dice":"1d6"}
note: Activate once. While concentrating, use this button again for a melee spell attack without paying again. Handle the light and releasing the blade by hand.
```

Concentrate for up to 10 minutes to hold a blazing scimitar. As a Magic action, make a melee spell attack. A hit deals 3d6 fire damage plus your spellcasting ability modifier. Add 1d6 for each slot level above 2nd. If you release the blade, you can summon it again as a bonus action while the spell lasts. It casts bright light for 10 feet and dim light for another 10 feet.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#flame%20blade_xphb).

---

### Fireball

```yaml
id: fire_3rd_level_fireball
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
icon: fireball
use: save
save: dexSave
damageType: fire
traits: ["spell","explosion"]
damage: 8d6
area: sphere 20
range: 150
transientArea: true
upcast: {"dice":"1d6"}
```

A 20-foot-radius explosion within 150 feet deals 8d6 fire damage on a failed Dexterity save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#fireball_xphb).

---

### Wall of Fire

```yaml
id: fire_4th_level_wall_of_fire
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
icon: firewall
use: save
save: dexSave
damageType: fire
traits: ["spell"]
damage: 5d8
range: 120
area: cube 5
layouts:
  - { label: Straight wall, kind: wall, size: 60, height: 20, width: 1, side: 10, color: "#ff7145" }
  - { label: Ring, kind: ring, size: 10, height: 20, width: 1, side: 10, color: "#ff7145" }
includeSelf: true
duration: 10
onSave: half
zoneTrigger: again
upcast: {"dice":"1d8"}
note: Choose the hot side when placing the wall. Trigger damage from the same button on a qualifying entry or turn end. Check line of sight by hand.
```

On a solid surface within 120 feet, raise an opaque wall up to 60 feet long or a ring up to 20 feet in diameter. Both are 20 feet high and 1 foot thick. Concentrate for up to 1 minute. When it appears, creatures in the wall make a Dexterity save against 5d8 fire damage, halved on success. Choose the hot side. Entering the wall for the first time on a turn or ending a turn inside it or within 10 feet on that side deals the damage without a save. Add 1d8 per slot level above 4th.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#wall%20of%20fire_xphb).

---

### Immolation

```yaml
id: fire_5th_level_immolation
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
icon: fire-silhouette
use: save
save: dexSave
damageType: fire
traits: ["spell"]
damage: 8d6
range: 90
condition: Immolated 10
note: At each turn end repeat the save manually. On failure take 4d6 fire, on success end concentration.
```

Flames engulf a creature within 90 feet for 8d6 fire damage on a failed Dexterity save, or half on success. After a failure, repeat the save at each turn’s end for up to 1 minute. Failure deals 4d6 fire damage and success ends the spell.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#immolation_xge).

---

### Fire Storm

```yaml
id: fire_7th_level_fire_storm
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
icon: wildfires
use: save
save: dexSave
damageType: fire
traits: ["spell"]
damage: 7d10
range: 150
area: cube 10
layouts:
  - { label: Connected cubes, kind: cubes, size: 10, count: 10, color: "#ff7145" }
includeSelf: true
transientArea: true
onSave: half
note: Arrange up to ten 10-foot cubes. Each cube must touch at least one other cube.
```

Arrange up to ten 10-foot cubes of fire within 150 feet, each contiguous with at least one other. Creatures in the area take 7d10 fire damage on a failed Dexterity save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#fire%20storm_xphb).

---

### Flame Strike

```yaml
id: fire_5th_level_flame_strike
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
icon: orbital-rays
use: save
save: dexSave
damageType: fire
traits: ["spell"]
damage: 5d6
area: sphere 10
range: 60
transientArea: true
upcast: {"dice":"1d6","details":["5d6 fire + 5d6 radiant","6d6 fire + 6d6 radiant","7d6 fire + 7d6 radiant","8d6 fire + 8d6 radiant","9d6 fire + 9d6 radiant"]}
note: Roll the radiant component separately and apply the same save. Check column height by hand.
```

A 10-foot-radius column of fire within 60 feet deals 5d6 fire and 5d6 radiant damage on a failed Dexterity save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#flame%20strike_xphb).

---

## Spells restored from V1

---

### Produce Flame

```yaml
id: fire_cantrip_produce_flame
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: D&D 5e (PHB 2024)
activation: bonus action
icon: small-fire
use: attack
toHit: 1d20 + @spellAttack
damageType: fire
traits: ["spell"]
range: 60
damage: 1d8
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d8"}
sustain: true
sustainStatus: {"rounds":100,"activation":"action","light":[20,40]}
note: Use a bonus action to create the flame. While it lasts, click again to hurl it as a Magic action. Remove the status to dismiss it.
```

As a bonus action, create a harmless flame in your hand for 10 minutes. It sheds bright light for 20 feet and dim light for another 20. Casting again ends the earlier flame.

While the flame lasts, use a Magic action to hurl fire at a creature or object within 60 feet. A ranged spell attack deals 1d8 fire damage on a hit. The damage increases to 2d8 at level 5, 3d8 at level 11 and 4d8 at level 17.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#produce%20flame_xphb).

---

### Spellfire Flare

```yaml
id: fire_1st_level_spellfire_flare
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Heroes of Faerûn)
activation: action
icon: cross-flare
use: attack
toHit: 1d20 + @spellAttack
damageType: radiant
traits: ["spell"]
damage: 2d10
range: 60
upcast: {"attacks":1}
note: Ignore half and three-quarters cover.
```

Make a separate ranged spell attack for each blast within 60 feet, ignoring half and three-quarters cover. Each hit deals 2d10 radiant damage. Start with one blast and add one per slot level above 1st. You can split them among targets.

Source reference: [D&D 5e (Heroes of Faerûn) on 5e.tools](https://5e.tools/spells.html#spellfire%20flare_frhof).

---

### Continual Flame

```yaml
id: fire_2nd_level_continual_flame
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
icon: candle-flame
use: effect
self: true
condition: Draw the effect 1
play: {"interaction":{"kind":"draw"}}
note: Opens the drawing tool. Mark the affected region or edit a piece by hand.
```

This 2nd-level spell consumes 50 gp of ruby dust to create a heatless flame on an object you touch. It sheds bright light for 20 feet and dim light for another 20 feet until dispelled. A higher slot does not change its brightness or duration.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#continual%20flame_xphb).

---

### Flaming Sphere

```yaml
id: fire_2nd_level_flaming_sphere
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
icon: burning-round-shot
use: save
save: dexSave
damageType: fire
traits: ["spell"]
range: 60
area: sphere 5
duration: 10
damage: 2d6
upcast: {"dice":"1d6"}
zoneTrigger: later
note: Place the marker, then use again for the end-of-turn save or a ram. Move the sphere manually.
```

Place a 5-foot-diameter sphere in an empty space within 60 feet. A creature ending its turn within 5 feet makes a Dexterity save against 2d6 fire damage, halved on success. Move the sphere up to 30 feet as a bonus action and stop on contact to force the same save. Add 1d6 per slot level above 2nd.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#flaming%20sphere_xphb).

---

### Scorching Ray

```yaml
id: fire_2nd_level_scorching_ray
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
icon: laser-sparks
use: attack
toHit: 1d20 + @spellAttack
damageType: fire
traits: ["spell"]
range: 120
damage: 2d6
upcast: {"attacks":3}
```

Direct three rays at one or more targets within 120 feet. Make a separate ranged spell attack for each ray. Each hit deals 2d6 fire damage. Add one ray for each slot level above 2nd.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#scorching%20ray_xphb).

---

### Ashardalon's Stride

```yaml
id: fire_3rd_level_ashardalons_stride
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (FTD)
activation: bonus action
concentration: true
icon: fire-dash
use: effect
self: true
condition: Blazing stride 10
iconRole: movement
modifiers: {"speedDelta":20}
upcast: {"speedStep":5,"details":["+20 ft, 1d6 fire","+25 ft, 2d6 fire","+30 ft, 3d6 fire","+35 ft, 4d6 fire","+40 ft, 5d6 fire","+45 ft, 6d6 fire","+50 ft, 7d6 fire"]}
note: Handle passing damage once per turn per creature and opportunity attacks manually.
```

For up to 1 minute your speed increases by 20 feet, you don't provoke opportunity attacks, and you deal 1d6 fire damage to creatures you pass.

Source reference: [D&D 5e (FTD) on 5e.tools](https://5e.tools/spells.html#ashardalon's%20stride_ftd).

---

### Flame Arrows

```yaml
id: fire_3rd_level_flame_arrows
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
icon: flaming-arrow
use: effect
self: true
condition: Flaming ammunition 600
upcast: {"details":["12 arrows or bolts","14 arrows or bolts","16 arrows or bolts","18 arrows or bolts","20 arrows or bolts","22 arrows or bolts","24 arrows or bolts"]}
note: Track ammunition spent on hits and misses, extra 1d6 fire per hit, and the quiver’s holder manually.
```

Up to twelve arrows or bolts from a quiver you touch deal an extra 1d6 fire damage on a hit.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#flame%20arrows_xge).

---

### Fire Shield

```yaml
id: fire_4th_level_fire_shield
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
icon: fire-shield
use: effect
self: true
condition: Fire Shield 100
iconRole: protection
options: [{"name":"Warm · resist cold","modifiers":{"resistDamage":["cold"]}},{"name":"Chill · resist fire","modifiers":{"resistDamage":["fire"]}}]
note: For a melee hit within 5 feet, return 2d8 fire (warm) or cold (chill) manually.
```

Flames wreathe you for 10 minutes, granting resistance to cold or fire, and deal 2d8 damage to creatures that hit you in melee.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#fire%20shield_xphb).

---

### Spellfire Storm

```yaml
id: fire_4th_level_spellfire_storm
areaColor: "#ff7145"
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Heroes of Faerûn)
activation: action
concentration: true
icon: circle-sparks
use: save
save: conSave
damageType: radiant
traits: ["spell"]
range: 60
damage: 4d10
area: sphere 20
duration: 10
upcast: {"dice":"1d10"}
zoneTrigger: again
note: Use again for entry or end-of-turn saves. Adjudicate height, light and secondary casters manually.
```

A 20-foot-radius pillar of spellfire within 60 feet deals 4d10 radiant damage to creatures inside or entering it on a failed Constitution save.

Source reference: [D&D 5e (Heroes of Faerûn) on 5e.tools](https://5e.tools/spells.html#spellfire%20storm_frhof).

---

### Investiture of Flame

```yaml
id: fire_6th_level_investiture_of_flame
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
icon: pyromaniac
use: effect
self: true
condition: Investiture of Flame 100
iconRole: protection
play: {"grants":[{"icon":"flame-tunnel","id":"investiture_flame","name":"Line of fire","kind":"save","save":"dexSave","dc":"@spellDc","onSave":"half","amount":"4d6","damageType":"fire","area":{"shape":"line","size":15},"transientArea":true}],"burningAura":{"radius":5,"dice":"1d10","type":"fire"}}
note: Use Line of fire while active. The aura burns at turn start. Resolve light and entry damage with the DM.
modifiers: {"immuneDamage":["fire"],"resistDamage":["cold"],"aura":5}
```

Flames cover you for up to 10 minutes: immunity to fire, resistance to cold, a burning aura, and a 15-foot line of fire as an action.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#investiture%20of%20flame_xge).

---

### Delayed Blast Fireball

```yaml
id: fire_7th_level_delayed_blast_fireball
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
icon: fire-bomb
use: save
save: dexSave
damageType: fire
traits: ["spell"]
range: 150
area: sphere 20
damage: 12d6
duration: 10
upcast: {"dice":"1d6"}
zoneTrigger: detonate
note: Mark the blast radius. Trigger to detonate and end concentration. Roll additional dice for elapsed turns separately.
```

A bead of fire within 150 feet grows by 1d6 each turn, then explodes in a 20-foot radius for 12d6 fire damage or more.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#delayed%20blast%20fireball_xphb).

---

### Incendiary Cloud

```yaml
id: fire_8th_level_incendiary_cloud
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
icon: heat-haze
use: save
save: dexSave
damageType: fire
traits: ["spell"]
range: 150
area: sphere 20
damage: 10d8
duration: 10
zoneTrigger: again
note: Move the cloud manually. Use again for entry and end-of-turn saves, once per turn.
```

A 20-foot-radius cloud of embers within 150 feet drifts each turn and deals 10d8 fire damage on a failed Dexterity save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#incendiary%20cloud_xphb).

---

### Infernal Strike

```yaml
id: v2_fire_infernal_strike
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
icon: meteor-impact
use: save
save: dexSave
damageType: fire
traits: ["spell"]
area: sphere 10
transientArea: true
condition: Distracted 1
endsOn: source
damage: 2d6
upcast: {"dice":"1d6"}
note: Move the caster up to 30 feet first. Apply disadvantage against others by hand.
```

You leap up to 30 feet without provoking opportunity attacks and land in a 10-foot fiery blast. Creatures there take 2d6 fire damage and have disadvantage on attacks against anyone but you until your next turn on a failed Dexterity save, or half damage on a success.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#infernal%20strike_wow).

---

### Sigil of Flame

```yaml
id: v2_fire_sigil_of_flame
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
icon: fire-gem
use: save
save: conSave
damageType: fire
traits: ["spell"]
range: 90
damage: 2d8
condition: Radiating heat 1
endsOn: targetEnd
evenOnSave: true
upcast: {"dice":"1d8","details":["2d8 hit, 1d8 aura","3d8 hit, 2d8 aura","4d8 hit, 3d8 aura","5d8 hit, 4d8 aura","6d8 hit, 5d8 aura","7d8 hit, 6d8 aura","8d8 hit, 7d8 aura","9d8 hit, 8d8 aura"]}
note: Resolve the second Constitution save and heat damage within 10 feet at the start of the target’s next turn by hand.
```

A fiery sigil burns a creature within 90 feet for 2d8 fire damage on a failed Constitution save, or half on a success. Pass or fail, it radiates a 10-foot heat aura that deals 1d8 fire damage to itself and nearby creatures on a failed Constitution save at the start of its next turn.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#sigil%20of%20flame_wow).

---

### Blistering Scales

```yaml
id: v2_fire_blistering_scales
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: bonus action
concentration: true
icon: shoulder-scales
use: effect
range: 30
condition: Blistering Scales 10
iconRole: protection
modifiers: {"acBonus":1}
upcast: {"details":["5 scales","6 scales","7 scales","8 scales","9 scales","10 scales","11 scales"]}
note: On a melee hit spend a scale and return 1d8 fire manually. End concentration at zero scales.
```

Five explosive scales cover a willing creature within 30 feet for up to 1 minute, giving it +1 AC. Each melee hit against it pops a scale for 1d8 fire damage to the attacker, and the spell ends when no scales remain.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#blistering%20scales_wow).

---

### Rain of Fire

```yaml
id: v2_fire_rain_of_fire
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
concentration: true
icon: three-burning-balls
use: save
save: dexSave
damageType: fire
traits: ["spell"]
range: 120
area: sphere 20
duration: 10
damage: 3d8
upcast: {"dice":"1d8"}
zoneTrigger: again
note: Move the area manually. Trigger subsequent saves with this button. Handle the attack bonus and extra necrotic damage manually.
```

Hellfire rains in a 20-foot-radius cylinder within 120 feet for up to 1 minute, dealing 3d8 fire damage on a failed Dexterity save (or half on a success), and you can move it 60 feet as an action. Your spell attacks against creatures inside have advantage and deal an extra 1d6 necrotic damage.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#rain%20of%20fire_wow).

---

### Emberstorm

```yaml
id: v2_fire_emberstorm
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
icon: burning-embers
use: save
save: conSave
damageType: fire
traits: ["spell"]
range: 60
area: sphere 20
damage: 6d8
transientArea: true
upcast: {"dice":"1d8"}
condition: Burning
stackable: true
modifiers: {"startDamage":{"dice":"1d6","damageType":"fire","perStack":true,"applyStacks":1},"repeatSave":"end","recoverOne":true,"repeatCheck":{"save":"dexSave","dc":"@spellDc"}}
evenOnSave: true
note: Each creature gains one stack of Burning even on a successful save. Each stack of Burning deals 1d6 fire damage at the start of the creature’s turn. Roll all its stacks together. At the end of each turn, a successful Dexterity save against your Essence save DC removes one stack.
```

White-hot embers fill a 20-foot-radius sphere within 60 feet for 6d8 fire damage on a failed Constitution save, or half on a success, and ignite unattended flammable objects. Every creature in the sphere gains one stack of Burning even on a successful save. Each stack of Burning deals 1d6 fire damage at the start of the creature’s turn. Roll all its stacks together. At the end of each turn, a successful Dexterity save against your Essence save DC removes one stack.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#emberstorm_wow).

---

### Combustion

```yaml
id: v2_fire_combustion
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
icon: eruption
use: effect
self: true
condition: Combustion 10
modifiers: {"immuneDamage":["fire"],"attackAdvantage":"spell"}
iconRole: protection
note: Handle light and the chosen targets within 5 feet taking 3d8 fire at each turn end manually.
```

Flames engulf you for 1 minute, granting immunity to fire damage and advantage on spell attack rolls. At the end of each of your turns, creatures of your choice within 5 feet take 3d8 fire damage.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#combustion_wow).

---

### Lay Waste

```yaml
id: v2_fire_lay_waste
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
icon: laserburn
use: save
save: dexSave
damageType: fire
traits: ["spell"]
damage: 12d6
area: line 120x10
transientArea: true
note: After resolving the line, place yourself within 5 feet of its end manually.
```

Molten cinders roar down a 120-foot-long, 10-foot-wide line for 12d6 fire damage on a failed Dexterity save, or half on a success, and you teleport to a space within 5 feet of the end of the line.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#lay%20waste_wow).



