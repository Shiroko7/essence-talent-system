# Metal Cultivation Path

Tradition: Primordial
Concept: Metal, ore, magnetism, refined edges, and forged defense.

### Metalcrafting

```yaml
id: metal_initiate_metalcrafting
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: anvil-impact
use: roll
toHit: 1d20 + @strMod + @prof
options: [{"name":"Smith - STR","roll":"1d20 + @strMod + @prof","advantage":false},{"name":"Smith - DEX","roll":"1d20 + @dexMod + @prof","advantage":false},{"name":"Smith - CON","roll":"1d20 + @conMod + @prof","advantage":false},{"name":"Smith - INT","roll":"1d20 + @intMod + @prof","advantage":false},{"name":"Smith - WIS","roll":"1d20 + @wisMod + @prof","advantage":false},{"name":"Smith - CHA","roll":"1d20 + @chaMod + @prof","advantage":false}]
passive: {"checkMinimum":{"SmithProf":1}}
note: Choose the ability called for by the DM. Tool and vehicle rolls include proficiency.
```

You gain proficiency with smith's tools.

---

### Magnetic Attraction

```yaml
id: metal_initiate_magnetic_attraction
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: bonus action
use: save
save: strSave
range: 60
icon: magnet
```

As a bonus action, you can pull or push a metal object weighing up to 10 pounds within 60 feet, moving it up to 10 feet toward or away from you:
- If the object is carried or worn by a creature, that creature must succeed on a Strength saving throw against your spell save DC. On a failed save, you can choose to either move the creature along with the object or detach the object from the creature.
- For objects heavier or larger than 10 pounds, you can attempt to move them by making an Intelligence (Arcana) check against a DC determined by the object’s weight and size. Objects far beyond your power remain immovable.

---

### Metal Sense

```yaml
id: metal_initiate_metal_sense
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: action
use: effect
area: sphere 30
duration: 1
icon: metal-detector
areaColor: "#8bb7ce"
```

You can detect the presence of metal within 30 feet of you. You sense the type and general location of metal objects, including hidden compartments or concealed weapons.

---

### Keen Edge

```yaml
id: metal_initiate_keen_edge
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: bonus action
use: effect
self: true
condition: Keen Edge (+1) 600
modifiers: {"strikeBonus":{"trait":"weapon","hit":1,"damage":"1"}}
icon: pointy-sword
iconRole: utility
```

As a bonus action, you can temporarily sharpen a weapon or ammunition, granting it a +1 bonus to attack and damage rolls for the next hour.

---

### Magnetic Focus

```yaml
id: metal_initiate_magnetic_focus
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: reaction
icon: magnet-blast
use: effect
range: 30
condition: Magnetic Focus 1
play: {"interaction":{"kind":"pull"}}
```

As a reaction, you can magnetically attract a metal weapon you can see within 30 feet of you to your hand, provided it's not being worn or carried by another creature.

---

### Metallic Echo

```yaml
id: metal_initiate_metallic_echo
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: on hit
use: save
save: conSave
range: 5
area: sphere 10
condition: Deafened 1
endsOn: targetEnd
icon: ringing-bell
areaColor: "#8bb7ce"
transientArea: true
includeSelf: true
```

When you strike a metallic object with a melee weapon, you can create a ringing sound that echoes in a 10-foot radius. Creatures in the area must succeed on a Constitution saving throw or be deafened until the end of their next turn.

### Loom of the Bronze Conduit I

```yaml
id: metal_initiate_loom_of_the_bronze_conduit_i
tier: initiate
series: loom_of_the_bronze_conduit
stages: add
isActive: true
isPassive: false
isSpell: false
isCantrip: false
activation: action
concentration: true
icon: linked-rings
use: effect
area: sphere 30
chooseTargets: 20
transientArea: true
condition: Bronze Thread 100
note: Choose willing creatures whose names you know. Each can remove its own thread.
play: {"link":{"limit":"@prof","reach":60,"upgrades":[{"learned":"metal_adept_loom_of_the_bronze_conduit_ii","reach":120,"rounds":600,"grant":"senses"},{"learned":"metal_master_loom_of_the_bronze_conduit_iii","reach":300,"rounds":4800,"grant":"share"}]}}
```

As an action, you weave a Loom: bronze threads that tie you to willing creatures within 30 feet whose names you know, up to a number equal to your proficiency bonus. You and they are the linked creatures. For up to 10 minutes, every linked creature can speak telepathically with any other linked creature. A creature that understands no language can't use the telepathy.

Each thread breaks on its own and leaves the others intact. A creature's thread breaks when it ends its turn more than 60 feet from you, drops to 0 hit points, or chooses to break it (no action required). The Loom ends when your concentration ends or no other linked creature remains.

---

## Adept Tier

---

### Enhanced Armor

```yaml
id: metal_adept_enhanced_armor
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: action
use: effect
self: true
condition: Enhanced Armor 600
note: Resistance to the damage type you chose while you wear armor.
options: [{"name":"Acid","modifiers":{"resistDamage":["acid"]}},{"name":"Bludgeoning","modifiers":{"resistDamage":["bludgeoning"]}},{"name":"Cold","modifiers":{"resistDamage":["cold"]}},{"name":"Fire","modifiers":{"resistDamage":["fire"]}},{"name":"Force","modifiers":{"resistDamage":["force"]}},{"name":"Lightning","modifiers":{"resistDamage":["lightning"]}},{"name":"Necrotic","modifiers":{"resistDamage":["necrotic"]}},{"name":"Piercing","modifiers":{"resistDamage":["piercing"]}},{"name":"Poison","modifiers":{"resistDamage":["poison"]}},{"name":"Psychic","modifiers":{"resistDamage":["psychic"]}},{"name":"Radiant","modifiers":{"resistDamage":["radiant"]}},{"name":"Slashing","modifiers":{"resistDamage":["slashing"]}},{"name":"Thunder","modifiers":{"resistDamage":["thunder"]}}]
icon: armor-upgrade
```

You can spend 10 minutes to reinforce any armor. For the next hour, you gain resistance to one type of damage (chosen when you use this ability) while wearing armor.

---

### Magnetic Shield

```yaml
id: metal_adept_magnetic_shield
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: reaction
use: roll
toHit: 1d10 + @conMod
icon: shield-bash
```

As a reaction when you are hit by an attack, you can create a magnetic field that reduces the damage by 1d10 + your Constitution modifier. If the attacker is wielding a metal weapon, they must make a Strength saving throw or be disarmed.

---

### Steel Tornado

```yaml
id: metal_adept_steel_tornado
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: action
use: save
save: dexSave
damage: 7d6
damageType: slashing
onSave: half
area: sphere 30
icon: dervish-swords
areaColor: "#8bb7ce"
transientArea: true
```

As an action, you can create a whirlwind of metallic shards in a 30-foot radius around you. Each creature within the area must make a Dexterity saving throw, taking 7d6 slashing damage on a failed save, or half as much damage on a successful one.

---

### Gem Cocoon

```yaml
id: metal_adept_gem_cocoon
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Min Gyu
location: Sirius
activation: action
use: effect
damage: 10 * @prof + 10
tempHp: true
self: true
condition: Gem Cocoon
note: Speed 0, no actions or reactions while the temporary hit points last.
modifiers: {"speedCap":0}
icon: crystal-growth
iconRole: utility
```

As an action, you lock yourself into an immovable, crystalline gem-like shell, gaining temporary hit points equal to 10 × your proficiency bonus + 10. While you possess any of these temporary hit points, your speed is 0, you cannot move or be moved by external forces, and you cannot take actions or reactions. You can dismiss this ability at will on your turn (no action required), losing any remaining temporary hit points. When this ability ends or when the temporary hit points are reduced to 0, you immediately regain normal movement and actions.

---

### Loom of the Bronze Conduit II

```yaml
id: metal_adept_loom_of_the_bronze_conduit_ii
tier: adept
series: loom_of_the_bronze_conduit
stages: add
isActive: true
isPassive: false
isSpell: false
isCantrip: false
activation: bonus action
icon: sound-waves
use: effect
condition: Shared Senses 1
play: {"linkedAction":"senses"}
```

Any linked creature can use a bonus action to see and hear through another linked creature's senses until the start of its next turn, and it gains any special senses that creature has.

Your Loom now lasts up to 1 hour, and its threads hold out to 120 feet.

---

### Weight of Lives

```yaml
id: metal_master_weight_of_lives
tier: master
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Shadow Sect
location: Sirius
activation: action
use: save
save: chaSave
damage: 2d8
damageType: force
onSave: half
range: 60
condition: Restrained
note: 2d8 for each karmic debt you discern (up to 18d8); roll the rest by hand. You gain the damage dealt as temporary hit points.
modifiers: {"speedCap":0}
icon: scales
iconRole: control
```

As an action, target a creature within 60 feet to make a Charisma saving throw. The creature takes 2d8 force damage per karmic debt you discern (up to a maximum of 18d8):
- **On a failed save:** The creature is restrained for a number of rounds equal to the debts discerned.
- **On a successful save:** The creature takes half damage, and its speed is halved for 1 round.

Regardless of the outcome, you gain temporary hit points equal to the total force damage dealt.

---

### Black Tortoise Iron Bulwark

```yaml
id: metal_master_black_tortoise_iron_bulwark
tier: master
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Min Gyu
location: Sirius
activation: action
use: effect
damage: 10 * @prof + 10
tempHp: true
range: 5
note: Resistance to all damage while it has them.
icon: turtle-shell
```

As an action, you touch a construct, object, structure, or magical wall or barrier (such as a door, vehicle, fortification, or a wall or barrier created by a spell). The target gains temporary hit points equal to 10 × your proficiency bonus + 10. While the target possesses any of these temporary hit points, it gains resistance to all damage.

### Loom of the Bronze Conduit III

```yaml
id: metal_master_loom_of_the_bronze_conduit_iii
tier: master
series: loom_of_the_bronze_conduit
stages: add
isActive: true
isPassive: false
isSpell: false
isCantrip: false
activation: reaction
icon: breaking-chain
use: effect
condition: Shared Burden 1
icon: breaking-chain
play: {"linkedAction":"share"}
```

When a linked creature takes damage, any linked creature can use its reaction to share the burden. Every other linked creature chooses whether to join, and the damage is divided equally between the creature that took it and every creature that joined, rounded down.

Your Loom now lasts up to 8 hours, and its threads hold out to 300 feet.

---

## Grandmaster Tier

---

### Thousand Needle Rain

```yaml
id: metal_grandmaster_thousand_needle_rain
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
damage: 12d8
damageType: piercing
onSave: half
area: cone 60
transientArea: true
condition: Skewered 10
modifiers: {"speedCap":0,"startDamage":{"dice":"3d8","damageType":"piercing"},"repeatSave":"end","repeatCheck":{"save":"strSave","dc":"@spellDc"}}
note: On a failure, speed is 0 and it takes 3d8 piercing at the start of each turn until it passes a Strength save at the end of its turn.
icon: sword-array
```

As an action, you open your hand and a storm of razor-fine steel needles tears outward in a 60-foot cone. Each creature in the cone makes a Dexterity saving throw against your essence ability save DC. On a failure, it takes 12d8 piercing damage and is skewered for 1 minute: its speed is 0 and it takes 3d8 piercing damage at the start of each of its turns. It repeats a Strength saving throw at the end of each of its turns, tearing the needles free on a success. On a success against the initial save, it takes half as much damage only.

---

## Cantrips

---

### Blade Ward

```yaml
id: metal_cantrip_blade_ward
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: action
concentration: true
use: effect
self: true
condition: Blade Ward 10
icon: shield
traits: ["spell"]
```

For up to 1 minute, attackers subtract 1d4 from attack rolls against you.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#blade%20ward_xphb).

---

### Sword Burst

```yaml
id: metal_cantrip_sword_burst
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: action
use: save
save: dexSave
damage: 1d6
damageType: force
onSave: none
area: sphere 5
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d6"}
icon: sword-slice
traits: ["spell"]
areaColor: "#8bb7ce"
transientArea: true
```

Spectral blades sweep around you. Each other creature within 5 feet takes 1d6 force damage on a failed Dexterity save.

Source reference: [D&D 5e (TCE) on 5e.tools](https://5e.tools/spells.html#sword%20burst_tce).

---

### Ring Strike

```yaml
id: v2_metal_ring_strike
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Deep Magic (01-20)
activation: action
use: effect
range: 60
damage: 1d10
damageType: bludgeoning
icon: ring
save: strSave
condition: Push 5 ft 1
traits: ["spell"]
```

Two metal rings orbit you. When you hit a creature within 60 feet with an attack, you can launch a ring at it for 1d10 bludgeoning damage, pushing it 5 feet on a failed Strength save.

Source reference: [Deep Magic (01-20) on 5e.tools](https://5e.tools/spells.html#ring%20strike_kpdm).

---

### Cloud of Daggers

```yaml
id: metal_2nd_level_cloud_of_daggers
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
use: effect
range: 60
area: cube 5
duration: 10
damage: 4d4
damageType: slashing
turnStartDamage: 4d4
icon: dagger-rose
traits: ["spell"]
areaColor: "#8bb7ce"
includeSelf: true
```

Spinning daggers fill a 5-foot cube within 60 feet, dealing 4d4 slashing damage to creatures in it or entering it.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#cloud%20of%20daggers_xphb).

---

### Heat Metal

```yaml
id: metal_2nd_level_heat_metal
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
use: effect
range: 60
damage: 2d8
damageType: fire
focusRounds: 10
upcast: {"dice":"1d8"}
icon: sword-smithing
traits: ["spell"]
```

A metal object within 60 feet glows red-hot, dealing 2d8 fire damage to whoever touches it. You can repeat the damage as a bonus action.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#heat%20metal_xphb).

---

### Iron Garden

```yaml
id: v2_metal_iron_garden
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Belzor's Magical Manifesto
activation: action
use: save
save: dexSave
damage: 6d8
damageType: piercing
onSave: half
condition: Impaled 1
modifiers: {"speedCap":0}
area: sphere 20
icon: spikeball
traits: ["spell"]
areaColor: "#8bb7ce"
transientArea: true
iconRole: control
```

Iron spikes impale creatures within 20 feet of you for 6d8 piercing damage and stop their movement on a failed Dexterity save, or half damage on a success. The spikes hurt anyone moving through them until your next turn.

Source reference: [Belzor's Magical Manifesto on 5e.tools](https://5e.tools/spells.html#iron%20garden_belzormm).

---

### Animate Objects

```yaml
id: metal_5th_level_animate_objects
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
icon: robot-golem
traits: ["spell"]
use: effect
range: 120
focusRounds: 10
note: Choose a count and a free space. Animated objects appear together and act under your control.
summon:
  op: create
  key: animated-object
  name: Animated Object
  rounds: 10
  max: 10
  ac: "15"
  maxHp: "10"
  speed: "30"
  attacks:
    - id: slam
      name: Slam
      range: 5
      roll: 1d20 + @spellAttack
      amount: 1d4 + 3
      damageType: force
play: {"summonGroup":true}
```

Up to ten nonmagical objects within 120 feet come to life and fight for you for up to 1 minute.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#animate%20objects_xphb).

---

### Blade Barrier

```yaml
id: metal_6th_level_blade_barrier
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
use: save
save: dexSave
range: 90
damage: 6d10
damageType: slashing
onSave: half
area: sphere 10
duration: 100
zoneTrigger: later
layouts: [{"label":"Wall","kind":"wall","size":100,"height":20,"width":5},{"label":"Ring","kind":"ring","size":30,"width":5,"height":20}]
icon: blade-drag
traits: ["spell"]
areaColor: "#8bb7ce"
includeSelf: true
```

A wall of whirling blades up to 100 feet long rises within 90 feet. Creatures entering it take 6d10 slashing damage on a failed Dexterity save.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#blade%20barrier_xphb).

---

### Mordenkainen's Sword

```yaml
id: metal_7th_level_mordenkainens_sword
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
use: attack
toHit: 1d20 + @spellAttack
damage: 4d12 + @castMod
damageType: force
range: 90
sustain: true
focusRounds: 10
icon: relic-blade
traits: ["spell"]
```

A spectral sword within 90 feet attacks for 4d12 + your spellcasting modifier force damage, and again as a bonus action each turn.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#mordenkainen's%20sword_xphb).

---

### Magic Weapon

```yaml
id: v2_metal_magic_weapon
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: bonus action
concentration: true
use: effect
condition: Magic Weapon 600
range: 5
modifiers: {"strikeBonus":{"trait":"weapon","hit":1,"damage":"1"}}
icon: rune-sword
traits: ["spell"]
iconRole: utility
```

A nonmagical weapon you touch becomes magic, with +1 to attack and damage rolls for 1 hour.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#magic%20weapon_phb).

---

## Spells restored from V1

---

### Elemental Weapon

```yaml
id: acid_3rd_level_elemental_weapon
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
condition: Elemental Weapon 600
range: 5
modifiers: {"strikeBonus":{"trait":"weapon","hit":1,"damage":"1d4"}}
icon: lightning-bow
traits: ["spell"]
iconRole: utility
```

A weapon you touch gains +1 to attack rolls and an extra 1d4 damage of an element you choose for up to 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#elemental%20weapon_xphb).

---

### Enspelled Armament

```yaml
id: metal_3rd_level_enspelled_armament
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: bonus action
use: effect
condition: Enspelled Armament
self: true
icon: energy-sword
traits: ["spell"]
```

A weapon of energy appears in your hands. You're proficient with it and use your spellcasting modifier for its attacks.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#enspelled%20armament_grimhollowpg24).

---

### Pillar of Force

```yaml
id: metal_5th_level_pillar_of_force
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Obojima: Tales from the Tall Grass
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 2d12
damageType: bludgeoning
range: 30
icon: djed-pillar
traits: ["spell"]
```

A pillar of stone or wood hits a creature within 30 feet for 2d12 bludgeoning damage on a ranged spell attack and pushes it 10 feet.

Source reference: [Obojima: Tales from the Tall Grass on 5e.tools](https://5e.tools/spells.html#pillar%20of%20force_obojimatallgrass).

---

### Wall of Force

```yaml
id: acid_5th_level_wall_of_force
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
range: 120
area: sphere 10
duration: 100
layouts: [{"label":"Wall","kind":"wall","size":100,"height":10,"width":1,"step":10},{"label":"Dome","kind":"dome","size":10,"width":1},{"label":"Sphere","kind":"sphere","size":10,"width":1}]
icon: defensive-wall
traits: ["spell"]
areaColor: "#8bb7ce"
includeSelf: true
play: {"barrier":true}
note: Blocks direct targeting across the surface. The DM handles movement and passage through the wall.
```

An invisible, indestructible wall of force appears within 120 feet for up to 10 minutes.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#wall%20of%20force_xphb).

---

### Blade of Disaster

```yaml
id: acid_9th_level_blade_of_disaster
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (TCE)
activation: bonus action
concentration: true
use: attack
toHit: 1d20 + @spellAttack
damage: 4d12
damageType: force
range: 60
attacks: 2
sustain: true
focusRounds: 10
icon: shard-sword
traits: ["spell"]
```

A rift-blade within 60 feet makes two melee spell attacks a turn for 4d12 force damage each, critting on 18 or higher.

Source reference: [D&D 5e (TCE) on 5e.tools](https://5e.tools/spells.html#blade%20of%20disaster_tce).

---

### Imprisonment

```yaml
id: earth_9th_level_imprisonment
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB 2024)
use: save
save: wisSave
range: 30
onSave: none
condition: Imprisoned
modifiers: {"speedCap":0}
icon: padlock
traits: ["spell"]
iconRole: control
```

A creature within 30 feet that fails a Wisdom save is imprisoned by a method you choose, such as burial or sleep, until a condition you name is met.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#imprisonment_xphb).

---

### Pogmo's Pot

```yaml
id: metal_9th_level_pogmos_pot
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Obojima: Tales from the Tall Grass
activation: action
use: effect
range: 60
area: sphere 20
duration: 1
icon: empty-metal-bucket
traits: ["spell"]
areaColor: "#8bb7ce"
includeSelf: true
```

An iron pot within 60 feet sucks in loose objects up to 10 pounds within 20 feet, then pulls creatures toward it.

Source reference: [Obojima: Tales from the Tall Grass on 5e.tools](https://5e.tools/spells.html#pogmo's%20pot_obojimatallgrass).

---

### Forcecage

```yaml
id: v2_metal_forcecage
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
range: 100
area: cube 20
duration: 600
layouts: [{"label":"Cage","kind":"cube","size":20},{"label":"Box","kind":"cube","size":10}]
icon: cage
traits: ["spell"]
areaColor: "#8bb7ce"
includeSelf: true
```

An invisible cube of force traps creatures within 100 feet for 1 hour. It can't be dispelled.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#forcecage_xphb).

---

### Iron Body

```yaml
id: v2_metal_iron_body
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Arcana Unleashed)
activation: action
concentration: true
use: effect
condition: Iron Body 10
range: 5
modifiers: {"resistDamage":["bludgeoning","fire","piercing","slashing"],"immuneDamage":["poison"]}
icon: metal-scales
traits: ["spell"]
iconRole: protection
```

A willing creature you touch turns to living metal: resistance to bludgeoning, fire, piercing and slashing damage and immunity to poison, paralysis and petrification.

Source reference: [D&D 5e (Arcana Unleashed) on 5e.tools](https://5e.tools/spells.html#iron%20body_au).

---

### Sigil of Chains

```yaml
id: v2_metal_sigil_of_chains
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: save
save: dexSave
range: 90
damage: 5d6
damageType: force
onSave: half
condition: Restrained 1
endsOn: sourceEnd
modifiers: {"speedCap":0}
area: sphere 20
icon: crossed-chains
traits: ["spell"]
areaColor: "#8bb7ce"
transientArea: true
includeSelf: true
iconRole: control
```

A sigil erupts in a 20-foot-radius sphere within 90 feet. Creatures that fail a Dexterity save take 5d6 force damage, are pulled 10 feet toward its center, and are restrained until the end of your next turn; on a success, they take half damage and lose 10 feet of speed.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#sigil%20of%20chains_wow).



