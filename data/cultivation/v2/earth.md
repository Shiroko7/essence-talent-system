# Earth Cultivation Path

Tradition: Primordial
Concept: Stone, soil, mass, terrain, and grounded endurance.

### Stonecunning

```yaml
id: earth_initiate_stonecunning
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: stone-tablet
passive: {"statDelta":{"historyProf":1}}
```

Gain proficiency in History. If already proficient, you gain expertise.

---

### Miner's Touch

```yaml
id: earth_initiate_miners_touch
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: mining
domain: expansion
domainText: You have advantage on ability checks using these tools.
domainBonus: {"advantage":true}
use: roll
toHit: 1d20 + @strMod + @prof
options: [{"name":"Mason - STR","roll":"1d20 + @strMod + @prof","advantage":false},{"name":"Mason - DEX","roll":"1d20 + @dexMod + @prof","advantage":false},{"name":"Mason - CON","roll":"1d20 + @conMod + @prof","advantage":false},{"name":"Mason - INT","roll":"1d20 + @intMod + @prof","advantage":false},{"name":"Mason - WIS","roll":"1d20 + @wisMod + @prof","advantage":false},{"name":"Mason - CHA","roll":"1d20 + @chaMod + @prof","advantage":false},{"name":"Miner - STR","roll":"1d20 + @strMod + @prof","advantage":false},{"name":"Miner - DEX","roll":"1d20 + @dexMod + @prof","advantage":false},{"name":"Miner - CON","roll":"1d20 + @conMod + @prof","advantage":false},{"name":"Miner - INT","roll":"1d20 + @intMod + @prof","advantage":false},{"name":"Miner - WIS","roll":"1d20 + @wisMod + @prof","advantage":false},{"name":"Miner - CHA","roll":"1d20 + @chaMod + @prof","advantage":false}]
passive: {"checkMinimum":{"MasonProf":1,"MinerProf":1}}
note: Choose the ability called for by the DM. Tool and vehicle rolls include proficiency.
```

Gain proficiency with mason’s tools and miner’s tools.

---

### Rock Whisperer

```yaml
id: earth_initiate_rock_whisperer
domain: expansion
domainText: You can speak through the earth with these creatures anywhere in your Favored Domain.
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: golem-head
shell: true
```

You can communicate simple ideas with earth elementals and creatures of stone.

---

### Earth Sense

```yaml
id: earth_initiate_earth_sense
domain: expansion
domainText: You have tremorsense out to 120 feet while touching the ground.
domainBonus: {"note":"Tremorsense 120 feet while grounded."}
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: radar-sweep
use: roll
toHit: 1d20 + @survival
options: [{"name":"Survival","roll":"1d20 + @survival","advantage":true},{"name":"Perception","roll":"1d20 + @perception","advantage":true}]
```

You have advantage on Survival and Perception checks to navigate underground or in rocky terrain.

---

---

### Pebble Barrage

```yaml
id: earth_initiate_pebble_barrage
domain: expansion
domainText: The pebbles deal 4d8 bludgeoning damage.
domainBonus: {"amount":"4d8"}
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: action
use: save
save: dexSave
damage: 4d4
damageType: bludgeoning
range: 30
condition: Prone
icon: falling-rocks
onSave: none
```

As an action, you hurl a barrage of pebbles at a creature within 30 feet. The target must make a Dexterity saving throw. On a failed save, the creature takes 4d4 bludgeoning damage and is knocked prone.

## Adept Tier

---

### Earth Shield

```yaml
id: earth_adept_earth_shield
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
icon: healing-shield
activation: bonus action
use: effect
range: 60
condition: Earth Shield 100
modifiers: {"hitResponse":{"charges":6,"dice":"3d8"}}
note: Six charges. Each attack that hits automatically restores 3d8 hit points to the bearer.
```

As a bonus action, place a shield with six charges on yourself or an ally within 60 feet. When an attack hits the protected creature, one charge is spent and the creature regains 3d8 hit points. The shield lasts for 10 minutes or until spent. Casting it again on the same creature replaces the previous shield.

---

### Earthen Resilience

```yaml
id: earth_adept_earthen_resilience
tier: adept
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: muscle-up
passive: {"statDelta":{"conSaveProf":1}}
```

Gain proficiency in Constitution saving throws.

---

### Terramancer

```yaml
id: earth_adept_terramancer
domain: expansion
domainText: When moving earth or stone, multiply your carrying capacity and the weight you can push, drag or lift by four.
domainBonus: {"note":"You can carry, push, drag or lift four times your usual weight in earth or stone."}
tier: adept
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: stone-pile
use: roll
toHit: 1d20 + @athletics + max(0, 2 * @prof - floor(@athleticsProf * @prof))
```

You have expertise on Athletics checks to carry, push, drag or lift earth or stone.

---

### Stone Camouflage

```yaml
id: earth_adept_stone_camouflage
domain: expansion
domainText: When you take the Hide action in rocky terrain or against a stone surface, you become invisible for up to 1 hour. The invisibility ends when you leave your Favored Domain or immediately after you make an attack roll, deal damage or cast a spell.
domainBonus: {"note":"Hide against stone for invisibility. End it on an attack roll, damage dealt, a spell or leaving your domain."}
tier: adept
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: rock
use: roll
toHit: 1d20 + @stealth + max(0, 2 * @prof - floor(@stealthProf * @prof))
```

You have expertise on Stealth checks to hide in rocky terrain or against stone surfaces.

---

### Earthen Grasp

```yaml
id: earth_adept_earthen_grasp
domain: expansion
domainText: The hands can reach a creature within 120 feet.
domainBonus: {"range":120}
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: bonus action
use: effect
range: 30
condition: Restrained 10
note: It makes a Strength save at the end of each of its turns, ending it on a success.
icon: grasping-claws
modifiers: {"speedCap":0,"incomingAdvantage":"*","disadvantageStats":["dexSave"],"repeatSave":"end"}
play: {"repeatCheck":"strSave","repeatDc":"@spellDc"}
```

As a bonus action, you cause hands of compacted earth to grasp a creature within 30 feet, restraining it for 1 minute. The restrained creature can make a Strength saving throw at the end of each of its turns, ending the effect on a success.

---

### Stone Armor

```yaml
id: earth_adept_stone_armor
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: bonus action
use: effect
self: true
condition: Stone Armor 10
note: Resistance to bludgeoning, piercing and slashing.
icon: crenulated-shield
modifiers: {"resistDamage":["bludgeoning","piercing","slashing"]}
toggleCondition: true
```

As a bonus action, you can encase yourself in a layer of stone, granting you resistance to bludgeoning, piercing, and slashing damage for 1 minute.

---

---

### Sandstorm

```yaml
id: earth_adept_sandstorm
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: action
use: save
save: conSave
damage: 3d6
damageType: slashing
onSave: half
area: sphere 20
duration: 10
condition: Blinded 1
icon: sandstorm
turnStartDamage: 1d6
endsOn: targetEnd
play: {"confirmArea":true}
modifiers: {"incomingAdvantage":"*"}
note: Difficult terrain. Creatures starting their turn inside take 1d6 slashing.
```

As an action, you create a swirling storm of sand in a 20-foot radius centered on you that lasts for 1 minute.

Each creature in the area must make a Constitution saving throw, taking 3d6 slashing damage and becoming blinded until the end of its next turn on a failed save, or half as much damage on a successful one.

The area is difficult terrain, and any creature that starts its turn within the storm takes 1d6 slashing damage.

## Master Tier

---

### Immovable Mountain

```yaml
id: earth_essence_immovable_mountain
tier: master
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Shadow Sect
location: Sirius
activation: action
use: effect
self: true
condition: Immovable Mountain 10
icon: stone-stack
toggleCondition: true
modifiers: {"blockConditions":["Prone","Grappled","Restrained","Paralyzed","Stunned"]}
```

For 1 minute, you become an unyielding force:
- You cannot be knocked prone, grappled, restrained, paralyzed, stunned, or moved against your will.
- Whenever you hit a creature with a melee attack, you may push it 10 feet or knock it prone.
- The ground cracks beneath your steady steps.

---

---

### Foolish Old Man Moves Mountains

```yaml
id: earth_master_essence_moves_mountains
tier: master
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Shadow Sect
location: Sirius
icon: mountain-climbing
use: effect
self: true
condition: Save DC bonus
play: {"interaction":{"kind":"counter"}}
options: [{"name":"Reset","modifiers":{"statDelta":{"spellDcBonus":0}}},{"name":"+1","modifiers":{"statDelta":{"spellDcBonus":1}}},{"name":"+2","modifiers":{"statDelta":{"spellDcBonus":2}}},{"name":"+3","modifiers":{"statDelta":{"spellDcBonus":3}}}]
```

Each time you fail a saving throw against a hostile creature’s effect, your essence ability save DC increases by 1 until you complete a long rest. This increase can stack up to a maximum of +3.

## Special Abilities

---

### Earthen Ward

```yaml
id: earth_active_earthen_ward
domain: expansion
domainText: You gain 1d10 + your Constitution modifier + your proficiency bonus in temporary hit points.
domainBonus: {"amount":"1d10 + @conMod + @prof"}
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: reaction
use: effect
damage: 1d10 + @conMod
tempHp: true
self: true
icon: stone-sphere
```

As a reaction, a surge of earth magic momentarily hardens your form. You gain temporary hit points equal to 1d10 + your Constitution modifier.

## Adept Tier

---

### Earthgrab Totem

```yaml
id: earth_adept_earthgrab_totem
tier: adept
series: earth_totems
stages: add
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
activation: bonus action
icon: metal-hand
use: effect
range: 20
summon: {"op":"create","key":"totem-earth","replaceExisting":true,"name":"Earthgrab Totem","rounds":10,"max":1,"ac":"10 + @prof","maxHp":"3 * @level","speed":"0","immune":["poison","psychic"],"attacks":[],"pulse":{"id":"pulse","name":"Earthgrab · Placement","radius":"10 * @level","mode":"save","icon":"spikes-init","activation":"on placement","note":"Choose enemies. The ground is difficult terrain for them while the totem lasts.","save":"strSave","dc":"@spellDc","condition":{"name":"Restrained","rounds":1,"modifiers":{"speedCap":0},"endsOn":"targetEnd"}}}
note: Each enemy in range when the totem appears must succeed on a Strength saving throw against your Essence save DC or be restrained until the end of its next turn. The ground within range is difficult terrain for enemies while the totem lasts.
```

As a bonus action, place this totem in an unoccupied space within 20 feet. It immediately replaces your previous Earth totem and lasts for 1 minute, until destroyed, or until you die.

**Earthgrab Totem** · Small object

| AC | Hit points | Speed | Effect radius |
| --- | --- | --- | --- |
| 10 + your PB | 3 × your level | 0 ft. | 10 ft. × your level |

The totem is immune to poison and psychic damage and all conditions. It automatically fails Strength and Dexterity saving throws.

**Effect.** Each enemy in range when the totem appears must succeed on a Strength saving throw against your Essence save DC or be restrained until the end of its next turn. The ground within range is difficult terrain for enemies while the totem lasts.

## Master Tier

---

### Stoneskin Totem

```yaml
id: earth_master_stoneskin_totem
tier: master
series: earth_totems
stages: add
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Halgrim Ironhand
location: Sirius
activation: bonus action
icon: totem-head
use: effect
range: 20
summon: {"op":"create","key":"totem-earth","replaceExisting":true,"name":"Stoneskin Totem","rounds":10,"max":1,"ac":"10 + @prof","maxHp":"3 * @level","speed":"0","immune":["poison","psychic"],"attacks":[],"pulse":{"id":"pulse","name":"Stoneskin · Pulse","radius":"10 * @level","mode":"tempHp","icon":"stone-wall","activation":"initiative 20","note":"Choose allies. Resistance to all damage while these temporary hit points remain. They end with the totem.","amount":"1d10 + @castMod"}}
note: On initiative count 20, roll 1d10 + your Essence ability modifier. Each ally in range gains that many temporary hit points. While an ally has these temporary hit points, it has resistance to all damage. The temporary hit points disappear when the totem ends.
```

As a bonus action, place this totem in an unoccupied space within 20 feet. It immediately replaces your previous Earth totem and lasts for 1 minute, until destroyed, or until you die.

**Stoneskin Totem** · Small object

| AC | Hit points | Speed | Effect radius |
| --- | --- | --- | --- |
| 10 + your PB | 3 × your level | 0 ft. | 10 ft. × your level |

The totem is immune to poison and psychic damage and all conditions. It automatically fails Strength and Dexterity saving throws. You count as an ally.

**Pulse.** On initiative count 20, roll 1d10 + your Essence ability modifier. Each ally in range gains that many temporary hit points. While an ally has these temporary hit points, it has resistance to all damage. The temporary hit points disappear when the totem ends.

## Grandmaster Tier

---

### Middle Mountain

```yaml
id: earth_grandmaster_middle_mountain
domain: bound
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Go Geon
location: Sirius / Paju
activation: action
icon: mountains
use: save
save: strSave
damage: 10d10
damageType: bludgeoning
onSave: half
range: 150
area: sphere 40
transientArea: true
condition: Prone 1
endsOn: targetEnd
modifiers: {"speedCap":0}
note: Choose a point on a mountain in your Favored Domain. Only grounded creatures are affected. A failed save reduces speed to 0 until the end of the target’s next turn.
```

As an action, choose a point you can see within 150 feet on a mountain in your Favored Domain. A mountain raised by Endless Mountains Beyond Mountains qualifies.

Stamp your foot to shake the mountain. Each creature on the ground within 40 feet of that point makes a Strength saving throw. On a failure, it takes 10d10 bludgeoning damage, falls prone and has its speed reduced to 0 until the end of its next turn. On a success, it takes half damage and suffers no other effect.

---

### Severing Mountain

```yaml
id: earth_grandmaster_severing_mountain
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Go Geon
location: Sirius / Paju
activation: action
icon: stone-axe
use: save
save: dexSave
damage: 15d10
damageType: slashing and force
play: {"secondDamage":{"lastDice":5,"type":"force"}}
onSave: half
area: line 90x15
chooseTargets: 100
transientArea: true
```

**Weapon Requirement:** Any weapon.

As an action, sweep your weapon to raise a blade of rock salt in a line 90 feet long and 15 feet wide extending from you. Each creature you choose in the line makes a Dexterity saving throw, taking 10d10 slashing damage plus 5d10 force damage on a failure or half as much on a success. The salt recedes immediately, leaving the ground intact.

---

### Endless Mountains Beyond Mountains

```yaml
id: earth_grandmaster_endless_mountains_beyond_mountains
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Go Geon
location: Sirius / Paju
activation: action
domain: bound
icon: mountaintop
use: effect
self: true
condition: Endless Mountains Beyond Mountains 600
note: Mark the ridges and passes across your Favored Domain. The land returns to its original height after 1 hour.
```

As an action, raise a mountain range across your entire Favored Domain for 1 hour. Trace its ridges and passes on the map. You determine how high the ground rises at each point, up to 1,000 feet above its original elevation. You can leave valleys and roads at their original height.

The rising ground carries creatures, objects and structures on it safely upward. Where a ceiling blocks the ascent, the ground stops before crushing anything. The ridges are solid stone and provide total cover across any line they block.

When the hour ends or you dismiss the technique, the ground settles back safely, carrying everything on it. The mountains neither create nor extend your Favored Domain.

---

### Avatar of the Mountain

```yaml
id: earth_grandmaster_avatar_of_the_mountain
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Go Geon
location: Sirius / Paju
activation: bonus action
domain: bound
concentration: true
icon: giant
use: effect
self: true
condition: Avatar of the Mountain 10
modifiers: {"minimumSizeFeet":100,"reach":30,"advantageStats":["str","strMod","strSave","athletics"],"strikeBonus":{"trait":"weapon","damage":"2d10"}}
note: Grow to 100 feet tall if smaller. Gain 30 feet of melee reach, 2d10 extra weapon damage, and advantage on Strength checks and saves.
```

As a bonus action, draw stone from your Favored Domain into your body. For up to 1 minute, you become Gargantuan and grow to 100 feet tall if you are shorter. Your equipment grows with you. You retain your own statistics and abilities. This requires concentration.

- Your melee reach increases by 30 feet.
- Your weapon attacks deal an extra 2d10 damage of the weapon’s type on a hit.
- You have advantage on Strength checks and Strength saving throws.

---

### Fault Line

```yaml
id: earth_grandmaster_fault_line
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
damage: 10d10
damageType: bludgeoning
onSave: half
area: line 100x15
transientArea: true
condition: Prone · Restrained 10
modifiers: {"speedCap":0,"incomingAdvantage":"*","disadvantageStats":["dexSave"],"repeatSave":"end","repeatCheck":{"save":"strSave","dc":"@spellDc"}}
note: The fissure is difficult terrain and deals double damage to structures. Repeat a Strength save at the end of each turn to break free of the rubble.
icon: groundbreaker
```

As an action, you split the earth in a 100-foot line, 15 feet wide, running from you in a direction you choose. Each creature in the line makes a Dexterity saving throw against your essence ability save DC. On a failure, it takes 10d10 bludgeoning damage, falls prone, and is restrained by slamming slabs of rubble for 1 minute; it repeats a Strength saving throw at the end of each of its turns, ending the restrained condition on a success. On a success against the initial save, it takes half as much damage only.

The ground along the line splits into a jagged fissure of difficult terrain, and the tremor deals double damage to structures and nonmagical objects in the line.

---

## Cantrips

---

### Magic Stone

```yaml
id: earth_cantrip_magic_stone
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: bonus action
use: attack
toHit: 1d20 + @spellAttack
damage: 1d6 + @castMod
damageType: bludgeoning
range: 60
icon: stone-crafting
sustain: true
sustainStatus: {"uses":3,"rounds":10,"activation":"action"}
traits: ["spell"]
```

Up to three pebbles you touch become weapons for ranged spell attacks, each dealing 1d6 + your spellcasting modifier bludgeoning damage.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#magic%20stone_xge).

---

### Mold Earth

```yaml
id: earth_cantrip_mold_earth
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: action
icon: dig-hole
use: effect
range: 30
area: cube 5
note: Shape loose earth. Mark difficult terrain by leaving this area on the map.
```

You dig, move or shape loose earth in a 5-foot cube within 30 feet, or make it difficult terrain.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#mold%20earth_xge).

## Spells

---

### Earth Tremor

```yaml
id: earth_1st_level_earth_tremor
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
icon: earth-crack
use: save
save: dexSave
damage: 1d6
damageType: bludgeoning
onSave: none
area: sphere 10
condition: Prone
transientArea: true
play: {"confirmArea":true}
upcast: {"dice":"1d6"}
```

A tremor around you deals 1d6 bludgeoning damage and knocks creatures within 10 feet prone on a failed Dexterity save.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#earth%20tremor_xge).

---

### Erupting Earth

```yaml
id: earth_3rd_level_erupting_earth
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
icon: volcano
use: save
save: dexSave
damage: 3d12
damageType: bludgeoning
onSave: half
range: 120
area: cube 20
note: The rubble is difficult terrain.
upcast: {"dice":"1d12"}
```

Earth erupts in a 20-foot cube within 120 feet for 3d12 bludgeoning damage on a failed Dexterity save, or half on a success, leaving difficult terrain.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#erupting%20earth_xge).

---

### Stone Shape

```yaml
id: earth_4th_level_stone_shape
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
icon: stone-block
use: effect
range: 5
area: cube 5
note: Reshape the stone in this cube by hand.
```

You reshape a piece of stone you touch, up to 5 feet in any dimension, into any form you like.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#stone%20shape_xphb).

---

### Stoneskin

```yaml
id: earth_4th_level_stoneskin
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
icon: abdominal-armor
use: effect
condition: Stoneskin 600
range: 5
modifiers: {"resistDamage":["bludgeoning","piercing","slashing"]}
```

A willing creature you touch has resistance to bludgeoning, piercing and slashing damage for up to 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#stoneskin_xphb).

---

### Wall of Stone

```yaml
id: earth_5th_level_wall_of_stone
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
icon: brick-wall
use: effect
range: 120
area: cube 10
duration: 100
includeSelf: true
layouts: [{"label":"Stone panels","kind":"wall","size":100,"step":10,"width":1,"height":10}]
note: Arrange ten panels by hand. Keep the wall if concentration lasts ten minutes.
```

A wall of stone made of ten 10-by-10-foot panels rises within 120 feet. It can trap creatures, and it becomes permanent if you hold it for 10 minutes.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#wall%20of%20stone_xphb).

---

### Move Earth

```yaml
id: earth_6th_level_move_earth
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
icon: ground-sprout
use: effect
range: 120
area: cube 40
duration: 1200
```

You reshape dirt, sand or clay in an area up to 40 feet on a side within 120 feet, over up to 2 hours.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#move%20earth_xphb).

---

### Living Burial

```yaml
id: v2_earth_living_burial
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: The Elements and Beyond
activation: action
concentration: true
icon: tombstone
use: save
save: strSave
damage: 7d8
damageType: bludgeoning
onSave: half
range: 30
condition: Buried 10
modifiers: {"speedCap":0,"startDamage":{"dice":"4d8","damageType":"bludgeoning"}}
note: Remove Buried when the creature digs free.
```

The ground swallows a creature within 30 feet: 7d8 bludgeoning damage and buried 10 feet down on a failed Strength save, or half damage on a success. A buried creature takes 4d8 each turn until it digs free.

Source reference: [The Elements and Beyond on 5e.tools](https://5e.tools/spells.html#living%20burial_teb).

---

### Earthquake

```yaml
id: earth_8th_level_earthquake
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
icon: edge-crack
use: save
save: dexSave
range: 500
area: sphere 100
condition: Prone
duration: 10
zoneTrigger: again
note: Check concentration, fissures and structures separately.
```

A 100-foot-radius earthquake within 500 feet knocks creatures prone, breaks concentration, opens fissures and damages structures.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#earthquake_xphb).

---

### Gemsight

```yaml
id: metal_adept_gemsight
tier: adept
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: gem-pendant
use: roll
toHit: 1d20 + @perception + max(0, 2 * @prof - floor(@perceptionProf * @prof))
options: [{"name":"Find minerals","roll":"1d20 + @perception + max(0, 2 * @prof - floor(@perceptionProf * @prof))","advantage":false},{"name":"Appraise minerals","roll":"1d20 + @investigation","advantage":false}]
```

You gain expertise in Perception checks to locate hidden gemstones or precious minerals. When you find such items, you can appraise their value with a successful Intelligence (Investigation) check.

---

## Spells restored from V1

---

### Tremor

```yaml
id: earth_1st_level_tremor
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
concentration: true
icon: quake-stomp
use: save
save: dexSave
damage: 1d6
damageType: bludgeoning
onSave: none
area: sphere 15
condition: Prone
duration: 10
play: {"confirmArea":true}
note: Difficult terrain.
```

The ground in a 15-foot emanation around you becomes difficult terrain. Creatures there take 1d6 bludgeoning damage and fall prone on a failed Dexterity save.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#tremor_grimhollowpg24).

---

### Earthbind

```yaml
id: earth_2nd_level_earthbind
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
icon: winged-scepter
use: save
save: strSave
range: 300
condition: Earthbound 10
note: Set flight to zero and lower the target safely.
```

A creature within 300 feet that fails a Strength save has its flying speed reduced to 0 and descends safely.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#earthbind_xge).

---

### Maximilian's Earthen Grasp

```yaml
id: earth_2nd_level_maximilians_earthen_grasp
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
icon: hand-grip
use: save
save: strSave
damage: 2d6
damageType: bludgeoning
onSave: none
range: 30
condition: Restrained 10
modifiers: {"speedCap":0,"incomingAdvantage":"*","disadvantageStats":["dexSave"]}
note: Crush again for 2d6 on a failed Strength save.
```

An earthen hand rises within 30 feet. It deals 2d6 bludgeoning damage and restrains a creature on a failed Strength save, and you can crush it again.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#maximilian's%20earthen%20grasp_xge).

---

### Meld into Stone

```yaml
id: earth_3rd_level_meld_into_stone
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
ritual: true
icon: mountain-cave
use: effect
self: true
condition: Meld into Stone 4800
toggleCondition: true
```

You merge with a stone surface for up to 8 hours, hidden from nonmagical senses.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#meld%20into%20stone_xphb).

---

### Wall of Sand

```yaml
id: earth_3rd_level_wall_of_sand
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
icon: desert
use: effect
range: 90
area: cube 10
duration: 10
includeSelf: true
layouts: [{"label":"Sand wall","kind":"wall","size":30,"width":10,"height":10}]
note: Sight is blocked. Slow movement through the sand.
```

A wall of swirling sand, up to 30 feet long and 10 feet high, blocks sight and slows movement through it.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#wall%20of%20sand_xge).

---

### Conjure Elemental

```yaml
id: wood_5th_level_conjure_elemental
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
icon: rock-golem
use: save
save: dexSave
damage: 8d8
damageType: bludgeoning
onSave: half
range: 60
area: sphere 5
duration: 100
zoneTrigger: later
condition: Restrained 10
modifiers: {"speedCap":0,"incomingAdvantage":"*","disadvantageStats":["dexSave"]}
upcast: {"dice":"1d8"}
note: Earth spirit. Trigger on entry or turn start.
```

A Large elemental spirit appears within 60 feet. It restrains creatures that enter or start their turn near it and deals 8d8 damage of its element.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#conjure%20elemental_xphb).

---

### Transmute Rock

```yaml
id: earth_5th_level_transmute_rock
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
icon: stone-wheel
use: save
save: dexSave
range: 120
area: cube 40
condition: Restrained
modifiers: {"speedCap":0,"incomingAdvantage":"*","disadvantageStats":["dexSave"]}
options: [{"name":"Mud to rock","save":"dexSave"},{"name":"Rock to mud","save":"strSave"}]
```

Stone or mud in a 40-foot cube within 120 feet turns to mud or rock, miring or encasing creatures there.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#transmute%20rock_xge).

---

### Bones of the Earth

```yaml
id: earth_6th_level_bones_of_the_earth
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
icon: stone-tower
use: save
save: dexSave
damage: 6d6
damageType: bludgeoning
onSave: half
range: 120
area: cube 5
includeSelf: true
layouts: [{"label":"Pillars","kind":"cubes","size":5,"count":6}]
transientArea: true
note: Only apply crushing damage where a ceiling obstructs the lift.
```

Up to six stone pillars burst from the ground within 120 feet, lifting creatures or crushing them against the ceiling for 6d6 bludgeoning damage.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#bones%20of%20the%20earth_xge).

---

### Earth Worm

```yaml
id: earth_6th_level_earth_worm
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
concentration: true
icon: sand-snake
use: attack
toHit: 1d20 + @spellAttack
damage: 3d8 + @castMod
damageType: piercing
range: 60
sustain: true
focusRounds: 10
note: Bite as a bonus action. Handle swallowing separately.
```

An earthen maw within 60 feet bites as a bonus action for 3d8 + your spellcasting modifier piercing damage and can swallow Large or smaller creatures.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#earth%20worm_grimhollowpg24).

---

### Flesh to Stone

```yaml
id: earth_6th_level_flesh_to_stone
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
icon: stone-bust
use: save
save: conSave
range: 60
condition: Restrained 10
modifiers: {"speedCap":0,"incomingAdvantage":"*","disadvantageStats":["dexSave"]}
note: Track further saves. After three failures the creature becomes stone.
```

A creature within 60 feet is restrained on a failed Constitution save and turns to stone after three failed saves.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#flesh%20to%20stone_xphb).

---

### Investiture of Stone

```yaml
id: earth_6th_level_investiture_of_stone
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
icon: stone-throne
use: effect
self: true
condition: Investiture of Stone 100
play: {"grants":[{"icon":"stone-bridge","id":"investiture_stone","name":"Earthquake","kind":"save","save":"dexSave","dc":"@spellDc","onSave":"none","area":{"shape":"circle","size":15},"transientArea":true,"condition":{"name":"Prone"}}]}
note: Use Earthquake while active. The DM decides passage through stone and which creatures touch the ground.
modifiers: {"resistOrdinaryWeapons":true}
```

Rock covers you for up to 10 minutes: resistance to nonmagical weapon damage, an earthquake action, and movement through earth and stone.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#investiture%20of%20stone_xge).

---

### Mighty Fortress

```yaml
id: v2_earth_mighty_fortress
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (XGE)
icon: castle
use: effect
range: 5280
area: cube 120
note: Mark the footprint. Place towers and servants separately.
```

A stone fortress 120 feet on a side rises within 1 mile, complete with towers and servants. It becomes permanent if cast every 7 days for a year.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#mighty%20fortress_xge).

---

### Invulnerability

```yaml
id: v2_earth_invulnerability
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
icon: griffin-shield
use: effect
self: true
condition: Invulnerability 100
modifiers: {"immuneDamage":["*"]}
```

You are immune to all damage for up to 10 minutes.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#invulnerability_xge).

---

### Rocks Fall

```yaml
id: v2_earth_rocks_fall
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Valda's Spire of Secrets: Player Pack 2
activation: action
icon: boulder-dash
use: save
save: dexSave
damage: 10d8
damageType: bludgeoning
onSave: half
range: 120
area: sphere 60
condition: Buried
modifiers: {"speedCap":0}
```

Boulders fall in a 60-foot-radius cylinder within 120 feet for 10d8 bludgeoning damage, burying creatures that fail a Dexterity save, or half on a success.

Source reference: [Valda's Spire of Secrets: Player Pack 2 on 5e.tools](https://5e.tools/spells.html#rocks%20fall_valdaplayerpack2).

---

### Jotun Form

```yaml
id: v2_earth_jotun_form
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Northlands Worldbook
activation: action
concentration: true
icon: body-height
use: effect
self: true
condition: Jotun Form
note: Choose the giant and apply its sheet and temporary hit points.
```

You shape-shift into a Giant of your level or lower, gaining its statistics and its hit points as temporary hit points.

Source reference: [Kobold Press Northlands Worldbook on 5e.tools](https://5e.tools/spells.html#jotun%20form_northlandsworldbook).

---

### Upheaval

```yaml
id: v2_earth_upheaval
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
icon: ascending-block
use: save
save: dexSave
damage: 1d12 + 3d8
damageType: bludgeoning and fire
onSave: half
range: 90
area: sphere 20
duration: 1
note: On failure lift 10 feet and apply falling damage separately.
```

Fiery stones erupt in a 20-foot-radius, 10-foot-high cylinder within 90 feet. Creatures there take 1d12 bludgeoning and 3d8 fire damage and are hurled to the top of the cylinder to fall on a failed Dexterity save (or half damage on a success), leaving difficult terrain until your next turn.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#upheaval_wow).



