# Crypt Cultivation Path

Tradition: Divine
Concept: Myrkul’s death as an ending: corpses, bones, the dead who serve, decay, and the weariness of the grave.

### Gravekeeper’s Sense

```yaml
id: crypt_initiate_gravekeepers_sense
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Song Tae-eun
location: Sirius
domain: expansion
domainText: Its range doubles.
shell: true
icon: grave-flowers
```

You sense death the way others smell smoke. You know the location of every corpse and undead creature within 60 feet of you, even through walls. When you touch a corpse, you learn how long ago it died and what killed it: a blade, a fall, sickness, poison, old age, or magic.

---

### Grave Weariness

```yaml
id: crypt_initiate_grave_weariness
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Song Tae-eun
location: Sirius
domain: expansion
domainText: You can target one more creature.
activation: action
use: save
save: conSave
range: 30
onSave: none
condition: Exhausted
note: One Exhaustion level, lost on a short or long rest. Never more than one from this technique. Undead and constructs are immune.
icon: half-dead
```

As an action, you lay the weariness of the grave on a creature you can see within 30 feet. It makes a Constitution saving throw against your essence ability save DC. On a failure, it gains 1 Exhaustion level, which it loses when it finishes a short or long rest. A creature can't have more than one Exhaustion level from this technique at a time. Undead and constructs are immune.

---

### Bone Spear

```yaml
id: crypt_initiate_bone_spear
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Song Tae-eun
location: Sirius
domain: expansion
domainText: It deals 4d10 piercing damage instead.
activation: action
use: save
save: dexSave
damage: 2d10
damageType: piercing
onSave: half
area: line 30
transientArea: true
icon: spine-arrow
```

As an action, a spear of jagged bone tears up out of the ground in a 30-foot line from you in a direction you choose. Each creature in the line makes a Dexterity saving throw against your essence ability save DC, taking 2d10 piercing damage on a failure or half as much on a success.

---

## Adept Tier

### Ossuary Cage

```yaml
id: crypt_adept_ossuary_cage
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Song Tae-eun
location: Sirius
domain: restore
domainText: It doesn't require concentration.
activation: action
concentration: true
use: save
save: dexSave
range: 60
onSave: none
condition: Caged 10
modifiers: {"speedCap":0,"incomingAdvantage":"*","disadvantageStats":["dexSave"],"startDamage":{"dice":"2d10","damageType":"piercing"}}
note: Large or smaller. A creature in or next to the cage can use an action to break it with a Strength (Athletics) check against your essence ability save DC.
icon: ribcage
```

As an action, ribs and long bones burst from the ground around a Large or smaller creature you can see within 60 feet. It makes a Dexterity saving throw against your essence ability save DC. On a failure, it is restrained inside the cage for up to 1 minute, and the bones grind into it for 2d10 piercing damage at the start of each of its turns while it stays caged.

A creature in or next to the cage can take an action to break it, making a Strength (Athletics) check against your essence ability save DC.

---

### Claim the Fallen

```yaml
id: crypt_adept_claim_the_fallen
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Song Tae-eun
location: Sirius
activation: reaction
use: effect
self: true
tempHp: true
damage: 2 * @prof + @castMod
note: When a creature you can see within 60 feet of you dies.
icon: marrow-drain
```

When a creature you can see within 60 feet of you dies, you can use your reaction to draw in the last of its life. You gain temporary hit points equal to twice your proficiency bonus plus your essence ability modifier.

---

### Marrow Armor

```yaml
id: crypt_adept_marrow_armor
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Song Tae-eun
location: Sirius
activation: bonus action
use: effect
self: true
condition: Marrow Armor 10
modifiers: {"resistDamage":["piercing","slashing"]}
note: A creature that hits you with a melee attack takes piercing damage equal to your proficiency bonus.
icon: pelvis-bone
```

As a bonus action, plates of bone push up beneath your skin for 1 minute. While they last, you have resistance to piercing and slashing damage, and a creature that hits you with a melee attack takes piercing damage equal to your proficiency bonus.

---

## Master Tier

### Charnel Tide

```yaml
id: crypt_master_charnel_tide
tier: master
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Song Tae-eun
location: Sirius
activation: action
use: save
save: dexSave
damage: 6d10
damageType: piercing
onSave: half
range: 120
area: sphere 20
transientArea: true
chooseTargets: 100
condition: Restrained 1
endsOn: targetEnd
modifiers: {"speedCap":0,"incomingAdvantage":"*","disadvantageStats":["dexSave"]}
note: The area is difficult terrain for 1 minute.
icon: raise-zombie
```

As an action, the dead claw their way up through the ground in a 20-foot-radius circle centered on a point you can see within 120 feet. Each creature you choose in the area makes a Dexterity saving throw against your essence ability save DC. On a failure, it takes 6d10 piercing damage and is restrained by grasping hands until the end of its next turn. On a success, it takes half as much damage only. The area is difficult terrain for 1 minute.

---

### Marrow Lance

```yaml
id: crypt_master_marrow_lance
tier: master
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Song Tae-eun
location: Sirius
activation: action
use: attack
toHit: 1d20 + @spellAttack
range: 60
damage: 6d10
damageType: piercing
play: {"drain":"heal"}
icon: barbed-spear
```

You draw a hollow lance of bone from your forearm. A red thread runs down its length, tying the point to your pulse.

As an action, make a ranged Essence attack against one creature you can see within 60 feet. On a hit, the lance deals 6d10 piercing damage. As you draw it back, the thread stitches your wounds closed. You regain hit points equal to half the damage dealt, rounded down.

---

### Body of the Barrow

```yaml
id: crypt_master_body_of_the_barrow
tier: master
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Song Tae-eun
location: Sirius
passive: {"resistDamage":["necrotic"]}
icon: mummy-head
```

Your body has learned the patience of the grave. You don't need to eat, drink, or breathe, you have resistance to necrotic damage, and your hit point maximum can't be reduced.

---

## Grandmaster Tier

### Necropolis

```yaml
id: crypt_grandmaster_necropolis
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Song Tae-eun
location: Sirius
domain: bound
activation: bonus action
use: effect
self: true
condition: Necropolis 10
note: Living creatures of your choice anywhere on your Consecrated Ground regain only half the hit points from any healing and make death saving throws with disadvantage.
icon: crypt-entrance
```

As a bonus action on your Consecrated Ground, you bring the long night of the grave for 1 minute. Living creatures of your choice anywhere on your Consecrated Ground regain only half the hit points from any healing, and they make death saving throws with disadvantage.

---

### Ossuary Queen

```yaml
id: crypt_grandmaster_ossuary_queen
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Song Tae-eun
location: Sirius
activation: action
icon: skull-signet
use: effect
self: true
toggleCondition: true
condition: Ossuary Queen 10
modifiers: {"appearance":"skull-signet","sightFeet":120}
note: Once per long rest. Take a 15-foot square. Use again to revert as a bonus action. Only this form’s actions and Crypt abilities remain available.
play:
  form:
    ac: 14 + @prof
    maxHp: 8 * @level
    size: 3
    sizeFeet: 15
    speed: 30
    strength: 24
    values: { str: 24, dex: 12, con: 24 }
    actions:
      - id: queen-hook
        name: Rib Hook
        kind: attack
        range: 20
        roll: 1d20 + @prof + max(@strMod, @castMod)
        amount: 2d8 + max(@strMod, @castMod)
        damageType: piercing
        traits: [weapon, melee]
        condition: { name: Hooked, rounds: 1, endsOn: source, modifiers: { speedCap: 0 } }
        note: Multiattack includes one Rib Hook and one Marrow Scythe. The hook pins the target until your next turn starts.
        icon: meat-hook
      - id: queen-scythe
        name: Marrow Scythe
        kind: attack
        range: 15
        roll: 1d20 + @prof + max(@strMod, @castMod)
        amount: 3d8 + max(@strMod, @castMod)
        damageType: slashing
        traits: [weapon, melee]
        icon: scythe
      - id: queen-bell
        name: Grave Bell
        activation: bonus action
        kind: save
        save: conSave
        dc: "@spellDc"
        amount: 5d8
        damageType: necrotic
        onSave: half
        area: { shape: circle, size: 30 }
        transientArea: true
        chooseTargets: 100
        condition: { name: Grave Bell, rounds: 1, endsOn: source, modifiers: { noHealing: true } }
        note: Once per transformation. A failed save prevents healing until the start of your next turn.
        icon: gong
```

A crown of vertebrae rises from your shoulders. Your ribs open like the gates of a tomb. As an action, you become a Huge skeleton occupying a 15-foot square for 1 minute. You retain your Intelligence, Wisdom, Charisma, personality and memories. Once you take this form, you must finish a long rest before taking it again.

| AC | Hit Points | Speed | Str | Dex | Con |
|---|---|---|---|---|---|
| 14 + your PB | 8 × your level | 30 ft. | 24 | 12 | 24 |

**Senses.** Darkvision 120 ft.

**Multiattack.** As an action, make one Rib Hook attack and one Marrow Scythe attack. Both are melee weapon attacks. Use the higher of your Strength and Essence ability modifiers for attack and damage rolls.

| Attack | Reach | Damage | On a hit |
|---|---|---|---|
| Rib Hook | 20 ft. | 2d8 piercing + modifier | A curved rib pins the creature in place. Its speed is 0 until the start of your next turn. |
| Marrow Scythe | 15 ft. | 3d8 slashing + modifier | You sweep a blade of bone through the target. |

**Grave Bell (once per transformation).** As a bonus action, strike the hollow of your chest. Creatures of your choice within 30 feet make a Constitution save against your Essence save DC. On a failure, a creature takes 5d8 necrotic damage and cannot regain hit points until the start of your next turn. On a success, it takes half damage only.

**Reverting.** You can return to your body as a bonus action. You also revert when the minute ends, the skeleton reaches 0 hit points, you fall unconscious or you die. Your previous hit points return and any excess damage carries over.

**Limits.** While transformed, you can use only the form’s actions and your Crypt abilities, including passives.

---

## Cantrips

### Chill Touch

```yaml
id: ruin_cantrip_chill_touch
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Cleric (Death Domain) / Necromancy
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 1d10
damageType: necrotic
range: 5
condition: Can't regain hit points 1
modifiers: {"noHealing":true}
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d10"}
icon: skeletal-hand
```

A melee spell attack deals 1d10 necrotic damage, and the target can't regain hit points until the end of your next turn.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#chill%20touch_xphb).

---

### Toll the Dead

```yaml
id: ruin_cantrip_toll_the_dead
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Cleric / Necromancy
activation: action
use: save
save: wisSave
damage: 1d8
damageType: necrotic
onSave: none
range: 60
note: 1d12 instead if it is missing any hit points.
play: {"woundedDie":12}
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d8"}
icon: bell-shield
```

A creature within 60 feet takes 1d8 necrotic damage on a failed Wisdom save, or 1d12 if it's missing any hit points.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#toll%20the%20dead_xphb).

---

### Death Recall

```yaml
id: v2_crypt_death_recall
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Fragments of the Forbidden Tome
activation: action
shell: true
icon: shambling-zombie
```

A corpse you can see takes one borrowed turn under your control right after yours, using what it could do in life: a half-speed move and one attack at first, more as you level.

Source reference: [Fragments of the Forbidden Tome on 5e.tools](https://5e.tools/spells.html#death%20recall_fftforbiddentome).

---

## Spells

### Bone Storm

```yaml
id: v2_crypt_bone_storm
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grimlore's Grimoire
activation: action
use: save
save: dexSave
damage: 5d4
damageType: piercing
onSave: none
area: cone 15
transientArea: true
icon: broken-bone
```

Shards of bone in a 15-foot cone deal 5d4 piercing damage on a failed Dexterity save.

Source reference: [Grimlore's Grimoire on 5e.tools](https://5e.tools/spells.html#bone%20storm_grimloresgrimoire).

---

### Cursed with Undeath

```yaml
id: v2_crypt_cursed_with_undeath
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grimlore's Grimoire
activation: bonus action
use: effect
range: 5
condition: Cursed with Undeath 10
note: Humanoids only. If it dies before the curse ends, it rises as a zombie under your command.
icon: pentagram-rose
```

A humanoid you touch is cursed for 1 minute; if it dies before then, it rises as a zombie under your command.

Source reference: [Grimlore's Grimoire on 5e.tools](https://5e.tools/spells.html#cursed%20with%20undeath_grimloresgrimoire).

---

### Necromantic Burst

```yaml
id: v2_crypt_necromantic_burst
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Dark Arts Player's Companion
activation: action
use: save
save: dexSave
damage: 3d8
damageType: necrotic
onSave: none
range: 60
area: sphere 5
transientArea: true
note: Centre it on a corpse, which crumbles to dust.
icon: skull-crack
```

A corpse crumbles to black dust and bursts, dealing 3d8 necrotic damage to creatures within 5 feet of it on a failed Dexterity save.

Source reference: [Dark Arts Player's Companion on 5e.tools](https://5e.tools/spells.html#necromantic%20burst_dapc).

---

### Animate Ghoul

```yaml
id: v2_crypt_animate_ghoul
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Deep Magic
activation: action
shell: true
icon: chewed-skull
```

A Small or Medium humanoid corpse rises as a ghoul under your control.

Source reference: [Kobold Press Deep Magic on 5e.tools](https://5e.tools/spells.html#animate%20ghoul_kpdm).

---

### Animate Dead

```yaml
id: v2_crypt_animate_dead
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: extended
shell: true
icon: raise-skeleton
```

A pile of bones or a Small or Medium corpse becomes your skeleton or zombie for 24 hours.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#animate%20dead_xphb).

---

### Speak with Dead

```yaml
id: wood_3rd_level_speak_with_dead
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: effect
condition: Speak with Dead 100
range: 10
icon: skull-staff
```

A corpse within 10 feet answers up to five questions with what it knew in life.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#speak%20with%20dead_xphb).

---

### Summon Undead

```yaml
id: v2_crypt_summon_undead
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
shell: true
icon: horned-skull
```

A ghostly, putrid, or skeletal spirit fights for you for up to 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#summon%20undead_xphb).

---

### Blight

```yaml
id: pestilence_4th_blight
tier: 4th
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

### Wall of Bones

```yaml
id: v2_crypt_wall_of_bones
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Dark Arts Player's Companion
activation: action
concentration: true
use: effect
range: 60
area: cube 5
duration: 100
includeSelf: true
layouts: [{"label":"Bone panels","kind":"wall","size":30,"step":10,"width":1,"height":10}]
note: A creature that starts its turn next to the wall makes a Dexterity save. On a failure it takes 1d8 bludgeoning damage and is restrained.
icon: dinosaur-bones
```

A wall of writhing bones made of three 10-foot panels deals 1d8 bludgeoning damage and restrains creatures that start their turn next to it on a failed Dexterity save.

Source reference: [Dark Arts Player's Companion on 5e.tools](https://5e.tools/spells.html#wall%20of%20bones_dapc).

---

### Graveburst

```yaml
id: v2_crypt_graveburst
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Fragments of the Forbidden Tome
activation: action
use: save
save: dexSave
damage: 6d8
damageType: necrotic
onSave: half
range: 60
area: sphere 15
transientArea: true
chooseTargets: 100
note: Up to three corpses explode. Each creature also takes 2d8 piercing damage, half on a success.
icon: skull-crossed-bones
```

Up to three corpses explode in 15-foot spheres, dealing 6d8 necrotic and 2d8 piercing damage to creatures you choose on a failed Dexterity save, or half on a success.

Source reference: [Fragments of the Forbidden Tome on 5e.tools](https://5e.tools/spells.html#graveburst_fftforbiddentome).

---

### Danse Macabre

```yaml
id: v2_crypt_danse_macabre
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
shell: true
icon: daemon-skull
```

Up to five Small or Medium corpses within 60 feet rise as your zombies or skeletons for up to 1 hour.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#danse%20macabre_xge).

---

### Negative Energy Flood

```yaml
id: v2_crypt_negative_energy_flood
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Arcana Unleashed)
activation: action
use: save
save: conSave
damage: 3d10 + 25
damageType: necrotic
onSave: half
range: 60
note: A Humanoid it kills rises as your zombie. An undead target gains temporary hit points instead.
icon: leaky-skull
```

A creature within 60 feet takes 3d10 + 25 necrotic damage on a failed Constitution save, or half on a success. A Humanoid it kills rises as your zombie; an undead target gets temporary hit points instead.

Source reference: [D&D 5e (Arcana Unleashed) on 5e.tools](https://5e.tools/spells.html#negative%20energy%20flood_au).

---

### Grave Ground

```yaml
id: v2_crypt_grave_ground
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Arcana Unleashed)
activation: action
concentration: true
use: save
save: strSave
damage: 6d6
damageType: necrotic
onSave: none
range: 60
area: cube 10
duration: 10
zoneTrigger: again
note: Up to four 10-foot squares, difficult terrain for your enemies. On a failure the enemy also subtracts 1d6 from its damage rolls.
icon: pirate-grave
```

Skeletal hands fill up to four 10-foot squares, which are difficult terrain for enemies; an enemy there takes 6d6 necrotic damage and subtracts 1d6 from its damage rolls on a failed Strength save.

Source reference: [D&D 5e (Arcana Unleashed) on 5e.tools](https://5e.tools/spells.html#grave%20ground_au).

---

### Waves of Exhaustion

```yaml
id: v2_crypt_waves_of_exhaustion
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Arcana Unleashed)
activation: bonus action
concentration: true
use: save
save: conSave
onSave: none
area: cone 60
transientArea: true
condition: Exhausted
note: Each failure adds one Exhaustion level, up to level 4. The levels fade when the spell ends. Send the cone again as a bonus action.
icon: beams-aura
```

For the duration, you can send a 60-foot cone of gray light that gives 1 Exhaustion level on a failed Constitution save, up to level 4. The levels fade when the spell ends.

Source reference: [D&D 5e (Arcana Unleashed) on 5e.tools](https://5e.tools/spells.html#waves%20of%20exhaustion_au).

---

### Create Undead

```yaml
id: v2_crypt_create_undead
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: extended
shell: true
icon: candle-skull
```

At night, up to three Small or Medium corpses rise as your ghouls for 24 hours; higher levels raise ghasts, wights, or mummies.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#create%20undead_xphb).

---

### Circle of Death

```yaml
id: ruin_6th_circle_of_death
tier: 6th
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
range: 150
onSave: half
area: sphere 60
transientArea: true
upcast: {"dice":"2d8"}
icon: death-star
```

Negative energy fills a 60-foot-radius sphere within 150 feet, dealing 8d8 necrotic damage on a failed Constitution save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#circle%20of%20death_xphb).

---

### Dirge

```yaml
id: v2_crypt_dirge
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Heroes of Faerûn)
activation: action
concentration: true
use: save
save: conSave
damage: 3d10
damageType: necrotic
onSave: half
area: sphere 60
transientArea: true
chooseTargets: 100
condition: Prone
note: Creatures you do not exempt can not regain hit points. On a success the creature takes half and its speed is halved instead of falling prone.
icon: tarot-13-death
```

A 60-foot emanation stops creatures you don't exempt from regaining hit points and deals 3d10 necrotic damage and knocks them prone on a failed Constitution save, or half and halves their speed on a success.

Source reference: [D&D 5e (Heroes of Faerûn) on 5e.tools](https://5e.tools/spells.html#dirge_frhof).

---

### Finger of Death

```yaml
id: ruin_7th_finger_of_death
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Death Domain) / Necromancy
activation: action
use: save
save: conSave
damage: 7d8 + 30
damageType: necrotic
range: 60
onSave: half
note: Raise a killed humanoid as a zombie at the table.
icon: finger-print
```

A creature within 60 feet takes 7d8 + 30 necrotic damage on a failed Constitution save, or half on a success. A Humanoid it kills rises as your zombie.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#finger%20of%20death_xphb).

---

### Withering Palm

```yaml
id: v2_crypt_withering_palm
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Blackstaff's Book of 1000 Spells
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 10d6
damageType: necrotic
range: 5
save: conSave
condition: Exhausted
note: On a hit it gains 2 Exhaustion levels on a failed Constitution save, or 1 on a success.
icon: glowing-hands
```

A melee spell attack deals 10d6 necrotic damage and 2 Exhaustion levels on a failed Constitution save, or 1 on a success.

Source reference: [Blackstaff's Book of 1000 Spells on 5e.tools](https://5e.tools/spells.html#withering%20palm_bb1000s).

---

### Inevitability of the Grave

```yaml
id: v2_crypt_inevitability_of_the_grave
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Blackstaff's Book of 1000 Spells
activation: bonus action
concentration: true
use: save
save: wisSave
onSave: none
range: 60
condition: Inevitable Grave 10
note: Your attacks deal it an extra 1d8 psychic damage. Whenever it misses you it takes 1d8 psychic damage and is frightened of you on a failed Wisdom save.
icon: coffin
```

A cursed creature takes an extra 1d8 psychic damage from your attacks, and whenever it misses you it takes 1d8 psychic damage and is frightened of you on a failed Wisdom save.

Source reference: [Blackstaff's Book of 1000 Spells on 5e.tools](https://5e.tools/spells.html#inevitability%20of%20the%20grave_bb1000s).

---

### Abi-Dalzim's Horrid Wilting

```yaml
id: v2_pestilence_abi_dalzims_horrid_wilting
tier: 8th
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

### Field of Bones

```yaml
id: v2_crypt_field_of_bones
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Heliana's Guide to Monster Hunting
activation: action
concentration: true
use: save
save: strSave
damage: 6d6
damageType: slashing
onSave: none
range: 120
area: sphere 100
duration: 10
zoneTrigger: again
condition: Grappled
note: Difficult terrain. A creature that enters or starts its turn there saves again.
icon: crossed-bones
```

Bony claws and maws erupt in a 100-foot-radius circle of difficult terrain; a creature that enters or starts its turn there takes 6d6 slashing damage and is grappled on a failed Strength save.

Source reference: [Heliana's Guide to Monster Hunting on 5e.tools](https://5e.tools/spells.html#field%20of%20bones_helianasguidetomonsterhunting).

---

### Wail of the Banshee

```yaml
id: v2_ruin_wail_of_the_banshee
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Arcana Unleashed)
activation: action
use: save
save: conSave
damage: 12d10
damageType: psychic
condition: Deafened
onSave: half
area: sphere 60
chooseTargets: 10
includeSelf: true
transientArea: true
play: {"execute":50}
icon: dread-skull
```

Up to ten creatures within 60 feet with 50 hit points or fewer die. Stronger ones take 12d10 psychic damage and are deafened on a failed Constitution save, or half on a success.

Source reference: [D&D 5e (Arcana Unleashed) on 5e.tools](https://5e.tools/spells.html#wail%20of%20the%20banshee_au).

---

### Plague of Undead

```yaml
id: v2_crypt_plague_of_undead
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Blackstaff's Book of 1000 Spells
activation: action
shell: true
icon: skeleton
```

The skeletons and corpses within range rise permanently as your skeletons and zombies, up to 24 Medium creatures, with maximum hit points.

Source reference: [Blackstaff's Book of 1000 Spells on 5e.tools](https://5e.tools/spells.html#plague%20of%20undead_bb1000s).
