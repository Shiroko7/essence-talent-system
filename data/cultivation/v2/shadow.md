# Shadow Cultivation Path

Tradition: Divine
Concept: Shar’s darkness, concealment, absence, and the Shadow Weave.

## Initiate Tier

---

### Shadow Veil

```yaml
id: void_initiate_shadow_veil
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Shar's Shadow Disciple
location: Leatrux
use: effect
condition: Shadow Veil
self: true
toggleCondition: true
note: Enable in dim light or darkness. Resolve darkvision and hiding manually.
icon: hood
modifiers: {"advantageStats":["stealth"],"sightFeet":60,"extendSightFeet":30}
```

You wrap yourself in the silence and obscurity of the Void. You gain darkvision out to 60 feet (or increase existing darkvision by 30 feet). While you are in dim light or darkness, you have advantage on Dexterity (Stealth) checks and can take the Hide action as a bonus action.

---

### Netherdark Fist

```yaml
id: void_initiate_netherdark_fist
tier: initiate
series: netherdark_fist
stages: add
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Netherdark Emperor "Yuji" (Shadow Sect)
location: Leatrux
activation: action
use: save
save: chaSave
damage: 2d10
damageType: force
onSave: half
note: Move up to half speed before striking. Check reach against half your speed.
icon: punch
```

As an action, you can move up to half your speed, then channel the crushing emptiness of the void into a strike against a single creature within a distance equal to half your speed. The target must make a Charisma saving throw against your essence ability save DC.

- **Failed Save:** The creature takes 2d10 force damage.
- **Successful Save:** The creature takes half damage.

## Adept Tier

---

### Netherdark Fist II: Voidstride

```yaml
id: void_adept_netherdark_fist_ii
tier: adept
series: netherdark_fist
stages: add
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Netherdark Emperor "Yuji" (Shadow Sect)
location: Leatrux
use: save
save: chaSave
damage: 4d10
damageType: force
onSave: half
condition: Slowed 1
modifiers: {"speedDelta":-10}
endsOn: source
essenceCost: 2
activation: action
note: Move the caster before striking. Check movement and reach against current speed.
icon: boot-stomp
```

*Prerequisite: Netherdark Fist*

When you use Netherdark Fist, you can spend **2 essences** instead of 1:

- Your movement before the strike does not provoke opportunity attacks.
- The damage increases to **4d10 force damage**.
- On a failed save, the target's speed is reduced by 10 feet until the start of your next turn as shadowy tendrils latch onto them.

---

### Umbral Form

```yaml
id: wind_adept_umbral_form
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Kwon Jae-Hwan
location: Sirius
activation: bonus action
use: effect
self: true
condition: Umbral Form 100
toggleCondition: true
icon: bat-mask
modifiers: {"invisible":"untilAction"}
note: Use in shadow. The DM adjudicates bright light and shadow leaps.
```

As a bonus action, you flatten and dissolve your physical form into a living shadow for up to 10 minutes. You can dismiss this effect at any time at will (no action required). The effect ends immediately if you make an attack roll or cast a spell.

While in this form, you gain the following benefits:
- **Shadow Invisibility:** While you are in dim light, darkness, or within the shadow cast by an object or creature of your size or larger, you are invisible. If you step into bright light (outside of a shadow), you are exposed and visible until you enter shadow again.
- **Shadow Leap:** While in a shadow, you can use a bonus action to teleport up to 30 feet to an unoccupied space you can see that is also in dim light, darkness, or within the shadow of an object or creature of your size or larger. This teleport allows you to cross illuminated areas without being exposed.
- **Fluid Silhouette:** You can move through spaces as narrow as 1 inch wide without squeezing, and you can move through the spaces of other creatures.

---

### Armor of Darkness

```yaml
id: void_adept_armor_of_darkness
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Portfolio (Darkness / Shar)
location: Leatrux
activation: action
use: effect
self: true
condition: Armor of Darkness (+2 AC) 600
modifiers: {"acBonus":2,"resistDamage":["necrotic","radiant"]}
options: [{"name":"Bright light","modifiers":{"acBonus":2,"resistDamage":["necrotic","radiant"]}},{"name":"Dim light or darkness","modifiers":{"acBonus":2,"resistDamage":["necrotic","radiant"],"incomingDisadvantage":"*","advantageStats":["stealth"],"nextHit":{"trait":"*","damage":"2d6"}}}]
note: Use current lighting. Adjust concealment if the light changes. The extra damage is necrotic.
icon: armor-vest
```

As an action, you summon a suit of armor woven from solidified shadow that wreathes your form for 1 hour. This armor provides a shadowy veil that grants you a **+2 bonus to your Armor Class** and resistance to **necrotic and radiant damage**.

While you are in dim light or darkness, you gain partial concealment from the shadows. Attack rolls against you have disadvantage, and you have advantage on Dexterity (Stealth) checks.

Additionally, the first time you hit a creature with an attack while you are in dim light or darkness, the target takes an extra **2d6 necrotic damage**.

---

### Darkbolt

```yaml
id: void_adept_darkbolt
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Portfolio (Darkness / Shar)
location: Leatrux
activation: action
concentration: true
use: attack
toHit: 1d20 + @spellAttack
save: conSave
damage: 5d8
damageType: force
range: 120
condition: Silenced 10
modifiers: {"repeatSave":"end"}
traits: ["ranged","spell"]
icon: plasma-bolt
```

As an action, you create a 4-inch beam of darkness that streaks toward a creature within 120 feet. Make a ranged spell attack. On a hit, the target takes **5d8 force damage** and must make a Constitution saving throw. On a failed save, the target is **silenced for up to 1 minute** and cannot speak or cast spells with verbal components. The target can repeat the saving throw at the end of each of its turns, ending the silence on a success.

## Master Tier

---

### Shadowflame Dream

```yaml
id: fire_master_essence_shadowflame_dream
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
damage: 10d10
damageType: fire and necrotic
onSave: half
range: 60
condition: Unconscious 1
modifiers: {"speedCap":0,"incomingAdvantage":"*"}
endsOn: source
note: Five dice are fire and five necrotic. On a success apply just the fire. Adjust split damage manually.
icon: flame
```

As an action, you hurl a swirling torrent of flames laced with negative energy at one creature within 60 feet. The target must make a Charisma saving throw against your essence ability save DC:
- **On a failed save:** The creature takes 5d10 fire damage and 5d10 necrotic damage, and falls unconscious until the start of your next turn.
- **On a successful save:** The target takes only the fire damage and is not affected by the unconscious condition.

---

### Netherdark Fist III: Gravitic Collapse

```yaml
id: void_master_netherdark_fist_iii
tier: master
series: netherdark_fist
stages: add
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Netherdark Emperor "Yuji" (Shadow Sect)
location: Leatrux
use: save
save: chaSave
damage: 6d10
damageType: force
onSave: half
condition: Prone and unable to react 1
endsOn: source
essenceCost: 3
activation: action
note: Move the caster before striking. Check movement and reach against current speed.
icon: crush
```

*Prerequisite: Netherdark Fist II*

When you use Netherdark Fist, you can spend **3 essences**:

- You can move up to your full speed without provoking opportunity attacks before the strike.
- The damage increases to **6d10 force damage**.
- On a failed save, the target is knocked prone and cannot take reactions until the start of your next turn.

## Grandmaster Tier

---

### Ethereal Phase Barrier

```yaml
id: acid_grandmaster_ethereal_phase_barrier
tier: grandmaster
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Malzareth (Dryad Cyric Cultist)
location: Sirius
shell: true
icon: magic-shield
```

When you cast wall of force, the wall manifests on the Ethereal Plane rather than the Material Plane, appearing as a shimmering, translucent membrane of acidic essence. The spell no longer requires concentration.

The wall cannot be destroyed or dispelled by any attack, spell, or magical effect unless that effect originates from the Ethereal Plane or is capable of transcending planar boundaries.

**Essence Refinement.** When you cast wall of force with this feature, you may imbue it with additional essences. For each essence spent, choose one of the following benefits:

- Extend the wall's duration by 1 hour.
- Increase the wall's size by an additional 10-foot radius (or equivalent panel area).

---

### Netherdark Fist IV: Reality Rend

```yaml
id: void_grandmaster_netherdark_fist_iv
tier: grandmaster
series: netherdark_fist
stages: add
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Netherdark Emperor "Yuji" (Shadow Sect)
location: Leatrux
use: save
save: chaSave
damage: 8d10
damageType: force
onSave: half
condition: Reality Rend 1
modifiers: {"noHealing":true,"nextSavePenalty":"1d4"}
endsOn: sourceEnd
essenceCost: 4
activation: action
note: Move before striking. If the save penalty remains unused when healing returns, track it manually for the rest of the minute.
icon: cracked-disc
```

*Prerequisite: Netherdark Fist III*

When you use Netherdark Fist, you can spend **4 essences**:

- The damage increases to **8d10 force damage**.
- On a failed save, the target cannot regain hit points until the end of your next turn and subtracts 1d4 from the next saving throw it makes within 1 minute.

## Greatgrandmaster Tier

---

### Netherdark Fist V: Absolute Oblivion

```yaml
id: void_greatgrandmaster_netherdark_fist_v
tier: greatgrandmaster
series: netherdark_fist
stages: add
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Netherdark Emperor "Yuji" (Shadow Sect)
location: Leatrux
use: save
save: chaSave
damage: 10d10
damageType: force
onSave: half
condition: Exhausted
essenceCost: 5
activation: action
note: Move the caster before striking. Check movement and reach against current speed.
icon: eclipse-flare
```

*Prerequisite: Netherdark Fist IV*

When you use Netherdark Fist, you can spend **5 essences** to unleash the full devastating potential of the void:

- The damage increases to **10d10 force damage**.
- On a failed save, the target gains 1 level of exhaustion as reality itself buckles around them and the void tears at their very essence.

## Cantrips

---

### Minor Illusion

```yaml
id: void_cantrip_minor_illusion
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Cleric (Trickery) / Illusion
activation: action
icon: magic-swirl
use: effect
range: 30
traits: ["spell"]
summon: {"op":"create","name":"Minor Illusion","key":"minor-illusion","max":1,"replaceExisting":true,"rounds":10,"projection":{"sizeFeet":5,"sounds":true},"ac":"0","maxHp":"1","speed":"0","attacks":[]}
note: Choose an image or a sound marker, then place it within 30 feet. Recast to replace the illusion or dismiss it.
```

Create a sound or the image of an object within 30 feet. The object fits inside a 5-foot cube. The illusion lasts 1 minute or until you cast this cantrip again. A creature can study it with an Intelligence (Investigation) check against your spell save DC. Touching the image reveals the illusion.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#minor%20illusion_xphb).

## Spells

---

### Etherealness

```yaml
id: void_7th_etherealness
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Transmutation
activation: action
use: effect
condition: Etherealness 4800
modifiers: {"absent":true}
self: true
toggleCondition: true
note: Move through solid objects on the Ethereal Plane.
icon: invisible-face
```

You step into the Border Ethereal for up to 8 hours, unseen and able to move through solid objects on your plane.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#etherealness_xphb).

---

### Blindness/Deafness

```yaml
id: void_2nd_blindness_deafness
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Necromancy
activation: action
use: save
save: conSave
range: 120
condition: Blinded 10
options: [{"name":"Blinded","condition":"Blinded","modifiers":{"attackDisadvantage":"*","incomingAdvantage":"*","repeatSave":"end"}},{"name":"Deafened","condition":"Deafened","modifiers":{"repeatSave":"end"}}]
icon: sight-disabled
```

A creature within 120 feet is blinded or deafened for 1 minute on a failed Constitution save, repeating the save each turn.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#blindness%2Fdeafness_xphb).

---

### Antimagic Field

```yaml
id: void_8th_antimagic_field
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Abjuration (Severance)
activation: action
concentration: true
use: effect
condition: Antimagic Field 600
modifiers: {"aura":10}
self: true
note: Suppress magic in the aura manually.
icon: shield-disabled
```

A 10-foot aura of antimagic surrounds you for up to 1 hour. No spells or magical effects work inside it.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#antimagic%20field_xphb).

---

### Pass without Trace

```yaml
id: void_2nd_pass_without_trace
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Trickery Domain) / Abjuration
activation: action
concentration: true
use: effect
condition: Pass without Trace 600
modifiers: {"statDelta":{"stealth":10}}
area: sphere 30
includeSelf: true
chooseTargets: 100
transientArea: true
note: Update recipients when they cross the aura boundary.
icon: walking-boot
```

You and creatures you choose in a 30-foot aura gain +10 to Stealth checks and leave no tracks for up to 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#pass%20without%20trace_xphb).

---

### Darkness

```yaml
id: void_2nd_darkness
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Trickery Domain) / Evocation
activation: action
concentration: true
use: effect
range: 60
area: sphere 15
duration: 100
areaColor: "#33284a"
note: Adjudicate visibility through magical darkness.
icon: blackball
```

Magical darkness that darkvision can't pierce fills a 15-foot-radius sphere within 60 feet for up to 10 minutes.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#darkness_xphb).

---

### Silence

```yaml
id: void_2nd_silence
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Illusion
activation: action
concentration: true
ritual: true
use: effect
range: 120
area: sphere 20
duration: 100
note: No sound or verbal components within this area.
icon: silenced
```

No sound can exist in a 20-foot-radius sphere within 120 feet for up to 10 minutes, so verbal spells can't be cast there.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#silence_xphb).

---

### Hunger of Hadar

```yaml
id: void_3rd_hunger_of_hadar
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Void / Conjuration
activation: action
concentration: true
use: effect
range: 150
area: sphere 20
duration: 10
turnStartDamage: 2d6
damageType: cold
note: At turn end also resolve a Dexterity save against 2d6 acid damage.
icon: tentacles-barrier
```

A 20-foot-radius sphere of freezing darkness within 150 feet deals 2d6 cold damage at the start of turns and 2d6 acid damage at the end on a failed Dexterity save.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#hunger%20of%20hadar_xphb).

---

### Nondetection

```yaml
id: void_3rd_nondetection
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Trickery Domain) / Abjuration
activation: action
use: effect
condition: Nondetection 4800
range: 5
icon: secret-door
```

For 8 hours a creature, place or object you touch can't be targeted or perceived by divination magic.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#nondetection_xphb).

---

### Greater Invisibility

```yaml
id: void_4th_greater_invisibility
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Twilight/Trickery) / Illusion
activation: action
concentration: true
use: effect
condition: Invisible 10
range: 5
icon: invisible
modifiers: {"invisible":"always"}
```

A creature you touch is invisible for up to 1 minute, even while it attacks or casts spells.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#greater%20invisibility_xphb).

---

### Shadow of Moil

```yaml
id: void_4th_shadow_of_moil
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Shadow Weave / Necromancy
activation: action
concentration: true
use: effect
condition: Shadow of Moil 10
modifiers: {"attackAdvantage":"*","incomingDisadvantage":"*","resistDamage":["radiant"],"retaliate":{"dice":"2d8","damageType":"necrotic"}}
self: true
icon: shadow-follower
```

Shadows wreathe you for up to 1 minute. You're heavily obscured, resist radiant damage, and creatures that hit you in melee take 2d8 necrotic damage.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#shadow%20of%20moil_xge).

---

### Maddening Darkness

```yaml
id: void_8th_maddening_darkness
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Shadow Weave / Evocation
activation: action
concentration: true
use: save
save: wisSave
damage: 8d8
damageType: psychic
range: 150
area: sphere 60
onSave: half
duration: 100
zoneTrigger: later
areaColor: "#312441"
icon: moon-bats
```

Magical darkness fills a 60-foot-radius sphere within 150 feet for up to 10 minutes. Creatures in it take 8d8 psychic damage on a failed Wisdom save, or half on a success.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#maddening%20darkness_xge).

---

### Mirror Image

```yaml
id: v2_moon_mirror_image
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
use: effect
condition: Mirror Image 10
self: true
note: Track the three duplicates and redirect hits by hand.
icon: face-to-face
```

Three illusory duplicates of you appear for 1 minute. Each attack against you can hit a duplicate instead and destroy it.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#mirror%20image_phb).

---

### Blur

```yaml
id: v2_moon_blur
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
concentration: true
use: effect
condition: Blur 10
modifiers: {"incomingDisadvantage":"*"}
self: true
note: Ignore this against creatures that do not rely on sight.
icon: two-shadows
```

For up to 1 minute, attack rolls against you have disadvantage from creatures that rely on sight.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#blur_phb).

---

### Echoing Footsteps

```yaml
id: wind_adept_echoing_footsteps
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
activation: action
use: effect
self: true
condition: Echoing Footsteps 100
modifiers: {"advantageStats":["stealth"]}
note: Apply disadvantage on hearing checks within 100 feet.
icon: footsteps
```

You can move with such speed and silence that your footsteps echo faintly. You gain advantage on Stealth checks, and creatures within 100 feet of you have disadvantage on Wisdom (Perception) checks to hear you. This effect lasts for 10 minutes.

---

## Spells restored from V1

---

### Unseen Servant

```yaml
id: wood_1st_level_unseen_servant
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
ritual: true
use: effect
condition: Unseen Servant 600
self: true
note: Direct the servant within 60 feet.
icon: magic-hat
```

An invisible, mindless force within 60 feet performs simple tasks for you for 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#unseen%20servant_xphb).

---

### Elminster's Elusion

```yaml
id: acid_2nd_level_elminsters_elusion
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Heroes of Faerûn)
activation: bonus action
concentration: true
use: effect
condition: Elusion 10
modifiers: {"saveAdvantage":["magic","spell"],"evasion":["strSave","dexSave","conSave","intSave","wisSave","chaSave"]}
self: true
note: Apply only against magical effects.
icon: magick-trick
```

For up to 1 minute you have advantage on saves against magic and take no damage when you succeed on a save for half.

Source reference: [D&D 5e (Heroes of Faerûn) on 5e.tools](https://5e.tools/spells.html#elminster's%20elusion_frhof).

---

### Swallow Magic

```yaml
id: poison_2nd_level_swallow_magic
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Obojima: Tales from the Tall Grass
activation: reaction
use: effect
self: true
heal: true
damage: 1d4 + @castMod
options: [{"name":"Heal","amount":"1d4 + @castMod"},{"name":"Gain 15 feet of speed","amount":"0"},{"name":"Add 1d4 to a roll","amount":"0"}]
note: Apply the speed or roll bonus manually.
icon: swallow
```

As a reaction when a spell fails to affect you, you swallow its magic to heal 1d4 + your spellcasting modifier, gain 15 feet of speed, or add 1d4 to a roll.

Source reference: [Obojima: Tales from the Tall Grass on 5e.tools](https://5e.tools/spells.html#swallow%20magic_obojimatallgrass).

---

### Phantom Steed

```yaml
id: wood_3rd_level_phantom_steed
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: ritual
author: D&D 5e (PHB 2024)
ritual: true
use: effect
range: 30
summon: {"op":"create","key":"phantom-steed","name":"Phantom Steed","ac":"10","maxHp":"13","speed":"100","rounds":600,"max":1,"attacks":[]}
note: Practice horse. Set to Large and move its rider by hand.
icon: horse-head
play: {"summonIcon":"horse-head"}
```

A Large phantom horse with a 100-foot speed appears within 30 feet for 1 hour for a creature of your choice to ride.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#phantom%20steed_xphb).

---

### Creation

```yaml
id: wood_5th_level_creation
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB 2024)
icon: cube
use: effect
self: true
condition: Draw the effect 1
play: {"interaction":{"kind":"draw"}}
note: Opens the drawing tool. Mark the affected region or edit a piece by hand.
```

You make a nonliving object of vegetable or mineral matter, up to a 5-foot cube, within 30 feet. How long it lasts depends on the material.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#creation_xphb).

---

### Sequester

```yaml
id: v2_shadow_sequester
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: effect
condition: Sequestered
range: 5
note: Remove when the specified condition is met.
icon: lock-spy
modifiers: {"invisible":"always","speedCap":0}
```

A creature or object you touch is invisible and hidden from divination until a condition you set is met. A creature sleeps in suspended animation.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#sequester_xphb).

---

### Dark Star

```yaml
id: v2_shadow_dark_star
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (EGW)
activation: action
concentration: true
use: save
save: conSave
damage: 8d10
damageType: force
range: 150
area: sphere 40
onSave: half
duration: 10
zoneTrigger: later
icon: black-hole-bolas
```

A sphere of magical darkness and crushing gravity, up to 40 feet in radius, forms within 150 feet. Creatures inside take 8d10 force damage on a failed Constitution save, or half on a success.

Source reference: [D&D 5e (EGW) on 5e.tools](https://5e.tools/spells.html#dark%20star_egw).

---

### Ravenous Void

```yaml
id: v2_shadow_ravenous_void
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (EGW)
activation: action
concentration: true
use: effect
condition: Restrained 10
range: 1000
modifiers: {"speedCap":0,"attackDisadvantage":"*","incomingAdvantage":"*"}
area: sphere 20
duration: 10
turnStartDamage: 5d10
damageType: force
note: Pull pieces within 100 feet toward the sphere manually. Update restraint as creatures enter and leave.
icon: hole
```

A 20-foot sphere of gravity within 1,000 feet pulls everything within 100 feet toward it and deals 5d10 force damage to creatures inside, restraining them.

Source reference: [D&D 5e (EGW) on 5e.tools](https://5e.tools/spells.html#ravenous%20void_egw).

---

### Vision of Elapsing Eons

```yaml
id: v2_shadow_vision_of_elapsing_eons
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Arcana Unleashed)
activation: action
use: save
save: intSave
damage: 10d12
damageType: psychic
range: 120
onSave: none
condition: Paralyzed 10
modifiers: {"speedCap":0,"incomingAdvantage":"*","repeatSave":"end"}
note: Add exhaustion each time the target fails to break free.
icon: empty-hourglass
```

A creature within 120 feet that fails an Intelligence save takes 10d12 psychic damage and is paralyzed, gaining exhaustion each time it fails to break free.

Source reference: [D&D 5e (Arcana Unleashed) on 5e.tools](https://5e.tools/spells.html#vision%20of%20elapsing%20eons_au).

---

### Conjure Shadow Titan

```yaml
id: v2_shadow_conjure_shadow_titan
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: special
author: Kobold Press Tales from the Shadows
concentration: true
use: effect
range: 90
summon: {"op":"create","key":"shadow-titan","name":"Shadow Titan","rounds":600,"max":1,"ac":"17","maxHp":"100","speed":"40","attacks":[{"id":"strike","name":"Strike","range":10,"roll":"1d20 + @spellAttack","amount":"3d10 + 6","damageType":"bludgeoning"}]}
note: Practice stat block. Adjust the summoned token for the form you choose.
icon: shadow-grasp
play: {"summonIcon":"giant"}
```

You summon a shadow titan within 90 feet that fights for you and obeys your commands for up to 1 hour.

Source reference: [Kobold Press Tales from the Shadows on 5e.tools](https://5e.tools/spells.html#conjure%20shadow%20titan_talesfromtheshadows).

---

### Dying of the Light

```yaml
id: v2_shadow_dying_of_the_light
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Tales from the Shadows
activation: action
concentration: true
use: effect
area: sphere 120
duration: 10
areaColor: "#312441"
note: Extinguish light sources and dispel light through sixth level.
icon: eclipse
```

A 120-foot sphere of darkness erupts from you, putting out nonmagical light and dispelling light from spells of 6th level or lower.

Source reference: [Kobold Press Tales from the Shadows on 5e.tools](https://5e.tools/spells.html#dying%20of%20the%20light_talesfromtheshadows).

---

### Void Star

```yaml
id: v2_shadow_void_star
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D Beyond Drops
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 6d12
damageType: necrotic
range: 120
traits: ["ranged","spell"]
note: Hit or miss, deal 3d12 more at the end of the next turn and heal by that amount manually.
icon: star-swirl
```

A ranged spell attack within 120 feet deals 6d12 necrotic damage. Hit or miss, the target takes 3d12 more at the end of its next turn and you regain that much.

Source reference: [D&D Beyond Drops on 5e.tools](https://5e.tools/spells.html#void%20star_dndbeyonddrops).

---

### Creeping Darkness

```yaml
id: v2_shadow_creeping_darkness
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Tales from the Shadows
activation: action
concentration: true
use: effect
condition: Restrained 10
range: 60
modifiers: {"speedCap":0,"attackDisadvantage":"*","incomingAdvantage":"*"}
area: cube 10
duration: 10
note: Mark the other two cubes. Move them up to 20 feet each round and update affected creatures.
icon: spiral-tentacle
```

A mass of grasping shadows fills three 10-foot cubes within 60 feet, moving 20 feet a round and restraining creatures it touches.

Source reference: [Kobold Press Tales from the Shadows on 5e.tools](https://5e.tools/spells.html#creeping%20darkness_talesfromtheshadows).

---

### Umbral Storm

```yaml
id: v2_shadow_umbral_storm
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Tales from the Shadows
activation: action
concentration: true
use: save
save: conSave
damage: 6d8
damageType: necrotic
range: 120
area: sphere 20
onSave: half
duration: 10
condition: Exhausted
zoneTrigger: again
icon: entangled-typhoon
```

A 20-foot-radius storm of entropy within 120 feet deals 6d8 necrotic damage and exhaustion to creatures inside on a failed Constitution save, or half damage on a success.

Source reference: [Kobold Press Tales from the Shadows on 5e.tools](https://5e.tools/spells.html#umbral%20storm_talesfromtheshadows).

---

### Shadow Form

```yaml
id: v2_shadow_shadow_form
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Elminster's Guide to Magic
activation: action
concentration: true
use: effect
condition: Shadow Form 10
range: 5
modifiers: {"advantageStats":["stealth"],"statSet":{"stealthProf":2}}
note: Squeeze through small gaps.
icon: hooded-figure
```

A creature you touch gains advantage and doubled proficiency on Stealth checks and can squeeze through small gaps.

Source reference: [Elminster's Guide to Magic on 5e.tools](https://5e.tools/spells.html#shadow%20form_elminsters%20guide%20to%20magic).

---

### Devouring Darkness

```yaml
id: v2_shadow_devouring_darkness
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kibbles' Compendium of Legends and Legacies
activation: action
use: save
save: conSave
damage: 6d8
damageType: necrotic
area: sphere 20
onSave: half
chooseTargets: 100
transientArea: true
play: {"push":{"feet":20,"pull":true}}
note: Restore a quarter of total damage manually.
icon: sharped-teeth-skull
```

Creatures of your choice within 20 feet take 6d8 necrotic damage and are pulled next to you on a failed Constitution save, or half damage on a success. You heal a quarter of the total.

Source reference: [Kibbles' Compendium of Legends and Legacies on 5e.tools](https://5e.tools/spells.html#devouring%20darkness_kt-cll).

---

### Grace of Shar

```yaml
id: v2_shadow_grace_of_shar
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grimlore's Grimoire
activation: action
use: effect
condition: Blindsight 30 ft
range: 5
modifiers: {"aura":30}
icon: elysium-shade
```

A creature you touch gains blindsight out to 30 feet.

Source reference: [Grimlore's Grimoire on 5e.tools](https://5e.tools/spells.html#grace%20of%20shar_grimloresgrimoire).

---

### Investiture of Shadow

```yaml
id: v2_shadow_investiture_of_shadow
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Dark Arts Player's Companion
activation: action
use: effect
condition: Investiture of Shadow 100
self: true
icon: wing-cloak
play: {"grants":[{"icon":"spiky-eclipse","id":"investiture_shadow","name":"Magical darkness","kind":"effect","area":{"shape":"circle","size":15},"range":60,"duration":10}]}
note: Invisibility returns at turn start. Magical darkness marks an area for the DM to adjudicate.
modifiers: {"invisible":"turn","sightFeet":120}
concentration: true
```

For up to 10 minutes you turn invisible at the start of each turn, see through darkness out to 120 feet, and can create magical darkness.

Source reference: [Dark Arts Player's Companion on 5e.tools](https://5e.tools/spells.html#investiture%20of%20shadow_dapc).

---

### Entropic Embrace

```yaml
id: v2_shadow_entropic_embrace
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: reaction
use: effect
condition: Entropic Embrace 10
self: true
note: Apply concentration successes and the extra 1d4 necrotic once per turn by hand.
icon: ringed-tentacle
```

As a reaction when you roll the same number on both dice of a D20 Test with advantage or disadvantage, Void shadow shrouds you for 1 minute: your space is lightly obscured, you automatically succeed on concentration saves, and once per turn you add 1d4 necrotic damage or 1d4 healing.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#entropic%20embrace_wow).

---

### Collapsing Star

```yaml
id: v2_shadow_collapsing_star
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: save
save: conSave
damage: 4d12
damageType: force
range: 60
area: sphere 20
onSave: half
chooseTargets: 100
transientArea: true
icon: crumbling-ball
```

Void energy blasts a 20-foot-radius sphere within 60 feet. Creatures of your choice there take 4d12 force damage on a failed Constitution save, or half on a success.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#collapsing%20star_wow).

---

### Psychic Horror

```yaml
id: v2_shadow_psychic_horror
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: save
save: wisSave
damage: 2d10
damageType: psychic
range: 30
onSave: half
condition: Frightened 10
modifiers: {"attackDisadvantage":"*","repeatSave":"end"}
note: Also stun on failure until the end of your next turn.
icon: terror
```

Visions of the Void overwhelm a creature within 30 feet. On a failed Wisdom save, it takes 2d10 psychic damage, is frightened for up to 1 minute (repeating the save each turn), and is stunned until the end of your next turn (half damage only on a success).

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#psychic%20horror_wow).

---

### Void Eruption

```yaml
id: v2_shadow_void_eruption
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: bonus action
concentration: true
use: save
save: conSave
damage: 5d6
damageType: necrotic
range: 120
area: sphere 20
onSave: half
transientArea: true
focusRounds: 10
note: Track Void form manually. In dim light or darkness you are invisible. Void Bolt deals 2d6 + your casting modifier within 60 feet.
icon: exploding-planet
```

Shadowy Void energy blasts a 20-foot-radius sphere within 120 feet for 5d6 necrotic damage on a failed Constitution save (half on a success), and you take Void form for up to 1 minute: you're invisible in dim light or darkness and can hurl a Void Bolt (2d6 + your spellcasting modifier necrotic) within 60 feet as a bonus action.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#void%20eruption_wow).
