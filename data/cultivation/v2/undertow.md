# Undertow Cultivation Path

Tradition: Divine
Concept: Yhal'etsu's lightless deep: ink, crushing pressure, tentacles, drowning, and whatever is dragged below.

### Ink Sac

```yaml
id: undertow_initiate_ink_sac
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Yhal'etsu
location: Sirius / Forbidden Sea
activation: bonus action
use: save
save: conSave
area: sphere 10
duration: 1
condition: Blinded 1
endsOn: targetEnd
modifiers: {"attackDisadvantage":"*","incomingAdvantage":"*"}
icon: squid
```

As a bonus action, you expel ink in a 10-foot radius around you. Underwater it billows into a cloud, and the area is heavily obscured until the end of your next turn. Out of water it only splashes and smears, and the area is lightly obscured until then instead. Each other creature in the area makes a Constitution saving throw against your essence ability save DC; on a failure, it is blinded until the end of its next turn. You can see through your own ink.

---

### Siphon Jet

```yaml
id: undertow_initiate_siphon_jet
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Yhal'etsu
location: Sirius / Forbidden Sea
domain: expansion
domainText: It works out of water too.
icon: pouring-chalice
use: effect
self: true
condition: Dash 1
modifiers: {"speedFactor":2}
```

While you're underwater, you can take the Dash action as a bonus action.

---

### Pressure Sense

```yaml
id: undertow_initiate_pressure_sense
tier: initiate
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Yhal'etsu
location: Sirius / Forbidden Sea
domain: expansion
domainText: Both ranges double.
icon: vibrating-ball
use: effect
self: true
condition: Pressure Sense
modifiers: {"sightFeet":10}
options: [{"name":"In air","modifiers":{"sightFeet":10}},{"name":"In water or ink","modifiers":{"sightFeet":30}}]
note: Choose the environment. The DM identifies hidden movement.
```

You feel moving things by the pressure they push ahead of them. You have blindsight out to 10 feet, or 30 feet while you're in water or ink.

---

### Grasping Tentacle

```yaml
id: undertow_initiate_grasping_tentacle
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Yhal'etsu
location: Sirius / Forbidden Sea
domain: expansion
domainText: Its damage dice are d12s.
domainBonus: {"amount":"3d12"}
activation: action
use: save
save: strSave
damage: 3d8
damageType: bludgeoning
onSave: half
range: 30
condition: Grappled 10
modifiers: {"speedCap":0}
options: [{"name":"Strength","save":"strSave"},{"name":"Dexterity","save":"dexSave"}]
note: Release your previous grapple when creating a new tentacle.
icon: suckered-tentacle
```

As an action, a tentacle rises from water, ink or the ground at a point you can see within 30 feet and seizes a creature within 5 feet of it. The creature makes a Strength or Dexterity saving throw (its choice) against your essence ability save DC. On a failure, it takes 3d8 bludgeoning damage and is grappled, with an escape DC equal to your essence ability save DC. On a success, it takes half as much damage only. The tentacle sinks away when the grapple ends or after 1 minute, and you can have only one at a time.

---

## Adept Tier

### Ink Jet

```yaml
id: undertow_adept_ink_jet
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Yhal'etsu
location: Sirius / Forbidden Sea
domain: expansion
domainText: You move up to your full speed instead.
activation: reaction
use: save
save: dexSave
range: 10
condition: Blinded 1
modifiers: {"attackDisadvantage":"*","incomingAdvantage":"*"}
endsOn: targetEnd
note: Move up to half speed after the spray.
icon: ink-swirl
```

When a creature within 10 feet of you hits you with an attack roll, you can use your reaction to squirt ink in its face. It makes a Dexterity saving throw against your essence ability save DC; on a failure, it is blinded until the end of its next turn. You then move up to half your speed, and this movement doesn't provoke an opportunity attack from it. Underwater, the space you left fills with a 5-foot-radius cloud of ink, heavily obscured until the end of your next turn.

---

### Drag Below

```yaml
id: undertow_adept_drag_below
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Yhal'etsu
location: Sirius / Forbidden Sea
activation: action
use: save
save: strSave
damage: 4d10
damageType: bludgeoning
onSave: half
range: 15
condition: Can't breathe 1
play: {"push":{"feet":20,"pull":true}}
endsOn: source
note: Choose a restrained or grappled target. Adjust the pull straight down underwater.
icon: sinking-trap
```

As an action, choose a creature within 15 feet that you or your Grasping Tentacle have grappled, or that is restrained. It makes a Strength saving throw against your essence ability save DC. On a failure, it takes 4d10 bludgeoning damage, is pulled up to 20 feet (straight down if it's in water), and can't breathe until the start of your next turn. On a success, it takes half as much damage only.

---

### Angler's Lure

```yaml
id: undertow_adept_anglers_lure
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Yhal'etsu
location: Sirius / Forbidden Sea
domain: expansion
domainText: Creatures that can't be charmed are affected too.
activation: action
use: save
save: wisSave
range: 60
area: sphere 30
duration: 10
condition: Lured 1
zoneTrigger: later
note: Move affected creatures toward the light by the safest route.
icon: angler-fish
```

As an action, you hang a mote of pale, bioluminescent light at a point within 60 feet for 1 minute. A creature that starts its turn within 30 feet of it and can see it makes a Wisdom saving throw against your essence ability save DC. On a failure, it spends its movement drifting toward the light by the safest route. Creatures that can't be charmed are unaffected.

---

## Master Tier

### Kraken's Grasp

```yaml
id: undertow_master_krakens_grasp
tier: master
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Yhal'etsu
location: Sirius / Forbidden Sea
activation: action
use: save
save: strSave
damage: 6d10
damageType: bludgeoning
onSave: half
range: 120
area: sphere 20
condition: Restrained
modifiers: {"speedCap":0,"attackDisadvantage":"*","incomingAdvantage":"*"}
play: {"push":{"feet":15,"pull":true}}
chooseTargets: 100
transientArea: true
icon: kraken-tentacle
```

As an action, tentacles burst from water, ink or shadow in a 20-foot-radius, 30-foot-high cylinder centered on a point within 120 feet. Each creature you choose there makes a Strength saving throw against your essence ability save DC. On a failure, it takes 6d10 bludgeoning damage, is restrained (escape DC equal to your essence ability save DC), and is pulled 15 feet toward the center, or downward if it's in water. On a success, it takes half as much damage only.

---

### Drowning Grip

```yaml
id: undertow_master_drowning_grip
tier: master
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Yhal'etsu
location: Sirius / Forbidden Sea
use: save
save: conSave
condition: Cannot speak or breathe 1
endsOn: source
note: Trigger on a grapple and at the start of each turn while it holds.
icon: drowning
```

When you grapple a creature, and at the start of each of your turns while you keep it grappled, it makes a Constitution saving throw against your essence ability save DC. On a failure, tentacle and seawater fill its mouth: it can't speak or breathe until the start of your next turn.

---

## Grandmaster Tier

### Hadal Domain

```yaml
id: undertow_grandmaster_hadal_domain
tier: grandmaster
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Yhal'etsu
location: Sirius / Forbidden Sea
domain: bound
activation: bonus action
use: effect
damage: 3d8
damageType: bludgeoning
note: Each creature of your choice in your domain, at initiative count 20; use it once for each.
icon: whirlpool-shuriken
```

Named for the hadal zone, the trenches below 6,000 meters. As a bonus action on your Consecrated Ground, you wake the deep for 1 minute.
- **Weight of the Deep:** When you wake it, and at initiative count 20 each round after, any number of creatures you can see there take 3d8 bludgeoning damage from the pressure. No attack roll or saving throw avoids it, and you choose who is spared.
- **Below the Light:** Your ink there is heavily obscuring even out of water, and up to three of your clouds last until a strong wind clears them.

---

## Cantrips

### Ink Splash

```yaml
id: v2_undertow_ink_splash
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Kobold Press Expanding Codex
activation: action
use: attack
toHit: 1d20 + @spellAttack
save: dexSave
damage: 1d6
damageType: poison
range: 30
condition: Blinded 1
modifiers: {"attackDisadvantage":"*","incomingAdvantage":"*"}
endsOn: targetEnd
traits: ["ranged","spell"]
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d6"}
icon: squid-head
```

A ranged spell attack within 30 feet deals 1d6 poison damage and blinds the target until the end of its next turn on a failed Dexterity save.

Source reference: [Kobold Press Expanding Codex on 5e.tools](https://5e.tools/spells.html#ink%20splash_expccodex).

---

### Water Whip

```yaml
id: v2_undertow_water_whip
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Heliana's Guide to Monster Hunting
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 1d6
damageType: slashing
range: 60
traits: ["melee","spell"]
save: strSave
condition: Pulled 1
play: {"push":{"feet":10,"pull":true}}
note: Adjust the pull toward the water source if it is elsewhere.
icon: rope-dart
```

A whip of water from a source within 60 feet makes a melee spell attack for 1d6 slashing damage and pulls the target 10 feet toward the water on a failed Strength save.

Source reference: [Heliana's Guide to Monster Hunting on 5e.tools](https://5e.tools/spells.html#water%20whip_helianasguidetomonsterhunting).

---

## Spells

### Figgly's Exploding Squid

```yaml
id: v2_undertow_figglys_exploding_squid
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: All Beneath the Yonder Seas and Streams
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 1d12
damageType: piercing
range: 60
traits: ["ranged","spell"]
condition: Blinded 1
modifiers: {"attackDisadvantage":"*","incomingAdvantage":"*"}
endsOn: sourceEnd
icon: giant-squid
```

A ranged spell attack within 60 feet bursts a squid on the target for 1d12 piercing damage, blinding it until the end of your next turn.

Source reference: [All Beneath the Yonder Seas and Streams on 5e.tools](https://5e.tools/spells.html#figgly's%20exploding%20squid_abyss).

---

### Create Mist of R'lyeh

```yaml
id: v2_undertow_create_mist_of_rlyeh
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cthulhu by Torchlight
activation: action
concentration: true
use: effect
range: 120
area: sphere 20
duration: 10
note: Lightly obscured. Apply 1d4 psychic damage at the end of each turn inside.
icon: smoking-orb
```

A 20-foot-radius sphere of dreadful mist within 120 feet lightly obscures the area and deals 1d4 psychic damage to creatures that end their turn in it.

Source reference: [Cthulhu by Torchlight on 5e.tools](https://5e.tools/spells.html#create%20mist%20of%20r'lyeh_cthulhutorchlight).

---

### Breath of the Deep

```yaml
id: v2_undertow_breath_of_the_deep
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cthulhu by Torchlight
activation: action
concentration: true
use: effect
condition: Unable to speak 10
range: 120
damage: 3d6
damageType: bludgeoning
icon: snorkel
```

Trench water crushes a creature within 120 feet for 3d6 bludgeoning damage and stops it speaking or casting verbal spells.

Source reference: [Cthulhu by Torchlight on 5e.tools](https://5e.tools/spells.html#breath%20of%20the%20deep_cthulhutorchlight).

---

### Vomit Tentacles

```yaml
id: v2_undertow_vomit_tentacles
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Deep Magic
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 2d6 + @strMod
damageType: bludgeoning
range: 15
traits: ["melee","spell"]
condition: Grappled and restrained
modifiers: {"speedCap":0,"attackDisadvantage":"*","incomingAdvantage":"*"}
note: Resolve crushing damage each turn while held.
icon: vomiting
```

Tentacles from your mouth make a melee spell attack within 15 feet for 2d6 + your Strength modifier bludgeoning damage, grappling and restraining the target and crushing it each turn.

Source reference: [Kobold Press Deep Magic on 5e.tools](https://5e.tools/spells.html#vomit%20tentacles_kpdm).

---

### Watery Grave

```yaml
id: v2_undertow_watery_grave
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Yorviing's Arcane Grimoire
activation: action
concentration: true
use: save
save: dexSave
damageType: bludgeoning
range: 120
area: sphere 10
duration: 10
zoneTrigger: later
turnStartDamage: 2d6
condition: Grappled
modifiers: {"speedCap":0}
note: One die is cold. Adjust for mixed resistance.
icon: hasty-grave
```

A 10-foot-radius whirlpool within 120 feet deals 1d6 bludgeoning and 1d6 cold damage to creatures starting their turn in it, grappling them on a failed Dexterity save.

Source reference: [Yorviing's Arcane Grimoire on 5e.tools](https://5e.tools/spells.html#watery%20grave_yag).

---

### Sink

```yaml
id: v2_undertow_sink
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Belzor's Magical Manifesto
activation: action
concentration: true
use: save
save: conSave
range: 120
condition: Sinking 10
note: Halve swim speed and lower the target 20 feet each round it ends in liquid.
icon: anchor
```

A creature within 120 feet that fails a Constitution save loses its buoyancy, sinking 20 feet each round it ends in liquid, and its swim speed is halved.

Source reference: [Belzor's Magical Manifesto on 5e.tools](https://5e.tools/spells.html#sink_belzormm).

---

### Sleep of the Deep

```yaml
id: v2_undertow_sleep_of_the_deep
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Deep Magic 17 Mythos Magic
activation: action
ritual: true
use: save
save: wisSave
range: 60
condition: Exhausted
note: Choose a sleeping creature. Deny rest benefits and resolve short-term madness on waking.
icon: person-in-bed
```

A sleeping creature within 60 feet that fails a Wisdom save gains no benefit from its rest, wakes with one level of exhaustion, and suffers short-term madness.

Source reference: [Kobold Press Deep Magic 17 Mythos Magic on 5e.tools](https://5e.tools/spells.html#sleep%20of%20the%20deep_dm17).

---

### Evard's Black Tentacles

```yaml
id: v2_undertow_evards_black_tentacles
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: save
save: strSave
damage: 3d6
damageType: bludgeoning
range: 90
area: cube 20
onSave: none
condition: Restrained 10
modifiers: {"speedCap":0,"attackDisadvantage":"*","incomingAdvantage":"*"}
duration: 10
zoneTrigger: again
note: Difficult terrain. Release the condition on escape.
icon: tentacles-skull
```

Tentacles fill a 20-foot square within 90 feet as difficult terrain. Creatures there take 3d6 bludgeoning damage and are restrained on a failed Strength save.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#evard's%20black%20tentacles_xphb).

---

### Doomtide

```yaml
id: v2_undertow_doomtide
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Heroes of Faerûn)
activation: action
concentration: true
use: save
save: wisSave
damage: 5d6
damageType: psychic
range: 120
area: sphere 20
onSave: none
condition: Doomtide 1
modifiers: {"nextSavePenalty":"1d6"}
duration: 10
zoneTrigger: again
note: Move the darkness each turn and apply the penalty to further saves.
icon: dark-squad
```

A 20-foot-radius sphere of magical darkness within 120 feet drifts each turn. Creatures in it take 5d6 psychic damage and subtract 1d6 from saves on a failed Wisdom save.

Source reference: [D&D 5e (Heroes of Faerûn) on 5e.tools](https://5e.tools/spells.html#doomtide_frhof).

---

### Crushing Depths

```yaml
id: v2_undertow_crushing_depths
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: All Beneath the Yonder Seas and Streams
activation: action
concentration: true
use: save
save: strSave
range: 30
area: cube 20
duration: 10
condition: Blinded and restrained 10
modifiers: {"speedCap":0,"attackDisadvantage":"*","incomingAdvantage":"*","startDamage":{"dice":"1d6","damageType":"bludgeoning"}}
icon: weight-crush
```

Deep-sea pressure fills a 20-foot cube within 30 feet. Creatures there are blinded and restrained on a failed Strength save and take 1d6 bludgeoning damage each turn.

Source reference: [All Beneath the Yonder Seas and Streams on 5e.tools](https://5e.tools/spells.html#crushing%20depths_abyss).

---

### Drown

```yaml
id: v2_undertow_drown
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: All Beneath the Yonder Seas and Streams
activation: action
concentration: true
use: roll
toHit: 12d8
note: Compare with current HP. If covered, mark suffocation until a successful Constitution save.
icon: at-sea
```

Roll 12d8: a creature within 60 feet with that many hit points or fewer can't breathe or speak and begins suffocating until it succeeds on a Constitution save.

Source reference: [All Beneath the Yonder Seas and Streams on 5e.tools](https://5e.tools/spells.html#drown_abyss).

---

### Tentacle Lash

```yaml
id: v2_undertow_tentacle_lash
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Heliana's Guide to Monster Hunting
activation: action
concentration: true
use: attack
toHit: 1d20 + @spellAttack
damage: 5d8
damageType: bludgeoning
range: 30
sustain: true
focusRounds: 10
traits: ["melee","spell"]
condition: Prone
save: strSave
options: [{"name":"Prone","condition":"Prone"},{"name":"Shoved","condition":"Shoved"},{"name":"Disarmed","condition":"Disarmed"}]
note: Move a shoved creature or drop the weapon by hand.
icon: tentacle-strike
```

Your arm becomes a 30-foot tentacle. Each turn, a melee spell attack deals 5d8 bludgeoning damage and can knock prone, shove or disarm the target on a failed Strength save.

Source reference: [Heliana's Guide to Monster Hunting on 5e.tools](https://5e.tools/spells.html#tentacle%20lash_helianasguidetomonsterhunting).

---

### Enervation

```yaml
id: v2_undertow_enervation
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: action
concentration: true
use: save
save: dexSave
damage: 4d8
damageType: necrotic
range: 60
onSave: none
play: {"drain":"heal"}
condition: Enervated 10
note: Repeat the drain and restore half the damage each turn while held.
icon: life-tap
```

A tendril of darkness drains a creature within 60 feet for 4d8 necrotic damage each turn on a failed Dexterity save, and you regain half the damage dealt.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#enervation_xge).

---

### Portal to the Depths

```yaml
id: v2_undertow_portal_to_the_depths
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: All Beneath the Yonder Seas and Streams
activation: action
concentration: true
use: save
save: conSave
damage: 4d6
damageType: cold
range: 30
area: sphere 20
onSave: half
duration: 10
condition: Stunned 1
modifiers: {"speedCap":0,"incomingAdvantage":"*"}
note: Resolve only for creatures falling through. Lower each by 50 feet.
icon: octopus
```

A 20-foot-radius portal within 30 feet opens onto the deep ocean. Creatures that fall in take 4d6 cold damage, sink 50 feet and are stunned on a failed Constitution save.

Source reference: [All Beneath the Yonder Seas and Streams on 5e.tools](https://5e.tools/spells.html#portal%20to%20the%20depths_abyss).

---

### Eyebite

```yaml
id: v2_undertow_eyebite
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: save
save: wisSave
range: 60
condition: Asleep 10
options: [{"name":"Asleep","condition":"Asleep","modifiers":{"speedCap":0,"incomingAdvantage":"*"}},{"name":"Panicked","condition":"Panicked","modifiers":{"attackDisadvantage":"*"}},{"name":"Sickened","condition":"Sickened","modifiers":{"attackDisadvantage":"*"}}]
note: Resolve further targets by hand during the same minute.
icon: bleeding-eye
```

For up to 1 minute, each turn one creature within 60 feet falls asleep, panics or sickens on a failed Wisdom save.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#eyebite_xphb).

---

### Pressure Sphere

```yaml
id: v2_undertow_pressure_sphere
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Belzor's Magical Manifesto
activation: action
concentration: true
use: effect
condition: Holding breath 10
range: 120
modifiers: {"repeatSave":"end"}
damage: 6d10
damageType: bludgeoning
save: dexSave
note: Repeat the damage by hand on subsequent bonus actions.
icon: weight
```

Crushing water surrounds a creature's head within 120 feet for 6d10 bludgeoning damage, again as a bonus action each turn. It holds its breath until a Dexterity save frees it.

Source reference: [Belzor's Magical Manifesto on 5e.tools](https://5e.tools/spells.html#pressure%20sphere_belzormm).

---

### Summon Leviathan Avatar

```yaml
id: v2_undertow_summon_leviathan_avatar
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Northlands Worldbook
activation: action
concentration: true
use: effect
range: 120
summon: {"op":"create","key":"leviathan","name":"Leviathan Avatar","rounds":600,"max":1,"ac":"16","maxHp":"80","speed":"60","attacks":[{"id":"strike","name":"Strike","range":15,"roll":"1d20 + @spellAttack","amount":"3d10 + 6","damageType":"bludgeoning"}]}
note: Practice stat block. Adjust the summoned token for the form you choose.
icon: sea-serpent
play: {"summonIcon":"sea-serpent"}
```

A leviathan spirit appears in water within 120 feet and fights for you, acting right after your turn.

Source reference: [Kobold Press Northlands Worldbook on 5e.tools](https://5e.tools/spells.html#summon%20leviathan%20avatar_northlandsworldbook).

---

### Undertow

```yaml
id: v2_undertow_undertow
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: The Compendium of Forgotten Secrets Awakening
activation: action
concentration: true
use: save
save: dexSave
range: 120
condition: Drowning
note: Lower the target 60 feet. Add exhaustion each turn until it surfaces.
icon: black-sea
```

A watery abyss opens under a creature within 120 feet. On a failed Dexterity save it's dragged 60 feet down to drown, gaining exhaustion each turn until it reaches the surface.

Source reference: [The Compendium of Forgotten Secrets Awakening on 5e.tools](https://5e.tools/spells.html#undertow_cofsa).

---

### Leviathan's Maw

```yaml
id: v2_undertow_leviathans_maw
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: All Beneath the Yonder Seas and Streams
activation: action
concentration: true
use: save
save: dexSave
damage: 12d6
damageType: force
range: 90
area: sphere 20
onSave: half
transientArea: true
condition: Banished 10
modifiers: {"absent":true}
icon: shark-jaws
```

Leviathan jaws erupt in a 20-foot-radius cylinder within 90 feet for 12d6 force damage and banish creatures that fail a Dexterity save, or half damage on a success.

Source reference: [All Beneath the Yonder Seas and Streams on 5e.tools](https://5e.tools/spells.html#leviathan's%20maw_abyss).

---

### Echoes of the Deep

```yaml
id: v2_undertow_echoes_of_the_deep
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: All Beneath the Yonder Seas and Streams
activation: action
concentration: true
use: effect
condition: Blinded, deafened and suffocating 10
modifiers: {"attackDisadvantage":"*","incomingAdvantage":"*","startDamage":{"dice":"6d6","damageType":"psychic"}}
area: sphere 60
chooseTargets: 10
transientArea: true
note: Remove from creatures that see through the illusion.
icon: echo-ripples
```

Up to ten creatures within 60 feet believe they've been dragged into the deepest trench: blinded, deafened, suffocating and taking 6d6 psychic damage each turn until they see through it.

Source reference: [All Beneath the Yonder Seas and Streams on 5e.tools](https://5e.tools/spells.html#echoes%20of%20the%20deep_abyss).


