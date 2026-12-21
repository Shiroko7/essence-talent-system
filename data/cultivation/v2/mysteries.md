# Mysteries Cultivation Path

Tradition: Immortal
Concept: Space, time, and the illusory made real; what cannot be put into words, made to obey anyway.

### Mouth of the Well

```yaml
id: mysteries_initiate_mouth_of_the_well
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Shadow Sect
location: Sirius
activation: bonus action
use: save
save: dexSave
range: 30
condition: Speed 0 1
modifiers: {"speedCap":0}
endsOn: targetEnd
note: Halve speed manually on a success. On failure give disadvantage on the next Mysteries save before your next turn ends.
icon: well
```

As a bonus action, you open the mouth of a well beneath a creature you can see within 30 feet. For a moment the ground becomes still, dark water that holds the creature's reflection, and space folds inward around it. The target must make a Dexterity saving throw against your essence ability save DC:
- **On a failed save:** Its speed becomes 0 until the end of its next turn, and it has disadvantage on the next saving throw it makes against one of your Mysteries abilities before the end of your next turn.
- **On a successful save:** Its speed is halved until the end of its next turn.

---

## Adept Tier

---

### Illusory and Real

```yaml
id: mysteries_adept_illusory_and_real
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Shadow Sect
location: Sirius
activation: reaction
use: effect
self: true
negateHit: true
note: After the miss, move up to 15 feet to a visible empty space.
icon: double-diaphragm
```

As a reaction when an attack roll is made against you, you trade places with your own reflection. The attack targets the reflection instead and misses, and you teleport up to 15 feet to an unoccupied space you can see. For an instant, no one watching can tell which of the two was ever real.

---

## Master Tier

---

### Unshaken Conviction

```yaml
id: mysteries_master_unshaken_conviction
tier: master
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Shadow Sect
location: Sirius
passive: {"saveAdvantage":["charmed","frightened","illusion"]}
icon: heart-armor
```

You believe in what you see so completely that what you see must agree with you.
- You have advantage on saving throws against being charmed or frightened, and against illusions.
- You always know whether a creature or object you can see is an illusion, a reflection, or displaced in space or time, though not what it truly is.
- Once per long rest, when you fail a saving throw, you can choose to succeed instead.

---

## Grandmaster Tier

---

### Fishing the Moon from the Well

```yaml
id: mysteries_grandmaster_fishing_the_moon_from_the_well
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Netherdark Emperor "Yuji" (Shadow Sect)
location: Sirius
activation: action
use: save
save: chaSave
damage: 8d10
damageType: psychic
onSave: half
range: 120
condition: Soul plucked 10
options: [{"name":"Pluck","condition":"Soul plucked"},{"name":"Hold","amount":"0","condition":"Paralyzed","modifiers":{"speedCap":0,"incomingAdvantage":"*","repeatSave":"end"}},{"name":"Drown","amount":"0","condition":"Trapped in reflection","modifiers":{"absent":true,"repeatSave":"end"}}]
note: Choose a mode before rolling. On a success for Hold or Drown, deal 4d10 psychic manually. Track concentration for both. Apply only to creatures with souls.
icon: fishing-hook
```

A monkey sees the moon in a well and reaches for it, and every child knows the moon is not there. You reach anyway, and the moon comes up in your hand.

As an action, choose a creature you can see within 120 feet. The ground beneath it becomes the mouth of a bottomless well, and dark, still water holds its reflection: the moon in the well. A vast hand, neither illusory nor real, reaches down into the reflection. The target must make a Charisma saving throw against your essence ability save DC. A creature without a soul, such as most constructs, has no moon in the well and is unaffected.

**On a failed save,** you fish its soul out of the reflection. Choose one:
- **Pluck:** The target takes 8d10 psychic damage. If this reduces it to 0 hit points, it dies and you hold its soul as a pale, moon-like light for up to 24 hours. While you hold it, the creature can be restored to life only by *true resurrection* or *wish*, and you can ask the soul up to five questions as if you had cast *speak with dead*. You can hold one soul at a time, and you can release it whenever you choose.
- **Hold:** The soul hangs in your hand while its body stands empty. For up to 1 minute (concentration), the target is paralyzed. As a bonus action on each of your turns, you can move the body up to its speed and have it make one weapon attack against a creature you choose. The target repeats the saving throw at the end of each of its turns, ending the effect on a success.
- **Drown:** The target falls into the well and is trapped in its reflection: an empty, silent copy of the surroundings where no one else exists. For up to 1 minute (concentration), it can't be seen, targeted, or affected from the outside world. At the end of each of its turns, it repeats the saving throw, climbing out on a success. When the effect ends, it reappears in the space it left, or the nearest unoccupied space.

**On a successful save,** the hand closes on water: the target takes 4d10 psychic damage and nothing more.

**Beyond your realm:** A creature whose challenge rating or level is higher than your level has advantage on the saving throw.

---

### Stolen Moment

```yaml
id: mysteries_grandmaster_stolen_moment
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: The sects of Gyeongju
location: Sirius
activation: action
use: save
save: wisSave
onSave: none
range: 60
condition: Stolen Moment 1
endsOn: targetEnd
note: On a failure it loses its next turn. On a success its speed is halved until the end of its next turn instead.
icon: extra-time
```

As an action, you pry a moment loose from a creature you can see within 60 feet. It makes a Wisdom saving throw against your essence ability save DC. On a failure, time skips past it: it loses its next turn, and it notices nothing until the turn after. On a success, its speed is halved until the end of its next turn.

---

### Soul Fold

```yaml
id: mysteries_grandmaster_soul_fold
tier: grandmaster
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

## Cantrips

---

### Prestidigitation

```yaml
id: v2_mysteries_prestidigitation
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: D&D 5e (PHB 2024)
activation: action
icon: magic-palm
use: effect
self: true
condition: Draw the effect 1
play: {"interaction":{"kind":"draw"}}
note: Opens the drawing tool. Mark the affected region or edit a piece by hand.
```

You make a minor magical trick within 10 feet: a sensory effect, a small flame, cleaning or soiling, a mark, or a trinket.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#prestidigitation_xphb).

---

### Mage Hand

```yaml
id: v2_mystery_mage_hand
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: D&D 5e (PHB)
activation: action
use: effect
range: 30
summon: {"op":"create","key":"mage-hand","name":"Mage Hand","max":1,"replaceExisting":true,"rounds":10,"ac":"0","maxHp":"1","speed":"0","movement":{"fly":30},"attacks":[],"helper":{"appearance":"hand","leash":30,"carry":10}}
note: Select the hand to move it, work a door, lift or set down an object, or dismiss it.
icon: hand
```

Place a spectral hand within 30 feet. It lasts for 1 minute, until you cast this spell again, or until it moves more than 30 feet from you. As an action, move it up to 30 feet and use it to handle an object, work an unlocked door or container, retrieve or stow an item, or pour out a vial. It can carry up to 10 pounds. It cannot attack or activate magic items.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#mage%20hand_phb).

---

## Spells

---

### Gift of Alacrity

```yaml
id: v2_mysteries_gift_of_alacrity
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (EGW)
use: effect
condition: Gift of Alacrity 4800
range: 5
note: Add 1d8 when rolling initiative.
icon: stopwatch
```

A willing creature you touch adds 1d8 to its initiative rolls for 8 hours.

Source reference: [D&D 5e (EGW) on 5e.tools](https://5e.tools/spells.html#gift%20of%20alacrity_egw).

---

### Rope Trick

```yaml
id: v2_mysteries_rope_trick
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: effect
condition: Rope Trick 600
modifiers: {"absent":true}
area: sphere 5
includeSelf: true
chooseTargets: 8
transientArea: true
note: Select the creatures climbing inside. Remove the condition when they leave.
icon: rope-coil
```

A rope you touch rises to an invisible extradimensional space where up to eight Medium creatures can hide for 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#rope%20trick_xphb).

---

### Fortune's Favor

```yaml
id: v2_mysteries_fortunes_favor
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (EGW)
use: effect
condition: Fortune favor 600
range: 60
note: Roll an extra d20 once and remove this effect.
icon: perspective-dice-six-faces-random
```

A willing creature within 60 feet can, once within 1 hour, roll an extra d20 for an attack, check or save, or against an attack on it.

Source reference: [D&D 5e (EGW) on 5e.tools](https://5e.tools/spells.html#fortune's%20favor_egw).

---

### Wristpocket

```yaml
id: v2_mysteries_wristpocket
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (EGW)
activation: action
concentration: true
ritual: true
use: effect
condition: Wristpocket 600
self: true
note: Track the stored object by hand.
icon: pocket-watch
```

An object of up to 5 pounds in your hand vanishes into an extradimensional pocket, and you can summon it back or send it away again for up to 1 hour.

Source reference: [D&D 5e (EGW) on 5e.tools](https://5e.tools/spells.html#wristpocket_egw).

---

### Blink

```yaml
id: v2_mysteries_blink
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: roll
toHit: 1d20
note: On 11 or higher disappear until your next turn. Repeat the roll at turn end for one minute.
icon: semi-closed-eye
```

For 1 minute, at the end of each of your turns you have a 50% chance to vanish into the Ethereal Plane until your next turn.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#blink_xphb).

---

### Haste

```yaml
id: wind_3rd_level_haste
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
condition: Haste 10
range: 30
modifiers: {"speedFactor":2,"acBonus":2,"advantageStats":["dexSave"]}
note: Grant one extra action each turn and stun for one turn when this ends.
icon: speedometer
```

A willing creature within 30 feet has doubled speed, +2 AC, advantage on Dexterity saves and an extra action each turn for up to 1 minute. It's stunned for a turn when the spell ends.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#haste_xphb).

---

### Slow

```yaml
id: v2_mysteries_slow
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: save
save: wisSave
range: 120
area: cube 40
condition: Slowed 10
modifiers: {"speedFactor":0.5,"acBonus":-2,"statDelta":{"dexSave":-2},"repeatSave":"end"}
chooseTargets: 6
transientArea: true
note: Allow an action or bonus action each turn.
icon: snail
```

Up to six creatures in a 40-foot cube within 120 feet that fail a Wisdom save have halved speed, -2 AC and Dexterity saves, and only an action or a bonus action each turn.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#slow_xphb).

---

### Dimension Door

```yaml
id: v2_mysteries_dimension_door
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: effect
range: 500
teleport: true
note: Move one willing passenger to the destination by hand.
icon: doorway
```

You teleport up to 500 feet to a spot you can see or describe, and can bring one willing creature with you.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#dimension%20door_xphb).

---

### Far Step

```yaml
id: v2_mysteries_far_step
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: bonus action
concentration: true
use: effect
range: 60
teleport: true
note: Move again by hand as a bonus action each turn for up to one minute.
icon: path-distance
```

You teleport up to 60 feet, and can teleport again as a bonus action on each turn for up to 1 minute.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#far%20step_xge).

---

### Temporal Shunt

```yaml
id: v2_mysteries_temporal_shunt
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (EGW)
activation: reaction
use: save
save: wisSave
condition: Shunted 1
modifiers: {"absent":true}
endsOn: source
note: Cancel the triggering attack or spell on failure.
icon: time-trap
```

As a reaction to a creature's attack or spell, it vanishes into the next round on a failed Wisdom save, wasting the attack or spell.

Source reference: [D&D 5e (EGW) on 5e.tools](https://5e.tools/spells.html#temporal%20shunt_egw).

---

### Teleportation Circle

```yaml
id: v2_mysteries_teleportation_circle
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB 2024)
icon: circle
use: effect
range: 5
area: sphere 5
duration: 1
play: {"interaction":{"kind":"portal"}}
note: Place the entrance. The DM can link the destination using the portal tool.
```

You draw a circle that opens a portal to a permanent teleportation circle you know, for one round.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#teleportation%20circle_xphb).

---

### Arcane Gate

```yaml
id: v2_mysteries_arcane_gate
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
range: 500
area: sphere 5
duration: 100
note: Place the far portal here. Mark its partner within 10 feet of you and move travelers by hand.
icon: gate
```

Two linked portals open, one within 500 feet and one within 10 feet of you, for up to 10 minutes.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#arcane%20gate_xphb).

---

### Scatter

```yaml
id: v2_mysteries_scatter
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
use: save
save: wisSave
area: sphere 30
condition: Scattered 1
chooseTargets: 5
transientArea: true
note: Fail willing targets by hand and move affected pieces to destinations within 120 feet.
icon: split-arrows
```

You teleport up to five creatures within 30 feet to spaces within 120 feet. Unwilling ones make a Wisdom save.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#scatter_xge).

---

### Teleport

```yaml
id: lightning_7th_level_teleport
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: roll
toHit: 1d100
note: Use destination familiarity to interpret the roll and move the party.
icon: open-gate
```

You and up to eight willing creatures, or one object, teleport to a destination on the same plane. Familiarity sets the chance of arriving on target.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#teleport_xphb).

---

### Reverse Gravity

```yaml
id: wind_7th_level_reverse_gravity
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
condition: Reversed gravity 10
range: 100
area: sphere 50
duration: 10
chooseTargets: 100
note: Choose unanchored creatures and raise them by hand.
icon: falling
```

Gravity reverses in a 50-foot-radius cylinder within 100 feet for up to 1 minute, flinging unanchored creatures and objects upward.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#reverse%20gravity_xphb).

---

### Plane Shift

```yaml
id: v2_mysteries_plane_shift
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 0
damageType: force
range: 5
save: chaSave
condition: Banished
modifiers: {"absent":true}
traits: ["melee","spell"]
note: For hostile targets. Handle willing travel separately.
icon: magic-portal
```

You and up to eight willing creatures travel to another plane, or you banish a creature there on a failed melee spell attack and Charisma save.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#plane%20shift_xphb).

---

### Mordenkainen's Magnificent Mansion

```yaml
id: v2_mysteries_mordenkainens_magnificent_mansion
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB 2024)
icon: elven-castle
use: effect
range: 300
area: sphere 5
duration: 14400
play: {"interaction":{"kind":"fixedPortal"}}
note: Set the destination in the area panel. Future casts on this scene remember it.
```

A door within 300 feet opens into an extradimensional mansion with servants and a feast for 24 hours.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#mordenkainen's%20magnificent%20mansion_xphb).

---

### Demiplane

```yaml
id: v2_mysteries_demiplane
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: effect
range: 60
area: sphere 5
duration: 600
note: Entrance to a separate 30-foot room.
icon: triple-gate
```

A door within 60 feet opens onto a 30-foot empty room on its own demiplane for 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#demiplane_xphb).

---

### Reality Break

```yaml
id: v2_mysteries_reality_break
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (EGW)
activation: action
concentration: true
use: save
save: wisSave
range: 60
condition: Reality Break 10
modifiers: {"repeatSave":"end"}
note: No reactions. Resolve a random effect each turn.
icon: broken-skull
```

A creature within 60 feet that fails a Wisdom save can't take reactions and suffers a random effect each turn, from psychic damage to being thrown elsewhere, for up to 1 minute.

Source reference: [D&D 5e (EGW) on 5e.tools](https://5e.tools/spells.html#reality%20break_egw).

---

### Gate

```yaml
id: v2_mysteries_gate
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
icon: magic-gate
use: effect
range: 60
area: sphere 5
duration: 10
play: {"interaction":{"kind":"portal"}}
note: Place the entrance. The DM can link the destination using the portal tool.
```

A portal opens to a precise location on another plane for up to 1 minute. Speaking a creature's name pulls it through.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#gate_xphb).

---

### Time Stop

```yaml
id: water_9th_level_time_stop
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: roll
toHit: 1d4 + 1
note: Take this many consecutive turns, ending early if you affect another creature.
icon: pause-button
```

Time stops for everyone else while you take 1d4 + 1 turns in a row. It ends if you affect another creature.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#time%20stop_xphb).

---

### Paradox

```yaml
id: v2_lunar_paradox
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Valda's Spire of Secrets: Player Pack 1
activation: action
use: effect
range: 60
damage: 10d8
damageType: force
note: Undo the triggering action from the last round before dealing damage.
icon: backward-time
```

You undo one action taken within 60 feet in the last round. Its direct effects are reversed and the creature that took it takes 10d8 force damage.

Source reference: [Valda's Spire of Secrets: Player Pack 1 on 5e.tools](https://5e.tools/spells.html#paradox_valdaplayerpack).

---

### Time Ravage

```yaml
id: v2_pestilence_time_ravage
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (EGW)
activation: action
use: save
save: conSave
damage: 10d12
damageType: necrotic
range: 90
onSave: half
condition: Aged to 30 days from death
icon: hourglass
```

A creature within 90 feet takes 10d12 necrotic damage on a failed Constitution save, or half on a success. On a failure it also ages to 30 days from death.

Source reference: [D&D 5e (EGW) on 5e.tools](https://5e.tools/spells.html#time%20ravage_egw).

---

### Soul Reap

```yaml
id: v2_mysteries_soul_reap
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 6d6
damageType: force
range: 60
traits: ["ranged","spell"]
note: Add a d6 for each 6 up to your casting modifier. Ignore partial cover.
icon: soul-vessel
```

You cut a rift in reality and send a bolt of cosmic matter at a creature within 60 feet, ignoring half and three-quarters cover. A ranged spell attack deals 6d6 force damage, and each 6 rolled lets you add another d6 (up to your spellcasting modifier extra dice).

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#soul%20reap_wow).

---

### Time Dilation

```yaml
id: v2_mysteries_time_dilation
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: reaction
use: roll
toHit: 4d8
note: Reduce damage within 60 feet by the roll. Pay that much back in 1d8 installments at turn end.
icon: sands-of-time
```

As a reaction when you or a creature within 60 feet takes damage, you reduce that damage by 4d8. The target then loses 1d8 hit points at the end of each of its turns until it has lost 4d8 hit points in total.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#time%20dilation_wow).

---

### Rescue

```yaml
id: v2_mysteries_rescue
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: bonus action
use: effect
range: 120
teleport: true
note: Move a willing creature within 60 feet of the origin to within 5 feet of your landing point.
icon: life-buoy
```

You teleport up to 120 feet to an unoccupied space you can see, and one willing creature within 60 feet of the space you left teleports to a space within 5 feet of your destination.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#rescue_wow).



