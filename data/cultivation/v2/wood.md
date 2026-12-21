# Wood Cultivation Path

Tradition: Primordial
Concept: Plant life, roots, forests, and resilient growth.

### Goodberry

```yaml
id: wood_1st_level_goodberry
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
use: effect
range: 5
damage: 1
heal: true
note: Heal one creature per berry. Track the ten berries and waive payment on later uses at the table.
icon: berries-bowl
```

Ten magic berries appear in your hand for 24 hours. Each restores 1 hit point and feeds a creature for a day.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#goodberry_xphb).

---

### Nature’s Insight

```yaml
id: wood_adept_natures_insight
tier: adept
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
passive: {"statDelta":{"natureProf":1,"survivalProf":1}}
icon: oak
```

You gain proficiency in Nature and Survival skills. If you are already proficient in either of these skills, you gain expertise, doubling your proficiency bonus for those skills.

---

### Vine Manipulation

```yaml
id: wood_initiate_vine_manipulation
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
activation: action
use: save
save: strSave
range: 30
condition: Restrained
options: [{"name":"Restrain","condition":"Restrained","modifiers":{"speedCap":0,"incomingAdvantage":"*","attackDisadvantage":"*"}},{"name":"Grapple","condition":"Grappled","modifiers":{"speedCap":0}}]
note: Alternatively draw a 10-foot square of difficult terrain for 1 minute.
icon: curling-vines
```

You gain the ability to manipulate vines and roots within 30 feet of you.

As an action, you can cause vines to emerge from the ground or surrounding vegetation to ensnare a creature or create barriers:
- **Ensnare:** Force a creature to make a Strength saving throw; on a failed save, the creature is grappled or restrained (your choice) by the vines.
- **Barriers:** Create difficult terrain in a 10-foot square area for 1 minute.

---

### Fertile Ground Resilience

```yaml
id: wood_initiate_fertile_ground_resilience
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
use: effect
condition: Fertile Ground
modifiers: {"blockConditions":["Prone"],"saveAdvantage":["grappled","restrained"],"anchored":true}
self: true
toggleCondition: true
note: Switch on while standing on fertile soil.
icon: root-tip
```

When you are standing on or above fertile soil (such as grasslands, forests, or similar natural terrain), you can use your reaction to gain immunity to effects that would knock you prone or push you away. Additionally, while on such terrain, you gain advantage on saving throws against being grappled or restrained.

---

### Thorny Defence

```yaml
id: wood_initiate_thorny_defence
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
activation: reaction
use: effect
damage: 4d4
damageType: piercing
range: 5
note: Used on the attacker that hit you in melee.
icon: thorn-helix
```

When a creature hits you with a melee attack, you can use your reaction to cause thorns to erupt from your skin. The attacker takes 4d4 piercing damage.

---

### Woodcraft

```yaml
id: wood_initiate_woodcraft
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
icon: wood-beam
use: roll
toHit: 1d20 + @strMod + @prof
options: [{"name":"Woodcarver - STR","roll":"1d20 + @strMod + @prof","advantage":false},{"name":"Woodcarver - DEX","roll":"1d20 + @dexMod + @prof","advantage":false},{"name":"Woodcarver - CON","roll":"1d20 + @conMod + @prof","advantage":false},{"name":"Woodcarver - INT","roll":"1d20 + @intMod + @prof","advantage":false},{"name":"Woodcarver - WIS","roll":"1d20 + @wisMod + @prof","advantage":false},{"name":"Woodcarver - CHA","roll":"1d20 + @chaMod + @prof","advantage":false}]
passive: {"checkMinimum":{"WoodcarverProf":1}}
note: Choose the ability called for by the DM. Tool and vehicle rolls include proficiency.
```

You gain proficiency with woodcarver’s tools and the ability to craft simple wooden items. You can create small wooden objects (e.g., a carved figurine, a simple tool) in 1 hour, provided you have access to suitable materials. You can also use your tools to make minor repairs to wooden objects.

---

### Plant Bond

```yaml
id: wood_adept_plant_bond
tier: adept
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
shell: true
icon: plant-seed
```

You can communicate with plants in a basic way. You understand their emotions and can ask simple questions (e.g., \"Where is the nearest source of water?\"). Plants can also provide you with basic information about their immediate surroundings.

---

### Woodland Stride

```yaml
id: wood_adept_woodland_stride
tier: adept
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
icon: boot-prints
use: effect
self: true
condition: Woodland Stride
note: Optional reminder. This passive applies even without the marker.
```

Moving through nonmagical plant life, such as undergrowth or vines, costs you no extra movement. You can also move through difficult terrain caused by plant life without penalty.

---

### Verdant Armor

```yaml
id: wood_adept_verdant_armor
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
activation: bonus action
use: effect
self: true
condition: Verdant Armor 10
modifiers: {"startHeal":"1d6"}
icon: solid-leaf
```

As a bonus action, you encase yourself in a layer of living wood and leaves for 1 minute. At the start of each of your turns while this armor is active, you regain hit points equal to 1d6.

---

### Needle Barrage

```yaml
id: wood_adept_needle_barrage
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
activation: action
use: save
save: dexSave
damage: 8d4
damageType: piercing
onSave: half
condition: Speed halved 1
modifiers: {"speedFactor":0.5}
range: 60
note: Use the table default of 60 feet for the unspecified range.
icon: needle-drill
```

You unleash a torrent of wooden needles that streak toward one creature you can see within range. The target must make a Dexterity saving throw:
- **On a failed save:** The target takes 8d4 piercing damage and is riddled with needles, reducing its speed by half until the end of your next turn.
- **On a successful save:** The target takes half damage and suffers no speed reduction.

---

### Tree Form

```yaml
id: wood_adept_tree_form
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
activation: action
use: effect
damage: 2 * @level
tempHp: true
self: true
condition: Tree Form 10
modifiers: {"ac":17,"grantAttack":{"id":"tree-slam","name":"Slam","roll":"1d20 + 6","amount":"2d6 + 4","damageType":"bludgeoning","range":5}}
toggleCondition: true
tempHpRounds: 10
options: [{"name":"Mobile","modifiers":{"ac":17,"grantAttack":{"id":"tree-slam","name":"Slam","roll":"1d20 + 6","amount":"2d6 + 4","damageType":"bludgeoning","range":5}}},{"name":"Rooted","modifiers":{"ac":17,"grantAttack":{"id":"tree-slam","name":"Slam","roll":"1d20 + 6","amount":"2d6 + 4","damageType":"bludgeoning","range":5},"speedCap":0,"advantageStats":["strSave","conSave"],"aura":5,"rootDamage":"1d6"}}]
note: Once per long rest. Choose a stance when transforming. Use again to revert.
icon: tree-branch
```

You can use your action to transform into a treelike creature for 1 minute or until you use your action to revert to your normal form (usable once per long rest).

While in this form, you gain the following benefits:
- **Armor Class:** Your AC becomes 17 as your skin becomes as tough as bark.
- **Hit Points:** You gain temporary hit points equal to twice your character level.
- **Slam Attack:** You can make a slam melee attack with a +6 bonus to hit, dealing 2d6 + 4 bludgeoning damage.
- **Rooted Stance:** You can root yourself to the ground. While rooted, you cannot move, but you have advantage on Strength and Constitution saving throws, and any creature that starts its turn within 5 feet of you takes 1d6 bludgeoning damage.

---

## Grandmaster Tier

---

### Strangling Grove

```yaml
id: wood_grandmaster_strangling_grove
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: The sects of Gyeongju
location: Sirius
activation: action
use: save
save: strSave
damage: 8d8
damageType: piercing
onSave: half
range: 120
area: sphere 30
duration: 10
zoneTrigger: again
condition: Restrained 10
modifiers: {"speedCap":0,"incomingAdvantage":"*","disadvantageStats":["dexSave"],"startDamage":{"dice":"4d8","damageType":"piercing"},"repeatSave":"end"}
note: The grove is difficult terrain for 1 minute. Use again when a creature enters or ends its turn in the grove.
icon: vine-flower
```

As an action, a grove of thorned roots and strangling vines bursts up in a 30-foot-radius circle centered on a point you can see within 120 feet. The area is difficult terrain for 1 minute.

Each creature in the area when the grove appears, or that enters it for the first time on a turn or ends its turn there, makes a Strength saving throw against your essence ability save DC. On a failure, it takes 8d8 piercing damage, is restrained by the vines for 1 minute, and takes 4d8 piercing damage at the start of each of its turns while restrained. It repeats the saving throw at the end of each of its turns, ending the restrained condition on a success. On a success against the initial save, it takes half as much damage only.

---

## Master Tier

---

### Thorn Whip

```yaml
id: wood_cantrip_thorn_whip
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 1d6
damageType: piercing
range: 30
traits: ["spell","melee"]
play: {"push":{"feet":10,"pull":true,"maxSize":2}}
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d6"}
icon: vine-whip
```

A thorny vine makes a melee spell attack within 30 feet for 1d6 piercing damage and pulls a Large or smaller target 10 feet toward you.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#thorn%20whip_xphb).

---

### Shillelagh

```yaml
id: wood_cantrip_shillelagh
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: bonus action
use: effect
self: true
condition: Shillelagh 10
modifiers: {"imbue":{"trait":"wooden","ability":"castMod","die":8}}
options: [{"name":"Normal damage","modifiers":{"imbue":{"trait":"wooden","ability":"castMod","die":8}}},{"name":"Force damage","modifiers":{"imbue":{"trait":"wooden","ability":"castMod","die":8,"damageType":"force"}}}]
note: Equip a club or quarterstaff marked with the wooden trait.
icon: wood-club
```

For 1 minute your club or quarterstaff uses your spellcasting ability for attacks and deals a d8 force or normal damage.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#shillelagh_xphb).

---

### Root Grab

```yaml
id: wood_cantrip_root_grab
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: reaction
use: effect
range: 5
condition: Speed -10 ft 1
modifiers: {"speedDelta":-10}
endsOn: source
icon: tree-roots
```

As a reaction to a creature provoking your opportunity attack, roots reduce its speed by 10 feet until your next turn.

Source reference: [Obojima: Tales from the Tall Grass on 5e.tools](https://5e.tools/spells.html#root%20grab_obojimatallgrass).

---

### Spike Growth

```yaml
id: wood_2nd_level_spike_growth
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
use: effect
range: 150
area: sphere 20
duration: 100
note: Apply 2d4 piercing for every 5 feet a creature moves through the area.
icon: spikes
```

A 20-foot-radius area within 150 feet becomes hidden spikes for up to 10 minutes. Creatures take 2d4 piercing damage for every 5 feet they move there.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#spike%20growth_xphb).

---

### Entangle

```yaml
id: wood_1st_level_entangle
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
use: save
save: strSave
range: 90
area: cube 20
duration: 10
condition: Restrained 10
modifiers: {"speedCap":0,"attackDisadvantage":"*","incomingAdvantage":"*"}
note: Difficult terrain. Remove restraint on a successful escape check.
icon: spider-web
```

Plants fill a 20-foot square within 90 feet as difficult terrain, restraining creatures that fail a Strength save for up to 1 minute.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#entangle_xphb).

---

### Plant Growth

```yaml
id: wood_3rd_level_plant_growth
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
use: effect
range: 150
area: sphere 100
duration: 10
note: Movement costs four times as much. Remove the area when finished.
icon: plant-roots
```

Plants in a 100-foot radius become overgrown, so creatures move at a quarter speed, or over 8 hours the land within half a mile becomes twice as fertile.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#plant%20growth_xphb).

---

### Speak with Plants

```yaml
id: wood_3rd_level_speak_with_plants
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
use: effect
condition: Speak with Plants 100
modifiers: {"aura":30}
self: true
icon: willow-tree
```

For 10 minutes plants in a 30-foot area around you can talk with you, answer questions about the past day, and move aside or entangle at your command.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#speak%20with%20plants_xphb).

---

### Grasping Vine

```yaml
id: wood_4th_level_grasping_vine
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: bonus action
concentration: true
use: attack
toHit: 1d20 + @spellAttack
damage: 4d8
damageType: bludgeoning
range: 60
sustain: true
focusRounds: 10
traits: ["spell","melee"]
play: {"push":{"feet":30,"pull":true}}
icon: vines
```

A vine within 60 feet makes a melee spell attack for 4d8 bludgeoning damage and pulls the target 30 feet, again as a bonus action each turn.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#grasping%20vine_xphb).

---

### Tree Stride

```yaml
id: wood_5th_level_tree_stride
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
use: effect
range: 500
teleport: true
focusRounds: 10
note: Choose a tree of the same kind. Move subsequent steps manually.
icon: tree-door
```

For up to 1 minute you can step into a tree and out of another of the same kind within 500 feet.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#tree%20stride_xphb).

---

### Wall of Thorns

```yaml
id: wood_6th_level_wall_of_thorns
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
concentration: true
use: save
save: dexSave
damage: 7d8
damageType: piercing
range: 120
area: cube 60
onSave: half
duration: 100
includeSelf: true
layouts: [{"label":"Wall","kind":"wall","size":60,"height":10,"width":5}]
zoneTrigger: again
upcast: {"dice":"1d8"}
icon: spiked-wall
```

A wall of thorns up to 60 feet long rises within 120 feet. Creatures in it or passing through take 7d8 piercing damage on a failed Dexterity save.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#wall%20of%20thorns_xphb).

---

### Transport via Plants

```yaml
id: wood_6th_level_transport_via_plants
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: action
icon: wooden-door
use: effect
range: 10
area: sphere 5
duration: 1
play: {"interaction":{"kind":"portal"}}
note: Place the entrance. The DM can link the destination using the portal tool.
```

A Large plant within 10 feet links to another plant you've seen on the same plane, and creatures can step between them for 1 round.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#transport%20via%20plants_xphb).

---

### Druidcraft

```yaml
id: v2_wood_druidcraft
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: D&D 5e (PHB)
activation: action
icon: sprout
use: effect
self: true
condition: Draw the effect 1
play: {"interaction":{"kind":"draw"}}
note: Opens the drawing tool. Mark the affected region or edit a piece by hand.
```

You create a minor nature effect within 30 feet: a weather sign, a blooming flower, a harmless sensory effect, or lighting a small flame.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#druidcraft_phb).

---

## Spells restored from V1

---

### Ensnaring Strike

```yaml
id: wood_1st_level_ensnaring_strike
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: bonus action
concentration: true
use: effect
condition: Restrained 10
range: 10000
modifiers: {"speedCap":0,"attackDisadvantage":"*","incomingAdvantage":"*","startDamage":{"dice":"1d6","damageType":"piercing"}}
save: strSave
afterHit: {"trait":"weapon"}
note: On a hit. Remove the vines after a successful escape.
icon: thorny-tentacle
```

When you hit with a weapon, vines restrain the target on a failed Strength save and deal 1d6 piercing damage each turn.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#ensnaring%20strike_xphb).

---

### Find Familiar

```yaml
id: wood_1st_level_find_familiar
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: ritual
author: D&D 5e (PHB 2024)
ritual: true
use: effect
range: 10
summon: {"op":"create","key":"forest-familiar","name":"Forest Familiar","rounds":10000,"max":1,"ac":"11","maxHp":"1","speed":"30","attacks":[],"channel":["spell","cantrip"]}
note: Practice stat block. Adjust the summoned token for the form you choose.
icon: owl
play: {"summonIcon":"owl"}
```

You gain a spirit familiar in the form of a small animal. It shares its senses with you and can deliver your touch spells.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#find%20familiar_xphb).

---

### Forest Guard

```yaml
id: wood_1st_level_forest_guard
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Obojima: Tales from the Tall Grass
activation: action
use: effect
range: 60
summon: {"op":"create","key":"shrub","name":"Forest Guard","rounds":10,"max":1,"ac":"12","maxHp":"10","speed":"5","attacks":[{"id":"strike","name":"Strike","range":10,"roll":"1d20 + @spellAttack","amount":"1d6 + @castMod","damageType":"slashing"}]}
note: Practice stat block. Adjust the summoned token for the form you choose.
icon: vine-leaf
play: {"summonIcon":"tree-face"}
```

An animated shrub within 60 feet lashes hostile creatures that come within 10 feet of it.

Source reference: [Obojima: Tales from the Tall Grass on 5e.tools](https://5e.tools/spells.html#forest%20guard_obojimatallgrass).

---

### Sprout Foliage

```yaml
id: wood_1st_level_sprout_foliage
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Obojima: Tales from the Tall Grass
activation: action
use: effect
condition: Sprout Foliage
self: true
toggleCondition: true
note: While still and prone, you resemble a bush.
icon: leaf-swirl
```

Leaves cover your body so that while prone and still you look like a bush.

Source reference: [Obojima: Tales from the Tall Grass on 5e.tools](https://5e.tools/spells.html#sprout%20foliage_obojimatallgrass).

---

### Barkskin

```yaml
id: wood_2nd_level_barkskin
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: bonus action
use: effect
condition: Barkskin 600
range: 5
modifiers: {"minAc":17}
icon: spiked-shield
```

A willing creature you touch has an AC of at least 17 for 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#barkskin_xphb).

---

### Locate Animals or Plants

```yaml
id: wood_2nd_level_locate_animals_or_plants
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
ritual: true
shell: true
icon: plants-and-animals
```

You learn the direction and distance to the nearest Beast or plant of a kind you name within 5 miles.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#locate%20animals%20or%20plants_xphb).

---

### Thorn Armor

```yaml
id: wood_3rd_level_thorn_armor
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
use: effect
condition: Thorn Armor
range: 5
modifiers: {"reflectTemp":"piercing"}
damage: 3d6
tempHp: true
icon: thorny-vine
```

A thorny shell gives a willing creature 3d6 temporary hit points. Creatures that hit it in melee take piercing damage equal to the temporary hit points lost.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#thorn%20armor_grimhollowpg24).

---

### Conjure Woodland Beings

```yaml
id: wood_4th_level_conjure_woodland_beings
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: save
save: wisSave
damage: 5d8
damageType: force
area: sphere 10
onSave: half
duration: 100
play: {"mobileSave":true,"enemiesOnly":true}
upcast: {"dice":"1d8"}
icon: fairy
```

Nature spirits fill a 10-foot emanation around you for up to 10 minutes, dealing 5d8 force damage to creatures in it on a failed Wisdom save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#conjure%20woodland%20beings_xphb).

---

### Summon Plant

```yaml
id: wood_4th_level_summon_plant
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
concentration: true
use: effect
range: 90
summon: {"op":"create","key":"plant-spirit","name":"Plant Spirit","rounds":600,"max":1,"ac":"14","maxHp":"30","speed":"30","attacks":[{"id":"strike","name":"Strike","range":10,"roll":"1d20 + @spellAttack","amount":"1d8 + 7","damageType":"bludgeoning"}]}
note: Practice stat block. Adjust the summoned token for the form you choose.
icon: plant-watering
play: {"summonIcon":"plant-roots"}
```

A plant spirit appears within 90 feet and fights for you for up to 1 hour.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#summon%20plant_grimhollowpg24).

---

### Awaken

```yaml
id: wood_5th_level_awaken
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB 2024)
use: effect
condition: Awakened
range: 5
modifiers: {"statSet":{"int":10}}
note: The target speaks and is charmed for 30 days.
icon: brain
```

A Beast or plant you touch gains Intelligence 10, the ability to speak, and is charmed by you for 30 days.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#awaken_xphb).

---

### Commune with Nature

```yaml
id: wood_5th_level_commune_with_nature
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: ritual
author: D&D 5e (PHB 2024)
ritual: true
shell: true
icon: forest
```

You learn up to three facts about the land within 3 miles, such as terrain, water, creatures or settlements.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#commune%20with%20nature_xphb).

---

### Wrath of Nature

```yaml
id: v2_wood_wrath_of_nature
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
use: save
save: strSave
range: 120
area: cube 60
duration: 10
condition: Restrained 1
modifiers: {"speedCap":0,"attackDisadvantage":"*","incomingAdvantage":"*"}
zoneTrigger: again
play: {"enemiesOnly":true}
note: Trigger grasping roots. Handle terrain and branch damage separately.
icon: evil-tree
```

Trees, rocks and grass in a 60-foot cube within 120 feet attack your enemies for up to 1 minute: difficult terrain, slashing branches and grasping roots.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#wrath%20of%20nature_xge).

---

### Druid Grove

```yaml
id: v2_wood_druid_grove
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (XGE)
use: effect
range: 5
area: cube 90
duration: 10000
note: Mark the protected grove. Refresh the template if it is needed beyond 10000 rounds.
icon: forest-camp
```

You ward an outdoor area up to a 90-foot cube for 24 hours with fog, grasping undergrowth, guardian trees and other protections.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#druid%20grove_xge).

---

### Summon Dinosaur

```yaml
id: v2_wood_summon_dinosaur
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Arcana Unleashed)
activation: action
concentration: true
use: effect
range: 90
summon: {"op":"create","key":"dinosaur-spirit","name":"Dinosaur Spirit","rounds":600,"max":1,"ac":"16","maxHp":"60","speed":"40","attacks":[{"id":"strike","name":"Strike","range":5,"roll":"1d20 + @spellAttack","amount":"2d8 + 6","damageType":"piercing"}]}
note: Practice stat block. Adjust the summoned token for the form you choose.
icon: dinosaur-rex
play: {"summonIcon":"dinosaur-rex"}
```

A dinosaur spirit appears within 90 feet and fights for you for up to 1 hour.

Source reference: [D&D 5e (Arcana Unleashed) on 5e.tools](https://5e.tools/spells.html#summon%20dinosaur_au).

---

### Regenerate

```yaml
id: v2_wood_regenerate
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB 2024)
use: effect
condition: Regenerate 600
range: 5
modifiers: {"startHeal":"1"}
damage: 4d8 + 15
heal: true
icon: healing
```

A creature you touch regains 4d8 + 15 hit points, then 1 hit point each turn for 1 hour, and regrows lost body parts.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#regenerate_xphb).

---

### Forest Sanctuary

```yaml
id: v2_wood_forest_sanctuary
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: special
author: Kobold Press Deep Magic
use: effect
range: 300
area: cube 200
duration: 600
note: Mark the protected area. Adjudicate weather and plant growth.
icon: treehouse
```

In a forest, a 200-foot cube within 300 feet is shielded from storms, floods and blight, and plants there grow and heal.

Source reference: [Kobold Press Deep Magic on 5e.tools](https://5e.tools/spells.html#forest%20sanctuary_kpdm).

---

### World Tree

```yaml
id: v2_wood_world_tree
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: ritual
author: Fragments of the Forbidden Tome
ritual: true
shell: true
icon: deku-tree
```

You grow a colossal living tree up to 5 miles tall that becomes part of the world.

Source reference: [Fragments of the Forbidden Tome on 5e.tools](https://5e.tools/spells.html#world%20tree_fftforbiddentome).

---

### Primordial Rainforest

```yaml
id: v2_wood_primordial_rainforest
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Orana's Expanded Spellbook
activation: action
use: effect
range: 150
area: cube 150
duration: 100
note: Mark overgrowth and resolve attacks from the forest at the table.
icon: jungle
```

A rainforest fills a 150-foot cube within 150 feet for up to 10 minutes, overgrowing structures and fighting your enemies. Planted over time, it becomes permanent.

Source reference: [Orana's Expanded Spellbook on 5e.tools](https://5e.tools/spells.html#primordial%20rainforest_oranasexpandedspellbook).

---

### Arboreal Curse

```yaml
id: v2_wood_arboreal_curse
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
use: save
save: conSave
range: 60
condition: Turning to wood 10
modifiers: {"speedCap":0,"attackDisadvantage":"*","incomingAdvantage":"*","repeatSave":"end"}
note: Count failures. On the third, change the creature to a tree.
icon: tree-face
```

A creature within 60 feet is restrained as it hardens into wood on a failed Constitution save, and becomes a tree after three failed saves.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#arboreal%20curse_grimhollowpg24).

---

### Bloom

```yaml
id: v2_wood_bloom
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: ritual
author: Kobold Press Deep Magic
ritual: true
shell: true
icon: flower-pot
```

As a ritual, you plant a silver acorn and make the land within 1 mile extremely fertile for a year.

Source reference: [Kobold Press Deep Magic on 5e.tools](https://5e.tools/spells.html#bloom_kpdm).

---

### Shapechange

```yaml
id: v2_moon_shapechange
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
concentration: true
icon: werewolf
use: effect
self: true
condition: Shapechange 600
play: {"interaction":{"kind":"form"}}
toggleCondition: true
note: Wolf and bear are practice forms. Edit additional forms on your actor. Confirm eligibility and later switches with the DM.
options: [{"name":"Brown bear","condition":"Brown bear","modifiers":{"appearance":"bear-head"},"form":{"ac":"11","maxHp":"34","size":2,"speed":40,"strength":19,"values":{"str":19,"dex":10,"con":16},"actions":[{"id":"natural-attack","name":"Claws","kind":"attack","range":5,"roll":"1d20 + 6","amount":"2d6 + 4","damageType":"slashing","traits":["melee","natural"]}]}},{"name":"Wolf","condition":"Wolf","modifiers":{"appearance":"wolf-head"},"form":{"ac":"13","maxHp":"11","size":1,"speed":40,"strength":12,"values":{"str":12,"dex":15,"con":12},"actions":[{"id":"natural-attack","name":"Bite","kind":"attack","range":5,"roll":"1d20 + 4","amount":"2d4 + 2","damageType":"piercing","traits":["melee","natural"]}]}},{"name":"Prepared actor form","condition":"Shapechange","preparedForm":true}]
```

For up to 1 hour you take the form of any creature you've seen with a CR up to your level, and can change form again as an action.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#shapechange_phb).

---

### Emerald Blossom

```yaml
id: v2_wood_emerald_blossom
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: bonus action
concentration: true
use: effect
range: 60
area: sphere 10
duration: 10
turnStartHeal: 5
alliesOnly: true
note: Heals allies at turn start. End the zone manually after 20 total healing.
icon: flower-twirl
```

A spectral bulb sprouts from the ground within 60 feet for up to 1 minute. At the end of each of your turns, chosen allies within 10 feet of it regain 5 hit points, until it has restored 20 hit points in total.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#emerald%20blossom_wow).



