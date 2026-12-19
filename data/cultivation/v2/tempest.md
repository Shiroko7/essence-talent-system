# Tempest Cultivation Path

Tradition: Divine
Concept: Umberlee’s storms, weather, thunder, violent seas, and maritime peril.

### Fog Cloud

```yaml
id: tempest_1st_fog_cloud
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Tempest Domain) / Conjuration
activation: action
concentration: true
use: effect
range: 120
area: sphere 20
duration: 600
icon: smoke-bomb
```

A 20-foot-radius sphere of fog within 120 feet heavily obscures the area for up to 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#fog%20cloud_xphb).

---

### Demolishing Smite

```yaml
id: v2_tempest_demolishing_smite
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Abi-Dalzim's Abhorrent Adventurers
activation: bonus action
concentration: true
use: effect
condition: Demolishing Smite 10
modifiers: {"nextHit":{"damage":"2d6","trait":"weapon"}}
self: true
note: Deafen the target and add 8d6 against objects.
icon: shattered-sword
```

Your next weapon hit roars with hurricane force for an extra 2d6 thunder damage and deafens the target. Objects you hit take an extra 8d6 thunder damage.

Source reference: [Abi-Dalzim's Abhorrent Adventurers on 5e.tools](https://5e.tools/spells.html#demolishing%20smite_abidalzims).

---

### Storm Form

```yaml
id: v2_tempest_storm_form
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Deep Magic (01-20)
activation: action
concentration: true
use: effect
condition: Storm Form 10
modifiers: {"retaliate":{"dice":"3d8","damageType":"lightning"},"immuneDamage":["lightning"],"resistDamage":["piercing","slashing","bludgeoning"]}
self: true
note: Fly 60 ft. Melee attackers take 3d8 lightning. Resistance applies to nonmagical hits.
icon: lightning-mask
```

You become a living storm cloud: 60-foot fly speed, resistance to nonmagical damage, immunity to lightning, and 3d8 lightning damage to creatures that hit you in melee.

Source reference: [Deep Magic (01-20) on 5e.tools](https://5e.tools/spells.html#storm%20form_kpdm).

---

### Whirlwind

```yaml
id: tempest_7th_whirlwind
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Evocation / Hurricane
activation: action
concentration: true
use: save
save: dexSave
damage: 10d6
damageType: bludgeoning
range: 300
onSave: half
area: sphere 10
duration: 10
zoneTrigger: again
icon: half-tornado
```

A 10-foot-radius whirlwind within 300 feet deals 10d6 bludgeoning damage on a failed Dexterity save, can suck creatures up, and moves 30 feet each turn.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#whirlwind_xge).

---

### Stormborn Presence

```yaml
id: lightning_initiate_stormborn_presence
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lei Zhen
location: Phudara / Isle of Whispers
activation: action
domain: expansion
domainText: If you succeed on the Charisma (Intimidation) check, choose one creature from the group. It is frightened of you until the end of its next turn.
use: roll
toHit: 1d20 + @persuasion
options: [{"name":"Persuasion","roll":"1d20 + @persuasion"},{"name":"Intimidation","roll":"1d20 + @intimidation"}]
play: {"rollAdvantage":true}
icon: thunder-skull
```

When you make a Charisma (Persuasion) or Charisma (Intimidation) check to influence a group of people, you can invoke your stormy presence to gain advantage on the roll.

---

### Destructive Wave

```yaml
id: tempest_5th_destructive_wave
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Tempest Domain) / Paladin
activation: action
use: save
save: conSave
damage: 10d6
damageType: thunder and radiant
condition: Prone
onSave: half
area: sphere 30
chooseTargets: 100
includeSelf: true
transientArea: true
icon: smash-arrows
```

Creatures you choose within 30 feet take 5d6 thunder and 5d6 radiant or necrotic damage and fall prone on a failed Constitution save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#destructive%20wave_xphb).

---

### Storm of Vengeance

```yaml
id: tempest_9th_storm_of_vengeance
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Tempest Domain) / Conjuration
activation: action
concentration: true
use: save
save: conSave
range: 5280
condition: Deafened 10
onSave: none
area: sphere 300
duration: 10
note: Use the storm area for the following rounds. Resolve each change of weather separately.
icon: lightning-shout
```

A 300-foot-radius storm within 1 mile deafens creatures and brings acid rain, lightning bolts, hail and freezing wind over several rounds.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#storm%20of%20vengeance_xphb).

---

### Call Lightning

```yaml
id: tempest_3rd_call_lightning
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Tempest Domain) / Conjuration
activation: action
concentration: true
use: save
save: dexSave
damage: 3d10
damageType: lightning
range: 120
onSave: half
area: sphere 5
duration: 100
zoneTrigger: again
upcast: {"dice":"1d10"}
icon: thunderball
```

A storm cloud within 120 feet lets you call down a bolt each turn for up to 10 minutes: 3d10 lightning damage in a 5-foot radius on a failed Dexterity save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#call%20lightning_xphb).

---

### Sleet Storm

```yaml
id: tempest_3rd_sleet_storm
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Tempest Domain) / Conjuration
activation: action
concentration: true
use: save
save: dexSave
range: 150
condition: Prone
onSave: none
play: {"breakFocus":true}
area: sphere 20
duration: 10
zoneTrigger: again
icon: person-in-blizzard
```

Sleet fills a 20-foot-radius cylinder within 150 feet for up to 1 minute: heavily obscured, slippery difficult terrain that breaks concentration.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#sleet%20storm_xphb).

---

### Tidal Wave

```yaml
id: tempest_3rd_tidal_wave
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Conjuration
activation: action
use: save
save: dexSave
damage: 4d8
damageType: bludgeoning
range: 120
condition: Prone
onSave: half
area: line 30x10
transientArea: true
icon: high-tide
```

A wave up to 30 feet long within 120 feet deals 4d8 bludgeoning damage and knocks creatures prone on a failed Dexterity save, or half damage on a success.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#tidal%20wave_xge).

---

### Storm Sphere

```yaml
id: tempest_4th_storm_sphere
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Evocation / Tempest
activation: action
concentration: true
use: save
save: strSave
damage: 2d6
damageType: bludgeoning
range: 150
onSave: half
area: sphere 20
duration: 10
zoneTrigger: again
note: Resolve the separate bonus-action 4d6 lightning bolt at the table.
icon: bolt-bomb
```

A 20-foot-radius sphere of wind within 150 feet deals 2d6 bludgeoning damage on a failed Strength save, and you can fire 4d6 lightning bolts from it as a bonus action.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#storm%20sphere_xge).

---

### Maelstrom

```yaml
id: tempest_5th_maelstrom
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Evocation / Umberlee
activation: action
concentration: true
use: save
save: strSave
damage: 6d6
damageType: bludgeoning
range: 120
onSave: none
area: sphere 30
duration: 10
zoneTrigger: later
play: {"push":{"feet":10,"pull":true}}
traits: ["movement"]
icon: vortex
```

A 30-foot-radius whirlpool within 120 feet deals 6d6 bludgeoning damage and pulls creatures 10 feet toward its center on a failed Strength save.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#maelstrom_xge).

---

### Control Weather

```yaml
id: tempest_8th_control_weather
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: Cleric (Tempest Domain) / Transmutation
concentration: true
use: effect
condition: Control Weather 4800
self: true
icon: fluffy-cloud
```

For up to 8 hours you change the weather within 5 miles: precipitation, temperature and wind.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#control%20weather_xphb).

---

### Tsunami

```yaml
id: tempest_8th_tsunami
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: Cleric / Conjuration
concentration: true
use: save
save: strSave
damage: 6d10
damageType: bludgeoning
range: 5280
onSave: half
area: line 300x50
duration: 6
note: Move the wall and carry creatures on subsequent turns.
icon: sea-cliff
```

A wall of water up to 300 feet long within 1 mile deals 6d10 bludgeoning damage on a failed Strength save, then rolls away from you, carrying creatures with it.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#tsunami_xphb).

---

### Raincaller

```yaml
id: water_initiate_raincaller
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
activation: action
domain: expansion
domainText: The rain's radius is 60 feet.
domainBonus: {"size":60}
use: effect
area: sphere 30
duration: 100
note: Lightly obscured; disadvantage on sight-based Perception; puts out fires.
icon: raining
```

You can call forth a light rain within a 30-foot radius centered on you for 10 minutes. This rain lightly obscures the area, granting disadvantage on Perception checks relying on sight and extinguishing fires.

---

### Thunderous Smite

```yaml
id: v2_tempest_thunderous_smite
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: bonus action
concentration: true
use: effect
damage: 2d6
damageType: thunder
save: strSave
condition: Prone
afterHit: {"trait":"melee"}
play: {"push":{"feet":10}}
traits: ["movement"]
upcast: {"dice":"1d6"}
icon: zeus-sword
```

Your next melee weapon hit deals an extra 2d6 thunder damage and pushes the target 10 feet and knocks it prone on a failed Strength save.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#thunderous%20smite_phb).

---

### Ice Storm

```yaml
id: v2_tempest_ice_storm
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
use: save
save: dexSave
damage: 2d8 + 4d6
damageType: bludgeoning and cold
range: 300
onSave: half
area: sphere 20
duration: 1
upcast: {"dice":"1d8"}
icon: icebergs
```

Hail pounds a 20-foot-radius cylinder within 300 feet for 2d8 bludgeoning and 4d6 cold damage on a failed Dexterity save, or half on a success, leaving difficult terrain.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#ice%20storm_phb).

---

### Lightning Lure

```yaml
id: v2_lightning_lightning_lure
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: D&D 5e (TCE)
activation: action
use: save
save: strSave
damage: 1d8
damageType: lightning
onSave: none
range: 15
note: Pulled 10 feet toward you; the damage only if it ends within 5 feet.
play: {"push":{"feet":10,"pull":true}}
traits: ["movement"]
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d8"}
icon: arcing-bolt
```

A creature within 15 feet is pulled 10 feet toward you on a failed Strength save and takes 1d8 lightning damage if it ends within 5 feet.

Source reference: [D&D 5e TCE on 5e.tools](https://5e.tools/spells.html#lightning%20lure_tce).

---

### Lightning Insight

```yaml
id: lightning_initiate_lightning_insight
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Lei Zhen
location: Phudara / Isle of Whispers
use: roll
toHit: 1d20 + @perception
activation: bonus action
play: {"rollAdvantage":true}
icon: bolt-eye
```

When on or near water, you can use your connection to lightning to sense changes in weather. You can use a bonus action to gain advantage on Wisdom (Perception) checks to spot distant ships, landmarks, or other navigation hazards.

---
## Adept Tier

---

### Thunderous Entrance

```yaml
id: lightning_adept_thunderous_entrance
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lei Zhen
location: Phudara / Isle of Whispers
activation: action
use: roll
icon: sonic-lightning
toHit: 1d20 + @performance + max(0, 2 * @prof - floor(@performanceProf * @prof))
```

You can make a dramatic entrance by creating a booming thunderclap that announces your presence. This effect grants you expertise on Charisma (Performance) checks to make a memorable first impression.

---

### Thunderous Strike

```yaml
id: lightning_adept_thunderous_strike
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lei Zhen
location: Phudara / Isle of Whispers
activation: on hit
oncePerTurn: true
save: conSave
condition: Stunned 1
use: effect
afterHit: {"trait":"melee"}
endsOn: sourceEnd
modifiers: {"speedCap":0,"incomingAdvantage":"*"}
note: A stunned target is immune to this technique for 1 minute.
icon: thunder-blade
```

When you hit a creature with a melee weapon attack, you can channel the force of a thunderstorm into your strike. The target must succeed on a Constitution saving throw or be stunned until the end of your next turn. This ability can only be used once per turn, and once a creature is stunned by this ability, it cannot be stunned again by it for 1 minute.

---

### Stormshot

```yaml
id: tempest_adept_stormshot
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Umberlee
location: Leatrux
activation: bonus action
domain: expansion
domainText: The lightning damage dice are d10s.
domainBonus: {"amount":"4d10"}
damage: 4d8
damageType: lightning
use: attack
toHit: 1d20 + @dexMod + @prof
range: 80
play: {"strike":{"trait":"ranged"}}
halfOnMiss: true
note: Choose a ranged weapon. Resolve its attack with the gathered lightning.
icon: charged-arrow
```

As a bonus action, you gather storm lightning that lasts until the end of your turn. Your next ranged attack with a weapon against a creature releases it. On a hit, the attack deals an extra 4d8 lightning damage. On a miss, the target takes half as much lightning damage.

---

## Master Tier

### Extinguishing Lightning

```yaml
id: lightning_essence_extinguishing_lightning
tier: master
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Nethan (Nilo's Father)
location: Leatrux
activation: action
icon: lightning-dissipation
use: save
save: dexSave
damage: 6d12
damageType: lightning
onSave: half
area: cone 60
transientArea: true
note: Choose one ongoing magical effect to end on each failed save.
```

As an action, unleash consuming black lightning in a 60-foot cone. Each creature in the area must make a Dexterity saving throw, taking 6d12 lightning damage on a failed save, or half as much on a successful one.

On a failed save, one ongoing magical effect or spell on the creature immediately ends (your choice).

---

### Thunderhead Judgment

```yaml
id: tempest_master_thunderhead_judgment
tier: master
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Umberlee
location: Leatrux
activation: action
domain: expansion
domainText: On a failed save, you can knock the target 30 feet in any direction you choose before it falls prone.
domainBonus: {"push":30}
use: save
save: conSave
damage: 8d10
damageType: lightning
onSave: half
range: 120
condition: Prone
icon: thunder-struck
```

As an action, you gather a thunderhead around one creature you can see within 120 feet and strike it with lightning from all sides. The target makes a Constitution saving throw against your essence ability save DC. On a failure, it takes 8d10 lightning damage and the thunderclap knocks it prone. On a success, it takes half as much damage only.

---

### Storm Broadside

```yaml
id: tempest_master_storm_broadside
tier: master
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Umberlee
location: Leatrux
activation: action
domain: expansion
domainText: You can choose a point within 300 feet.
domainBonus: {"range":300}
use: attack
toHit: 1d20 + @spellAttack
damage: 2d8
damageType: lightning
range: 120
attacks: 4
note: Choose up to four targets around the same point. Repeated targets are allowed.
icon: chain-lightning
```

As an action, you gather a bank of storm clouds over a point you can see within 120 feet and bring down up to four lightning bolts in quick succession. For each bolt, choose one creature you can see within 20 feet of that point and make a ranged spell attack against it. On a hit, the bolt deals 2d8 lightning damage. Resolve each bolt before choosing the next target. You can target the same creature with multiple bolts.

---

## Grandmaster Tier

### Terrain of Tempest

```yaml
id: tempest_grandmaster_terrain_of_tempest
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Umberlee
location: Leatrux
domain: bound
activation: bonus action
use: effect
self: true
condition: Sea Storm 10
note: Chosen creatures and vehicles are pushed 15 feet at initiative count 20.
icon: lightning-shadow
```

As a bonus action on your Consecrated Ground, you raise a sea storm across the entire domain for 1 minute. When you raise the storm, choose any number of creatures and land, water, or air vehicles you can see there. The gales make the domain difficult terrain for those targets until you choose again or the storm ends.

At initiative count 20 each round while the storm lasts, choose targets again. A surge lit by lightning pushes each chosen target up to 15 feet horizontally in the same direction. Choose that direction or roll a d8, with 1 pointing north and the other results proceeding clockwise in 45-degree steps.

A vehicle moves only through spaces it can traverse in its current mode of travel. Its passengers and cargo move with it and count as having been moved by that surge.

---

### Red Lightning of Punishment

```yaml
id: tempest_grandmaster_red_lightning_of_punishment
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Umberlee
location: Leatrux
activation: action
domain: expansion
domainText: You can choose a point within 300 feet.
domainBonus: {"range":300}
use: save
save: dexSave
damage: 6d12
damageType: lightning
onSave: half
range: 120
area: sphere 30
condition: Cursed
note: Hits on a cursed creature deal an extra 2d8 lightning.
transientArea: true
modifiers: {"mark":{"damage":"2d8"}}
areaColor: "#ef3045"
icon: skull-bolt
```

As an action, you call down a bolt of red lightning that bursts in a 30-foot-radius sphere centered on a point you can see within 120 feet. Each creature in the sphere makes a Dexterity saving throw against your essence ability save DC. On a failure, it takes 6d12 lightning damage and is cursed. On a success, it takes half as much damage only.

An attack that hits a cursed creature deals an extra 2d8 lightning damage. The curse lasts until ended by *Remove Curse* or another effect that removes curses.

---

### The Last Shipwreck

```yaml
id: tempest_grandmaster_the_last_shipwreck
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Umberlee
location: Leatrux
activation: action
concentration: true
domain: bound
use: save
save: intSave
range: 60
condition: Incapacitated 10
note: 8d10 psychic at the start of each of its turns.
modifiers: {"startDamage":{"dice":"8d10","damageType":"psychic"},"repeatSave":"end"}
icon: sinking-ship
```

As an action on your Consecrated Ground, you show one creature you can see within 60 feet an illusion of its own shipwreck, with each wave tearing it from the wreckage. The target makes an Intelligence saving throw against your essence ability save DC. On a failure, the illusion incapacitates it while you concentrate, up to 1 minute.

At the start of each of its turns while incapacitated by the illusion, the target takes 8d10 psychic damage. It repeats the saving throw at the end of each of its turns and immediately after it takes damage from another source. The illusion ends on a successful save.

---

## Cantrips

---

## Spells restored from V1

---

### Ride the Lightning

```yaml
id: lightning_5th_level_ride_the_lightning
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
use: save
save: dexSave
damage: 4d6
damageType: lightning
range: 60
onSave: half
area: line 60x5
transientArea: true
play: {"travel":{"fixedRange":true}}
upcast: {"dice":"1d6"}
icon: bolt-spell-cast
```

You become lightning and streak up to 60 feet. Creatures in the 5-foot line take 4d6 lightning damage on a failed Dexterity save, or half on a success.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#ride%20the%20lightning_grimhollowpg24).

---

### Red Rain

```yaml
id: v2_tempest_red_rain
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: special
author: Grim Hollow Player's Guide
concentration: true
use: effect
condition: Red Rain 4800
self: true
note: Spend eight Hit Point Dice and apply weather effects at the table.
icon: chalice-drops
```

You spend eight Hit Point Dice to bring a rain of blood within 5 miles that frightens Beasts and Plants, withers crops, and empowers your blood magic.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#red%20rain_grimhollowpg24).

---

### Beast of Ragnarok

```yaml
id: v2_tempest_beast_of_ragnarok
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Northlands Worldbook
activation: action
use: effect
condition: Beast of Ragnarok
self: true
note: Resolve Fenris powers and weather at the table.
icon: direwolf
```

Snow and darkness fill a 1-mile sphere around you. You see clearly in it, gain the power of Fenris, and can hurl ice and lightning at your foes.

Source reference: [Kobold Press Northlands Worldbook on 5e.tools](https://5e.tools/spells.html#beast%20of%20ragnarok_northlandsworldbook).


