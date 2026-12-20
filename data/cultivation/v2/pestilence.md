# Pestilence Cultivation Path

Tradition: Divine
Concept: Disease, poison, curses, affliction, and resistance to corruption.
Facets: Disease, Venom, Curses

### Venomous Touch

```yaml
id: poison_initiate_venomous_touch
tier: initiate
facets: venom
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
activation: action
use: save
save: conSave
range: 5
condition: Poisoned 10
modifiers: {"attackDisadvantage":"*","startDamage":{"dice":"1d6","damageType":"poison"},"repeatSave":"end"}
note: Remove this poison on healing.
icon: wasp-sting
```

As an action, you can imbue your touch with a mild poison. A creature you touch must make a Constitution saving throw against your spell save DC or become poisoned for 1 minute. While poisoned this way, the creature takes 1d6 poison damage at the start of each of its turns until it succeeds a saving throw. The poison ends early if the creature receives any kind of healing.

---

### Venomous Strike

```yaml
id: poison_adept_venomous_strike
tier: adept
facets: venom
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
activation: bonus action
use: effect
save: conSave
damage: 2d6
damageType: poison
condition: Poisoned 10
modifiers: {"attackDisadvantage":"*"}
afterHit: {"trait":"weapon"}
note: Use on the next weapon hit after coating it.
icon: chemical-arrow
```

As a bonus action, you can coat a weapon with a potent poison. The next attack you make with that weapon deals an additional 2d6 poison damage on a hit. The target must also succeed on a Constitution saving throw or be poisoned for 1 minute.

---

### Corrosive Touch

```yaml
id: pestilence_initiate_corrosive_touch
tier: initiate
facets: disease
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Talona / Portfolio (Poison)
location: Leatrux
activation: action
use: attack
toHit: 1d20 + @spellAttack
save: conSave
damage: 2d10
damageType: poison
range: 5
traits: ["melee","spell"]
condition: Poisoned 1
modifiers: {"attackDisadvantage":"*","acBonus":-1}
endsOn: sourceEnd
icon: acid
```

As an action, you wreathe your hand in sickly brown radiance and make a melee spell attack against a creature you can reach. On a hit, the target takes 2d10 poison damage. If the target fails a Constitution saving throw, it is also poisoned until the end of your next turn, and its AC is reduced by 1 as the corrosive magic eats through armor or clothing, leaving raw welts on exposed skin. This AC reduction lasts until the creature finishes a short or long rest or receives magical healing.

---

### Toxic Skin Secretion I

```yaml
id: poison_adept_toxic_skin_secretion_1
tier: initiate
series: toxic_skin_secretion
stages: replace
facets: venom
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Church of Talona
location: Leatrux
oncePerTurn: true
use: save
save: conSave
condition: Poisoned 1
modifiers: {"attackDisadvantage":"*"}
endsOn: targetEnd
note: Trigger once per turn after taking a melee hit.
icon: slime
```

Once per turn, when a creature hits you with a melee attack, that creature must succeed on a Constitution saving throw against your spell save DC or become poisoned until the end of its next turn.

---

### Creeping Pestilence

```yaml
id: pestilence_initiate_creeping_pestilence
tier: initiate
facets: disease
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Talona / Portfolio (Poison)
location: Leatrux
activation: action
concentration: true
use: save
save: conSave
range: 60
condition: Poisoned 10
modifiers: {"attackDisadvantage":"*","repeatSave":"end"}
note: Add 1d6 to incoming poison damage. On a repeat failure, resolve a new infection within 60 feet.
icon: bird-mask
```

As an action, you infect a creature you can see within 60 feet with a virulent disease. The target must succeed on a Constitution saving throw or become poisoned for up to 1 minute. While poisoned in this way, the creature is wracked with weakness and vulnerability—it takes an additional 1d6 poison damage whenever it takes poison damage from any source.

At the end of each of its turns, the target can make another Constitution saving throw. On a success, the effect ends on the target. On a failure, the disease spreads: choose one creature within 60 feet of the target. That creature must succeed on a Constitution saving throw or also become poisoned by this ability (with its own separate duration and spreading capability).

## Adept Tier

---

### Toxic Skin Secretion II

```yaml
id: poison_adept_toxic_skin_secretion_2
tier: adept
series: toxic_skin_secretion
stages: replace
facets: venom
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Church of Talona
location: Leatrux
oncePerTurn: true
use: save
save: conSave
damage: @prof
damageType: poison
onSave: none
condition: Poisoned 10
modifiers: {"attackDisadvantage":"*"}
note: Trigger once per turn after taking a melee hit.
icon: gooey-impact
```

Once per turn, when a creature hits you with a melee attack, that creature must succeed on a Constitution saving throw against your spell save DC or become poisoned for 1 minute. On a failed save, the creature also takes poison damage equal to your proficiency bonus.

---

### Pestilent Cloud

```yaml
id: pestilence_adept_pestilent_cloud
tier: adept
facets: disease
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Talona / Portfolio (Poison)
location: Leatrux
activation: action
concentration: true
use: save
save: conSave
damage: 3d8
damageType: poison
onSave: half
range: 90
area: sphere 20
duration: 10
condition: Poisoned 1
zoneTrigger: later
modifiers: {"attackDisadvantage":"*","speedFactor":0.5}
note: Skip bearers of Talona symbols. Moderate wind disperses the cloud.
icon: maggot
```

As an action, you create a 20-foot-radius sphere of yellowish-green vapors centered on a point you can see within 90 feet. The cloud spreads around corners and is heavily obscured. It lasts for up to 1 minute or until a wind of moderate or greater speed (at least 10 miles per hour) disperses it.

When a creature enters the cloud for the first time on a turn or starts its turn there, it must make a Constitution saving throw. On a failed save, the creature takes 3d8 poison damage, becomes poisoned, and has its speed halved until the start of its next turn. On a successful save, the creature takes half as much damage and suffers no additional effects.

Creatures wearing or bearing a holy symbol of Talona are immune to its effects.

---

### Lingering Touch

```yaml
id: pestilence_adept_lingering_touch
tier: adept
facets: disease
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Talona / Portfolio (Poison)
location: Leatrux
activation: action
use: save
save: conSave
damage: 5d10
damageType: poison
onSave: half
range: 60
condition: Poisoned 10
modifiers: {"speedCap":0,"attackDisadvantage":"*","incomingAdvantage":"*","repeatSave":"end"}
note: Restrained while poisoned. Adjudicate separate early escapes from restraint by hand.
icon: smoking-finger
```

As an action, you point at a creature within 60 feet, and sickly brown energy lashes out to infect it. The target must make a Constitution saving throw. On a failed save, the target takes 5d10 poison damage and becomes both restrained and poisoned for 1 minute as virulent toxins seize its body. On a successful save, the target takes half as much damage and is not restrained or poisoned.

A restrained creature can use its action to make a Constitution saving throw. On a success, the restrained condition ends, but the creature remains poisoned for the duration. At the end of each of its turns while poisoned by this ability, the creature can make another Constitution saving throw, ending the poisoned condition on a success.

## Master Tier

---

### Toxic Skin Secretion III

```yaml
id: poison_adept_toxic_skin_secretion_3
tier: master
series: toxic_skin_secretion
stages: replace
facets: venom
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Church of Talona
location: Leatrux
oncePerTurn: true
use: save
save: conSave
damage: 2 * @prof
damageType: poison
onSave: none
condition: Poisoned 600
modifiers: {"attackDisadvantage":"*","speedFactor":0.5}
note: Trigger once per turn after taking a melee hit.
icon: poison
```

Once per turn, when a creature hits you with a melee attack, that creature must succeed on a Constitution saving throw against your spell save DC. On a failed save, the creature becomes poisoned for 1 hour, takes poison damage equal to twice your proficiency bonus, and has its movement speed halved while poisoned this way.

---

### Poison Spray

```yaml
id: pestilence_cantrip_poison_spray
tier: cantrip
facets: venom
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Cleric / Conjuration
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 1d12
damageType: poison
range: 30
traits: ["ranged","spell"]
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d12"}
icon: goo-spurt
```

A ranged spell attack within 30 feet deals 1d12 poison damage.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#poison%20spray_xphb).

---

### Infestation

```yaml
id: pestilence_cantrip_infestation
tier: cantrip
facets: disease
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Cleric / Conjuration
activation: action
use: save
save: conSave
damage: 1d6
damageType: poison
onSave: none
range: 30
note: On a failure it moves 5 feet in a random direction.
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d6"}
icon: fly
```

A creature within 30 feet takes 1d6 poison damage and moves 5 feet in a random direction on a failed Constitution save.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#infestation_xge).

## Spells

---

### Ray of Sickness

```yaml
id: pestilence_1st_ray_of_sickness
tier: 1st
facets: disease
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Death Domain) / Necromancy
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 2d8
damageType: poison
range: 60
traits: ["ranged","spell"]
condition: Poisoned 1
modifiers: {"attackDisadvantage":"*"}
endsOn: sourceEnd
upcast: {"dice":"1d8"}
icon: skull-with-syringe
```

A ranged spell attack within 60 feet deals 2d8 poison damage and poisons the target until the end of your next turn.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#ray%20of%20sickness_xphb).

---

### Detect Poison and Disease

```yaml
id: pestilence_1st_detect_poison_and_disease
tier: 1st
facets: disease, venom
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Divination
activation: action
concentration: true
ritual: true
use: effect
condition: Detect Poison and Disease 100
modifiers: {"aura":30}
self: true
icon: spyglass
```

For up to 10 minutes you sense poisons, venomous creatures and diseases within 30 feet, and what kind each is.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#detect%20poison%20and%20disease_xphb).

---

### Blight

```yaml
id: pestilence_4th_blight
tier: 4th
facets: disease
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Death Domain) / Necromancy
activation: action
use: save
save: conSave
damage: 8d8
damageType: necrotic
range: 30
onSave: half
upcast: {"dice":"1d8"}
note: Fail plant saves by hand.
icon: dead-wood
```

A creature within 30 feet takes 8d8 necrotic damage on a failed Constitution save, or half on a success. Plants fail automatically.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#blight_xphb).

---

### Contagion

```yaml
id: pestilence_5th_contagion
tier: 5th
facets: disease
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Necromancy
activation: action
use: save
save: conSave
damage: 11d8
damageType: necrotic
range: 5
onSave: none
condition: Poisoned
options: [{"name":"Strength","modifiers":{"attackDisadvantage":"*","disadvantageStats":["strSave"]}},{"name":"Dexterity","modifiers":{"attackDisadvantage":"*","disadvantageStats":["dexSave"]}},{"name":"Constitution","modifiers":{"attackDisadvantage":"*","disadvantageStats":["conSave"]}},{"name":"Intelligence","modifiers":{"attackDisadvantage":"*","disadvantageStats":["intSave"]}},{"name":"Wisdom","modifiers":{"attackDisadvantage":"*","disadvantageStats":["wisSave"]}},{"name":"Charisma","modifiers":{"attackDisadvantage":"*","disadvantageStats":["chaSave"]}}]
note: Track the seven-day limit by hand.
icon: virus
```

Your touch deals 11d8 necrotic damage and poisons the target on a failed Constitution save, with disadvantage on saves of an ability you choose for 7 days.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#contagion_xphb).

---

### Insect Plague

```yaml
id: pestilence_5th_insect_plague
tier: 5th
facets: disease
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Conjuration
activation: action
concentration: true
use: save
save: conSave
damage: 4d10
damageType: piercing
range: 300
area: sphere 20
onSave: half
duration: 100
zoneTrigger: again
upcast: {"dice":"1d10"}
icon: flying-beetle
```

Locusts fill a 20-foot-radius sphere within 300 feet for up to 10 minutes, dealing 4d10 piercing damage on a failed Constitution save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#insect%20plague_xphb).

---

### Cloudkill

```yaml
id: pestilence_5th_cloudkill
tier: 5th
facets: venom
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Conjuration / Toxic Cloud
activation: action
concentration: true
use: save
save: conSave
damage: 5d8
damageType: poison
range: 120
area: sphere 20
onSave: half
duration: 100
zoneTrigger: again
upcast: {"dice":"1d8"}
note: Move the cloud away from the caster each turn.
icon: goo-skull
```

A 20-foot-radius cloud of poison within 120 feet drifts away from you and deals 5d8 poison damage on a failed Constitution save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#cloudkill_xphb).

---

### Purify Food and Drink

```yaml
id: pestilence_1st_purify_food_and_drink
tier: 1st
facets: disease, venom
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Transmutation
activation: action
ritual: true
use: effect
range: 10
area: sphere 5
duration: 1
note: Remove poison and rot from food and drink within the marked area.
icon: pouring-pot
```

You remove poison and rot from food and drink in a 5-foot-radius sphere within 10 feet.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#purify%20food%20and%20drink_xphb).

---

### Protection from Poison

```yaml
id: pestilence_2nd_protection_from_poison
tier: 2nd
facets: venom
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Abjuration
activation: action
use: effect
condition: Protection from Poison 600
range: 5
modifiers: {"resistDamage":["poison"],"saveAdvantage":["poison"]}
play: {"clear":["Poisoned"]}
icon: snake-egg
```

You end the poisoned condition on a creature you touch, and for 1 hour it has resistance to poison and advantage on saves against poison.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#protection%20from%20poison_xphb).

---

### Blessed Immunity

```yaml
id: pestilence_master_blessed_immunity
tier: master
facets: disease, venom
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Talona / Portfolio (Poison)
location: Leatrux
activation: action
use: effect
range: 5
condition: Blessed Immunity 4800
modifiers: {"immuneDamage":["poison"],"blockConditions":["Poisoned","Diseased"]}
note: Suppress existing poisons and diseases manually until the blessing ends.
icon: spiked-halo
```

As an action, you touch a willing creature, granting it Talona's protection. For 8 hours, the target gains the following benefits:

- Immunity to poison damage and the poisoned condition
- Immunity to disease, including magical diseases like lycanthropy and mummy rot
- Any existing poisons or diseases affecting the target are suppressed for the duration
- Parasitic infestations (such as rot grubs) are immediately expelled from the target's body, dealing no harm
- Any molds, spores, or fungi on or within the target's body are destroyed

Additionally, if the target would contract a disease during that time, they automatically succeed on any saving throw to resist it.

## Cantrips

---

### Hallucinogenic Trance

```yaml
id: poison_adept_hallucinogenic_trance
tier: adept
facets: venom
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
activation: bonus action
use: save
save: wisSave
range: 30
condition: Hallucinating
note: Only a poisoned creature; it lasts while it is poisoned.
modifiers: {"disadvantageStats":["int","intMod","intSave","wis","wisMod","wisSave","cha","chaMod","chaSave"],"repeatSave":"end"}
icon: six-eyes
```

As a bonus action, you can target one poisoned creature within 30 feet. The target must succeed on a Wisdom saving throw or be subjected to vivid hallucinations for the duration of its poisoned condition. While affected by these hallucinations, the creature has disadvantage on Intelligence, Wisdom, and Charisma saving throws and ability checks. The creature can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success.

---

### Vestibular Trance

```yaml
id: poison_adept_vestibular_trance
tier: adept
facets: venom
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Shadow Sect
location: Sirius
activation: bonus action
use: save
save: conSave
range: 30
condition: Vertigo
note: Only a poisoned creature; it lasts while it is poisoned.
modifiers: {"disadvantageStats":["str","strMod","strSave","dex","dexMod","dexSave","con","conMod","conSave"],"repeatSave":"end"}
icon: divided-spiral
```

As a bonus action, you can target one poisoned creature within 30 feet. The target must succeed on a Constitution saving throw or be overwhelmed by distorted bodily sensations (nausea, vertigo, and loss of coordination) for the duration of its poisoned condition. While affected, the creature has disadvantage on Strength, Dexterity, and Constitution saving throws and ability checks. The creature can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success.

---

### Bestow Curse

```yaml
id: torment_3rd_bestow_curse
tier: 3rd
facets: curses
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Necromancy
activation: action
concentration: true
use: save
save: wisSave
range: 5
condition: Cursed 10
options: [{"name":"Strength","modifiers":{"disadvantageStats":["str","strMod","strSave"]}},{"name":"Dexterity","modifiers":{"disadvantageStats":["dex","dexMod","dexSave"]}},{"name":"Constitution","modifiers":{"disadvantageStats":["con","conMod","conSave"]}},{"name":"Intelligence","modifiers":{"disadvantageStats":["int","intMod","intSave"]}},{"name":"Wisdom","modifiers":{"disadvantageStats":["wis","wisMod","wisSave"]}},{"name":"Charisma","modifiers":{"disadvantageStats":["cha","chaMod","chaSave"]}},{"name":"Wasted turns","condition":"Wasted turns"},{"name":"Disadvantage against caster","condition":"Disadvantage against caster"},{"name":"Extra necrotic damage","condition":"Extra necrotic damage"}]
note: Resolve non-ability curse effects manually.
icon: voodoo-doll
```

A creature you touch is cursed for up to 1 minute on a failed Wisdom save: disadvantage with one ability, disadvantage against you, wasted turns, or extra necrotic damage from you.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#bestow%20curse_xphb).

---

### Bane

```yaml
id: torment_1st_bane
tier: 1st
facets: curses
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Enchantment
activation: action
concentration: true
use: save
save: chaSave
area: sphere 30
condition: Bane 10
chooseTargets: 3
transientArea: true
modifiers: {"nextSavePenalty":"1d4"}
note: Subtract 1d4 from attack rolls and further saves manually.
icon: broken-ribbon
```

Up to three creatures within 30 feet that fail a Charisma save subtract 1d4 from attack rolls and saving throws for up to 1 minute.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#bane_xphb).

---

### Remove Curse

```yaml
id: v2_providence_remove_curse
tier: 3rd
facets: curses
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
use: effect
condition: Curse lifted 1
range: 5
play: {"clear":["Cursed","Geas","Obsessed"]}
note: Remove any remaining curses by hand.
icon: bolt-cutter
```

All curses on a creature or object you touch end. A cursed item's owner can unattune from it.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#remove%20curse_phb).

---

### Venomous Precision

```yaml
id: poison_adept_venomous_precision
tier: adept
facets: venom
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Espora Tribe
location: Phudara / Isle of Whispers
passive: {"advantageAgainst":"Poisoned"}
icon: target-arrows
```

When attacking a creature that is poisoned, you have advantage on attack rolls against that creature.

---

## Spells restored from V1

---

### Stinking Cloud

```yaml
id: wind_3rd_level_stinking_cloud
tier: 3rd
facets: venom
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: save
save: conSave
range: 90
area: sphere 20
duration: 10
zoneTrigger: later
condition: Lost action 1
icon: mushroom-cloud
```

A 20-foot-radius cloud of nauseating gas within 90 feet heavily obscures the area. Creatures in it that fail a Constitution save lose their action.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#stinking%20cloud_xphb).

---

### Syluné's Viper

```yaml
id: poison_3rd_level_sylunes_viper
tier: 3rd
facets: venom
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Heroes of Faerûn)
activation: bonus action
use: effect
condition: Spectral Viper 600
self: true
tempHp: true
damage: 15
tempHpRounds: 600
note: Resolve climbing and launching the bite within 50 feet at the table.
icon: cobra
```

A spectral snake coils around you for 1 hour: 15 temporary hit points, a climb speed, and a venomous bite you can launch at creatures within 50 feet.

Source reference: [D&D 5e (Heroes of Faerûn) on 5e.tools](https://5e.tools/spells.html#sylun%C3%A9's%20viper_frhof).

---

### Elemental Bane

```yaml
id: acid_4th_level_elemental_bane
tier: 4th
facets: curses
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
use: save
save: conSave
range: 90
condition: Elemental Bane 10
options: [{"name":"Acid bane","condition":"Acid bane"},{"name":"Cold bane","condition":"Cold bane"},{"name":"Fire bane","condition":"Fire bane"},{"name":"Lightning bane","condition":"Lightning bane"},{"name":"Thunder bane","condition":"Thunder bane"}]
note: Ignore the chosen resistance and apply 2d6 extra damage once per turn.
icon: broken-shield
```

A creature within 90 feet that fails a Constitution save loses resistance to a damage type you choose and takes an extra 2d6 of it once per turn.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#elemental%20bane_xge).

---

### Giant Insect

```yaml
id: wood_4th_level_giant_insect
tier: 4th
facets: venom
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
range: 60
summon: {"op":"create","key":"giant-insect","name":"Giant Insect","rounds":100,"max":1,"ac":"14","maxHp":"30","speed":"40","attacks":[{"id":"strike","name":"Strike","range":5,"roll":"1d20 + @spellAttack","amount":"2d6 + 3","damageType":"piercing"}]}
note: Practice stat block. Adjust the summoned token for the form you choose.
icon: centipede
play: {"summonIcon":"centipede"}
```

You summon a giant centipede, spider or wasp within 60 feet that fights for you for up to 10 minutes.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#giant%20insect_xphb).

---

### Investiture of Venom

```yaml
id: poison_6th_level_investiture_of_venom
tier: 5th
facets: venom
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
concentration: true
use: effect
condition: Investiture of Venom 100
modifiers: {"immuneDamage":["poison"],"blockConditions":["Poisoned"]}
self: true
icon: snake-jar
play: {"grants":[{"icon":"biohazard","id":"investiture_venom","name":"Venom (bonus action)","kind":"save","save":"conSave","dc":"@spellDc","onSave":"none","range":30,"condition":{"name":"Poisoned","rounds":1}}]}
note: Use Venom within 30 feet. Confirm poison resistance and duration with the DM.
```

For up to 10 minutes you're immune to poison, see who resists it, and poison a creature within 30 feet as a bonus action.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#investiture%20of%20venom_grimhollowpg24).

---

### Contagious Touch

```yaml
id: v2_pestilence_contagious_touch
tier: 6th
facets: disease
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Blackstaff's Book of 1000 Spells
activation: action
use: save
save: conSave
damage: 11d8
damageType: necrotic
area: sphere 5
onSave: none
condition: Poisoned
options: [{"name":"Strength","modifiers":{"attackDisadvantage":"*","disadvantageStats":["strSave"]}},{"name":"Dexterity","modifiers":{"attackDisadvantage":"*","disadvantageStats":["dexSave"]}},{"name":"Constitution","modifiers":{"attackDisadvantage":"*","disadvantageStats":["conSave"]}},{"name":"Intelligence","modifiers":{"attackDisadvantage":"*","disadvantageStats":["intSave"]}},{"name":"Wisdom","modifiers":{"attackDisadvantage":"*","disadvantageStats":["wisSave"]}},{"name":"Charisma","modifiers":{"attackDisadvantage":"*","disadvantageStats":["chaSave"]}}]
chooseTargets: 10
transientArea: true
note: Make one melee spell attack first. Choose up to your casting modifier in targets on a hit. Track the seven-day limit.
icon: spotted-wound
```

Like Contagion, but one melee spell attack infects a number of creatures within reach equal to your spellcasting modifier.

Source reference: [Blackstaff's Book of 1000 Spells on 5e.tools](https://5e.tools/spells.html#contagious%20touch_bb1000s).

---

### Symbol

```yaml
id: v2_pestilence_symbol
tier: 7th
facets: curses
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB 2024)
icon: rune-stone
use: save
save: conSave
damage: 10d10
damageType: necrotic
onSave: half
range: 5
area: sphere 60
duration: 10000
zoneTrigger: later
condition: Symbol 1
options: [{"name":"Death","amount":"10d10","condition":"Death glyph 1"},{"name":"Fear","amount":"0","save":"wisSave","condition":"Frightened"},{"name":"Sleep","amount":"0","save":"wisSave","condition":"Unconscious"},{"name":"Insanity","amount":"0","save":"intSave","condition":"Insanity"}]
note: Place the trigger area. Trigger it manually and adjudicate secondary effects.
```

You inscribe a 10-foot glyph that triggers a harmful effect you choose, such as death, fear, sleep or insanity, on creatures nearby.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#symbol_xphb).

---

### Abi-Dalzim's Horrid Wilting

```yaml
id: v2_pestilence_abi_dalzims_horrid_wilting
tier: 8th
facets: disease
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
use: save
save: conSave
damage: 12d8
damageType: necrotic
range: 150
area: cube 30
onSave: half
transientArea: true
icon: desert-skull
```

Moisture is drawn from creatures in a 30-foot cube within 150 feet for 12d8 necrotic damage on a failed Constitution save, or half on a success.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#abi-dalzim's%20horrid%20wilting_xge).

---

### Fleshcrawl

```yaml
id: v2_pestilence_fleshcrawl
tier: 7th
facets: disease
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
concentration: true
use: save
save: conSave
damage: 8d10
damageType: necrotic
range: 100
onSave: half
note: Create the flayed skin separately.
icon: skull-mask
```

A creature within 100 feet takes 8d10 necrotic damage on a failed Constitution save, or half on a success, and its flayed skin rises to fight it.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#fleshcrawl_grimhollowpg24).

---

### Flense

```yaml
id: v2_pestilence_flense
tier: 8th
facets: disease
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
concentration: true
use: attack
toHit: 1d20 + @spellAttack
damage: 8d6
damageType: necrotic
range: 60
traits: ["ranged","spell"]
sustain: true
focusRounds: 10
icon: bloody-sword
```

A ranged spell attack within 60 feet strips flesh for 8d6 necrotic damage, and you can repeat it each turn while you concentrate.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#flense_grimhollowpg24).

---

### Creeping Death

```yaml
id: v2_pestilence_creeping_death
tier: 8th
facets: curses
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
concentration: true
use: effect
condition: Creeping Death
range: 60
note: Roll and spend eight Hit Point Dice separately. Track the death threshold manually.
icon: death-juice
```

You spend eight Hit Point Dice to set a threshold. A creature within 60 feet dies the moment its hit points fall to or below it.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#creeping%20death_grimhollowpg24).

---

### Lifesink

```yaml
id: v2_pestilence_lifesink
tier: 8th
facets: disease
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
concentration: true
use: effect
area: sphere 15
duration: 10
followsUser: true
turnStartDamage: 4d6
damageType: necrotic
note: Resolve entry damage and caster healing manually.
icon: heart-battery
```

A 15-foot aura deals 4d6 necrotic damage to creatures that enter or start their turn in it, and heals you each turn.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#lifesink_grimhollowpg24).

---

### Afflict Line

```yaml
id: v2_pestilence_afflict_line
tier: 9th
facets: curses
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: ritual
author: Deep Magic (01-20)
ritual: true
use: save
save: wisSave
range: 5280
condition: Cursed
options: [{"name":"Wisdom","modifiers":{"disadvantageStats":["wis","wisMod","wisSave"]}},{"name":"Intelligence","modifiers":{"disadvantageStats":["int","intMod","intSave"]}},{"name":"Charisma","modifiers":{"disadvantageStats":["cha","chaMod","chaSave"]}}]
note: Choose your spellcasting ability. Extend the curse to the firstborn by hand.
icon: family-tree
```

As a ritual, you curse a creature within 1 mile and its firstborn on a failed Wisdom save, with disadvantage on checks and saves of your spellcasting ability until the curse is dispelled.

Source reference: [Deep Magic (01-20) on 5e.tools](https://5e.tools/spells.html#afflict%20line_kpdm).

---

### Curse of Agony

```yaml
id: v2_pestilence_curse_of_agony
tier: 2nd
facets: curses
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: effect
condition: Cursed 10
range: 30
modifiers: {"repeatSave":"end"}
save: conSave
damage: 1d4
damageType: psychic
note: On each failed repeat save, apply the next damage die manually up to 1d12.
icon: open-wound
```

You curse a creature within 30 feet with escalating agony for up to 1 minute. It takes 1d4 psychic damage and repeats a Constitution save at the end of each turn, taking damage each time as the die steps up (1d4 to 1d12) on failures until a success ends the curse.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#curse%20of%20agony_wow).

---

### Death and Decay

```yaml
id: v2_pestilence_death_and_decay
tier: 2nd
facets: disease, curses
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: save
save: wisSave
damage: 2d6
damageType: necrotic
range: 60
area: sphere 20
onSave: half
condition: Cursed 1
modifiers: {"mark":{"damage":"1d6"}}
endsOn: sourceEnd
transientArea: true
icon: graveyard
```

Corruption ripples through a 20-foot-radius sphere within 60 feet. Creatures that fail a Wisdom save take 2d6 necrotic damage and are cursed until the end of your next turn so your attacks against them deal an extra 1d6 necrotic damage (half damage only on a success).

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#death%20and%20decay_wow).

---

### Serpent Sting

```yaml
id: v2_pestilence_serpent_sting
tier: 3rd
facets: venom
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: bonus action
use: effect
condition: Poisoned 10
modifiers: {"attackDisadvantage":"*","repeatSave":"end","endDamage":{"dice":"2d6","damageType":"poison"}}
afterHit: {"trait":"weapon"}
damage: 4d6
damageType: poison
save: conSave
icon: snake-bite
```

Immediately after hitting with a weapon, the target takes an extra 4d6 poison damage and is poisoned for up to 1 minute, taking 2d6 poison damage at the end of each of its turns on a failed Constitution save until a success ends the spell.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#serpent%20sting_wow).
