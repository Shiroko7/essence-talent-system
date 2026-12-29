# Heart Cultivation Path

Tradition: Immortal
Concept: Martial discipline and embodied mastery.
Facets: Unarmed, Blades, Spears, Blunt, Ranged, Body & Mind
Spellcasting: none

### Stone Fist I

```yaml
id: earth_initiate_stone_fist_1
tier: initiate
series: stone_fist
stages: replace
facets: unarmed
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
domain: expansion
domainText: Your unarmed strikes use a d6 instead of a d4.
domainBonus: {"passive":{"strikeBase":{"trait":"unarmed","die":6,"addTrait":"magical"}}}
icon: brass-knuckles
passive: {"strikeBase":{"trait":"unarmed","die":4,"addTrait":"magical"}}
```

Your unarmed strikes deal 1d4 bludgeoning damage and count as magical for overcoming resistance and immunity.

---

### Radiant Vein Blade I: First Light

```yaml
id: heart_initiate_radiant_vein_blade_form_1
tier: initiate
series: radiant_vein_blade
stages: add
facets: blades, spears, blunt, ranged
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Kelemvor
location: Leatrux
domain: expansion
domainText: On a miss, deal half the weapon’s normal damage. The sequence still resets.
domainBonus: {"halfOnMiss":true}
activation: attack
use: attack
toHit: 1d20 + @meleeAttack
damage: 1d4
damageType: radiant
condition: Courage 1
modifiers: {"concentrationDisadvantage":true}
endsOn: source
icon: sword-brandish
play: {"strike":{"trait":"weapon","chain":["heart_initiate_radiant_vein_blade_form_1","heart_adept_radiant_vein_blade_form_2","heart_master_radiant_vein_blade_form_3","heart_grandmaster_radiant_vein_blade_form_4","heart_greatgrandmaster_radiant_vein_blade_form_5"],"chainTiming":"attack"}}
note: Disadvantage on concentration saves from this hit until your next turn starts.
```

**Courage.** Your hand trembles. The light you draw from left to right holds steady.

Replace one weapon attack. On a hit, add **1d4** radiant or weapon damage. The target has disadvantage on all concentration saves until your next turn starts, including the save from this hit. Each hit opens the next form this turn or next. A miss resets the sequence.

---

### Stone Fist II

```yaml
id: earth_adept_stone_fist_2
tier: adept
series: stone_fist
stages: replace
facets: unarmed
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
domain: expansion
domainText: Your unarmed strikes use a d8 instead of a d6.
domainBonus: {"passive":{"strikeBase":{"trait":"unarmed","die":8,"addTrait":"magical"}}}
icon: mailed-fist
passive: {"strikeBase":{"trait":"unarmed","die":6,"addTrait":"magical"}}
```

Your unarmed strikes deal 1d6 bludgeoning damage and count as magical for overcoming resistance and immunity.

---

### Radiant Vein Blade II: Aegis of the Righteous

```yaml
id: heart_adept_radiant_vein_blade_form_2
tier: adept
series: radiant_vein_blade
stages: add
facets: blades, spears, blunt, ranged
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Kelemvor
location: Leatrux
activation: attack
use: attack
toHit: 1d20 + @meleeAttack
damage: 2d6
damageType: radiant
save: chaSave
icon: cross-shield
play: {"strike":{"trait":"weapon","chain":["heart_initiate_radiant_vein_blade_form_1","heart_adept_radiant_vein_blade_form_2","heart_master_radiant_vein_blade_form_3","heart_grandmaster_radiant_vein_blade_form_4","heart_greatgrandmaster_radiant_vein_blade_form_5"],"chainTiming":"attack","doubleTempDamage":true,"dispelOnFail":true}}
note: Double damage to temporary HP only. On a failed Charisma save, end one chosen magical effect.
```

**Righteousness.** You turn the blade back to the left. False blessings unravel like silk.

After I hits, replace one weapon attack. On a hit, add **2d6** radiant or weapon damage. Each point removes up to 2 temporary HP. Overflow applies normally. A failed Charisma save ends one ongoing magical effect you choose.

---

### Stone Fist III

```yaml
id: earth_master_stone_fist_3
tier: master
series: stone_fist
stages: replace
facets: unarmed
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
domain: expansion
domainText: Your unarmed strikes use a d10 instead of a d8.
domainBonus: {"passive":{"strikeBase":{"trait":"unarmed","die":10,"addTrait":"magical"}}}
icon: gauntlet
passive: {"strikeBase":{"trait":"unarmed","die":8,"addTrait":"magical"}}
```

Your unarmed strikes deal 1d8 bludgeoning damage and count as magical for overcoming resistance and immunity.

---

### Radiant Vein Blade III: Pierce the Horizon

```yaml
id: heart_master_radiant_vein_blade_form_3
tier: master
series: radiant_vein_blade
stages: add
facets: blades, spears, blunt, ranged
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Kelemvor
location: Leatrux
activation: attack
use: attack
toHit: 1d20 + @meleeAttack
damage: 3d8
damageType: radiant
save: strSave
icon: piercing-sword
play: {"strike":{"trait":"weapon","chain":["heart_initiate_radiant_vein_blade_form_1","heart_adept_radiant_vein_blade_form_2","heart_master_radiant_vein_blade_form_3","heart_grandmaster_radiant_vein_blade_form_4","heart_greatgrandmaster_radiant_vein_blade_form_5"],"chainTiming":"attack","onHit":{"name":"Hope","rounds":10,"suppressResistance":["acid","bludgeoning","cold","fire","force","lightning","necrotic","piercing","poison","psychic","radiant","slashing","thunder"]}},"push":{"feet":15}}
note: Suppress one resistance for 1 minute, including this hit. Failed Strength save pushes 15 feet.
```

**Hope.** You thrust straight ahead. A thread of dawn shines through the opening.

After II hits, replace one weapon attack. On a hit, suppress one chosen damage resistance for 1 minute before dealing damage. Add **3d8** radiant or weapon damage. A failed Strength save also pushes the target 15 feet.

---

### Radiant Vein Blade IV: Split the Lightning

```yaml
id: heart_grandmaster_radiant_vein_blade_form_4
tier: grandmaster
series: radiant_vein_blade
stages: add
facets: blades
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Elandor
location: Sirius
activation: attack
use: attack
toHit: 1d20 + @meleeAttack
damage: 4d10
damageType: radiant
range: 35
save: strSave
condition: Suspended 1
modifiers: {"lift":20,"speedCap":0}
endsOn: sourceEnd
icon: lightning-saber
play: {"strike":{"trait":"slashing","rush":30,"chain":["heart_initiate_radiant_vein_blade_form_1","heart_adept_radiant_vein_blade_form_2","heart_master_radiant_vein_blade_form_3","heart_grandmaster_radiant_vein_blade_form_4","heart_greatgrandmaster_radiant_vein_blade_form_5"],"chainTiming":"attack","onHit":{"name":"Gratitude","rounds":1,"endsOn":"sourceEnd","maxAc":"10 + @dexMod"}}}
note: Rush up to 30 feet. On hit, cap AC at 10 + DEX modifier through your next turn. Failed Strength save lifts 20 feet.
```

**Gratitude.** You bow to your teacher, then sweep the blade upward to split the lightning.

After III hits, replace one slashing melee attack. You may first rush up to 30 feet into reach without provoking. On a hit, add **4d10** radiant or weapon damage and cap AC at 10 + DEX modifier until your next turn ends. A failed Strength save also suspends the target 20 feet up with speed 0 until then.

---

### Radiant Vein Blade V: Judgment from Heaven

```yaml
id: heart_greatgrandmaster_radiant_vein_blade_form_5
tier: greatgrandmaster
series: radiant_vein_blade
stages: add
facets: blades
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Kelemvor
location: Leatrux
activation: attack
use: attack
toHit: 1d20 + @meleeAttack
damage: 5d12
damageType: radiant
condition: Prone
icon: sword-altar
play: {"strike":{"trait":"weapon","slam":30,"chain":["heart_initiate_radiant_vein_blade_form_1","heart_adept_radiant_vein_blade_form_2","heart_master_radiant_vein_blade_form_3","heart_grandmaster_radiant_vein_blade_form_4","heart_greatgrandmaster_radiant_vein_blade_form_5"],"chainTiming":"attack"},"burst":{"radius":15,"save":"strSave","dc":"@spellDc","condition":"Prone","onHit":true,"othersOnly":true}}
note: Slam the target prone. Other creatures within 15 feet of impact, except you, save Strength or fall prone.
```

**Judgment.** You bring the blade down from the heavens. Thunder follows it to earth.

After IV hits, replace one melee attack. You can reach up to 30 feet overhead. On a hit, add **5d12** radiant or weapon damage and slam the target prone. Other creatures within 15 feet of impact, except you, must save Strength or fall prone.

---

### Sky-Piercing Execution

```yaml
id: wind_master_sky_piercing_execution
tier: master
facets: spears
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Yoo Tae-yang
location: Sirius
domain: expansion
domainText: You can reach an airborne or suspended creature within 120 feet.
domainBonus: {"range":120,"note":"When a creature within 120 feet is airborne or suspended, make one piercing melee weapon attack against it. On a failed save it falls up to 60 feet."}
activation: reaction
use: effect
save: strSave
damage: 4d10
damageType: thunder
condition: Prone
note: After your weapon attack hits. On a failure it falls up to 60 feet.
icon: spear-hook
range: 60
afterHit: {"trait":"weapon"}
```

As a reaction when a creature within 60 feet is airborne or suspended, teleport to an adjacent empty space in the air. Make one piercing melee weapon attack against it. On a hit, the target suffers the attack's normal damage plus an extra 4d10 thunder damage. The target must succeed on a Strength saving throw against your essence ability save DC or fall up to 60 feet, land prone, and take the normal falling damage. On a successful save, it remains airborne.

---

### Stone Fist IV

```yaml
id: heart_grandmaster_stone_fist_4
tier: grandmaster
series: stone_fist
stages: replace
facets: unarmed
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: armor-punch
passive: {"strikeBase":{"trait":"unarmed","die":10,"addTrait":"magical"}}
```

Your unarmed strikes deal 1d10 bludgeoning damage and count as magical for overcoming resistance and immunity.

---

### Stone Fist V

```yaml
id: heart_greatgrandmaster_stone_fist_5
tier: greatgrandmaster
series: stone_fist
stages: replace
facets: unarmed
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
icon: punch-blast
passive: {"strikeBase":{"trait":"unarmed","die":12,"addTrait":"magical"}}
```

Your unarmed strikes deal 1d12 bludgeoning damage and count as magical for overcoming resistance and immunity.

---

### True Strike

```yaml
id: ruin_cantrip_true_strike
tier: cantrip
facets: blades, spears, blunt, ranged
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Divination / Assassination
activation: action
icon: sword-spin
use: effect
damage: 1d6
damageType: radiant
range: 5
weaponCast: {"trait":"weapon","reach":1000,"castingStat":"castMod","replaceStats":["strMod","dexMod"],"attackRoll":"1d20 + @spellAttack"}
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d6"}
note: Use your casting modifier. Radiant damage increases at levels 5, 11 and 17.
```

You make one weapon attack using your spellcasting ability for attack and damage, and it can deal radiant damage instead.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#true%20strike_xphb).

---

### Frozen Insight

```yaml
id: water_initiate_frozen_insight
tier: initiate
facets: body-mind
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
activation: action
use: effect
self: true
condition: Frozen Insight 600
icon: frozen-orb
toggleCondition: true
```

You can temporarily turn your thoughts into ice, allowing you to gain deep insight into a complex problem or puzzle. For 1 hour, you gain advantage on Intelligence checks related to solving mysteries or understanding arcane knowledge.

---

### Entangling Reach

```yaml
id: vine_master_entangling_reach
tier: initiate
facets: unarmed
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
activation: action
use: save
save: strSave
condition: Grappled
icon: interlaced-tentacles
area: sphere 120
chooseTargets: 5
transientArea: true
essenceCost: 1
play: {"costPerTarget":true}
options: [{"name":"Strength","save":"strSave"},{"name":"Dexterity","save":"dexSave"}]
modifiers: {"speedCap":0}
note: Choose up to five creatures. A willing creature can accept a failed save.
```

As an action, you can target up to five creatures you can see within 120 feet, expending 1 point of Essence for each creature targeted. An unwilling target must make a Strength or Dexterity saving throw (your choice, DC determined by your abilities). On a failed save, the creature is grappled. This grapple ignores the creature's weight, unless the creature is one size larger than you.

---

### Coiling Resilience

```yaml
id: vine_master_coiling_resilience
tier: initiate
facets: unarmed
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
icon: spiral-shell
use: effect
self: true
condition: Grapple bonus
play: {"interaction":{"kind":"counter"}}
options: [{"name":"Reset","modifiers":{"statDelta":{"strSave":0,"dexSave":0,"conSave":0,"intSave":0,"wisSave":0,"chaSave":0}}},{"name":"+1","modifiers":{"statDelta":{"strSave":1,"dexSave":1,"conSave":1,"intSave":1,"wisSave":1,"chaSave":1}}},{"name":"+2","modifiers":{"statDelta":{"strSave":2,"dexSave":2,"conSave":2,"intSave":2,"wisSave":2,"chaSave":2}}},{"name":"+3","modifiers":{"statDelta":{"strSave":3,"dexSave":3,"conSave":3,"intSave":3,"wisSave":3,"chaSave":3}}},{"name":"+4","modifiers":{"statDelta":{"strSave":4,"dexSave":4,"conSave":4,"intSave":4,"wisSave":4,"chaSave":4}}},{"name":"+5","modifiers":{"statDelta":{"strSave":5,"dexSave":5,"conSave":5,"intSave":5,"wisSave":5,"chaSave":5}}},{"name":"+6","modifiers":{"statDelta":{"strSave":6,"dexSave":6,"conSave":6,"intSave":6,"wisSave":6,"chaSave":6}}},{"name":"+7","modifiers":{"statDelta":{"strSave":7,"dexSave":7,"conSave":7,"intSave":7,"wisSave":7,"chaSave":7}}},{"name":"+8","modifiers":{"statDelta":{"strSave":8,"dexSave":8,"conSave":8,"intSave":8,"wisSave":8,"chaSave":8}}},{"name":"+9","modifiers":{"statDelta":{"strSave":9,"dexSave":9,"conSave":9,"intSave":9,"wisSave":9,"chaSave":9}}},{"name":"+10","modifiers":{"statDelta":{"strSave":10,"dexSave":10,"conSave":10,"intSave":10,"wisSave":10,"chaSave":10}}}]
```

You gain a +1 bonus to all saving throws for each creature you currently have grappled.

---

### Rush Attack

```yaml
id: heart_initiate_rush_attack
tier: initiate
facets: spears
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
domain: expansion
domainText: You can rush up to 60 feet.
domainBonus: {"rush":60,"range":65,"note":"Choose a piercing weapon and rush up to 60 feet into reach."}
activation: attack
use: attack
toHit: 1d20 + @meleeAttack
icon: quick-man
play: {"strike":{"trait":"piercing","rush":30}}
range: 35
note: Choose a piercing weapon and a target. Rush up to 30 feet into reach and strike.
```

**Weapon Requirement:** Any melee weapon that deals piercing damage (such as a spear, pike, rapier, shortsword, trident, or dagger).

**Attack replacement:** When you take the Attack action on your turn, you can replace one of your weapon attacks to move up to 30 feet in a straight line toward a target creature you can see. This movement does not provoke opportunity attacks, and you can pass through spaces occupied by hostile creatures. Upon reaching the target, make one melee weapon attack with your piercing weapon against it, dealing your weapon's normal damage on a hit.

---

### Pommel Strike

```yaml
id: heart_initiate_pommel_strike
tier: initiate
facets: blades
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
domain: expansion
domainText: You have advantage on the attack roll.
domainBonus: {"advantage":true}
activation: bonus action
use: attack
toHit: 1d20 + @meleeAttack
damage: 1d4 + @strMod
damageType: bludgeoning
range: 5
icon: sword-hilt
options: [{"name":"Strength","roll":"1d20 + @meleeAttack","amount":"1d4 + @strMod"},{"name":"Dexterity","roll":"1d20 + @prof + @dexMod","amount":"1d4 + @dexMod"}]
traits: ["weapon","melee"]
```

**Weapon Requirement:** Any sword (such as a greatsword, longsword, or shortsword) wielded with two hands or with your other hand empty.

You strike an adjacent creature with the pommel, crossguard, or hilt of your sword. Make a melee weapon attack. On a hit, the target takes 1d4 bludgeoning damage plus your Strength or Dexterity modifier (your choice).

---

### Lacerating Edge

```yaml
id: heart_initiate_lacerating_edge
tier: initiate
facets: blades
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
activation: on hit
use: save
save: conSave
condition: Bleeding 10
note: After your slashing hit. 1d4 necrotic at the start of each of its turns.
icon: serrated-slash
modifiers: {"startDamage":{"dice":"1d4","damageType":"necrotic"},"repeatSave":"end"}
```

**Weapon Requirement:** Any melee weapon that deals slashing damage (such as a battleaxe, greataxe, greatsword, scimitar, longsword, sickle, or handaxe).

**Attack replacement:** When you hit a creature with a slashing melee weapon as part of the Attack action, the target must succeed on a Constitution saving throw against your essence ability save DC or begin Bleeding for 1 minute. A bleeding creature takes 1d4 necrotic damage at the start of each of its turns and has disadvantage on Constitution saving throws to maintain concentration. The target can repeat the saving throw at the end of each of its turns, ending the effect on a success.

## Adept Tier

---

### Cyclone Step

```yaml
id: wind_adept_cyclone_step
tier: adept
facets: body-mind
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
activation: free
use: save
save: strSave
condition: Prone
icon: spiral-thrust
area: sphere 10
duration: 1
movementTrail: true
zoneTrigger: later
```

When you use the Dash action, you can create a swirling vortex of wind around you. Creatures within 10 feet of your path must make a Strength saving throw or be knocked prone. The wind dissipates at the end of your movement.

---

### Gale Force Strike

```yaml
id: wind_adept_gale_force_strike
tier: adept
facets: body-mind
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
domain: expansion
domainText: You can push the target 20 feet instead of 10.
domainBonus: {"push":20,"note":"After your hit, pick the target and click in the push direction. A failed save moves it 20 feet."}
activation: on hit
use: save
save: strSave
icon: boot-kick
play: {"push":{"feet":10,"choose":true}}
note: After your hit, pick the target and click in the push direction. A failed save moves it 10 feet.
```

When you hit a creature of your size or smaller, or any creature one size category larger than you, with an attack or spell, you can create a gust of wind that forces the creature to make a Strength saving throw. On a failed save, the creature is pushed 10 feet in any direction you choose.

---

### Ascending Dragon Gale

```yaml
id: wind_adept_ascending_dragon_gale
tier: adept
facets: spears
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Yoo Tae-yang
location: Sirius
activation: attack
oncePerTurn: true
use: save
save: strSave
damage: 3d10
damageType: thunder
onSave: none
range: 5
condition: Suspended (restrained) 1
icon: dragon-spiral
modifiers: {"speedCap":0,"incomingAdvantage":"*","disadvantageStats":["dexSave"]}
endsOn: sourceEnd
```

When taking the Attack action with a piercing melee weapon, you can replace one attack to strike a creature within reach (usable once per turn).

The target must make a Strength saving throw. On a failed save, it takes 3d10 thunder damage, is launched 20 feet into the air, and is restrained and suspended until the end of your next turn. It then falls, taking falling damage and landing prone.

---

### Iron Stance (Brace)

```yaml
id: heart_adept_iron_stance
tier: adept
facets: blades, spears, blunt, ranged
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
activation: bonus action
use: effect
self: true
condition: Iron Stance 1
icon: sword-in-stone
endsOn: source
```

**Weapon Requirement:** A melee weapon with the Heavy or Reach property (such as a pike, glaive, halberd, greatsword, or maul), or a two-handed ranged weapon (such as a heavy crossbow or longbow).

You steady your grip and plant your stance, expending 15 feet of your movement speed for the turn. Until the start of your next turn:
- Whenever you roll damage for an attack made with an eligible weapon, you can reroll all damage dice and take the higher total.
- You have advantage on ability checks and saving throws against effects that would knock you prone, shove you, or move you against your will.

---

### Concussive Smash

```yaml
id: heart_adept_concussive_smash
tier: adept
facets: blunt
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
activation: attack
use: effect
save: conSave
damage: 1d8
damageType: bludgeoning
condition: Dazed 1
note: The extra damage of your weapon attack when it hits.
icon: hammer-drop
afterHit: {"trait":"weapon"}
modifiers: {"speedFactor":0.5}
```

**Weapon Requirement:** Any melee weapon that deals bludgeoning damage (such as a warhammer, maul, mace, flail, club, greatclub, or light hammer).

**Attack replacement:** Replace one weapon attack as part of the Attack action with a jarring strike. Make a melee weapon attack. On a hit, the attack deals an extra 1d8 bludgeoning damage, and the target must make a Constitution saving throw against your essence ability save DC. On a failed save, the target is Dazed for 1 round: it cannot take reactions, its movement speed is halved, and on its next turn it must choose between taking an action or a bonus action—it cannot take both.

---

### Disarming Feint

```yaml
id: heart_adept_disarming_feint
tier: adept
facets: blades, spears
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
activation: attack
use: roll
toHit: 1d20 + @finesseAttack
icon: sword-clash
```

**Weapon Requirement:** Any melee weapon with the Finesse property (such as a rapier, scimitar, or shortsword) or a weapon with the Reach property (such as a trident, pike, or halberd).

**Attack replacement:** Replace one weapon attack as part of the Attack action. Make a melee weapon attack roll opposed by the target's Strength (Athletics) or Dexterity (Acrobatics) check (target's choice). If you win the contest, the attack deals normal weapon damage, and one weapon or item held by the target is wrenched from its grasp, flying up to 10 feet away in a direction of your choice and landing on the ground.

---

### Skirmisher's Volley (Mobile Shot)

```yaml
id: heart_adept_skirmishers_volley
tier: adept
facets: ranged
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
domain: expansion
domainText: You have advantage on the attack roll.
domainBonus: {"advantage":true}
activation: bonus action
use: attack
toHit: 1d20 + @finesseAttack
icon: arrow-cluster
range: 80
play: {"strike":{"trait":"ranged"}}
note: Choose a ranged weapon after Dash or Disengage.
```

**Weapon Requirement:** Any ranged weapon with the Light property (such as a hand crossbow) or a shortbow.

Immediately after taking the Dash or Disengage action on your turn, you can make one ranged weapon attack with an eligible weapon as a bonus action. This attack ignores half and three-quarters cover and does not suffer disadvantage from being within 5 feet of a hostile creature.

## Master Tier

---

### Static Slipstream

```yaml
id: wind_master_static_slipstream
tier: master
facets: body-mind
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Kwon Jae-Hwan
location: Sirius
activation: action
concentration: true
use: save
save: chaSave
range: 60
condition: In the static dimension 10
icon: portal
modifiers: {"absent":true}
play: {"bringSelf":true}
note: Choose yourself to enter alone or a companion. Resolve willing companions as failed.
```

As an action, you fold space around yourself to step into a static pocket dimension for up to 1 minute (requires concentration).

When you use this ability, you can enter alone, or attempt to bring one other creature you can see within 60 feet with you (you cannot send another creature without entering yourself). If the target creature is unwilling, it must make a Charisma saving throw against your essence ability save DC:
- **On a failed save:** The creature is pulled into the dimension alongside you.
- **On a successful save:** The creature resists and remains in the physical world. Regardless of the creature's success or failure, you can still choose to enter the dimension or cancel the effect.

**Inside the Static Dimension:**
- The dimension is a quiet, empty reflection of the physical world. Time continues normally in the outside world, but all external environmental hazards (such as avalanches, collapsing terrain, fires, rapids, or suspended projectiles) appear frozen in place and deal no damage.
- Neither you nor any creature inside the dimension can interact with, target, or be targeted by anything on the outside plane.
- You can move freely across the frozen terrain, ignoring difficult terrain and safely traversing terrain that would be hazardous or impassable in the physical world.

**Ending the Effect:**
You can end this effect at any time at will (no action required). The effect also ends early if your concentration is broken, or if either creature inside drops to 0 hit points.

When the dimension collapses, each creature inside immediately reappears in the physical world at the exact coordinates corresponding to its current position inside the dimension (or the nearest unoccupied space).

---

### Tendon Sever (Maiming Strike)

```yaml
id: heart_master_tendon_sever
tier: master
facets: blades, spears
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
activation: attack
use: effect
save: conSave
damage: 2d8
condition: Maimed 10
note: The extra damage of your weapon attack when it hits. On a success its speed is halved instead.
icon: leg-armor
afterHit: {"trait":"weapon"}
modifiers: {"speedCap":0,"disadvantageStats":["dexSave"],"repeatSave":"end"}
```

**Weapon Requirement:** Any melee weapon that deals slashing or piercing damage (such as a battleaxe, war pick, longsword, rapier, or halberd).

**Attack replacement:** Replace one weapon attack as part of the Attack action. Make a melee weapon attack. On a hit, the attack deals an extra 2d8 damage of your weapon's type, and the target must make a Constitution saving throw against your essence ability save DC:
- **On a failed save:** The creature is Maimed for 1 minute. While maimed, its movement speed is reduced to 0, it cannot take reactions or the Dash action, and it has disadvantage on Dexterity saving throws.
- **On a successful save:** The target takes the extra damage and its movement speed is halved until the end of its next turn.

An affected creature can repeat the Constitution saving throw at the end of each of its turns, ending the condition on a success.

---

### Heart Exchange

```yaml
id: wood_master_heart_exchange
tier: master
facets: body-mind
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Ha Yeon-ae
location: Sirius
activation: action
use: effect
range: 60
condition: Heart Exchange 600
note: You share damage and healing with the target, and both have advantage on saves.
icon: heart-organ
modifiers: {"saveAdvantage":["*"]}
play: {"shareVitals":true}
```

As an action, choose a willing creature within 60 feet. You exchange hearts—roots of life intertwining your essences in profound gratitude.

For the next hour, you and the target share an unbreakable bond regardless of distance:
- Whenever one of you takes damage, both take half that damage.
- Whenever one regains hit points, both regain the same amount.
- You both gain advantage on all saving throws.

You can maintain only one heart exchange at a time.

---

## Grandmaster Tier

---

### Heartstopper (Sternum Shatter)

```yaml
id: heart_grandmaster_heartstopper
tier: grandmaster
facets: blunt
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
activation: attack
save: conSave
damage: 4d10
damageType: bludgeoning
condition: Chest Trauma 10
icon: heart-beats
use: save
onSave: half
modifiers: {"speedFactor":0.5,"repeatSave":"end"}
note: After a hit. Track the initial incapacity, success stun and later triggers separately.
```

**Weapon Requirement:** A melee weapon that deals bludgeoning damage with the Heavy or Versatile property (such as a maul, warhammer, morningstar, or flail).

**Attack replacement:** Replace one weapon attack as part of the Attack action with a blow aimed directly at the opponent's sternum or cardiac center. Make a melee weapon attack. On a hit, the attack deals an extra 4d10 bludgeoning or force damage, and the target must make a Constitution saving throw against your essence ability save DC:
- **On a failed save:** The target suffers Chest Trauma for 1 minute. The target is immediately Incapacitated and suffocating until the end of its next turn. For the remaining duration, its movement speed is halved, it cannot take reactions, and whenever it attempts to cast a spell with verbal components or take the Multiattack or Attack action, it takes 3d8 necrotic damage and must succeed on a Constitution saving throw against your essence ability save DC or lose that action completely.
- **On a successful save:** The target takes half the extra damage and is Stunned until the end of your current turn.

An affected creature can repeat the Constitution saving throw at the end of each of its turns, ending the condition on a success.

---

### Unwavering Belief

```yaml
id: heart_grandmaster_unwavering_belief
tier: grandmaster
facets: body-mind
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
icon: shield-reflect
passive: {"statDelta":{"strSaveProf":1,"dexSaveProf":1,"conSaveProf":1,"intSaveProf":1,"wisSaveProf":1,"chaSaveProf":1}}
```

You gain proficiency in all saving throws.

---

### One Heart, One Stroke

```yaml
id: heart_grandmaster_one_heart_one_stroke
tier: grandmaster
facets: blades
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Elandor
location: Sirius
domain: bound
activation: reaction
use: attack
toHit: 1d20 + @meleeAttack
damage: 8d10
damageType: slashing
range: 60
icon: two-handed-sword
play: {"strike":{"trait":"slashing","intercept":true}}
note: Answer a hit against you or an ally. Strike the attacker within 60 feet. Only a hit turns its attack into a miss.
```

Elandor sets a little brass bell on a stool and takes his seat at the far end of the training hall. The lesson ends when a student rings it with the tip of a sword.

When an enemy you can see within 60 feet of you hits you or an ally with an attack, you can use your reaction in your Sanctum to make one melee attack against the attacker with a slashing weapon. Your blade reaches the attacker from where you stand.

On a hit, your cut lands first. It deals the weapon’s normal damage plus **8d10 slashing damage**, and the triggering attack misses instead. If you miss, the triggering hit stands.

---

### Supreme Heart-Reflection Sword

```yaml
id: heart_grandmaster_supreme_heart_reflection_sword
tier: grandmaster
facets: blades
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
activation: reaction
icon: sword-break
use: effect
self: true
condition: Heart-Reflection Sword 1
note: Roll the pending save with advantage. Reflect a success against its originator.
```

**Weapon Requirement:** Any sword (such as a greatsword, longsword, rapier, or scimitar).

When a spell or ability forces you to make a saving throw while wielding a sword, you can use your reaction to parry with your blade. You gain advantage on that saving throw. If you succeed on the saving throw, you reflect the spell or ability back at the originator: the originator becomes the target, using the original save DC or effect.

---

### Divine Ocean-Splitting Record

```yaml
id: heart_grandmaster_divine_ocean_splitting_record
tier: grandmaster
facets: blades, blunt
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
activation: attack
use: save
save: dexSave
damage: 8d10
damageType: bludgeoning and cold
onSave: half
area: line 60x10
condition: Prone
note: On a failure it is pushed 15 feet to the side.
icon: slicing-arrow
duration: 10
```

**Weapon Requirement:** Any melee weapon that deals slashing or bludgeoning damage with the Heavy or Versatile property (such as a greatsword, greataxe, maul, halberd, or glaive).

**Attack replacement:** Replace one weapon attack as part of the Attack action. You deliver a downward cleavage of devastating force, releasing a pressurized torrent in a line 60 feet long and 10 feet wide originating from you:
- **Environmental Displacement:** Any liquid, fog, mist, or non-solid water-based surface in the area is parted and pushed aside for 1 minute, creating a dry trench 10 feet deep. Any spell of 6th level or lower creating a barrier or wall in the line (such as *Wall of Force*, *Wall of Water*, or *Wall of Ice*) is instantly shattered and dispelled.
- **Creatures:** Each creature in the area must make a Dexterity saving throw against your essence ability save DC:
  - **On a failed save:** It takes 4d10 magical bludgeoning or slashing damage plus 4d10 cold damage, is pushed 15 feet to the nearest side of the line, and is knocked prone.
  - **On a successful save:** It takes half damage and is neither pushed nor knocked prone.

---

### Azure Dragon Ascending the Waves

```yaml
id: heart_grandmaster_azure_dragon_ascending_the_waves
tier: grandmaster
facets: unarmed
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bingsan Mun Sect
location: Sirius
activation: bonus action
use: save
save: strSave
damage: 8d10
damageType: cold and bludgeoning
onSave: half
condition: Prone
icon: dragon-breath
play: {"travel":{"fallDice":"2d6","follow":{"trait":"natural","damage":"4d8","types":["thunder","cold"],"name":"Ascending strike"}}}
area: line 30x20
transientArea: true
note: In draconic form, choose a landing point within your speed. Creatures along the path save. Your next natural attack this turn has advantage and adds 4d8 thunder or cold damage.
```

**Prerequisite:** Must currently be in a Draconic Form (such as under a dragon transformation, *Dragon Form*, wild shape, or draconic avatar).

**Weapon Requirement:** Natural weapons (claws, bite, tail) or unarmed strikes while in a Draconic Form.

You erupt upward in a spiraling vortex of churning seawater and storm mist, flying up to your movement speed in a straight line or upward arc without provoking opportunity attacks.
- Each creature within 10 feet of your flight path must make a Strength saving throw against your essence ability save DC:
  - **On a failed save:** It takes 4d10 cold damage and 4d10 bludgeoning damage, is lifted 20 feet into the air by the ascending waves, and falls, taking falling damage and landing prone.
  - **On a successful save:** It takes half damage and is not lifted or knocked prone.
- At any point during or at the end of this ascent, you can make one natural weapon attack (bite, claw, or tail) against a target within reach with advantage. On a hit, the attack deals its normal damage plus an extra 4d8 thunder or cold damage.

---

## Cantrips

---

### Thunderous Speed

```yaml
id: lightning_adept_thunderous_speed
tier: adept
facets: body-mind
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Lei Zhen
location: Phudara / Isle of Whispers
icon: sonic-shoes
passive: {"speedDelta":10}
```

Your movement speed increases by 10 feet. Additionally, you can take the Dash action as a bonus action.

---

### Venomous Bite (Gio)

```yaml
id: poison_initiate_venomous_bite
tier: initiate
facets: unarmed
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Vajra from the Espora Tribe
location: Phudara / Isle of Whispers
activation: attack
use: attack
toHit: 1d20 + @meleeAttack
save: conSave
damage: 1d12
damageType: piercing
range: 5
condition: Poisoned 10
icon: snake-tongue
traits: ["melee","weapon","magical"]
```

When you take the Attack action, you can replace one of your attacks with a bite attack, imbuing it with a potent venom. Make a melee weapon attack against a creature within your reach. On a hit, the target takes 1d12 piercing damage and must succeed on a Constitution saving throw against your essence ability save DC or become poisoned for 1 minute. The bite attack is considered magical for the purposes of overcoming resistance and immunity to nonmagical attacks.

---

### First Breath

```yaml
id: heart_initiate_first_breath
series: heart_meditation
stages: add
tier: initiate
facets: unarmed, blades, spears, blunt, ranged, body-mind
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Ji Hyun
location: Sirius
domain: expansion
domainText: One ally who meditates with you within 30 feet can gain the same benefit.
domainBonus: {"radius":30,"includeSelf":true,"allies":true,"choose":2,"note":"Choose yourself and up to one ally who meditates with you for 10 minutes. Each gains advantage on their first attack roll in round one."}
icon: steady-breath
activation: ritual
ritual: true
use: effect
condition: First Breath 1
self: true
modifiers: {"firstAdvantage":true}
play: {"openingRound":true}
note: Meditate for at least 10 minutes before combat. In round one of your next combat, you have advantage on your first attack roll.
```

Meditate for at least 10 minutes before combat. In round one of your next combat, you have advantage on your first attack roll.

---

### Empty Palm

```yaml
id: heart_adept_empty_palm
series: heart_meditation
stages: add
tier: adept
facets: unarmed, blades, spears, blunt, ranged, body-mind
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Ji Hyun
location: Sirius
domain: expansion
domainText: The first hit deals 3d8 extra damage instead of 2d8.
domainBonus: {"modifiers":{"nextHit":{"trait":"weapon","alsoTrait":"unarmed","damage":"3d8"}},"note":"Meditate for at least 10 minutes before combat. In round one, your first weapon or unarmed hit deals 3d8 extra damage."}
icon: open-palm
activation: ritual
ritual: true
use: effect
condition: Empty Palm 1
self: true
modifiers: {"nextHit":{"trait":"weapon","alsoTrait":"unarmed","damage":"2d8"}}
play: {"openingRound":true}
note: Meditate for at least 10 minutes before combat. In round one of your next combat, your first weapon or unarmed hit deals 2d8 extra damage.
```

Meditate for at least 10 minutes before combat. In round one of your next combat, your first weapon or unarmed hit deals **2d8 extra damage**.

---

### One Breath

```yaml
id: heart_master_one_breath
series: heart_meditation
stages: add
tier: master
facets: unarmed, blades, spears, blunt, ranged, body-mind
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Ji Hyun
location: Sirius
domain: expansion
domainText: Everyone who meditates with you, including you, triples their speed instead of doubling it.
domainBonus: {"modifiers":{"speedFactor":3},"note":"Meditate together for 10 minutes within 60 feet. You and the participating allies triple your speeds in round one."}
icon: windy-stripes
activation: ritual
ritual: true
use: effect
condition: One Breath 1
area: sphere 60
chooseTargets: 100
includeSelf: true
transientArea: true
modifiers: {"speedFactor":2}
play: {"openingRound":true}
note: Meditate for at least 10 minutes before combat. You and willing allies who meditate with you within 60 feet double your speeds in round one of your next combat.
```

Meditate for at least 10 minutes before combat. You and willing allies who meditate with you within 60 feet double your speeds in round one of your next combat. You can separate after meditating.

---

### Dual Cultivation

```yaml
id: heart_grandmaster_dual_cultivation
series: heart_meditation
stages: add
tier: grandmaster
facets: unarmed, blades, spears, blunt, ranged, body-mind
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Ji Hyun
location: Sirius
icon: paired-breath
activation: ritual
ritual: true
use: effect
condition: Dual Cultivation 1
range: 5
play: {"openingRound":true,"pairOpening":{"stages":["heart_initiate_first_breath","heart_adept_empty_palm","heart_master_one_breath"],"rounds":10,"restHp":40}}
note: Meditate together for at least 10 minutes. Both share all three meditations and gain 40 current and maximum HP once per day until their next long rest.
```

Sit palm to palm with one willing partner within 5 feet, close enough to feel each other’s breath. Meditate in rhythm for at least 10 minutes. How long you keep that rhythm is between you.

When your next combat begins, each of you gains **40 current and maximum HP** until your next long rest, once per person per day regardless of partner.

Both gain **First Breath, Empty Palm and One Breath** in round one. If either attacks that round, all three renew each round through round ten or combat’s end.

---

### Shockwave Palm

```yaml
id: heart_grandmaster_shockwave_palm
tier: grandmaster
facets: unarmed
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: The sects of Gyeongju
location: Sirius
activation: attack
use: save
save: strSave
damage: 8d10
damageType: force
onSave: half
area: cone 60
transientArea: true
condition: Prone
play: {"push":{"feet":30}}
note: Replaces one unarmed strike in the Attack action. On a failure, pushed 30 feet and knocked prone.
icon: shockwave
```

When you take the Attack action, you can replace one unarmed strike with a Shockwave Palm, driving a concussive wave of martial Essence outward in a 60-foot cone. Each creature in the cone makes a Strength saving throw against your essence ability save DC. On a failure, it takes 8d10 force damage, is pushed 30 feet away from you, and falls prone. On a success, it takes half as much damage only.

---
