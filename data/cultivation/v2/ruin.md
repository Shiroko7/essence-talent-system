# Ruin Cultivation Path

Tradition: Divine
Concept: Murder, pain, deception, thievery, and the deliberate undoing of a foe.
Facets: Murder, Pain, Strife

### Decay

```yaml
id: ruin_adept_decay
tier: adept
facets: murder
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bhaal / Portfolio (Murder)
location: Leatrux
activation: action
use: attack
toHit: 1d20 + @spellAttack
range: 5
condition: Decaying
note: For a worn item, attack the wearer. Resolve object aging and the magic item save at the table.
icon: carrion
```

As an action, you touch nonliving material up to 1 cubic foot per character level and accelerate its aging process. For every hour that passes, the affected material ages 1 day. Additionally, any stress or strain on the material is magnified twentyfold.

After sufficient time, most objects break, rust, corrode, decay into powder, or otherwise become useless. A _dispel magic_ spell halts the accelerated decay but cannot reverse aging that has already occurred.

Normal items receive no saving throw. Magic items must make a Constitution saving throw against your spell DC with disadvantage or be affected. Artifacts and legendary items are immune to this effect.

To affect an item being worn or carried by an unwilling creature, you must make a melee spell attack against the creature.

---

### Blood Scent

```yaml
id: ruin_initiate_blood_scent
tier: initiate
facets: murder
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Cult of the Lord of Murder
location: Leatrux
domain: expansion
domainText: Its extra damage die is a d6.
domainBonus: {"passive":{"bloodiedBonus":{"trait":"weapon","damage":"1d6"}}}
passive: {"bloodiedBonus":{"trait":"weapon","damage":"1d4"}}
icon: bleeding-wound
use: roll
toHit: 1d20 + @perception
options: [{"name":"Perception","roll":"1d20 + @perception","advantage":true},{"name":"Survival","roll":"1d20 + @survival","advantage":true}]
```

You instinctively track the scent of open wounds. You have advantage on Wisdom (Perception) and Wisdom (Survival) checks to detect or track any creature that is below its hit point maximum. In addition, your weapon attacks deal an extra 1d4 damage against targets below half their maximum hit points.

---

### Bhaal's Tribute

```yaml
id: ruin_initiate_bhaal_s_tribute
tier: initiate
facets: murder
isActive: true
isPassive: false
isSpell: false
isCantrip: false
activation: ritual
author: Bhaal / Portfolio (Murder)
location: Leatrux
ritual: true
use: save
save: wisSave
range: 5
condition: Hazy memory
onSave: none
area: sphere 30
transientArea: true
icon: bloody-stash
```

Over 10 minutes, you perform a dark ritual on a corpse that died within the last 24 hours to erase all evidence of a murder. The ritual affects a 30-foot radius centered on the corpse.

All of the following evidence within the area is completely destroyed:
- Blood stains, tracks, and other physical traces of violence
- Scent trails that could be followed by creatures or magic
- Divination magic targeting events that occurred in the area becomes unable to detect anything related to the murder
- The corpse itself dissolves into ash that scatters on an unfelt wind

Any creature that witnessed the events and is within the area when the ritual ends must make a Wisdom saving throw. On a failed save, their memories of the murder become hazy and unclear, as if viewed through fog (they remember something happened but cannot recall specific details).

## Adept Tier

---

### Mark for Death

```yaml
id: ruin_adept_mark_for_death
tier: adept
facets: murder
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bhaal / Portfolio (Murder)
location: Leatrux
activation: bonus action
concentration: true
domain: restore
domainText: It doesn't require concentration.
domainBonus: {"noFocus":true}
use: save
save: wisSave
range: 60
condition: Marked for Death 10
modifiers: {"noHealing":true,"noTempHp":true,"mark":{"advantage":true,"damage":"1d8","sourceOnly":true}}
icon: targeted
```

As a bonus action, you mark one creature you can see within 60 feet for assassination. The target must make a Wisdom saving throw. On a success, nothing happens. On a failure, the target is doomed to die and gains the following effects for up to 1 minute (concentration):

- You have advantage on attack rolls against the marked creature
- When you hit the marked creature with an attack, it takes an additional 1d8 necrotic damage
- The marked creature cannot benefit from temporary hit points or healing of any kind
- The marked creature has disadvantage on death saving throws

The marked creature feels an overwhelming sense of impending doom.

## Master Tier

---

### Mass Inflict Wounds

```yaml
id: ruin_master_mass_inflict_wounds
tier: master
facets: murder
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bhaal / Portfolio (Murder)
location: Leatrux
activation: action
use: save
save: conSave
damage: 5d10
damageType: necrotic
onSave: half
range: 60
area: sphere 30
transientArea: true
icon: death-zone
```

As an action, you release a wave of necrotic energy from a point you can see within 60 feet. Choose up to six creatures within 30 feet of that point. Each must make a Constitution saving throw against your essence ability save DC, taking 5d10 necrotic damage on a failed save, or half as much on a successful one.

---

### Seven Black Spears

```yaml
id: ruin_grandmaster_seven_black_spears
tier: master
facets: murder
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Damian
location: Sirius
activation: on hit
oncePerTurn: true
icon: spears
use: save
save: dexSave
damage: 7d6
damageType: force
onSave: none
note: Once on your turn, after your weapon deals damage. Select the creature you hit only if it has at least 1 HP and at most half its maximum. One save for all seven spears.
```

Once on your turn, immediately after you deal damage to a creature with a weapon attack, you can call seven black spears into the wound. The creature must have at least 1 hit point and no more than half its hit point maximum after the hit.

The spears converge from seven directions, leaving a single opening. The creature makes one Dexterity saving throw against your Essence save DC. It takes 7d6 force damage on a failure or no damage on a success. A critical hit with the weapon does not double the spear dice.

---

## Grandmaster Tier

---

### Mark of Doom

```yaml
id: ruin_grandmaster_mark_of_doom
tier: grandmaster
facets: murder
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Bhaal / Portfolio (Murder)
location: Leatrux
activation: bonus action
domain: bound
use: save
save: wisSave
condition: Marked for Doom 14400
modifiers: {"mark":{"advantage":true,"sourceOnly":true}}
note: Death and locating saves automatically fail.
icon: cursed-star
```

As a bonus action, you mark a single creature on the same plane for death, at any distance, while holding an object that belongs to it or blood from one of its relatives. The target must make a Wisdom saving throw. On a success, nothing happens and the object or blood is consumed.

On a failed save, the target is marked for death and suffers the following effects for 24 hours:

- The target automatically fails all saving throws against divination spells and effects that would locate or track them
- The target automatically fails all death saving throws
- You have advantage on all attack rolls against the target

The marked creature feels a sense of impending doom but doesn't know the source. Only one creature can bear your mark at a time. If you use this again while a creature is already marked, the previous mark ends.

---

### Unmaking Blow

```yaml
id: ruin_grandmaster_unmaking_blow
tier: grandmaster
facets: strife
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: The sects of Gyeongju
location: Sirius
activation: attack
use: attack
toHit: 1d20 + @meleeAttack
damage: 6d10
damageType: force
range: 5
save: chaSave
note: It replaces one of your attacks. On a failed Charisma save, one spell or magical effect of 8th level or lower on the target ends.
icon: cracked-saber
```

When you take the Attack action, you can replace one of your attacks with an Unmaking Blow, a melee attack that tears at what holds the target together. On a hit, it takes 6d10 force damage and makes a Charisma saving throw against your essence ability save DC. On a failure, one spell or magical effect of 8th level or lower on it ends. You choose which, if you know of one; otherwise the DM chooses.

---

### Soul Fold

```yaml
id: ruin_grandmaster_soul_fold
tier: grandmaster
facets: strife
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Jun, the Soul Rider
location: Sirius
activation: reaction
use: effect
self: true
negateHit: true
note: Swap places with the creature. The attack hits it instead, so roll its damage against that creature.
icon: folded-paper
```

When an attack would hit you, you can use your reaction to fold yourself into a creature within 60 feet of you that is charmed by you or willing. You and it swap places, and the attack hits it instead of you.

---

### Slayer Form

```yaml
id: ruin_grandmaster_slayer_form
tier: grandmaster
facets: murder
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Damian
location: Sirius
activation: action
icon: skull-sabertooth
use: effect
self: true
toggleCondition: true
condition: Slayer Form 10
modifiers: {"appearance":"skull-sabertooth","sightFeet":60}
note: Once per long rest. Take a 10-foot square. Use again to revert as a bonus action. Only this form’s actions and Ruin abilities remain available.
play:
  form:
    ac: 13 + @prof
    maxHp: 7 * @level
    size: 2
    sizeFeet: 10
    speed: 50
    strength: 24
    values: { str: 24, dex: 18, con: 22 }
    actions:
      - id: slayer-bite
        name: Goring Bite
        kind: attack
        range: 5
        roll: 1d20 + @prof + max(@strMod, @castMod)
        amount: 2d8 + max(@strMod, @castMod)
        damageType: piercing
        traits: [weapon, melee]
        condition: { name: Bleeding, rounds: 1, endsOn: targetEnd, modifiers: { startDamage: { dice: 2d6, damageType: slashing } } }
        note: Multiattack includes one Goring Bite and two Rending Claws. Bleeding deals 2d6 slashing at the start of the target’s next turn.
        icon: bestial-fangs
      - id: slayer-claw
        name: Rending Claw
        kind: attack
        range: 10
        roll: 1d20 + @prof + max(@strMod, @castMod)
        amount: 1d8 + max(@strMod, @castMod)
        damageType: slashing
        traits: [weapon, melee]
        note: Make two claw attacks as part of Multiattack.
        icon: triple-scratches
      - id: slayer-leap
        name: Pouncing Leap
        activation: bonus action
        kind: save
        range: 5
        save: strSave
        dc: "@spellDc"
        onSave: none
        condition: { name: Prone }
        note: First move up to 30 feet in a clear leap to an open landing. One adjacent creature makes the save.
        icon: jumping-dog
```

As an action, you take the shape of a Large, wingless hunter for 1 minute. Horns grow forward over your eyes and long talons touch the ground on either side of your feet. You occupy a 10-foot square and retain your Intelligence, Wisdom, Charisma, personality and memories. Once you take this form, you must finish a long rest before taking it again.

| AC | Hit Points | Speed | Str | Dex | Con |
|---|---|---|---|---|---|
| 13 + your PB | 7 × your level | 50 ft. | 24 | 18 | 22 |

**Senses.** Darkvision 60 ft.

**Pouncing Leap.** As a bonus action, leap up to 30 feet along a clear path to an unoccupied space you can see. On landing, one creature of your choice within 5 feet must succeed on a Strength save against your Essence save DC or fall prone.

**Multiattack.** As an action, make one Goring Bite and two Rending Claw attacks. All three are melee weapon attacks. Use the higher of your Strength and Essence ability modifiers for attack and damage rolls.

| Attack | Reach | Damage | On a hit |
|---|---|---|---|
| Goring Bite | 5 ft. | 2d8 piercing + modifier | The wound bleeds for 2d6 slashing damage at the start of the target’s next turn. |
| Rending Claw | 10 ft. | 1d8 slashing + modifier | Each claw can strike a different creature. |

**Reverting.** You can return to your body as a bonus action. You also revert when the minute ends, the Slayer reaches 0 hit points, you fall unconscious or you die. Your previous hit points return and any excess damage carries over.

**Limits.** While transformed, you can use only the form’s actions and your Ruin abilities, including passives. Your bite and claws can trigger Seven Black Spears if you know it.

---

## Great Grandmaster Tier

---

### Yoke of Ruin

```yaml
id: ruin_greatgrandmaster_yoke_of_ruin
tier: greatgrandmaster
facets: pain
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Jun, the Soul Rider
location: Sirius
activation: action
use: save
save: wisSave
damage: 12d10
damageType: necrotic
onSave: half
area: sphere 40
transientArea: true
condition: Yoked · Prone 1
endsOn: targetEnd
modifiers: {"speedCap":0,"noHealing":true}
note: On a failure it falls prone, its speed is 0, it cannot take reactions, and it cannot regain hit points until the end of its next turn.
icon: spiked-collar
```

As an action, you lay the yoke of ruin on everyone around you. Each other creature within 40 feet of you makes a Wisdom saving throw against your essence ability save DC. On a failure, it takes 12d10 necrotic damage, falls prone, and until the end of its next turn its speed is 0, it can't take reactions, and it can't regain hit points. On a success, it takes half as much damage only.

---

## Cantrips

---

### Murderous Twin

```yaml
id: v2_ruin_murderous_twin
tier: 2nd
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Blackstaff's Book of 1000 Spells
activation: action
concentration: true
use: effect
condition: Haunted by twin 1
range: 60
modifiers: {"nextAttackDisadvantage":"*"}
damage: 2d6
damageType: psychic
focusRounds: 10
icon: double-face-mask
```

A shadowy double of a creature within 60 feet appears beside it for up to 1 minute and attacks it, dealing 2d6 psychic damage and disadvantage on its next attack.

Source reference: [Blackstaff's Book of 1000 Spells on 5e.tools](https://5e.tools/spells.html#murderous%20twin_bb1000s).

---

### Vampiric Touch

```yaml
id: ruin_3rd_vampiric_touch
tier: 3rd
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Death Domain) / Necromancy
activation: action
concentration: true
use: attack
toHit: 1d20 + @spellAttack
damage: 3d6
damageType: necrotic
range: 5
sustain: true
focusRounds: 10
play: {"drain":"heal"}
upcast: {"dice":"1d6"}
icon: evil-hand
```

For up to 1 minute, each turn you can make a melee spell attack for 3d6 necrotic damage and regain half the damage dealt.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#vampiric%20touch_xphb).

---

### Assassin's Promise

```yaml
id: v2_ruin_assassins_promise
tier: 4th
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: The Compendium of Forgotten Secrets: Awakening
activation: action
use: effect
condition: Assassin's Promise 14400
range: 30
note: Track curse layers. Resolve healing on death or psychic damage at expiry.
icon: death-note
```

You promise a humanoid within 30 feet its death for 24 hours. Each time you damage it you can add a curse layer: you heal for each layer if it dies, and it takes 1d6 psychic damage per layer if it survives.

Source reference: [The Compendium of Forgotten Secrets: Awakening on 5e.tools](https://5e.tools/spells.html#assassin's%20promise_cofsa).

---

### Hunter's Mark

```yaml
id: ruin_1st_hunters_mark
tier: 1st
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Paladin (Oath of Vengeance)
activation: bonus action
concentration: true
use: effect
condition: Hunter's Mark 600
range: 90
modifiers: {"mark":{"damage":"1d6","sourceOnly":true}}
icon: archery-target
```

You mark a creature within 90 feet for up to 1 hour and deal an extra 1d6 force damage whenever you hit it with an attack.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#hunter's%20mark_xphb).

---

### Power Word Kill

```yaml
id: ruin_9th_power_word_kill
tier: 9th
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Enchantment / Death
activation: action
use: effect
range: 60
damage: 12d12
damageType: psychic
play: {"execute":100}
icon: death-skull
```

A creature within 60 feet with 100 hit points or fewer dies. Otherwise it takes 12d12 psychic damage.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#power%20word%20kill_xphb).

---

### Whip's Kiss

```yaml
id: torment_initiate_whips_kiss
tier: initiate
facets: pain
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Maiden of Pain (Loviatar)
location: Leatrux
activation: on hit
oncePerTurn: true
domain: expansion
domainText: It deals extra damage equal to your PB.
domainBonus: {"amount":"1d6 + @prof"}
use: effect
save: wisSave
damage: 1d6
damageType: piercing
condition: Disadvantage on next attack 1
note: After your attack hits.
afterHit: {"trait":"weapon"}
modifiers: {"nextAttackDisadvantage":"*"}
icon: whip
```

You channel vitality through inflicting suffering. Once per turn, when you hit a creature with an attack, you can invoke barbed ethereal lashes to lacerate the foe, dealing an additional 1d6 piercing damage. The target must succeed on a Wisdom saving throw or have disadvantage on its next attack roll.

## Adept Tier

---

### Inflict Wounds

```yaml
id: torment_1st_inflict_wounds
tier: 1st
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Necromancy
activation: action
use: save
save: conSave
damage: 2d10
damageType: necrotic
range: 5
onSave: half
upcast: {"dice":"1d10"}
icon: black-hand-shield
```

A creature you touch takes 2d10 necrotic damage on a failed Constitution save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#inflict%20wounds_xphb).

---

### Harm

```yaml
id: torment_6th_harm
tier: 6th
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Necromancy
activation: action
use: save
save: conSave
damage: 14d6
damageType: necrotic
range: 60
onSave: half
note: On failure also reduce maximum HP by damage taken.
icon: scar-wound
```

A creature within 60 feet takes 14d6 necrotic damage and loses that much hit point maximum on a failed Constitution save, or half damage on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#harm_xphb).

---

### Heart Crusher Grip (Nilo)

```yaml
id: fire_initiate_heart_crusher_grip
tier: initiate
facets: murder
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Xu Ning (Lime's ancestor)
location: Phudara / Isle of Whispers
activation: action
domain: expansion
domainText: Its range is 60 feet.
domainBonus: {"range":60}
use: save
save: conSave
damage: 6d6
damageType: fire
onSave: half
range: 15
note: Only on a bloodied creature. At 0 hit points from it, it dies.
icon: heart-stake
```

As an action, you can target one bloodied creature you can see within 15 feet of you. The target must make a Constitution saving throw, taking 6d6 fire damage on a failed save, or half as much damage on a successful one. If this damage reduces the target to 0 hit points, its heart is crushed and it dies instantly.

---

### Frightful Pursuit

```yaml
id: fire_adept_frightful_pursuit
tier: adept
facets: strife
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Cyric
location: Leatrux
passive: {"advantageAgainst":"Frightened"}
icon: beast-eye
```

You have advantage on attack rolls against any creature that is currently frightened.

---

### Blood Tithe

```yaml
id: torment_adept_blood_tithe
tier: adept
facets: pain
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Maiden of Pain (Loviatar)
location: Leatrux
domain: restore
domainText: You gain temporary hit points equal to your character level instead.
domainBonus: {"passive":{"damageWard":{"range":30,"amount":"@level"}}}
passive: {"damageWard":{"range":30,"amount":"@prof"}}
icon: heart-minus
```

Whenever a creature within 30 feet takes damage from your attacks or spells, you convert their agony into physical resilience, gaining temporary hit points equal to your proficiency bonus.

## Master Tier

---

### Mislead

```yaml
id: v2_moon_mislead
tier: 5th
facets: strife
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
concentration: true
use: effect
condition: Invisible 600
self: true
icon: domino-mask
modifiers: {"invisible":"untilAction"}
```

You turn invisible while an illusory double appears in your place for up to 1 hour. You can move it and see and hear through it.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#mislead_phb).

---

### Seeming

```yaml
id: v2_moon_seeming
tier: 5th
facets: strife
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
use: save
save: chaSave
condition: Disguised 4800
onSave: none
area: sphere 30
chooseTargets: 100
includeSelf: true
transientArea: true
note: Willing targets can choose to fail.
icon: drama-masks
```

Any number of creatures within 30 feet take on an illusory appearance you choose for 8 hours. Unwilling ones make a Charisma save.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#seeming_phb).

---

### Crown of Agony

```yaml
id: torment_master_crown_of_agony
tier: master
facets: pain
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Maiden of Pain (Loviatar)
location: Leatrux
activation: bonus action
use: effect
self: true
condition: Crown of Agony 10
modifiers: {"retaliate":{"dice":"3d8","damageType":"psychic","cap":true}}
icon: sharp-crown
```

As a bonus action, you wreathe yourself in a mantle of barbed needles and psychic torment for 1 minute. Any creature that hits you with a melee attack takes psychic damage equal to the damage dealt or 3d8 (whichever is lower), and cannot take reactions until the start of its next turn.

---

### Mind Sliver

```yaml
id: torment_cantrip_mind_sliver
tier: cantrip
facets: strife
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Enchantment / Psionic
activation: action
use: save
save: intSave
damage: 1d6
damageType: psychic
onSave: none
range: 60
condition: -1d4 on next save 1
modifiers: {"nextSavePenalty":"1d4"}
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d6"}
icon: sewing-string
```

A creature within 60 feet takes 1d6 psychic damage on a failed Intelligence save and subtracts 1d4 from its next saving throw.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#mind%20sliver_xphb).

## Spells

---

### Power Word Pain

```yaml
id: torment_7th_power_word_pain
tier: 7th
facets: pain
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Enchantment / Pure Agony
activation: action
use: effect
condition: Pain 10
range: 60
modifiers: {"speedCap":10,"attackDisadvantage":"*","disadvantageStats":["strSave","dexSave","intSave","wisSave","chaSave"]}
play: {"hpLimit":100}
icon: back-pain
```

A creature within 60 feet with 100 hit points or fewer is wracked with pain: its speed drops to 10 feet and it has disadvantage on attacks, checks and most saves.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#power%20word%20pain_xge).

---

### Assassin's Shroud

```yaml
id: ruin_adept_assassins_shroud
tier: adept
facets: murder
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Cult of Cyric
location: Leatrux
activation: bonus action
domain: expansion
domainText: The extra damage is 3d6 instead of 2d6.
domainBonus: {"modifiers":{"nextHit":{"trait":"*","damage":"3d6"}},"note":"First hit adds 3d6 necrotic and ends the shroud."}
use: effect
self: true
condition: Assassin's Shroud 10
note: Your first hit deals an extra 2d6 necrotic and ends it.
modifiers: {"nextHit":{"damage":"2d6","trait":"*"}}
icon: hooded-assassin
```

As a bonus action, you cloak yourself in deceptive shadows for 1 minute. While cloaked, you make no sound when moving and leave behind neither physical footprints nor forensic trace. The first attack you hit while cloaked deals an extra 2d6 necrotic damage and ends the cloak.

---

### Searing Gaze

```yaml
id: fire_initiate_searing_gaze
tier: initiate
facets: strife
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: bonus action
domain: expansion
domainText: You have advantage on the Intimidation check.
domainBonus: {"advantage":true}
use: roll
toHit: 1d20 + @intimidation
icon: sunken-eye
```

As a bonus action, you can attempt an Intimidation check. If successful, the creature is unsettled and has disadvantage on saving throws against being frightened or charmed by you for 1 minute.

---

### Blazing Presence

```yaml
id: fire_adept_blazing_presence
tier: adept
facets: strife
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Llamarada Tribe
location: Phudara / Isle of Whispers
activation: action
domain: expansion
domainText: Its save DC is 2 higher.
domainBonus: {"dc":"@spellDc + 2"}
use: save
save: wisSave
area: sphere 10
condition: Frightened 1
note: You also have advantage on Intimidation checks.
transientArea: true
traits: ["Frightened"]
icon: burning-skull
```

Your fiery aura gives you a commanding presence. You can use your action to create a burst of heat and light, giving you advantage on Intimidation checks and causing those who fail a Wisdom saving throw to be frightened until the end of your next turn.

---

## Spells restored from V1

---

### Hellish Rebuke

```yaml
id: fire_1st_level_hellish_rebuke
tier: 1st
facets: pain
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: reaction
use: save
save: dexSave
damage: 2d10
damageType: fire
range: 60
onSave: half
upcast: {"dice":"1d10"}
icon: fire-wave
```

As a reaction to being damaged, the creature that hurt you takes 2d10 fire damage on a failed Dexterity save, or half on a success.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#hellish%20rebuke_xphb).

---

### Antilife Shell

```yaml
id: wood_5th_level_antilife_shell
tier: 5th
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
area: sphere 10
duration: 600
note: Move the shell with its caster. Living creatures cannot cross.
icon: shield-opposition
```

A 10-foot aura keeps living creatures other than Constructs and Undead from reaching you for up to 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#antilife%20shell_xphb).

---

### Synaptic Static

```yaml
id: acid_5th_level_synaptic_static
tier: 5th
facets: strife
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: save
save: intSave
damage: 8d6
damageType: psychic
range: 120
condition: Muddled 10
onSave: half
modifiers: {"strikeBonus":{"trait":"*","penalty":"1d6"},"repeatSave":"end"}
area: sphere 20
transientArea: true
icon: static-waves
```

Psychic energy bursts in a 20-foot-radius sphere within 120 feet for 8d6 psychic damage on a failed Intelligence save, or half on a success. Those who fail subtract 1d6 from attacks and checks.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#synaptic%20static_xphb).

---

### Power Word Stun

```yaml
id: v2_ruin_power_word_stun
tier: 8th
facets: strife
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: effect
condition: Stunned
range: 60
modifiers: {"speedCap":0,"incomingAdvantage":"*","repeatSave":"end"}
play: {"hpLimit":150,"otherwiseSlow":"Immobilized","repeatCheck":"conSave","repeatDc":"@spellDc"}
icon: knocked-out-stars
```

A creature within 60 feet with 150 hit points or fewer is stunned until it succeeds on a Constitution save. Otherwise its speed is 0 for a turn.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#power%20word%20stun_xphb).

---

### Glibness

```yaml
id: v2_ruin_glibness
tier: 8th
facets: strife
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: effect
condition: Glibness 600
self: true
note: Treat a Charisma check roll below 15 as 15.
icon: lips
```

For 1 hour you can treat any Charisma check roll as a 15, and magic that detects lies reads you as truthful.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#glibness_xphb).

---

### Psychic Scream

```yaml
id: v2_ruin_psychic_scream
tier: 9th
facets: strife
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
use: save
save: intSave
damage: 14d6
damageType: psychic
condition: Stunned
onSave: half
modifiers: {"speedCap":0,"incomingAdvantage":"*","repeatSave":"end"}
area: sphere 90
chooseTargets: 10
includeSelf: true
transientArea: true
icon: screaming
```

Up to ten creatures within 90 feet take 14d6 psychic damage and are stunned on a failed Intelligence save, or half damage on a success. A creature it kills has its head explode.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#psychic%20scream_xge).

---

### Power Word Maim

```yaml
id: v2_ruin_power_word_maim
tier: 7th
facets: pain
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
use: effect
condition: Prone
range: 60
damage: 8d10
damageType: necrotic
play: {"hpLimit":125,"otherwiseSlow":"Immobilized"}
icon: severed-hand
```

A creature within 60 feet with 125 hit points or fewer takes 8d10 necrotic damage and falls prone. Otherwise its speed is 0 for a turn.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#power%20word%20maim_grimhollowpg24).

---

### Dread Curse of Azathoth

```yaml
id: v2_ruin_dread_curse_of_azathoth
tier: 7th
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cthulhu by Torchlight
activation: bonus action
concentration: true
use: effect
condition: Dread Curse 3
range: 120
note: At the end of its third turn, the target dies if the curse is unbroken.
icon: tentacle-heart
```

A creature within 120 feet gains a curse point at the end of each of its turns and dies on the third, unless the spell is broken.

Source reference: [Cthulhu by Torchlight on 5e.tools](https://5e.tools/spells.html#dread%20curse%20of%20azathoth_cthulhutorchlight).

---

### Doom of False Friends

```yaml
id: v2_ruin_doom_of_false_friends
tier: 8th
facets: strife
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Book of Ebon Tides
activation: action
concentration: true
use: save
save: chaSave
condition: Compelled 10
onSave: none
area: sphere 60
chooseTargets: 2
includeSelf: true
transientArea: true
icon: crossed-swords
```

Two creatures within 60 feet that fail a Charisma save must move toward and attack each other for up to 1 minute.

Source reference: [Kobold Press Book of Ebon Tides on 5e.tools](https://5e.tools/spells.html#doom%20of%20false%20friends_bookofebontides).

---

### Wipe Face

```yaml
id: v2_ruin_wipe_face
tier: 9th
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
concentration: true
use: effect
condition: Blinded and incapacitated
range: 60
modifiers: {"incomingAdvantage":"*","attackDisadvantage":"*","repeatSave":"end"}
play: {"repeatCheck":"conSave","repeatDc":"@spellDc"}
icon: cracked-mask
```

A creature within 60 feet has its face sealed over: it's blinded, incapacitated and suffocating until it succeeds on a Constitution save.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#wipe%20face_grimhollowpg24).

---

### Wave of Oblivion

```yaml
id: v2_ruin_wave_of_oblivion
tier: 9th
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cthulhu by Torchlight
activation: action
use: save
save: conSave
condition: Disintegrated
onSave: none
area: cone 30
transientArea: true
play: {"executeBloodied":true}
icon: shatter
```

Each bloodied creature in a 30-foot cone that fails a Constitution save dies and turns to dust.

Source reference: [Cthulhu by Torchlight on 5e.tools](https://5e.tools/spells.html#wave%20of%20oblivion_cthulhutorchlight).

---

### Consume Soul

```yaml
id: v2_ruin_consume_soul
tier: 1st
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: save
save: conSave
damage: 4d4
damageType: force
range: 60
onSave: half
play: {"drain":"tempHp"}
upcast: {"dice":"1d4"}
icon: soul
```

You drain the essence from a creature within 60 feet. On a failed Constitution save, it takes 4d4 force damage and you gain temporary hit points equal to half the damage dealt (half damage only on a success).

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#consume%20soul_wow).

---

### Death Grip

```yaml
id: v2_ruin_death_grip
tier: 1st
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: bonus action
use: save
save: strSave
range: 30
onSave: none
play: {"push":{"feet":30,"pull":true}}
traits: ["movement"]
icon: grab
```

Runic energy binds a creature within 30 feet. On a failed Strength save, it is pulled straight toward you to the nearest unoccupied space within 5 feet.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#death%20grip_wow).

---

### Shadow Word: Pain

```yaml
id: v2_ruin_shadow_word_pain
tier: 1st
facets: pain
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: save
save: wisSave
damage: 1d10 + @castMod
damageType: psychic
range: 60
condition: Pain 10
onSave: half
modifiers: {"startDamage":{"dice":"1d10","damageType":"psychic"},"repeatSave":"end"}
icon: dread
```

A word of Void power wracks a creature within 60 feet for 1d10 + your spellcasting modifier psychic damage on a failed Wisdom save (half on a success) and curses it for 1 minute to take 1d10 psychic damage each turn until it succeeds on the save.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#shadow%20word%3A%20pain_wow).

---

### Vampiric Blood

```yaml
id: v2_ruin_vampiric_blood
tier: 1st
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
concentration: true
use: effect
condition: Vampiric Blood 10
modifiers: {"hpBonus":10,"healingBonus":"1d6"}
self: true
icon: heart-bottle
```

For up to 1 minute, your hit point maximum increases by 10, and whenever you regain hit points you regain an extra 1d6 hit points.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#vampiric%20blood_wow).

---

### Leeching Strike

```yaml
id: v2_ruin_leeching_strike
tier: 3rd
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: bonus action
use: effect
damage: 3d8
damageType: necrotic
afterHit: {"trait":"melee"}
play: {"selfHeal":"3d4"}
icon: dripping-sword
```

Immediately after hitting with a melee weapon or unarmed strike, you deal an extra 3d8 necrotic damage and regain 3d4 hit points.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#leeching%20strike_wow).

---

### Bonestorm

```yaml
id: v2_ruin_bonestorm
tier: 5th
facets: murder
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: save
save: conSave
damage: 4d8
damageType: necrotic
onSave: half
area: sphere 10
transientArea: true
play: {"selfHeal":"4d6"}
icon: bone-knife
```

A whirl of bone and gore erupts in a 10-foot emanation around you. You regain 4d6 hit points, and creatures there take 4d8 necrotic damage on a failed Constitution save, or half on a success.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#bonestorm_wow).



