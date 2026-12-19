# Love Cultivation Path

Tradition: Divine
Concept: Sune’s affection, beauty, attraction, devotion, and emotional bonds.

## Cantrips

---

### Attraction/Disdain

```yaml
id: ruin_initiate_attraction_disdain
tier: initiate
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Cyric (source technique; emotional manipulation)
location: Leatrux
activation: action
use: save
save: chaSave
range: 5
condition: Attraction or Disdain 600
options: [{"name":"Attraction","condition":"Attraction"},{"name":"Disdain","condition":"Disdain"}]
note: Adjust social interactions with the affected creature as described.
icon: love-mystery
```

As an action, choose attraction or disdain. The effect lasts 1 hour.

**Attraction.** You touch a creature, which must make a Charisma saving throw. On a failure, any negative emotions it has toward you become positive emotions (hatred becomes love, etc.). Your Charisma score increases by 1d4+2 for interactions with the target.

**Disdain.** You touch a creature and name another creature it knows. The target must make a Charisma saving throw. On a failure, any positive emotions it has toward the named creature become negative emotions. The named creature's Charisma score is reduced by 1d4+2 for interactions with the target.

If the target's emotions are extremely intense, the DM can impose a +1 to +5 bonus to the saving throw.

## Cantrips

---

### Friends

```yaml
id: love_cantrip_friends
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Enchantment / Emotional influence
activation: action
concentration: true
use: save
save: wisSave
range: 10
condition: Charmed 10
icon: heart-inside
```

A creature within 10 feet is charmed for 1 minute on a failed Wisdom save. It knows it was charmed when the spell ends.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#friends_xphb).

## Spells

---

### Calm Emotions

```yaml
id: providence_2nd_calm_emotions
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Peace Domain
activation: action
concentration: true
use: save
save: chaSave
range: 60
area: sphere 20
condition: Calmed 10
options: [{"name":"Resist charm and fear","condition":"Resist charm and fear","modifiers":{"blockConditions":["Charmed","Frightened"]}},{"name":"Indifferent","condition":"Indifferent"}]
transientArea: true
note: Only resolve saves for humanoids.
icon: nested-hearts
```

Humanoids in a 20-foot-radius sphere within 60 feet that fail a Charisma save become immune to charm and fear, or lose hostility toward chosen creatures.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#calm%20emotions_xphb).

---

### Charm Person

```yaml
id: love_1st_charm_person
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Enchantment / Love and emotional influence
activation: action
use: save
save: wisSave
range: 30
condition: Charmed 600
note: Humanoid only. Give advantage if fighting.
icon: charm
```

A Humanoid within 30 feet is charmed by you for 1 hour on a failed Wisdom save, made with advantage if you're fighting it.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#charm%20person_xphb).

---

### Enthrall

```yaml
id: love_2nd_enthrall
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Enchantment / Love and emotional influence
activation: action
concentration: true
use: save
save: wisSave
area: sphere 60
condition: Enthralled 10
chooseTargets: 100
transientArea: true
note: Apply disadvantage on Perception checks to notice anyone else.
icon: surrounded-eye
```

Creatures of your choice within 60 feet that fail a Wisdom save have disadvantage on Perception checks to notice anyone but you for 1 minute.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#enthrall_xphb).

---

### Suggestion

```yaml
id: love_2nd_suggestion
tier: 2nd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Enchantment / Love and emotional influence
activation: action
concentration: true
use: save
save: wisSave
range: 30
condition: Suggestion 4800
icon: chat-bubble
```

A creature within 30 feet that fails a Wisdom save follows a reasonable suggestion of 25 words or fewer for up to 8 hours.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#suggestion_xphb).

---

### Fast Friends

```yaml
id: v2_love_fast_friends
tier: 3rd
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Acquisitions Incorporated)
activation: action
concentration: true
use: save
save: wisSave
range: 30
condition: Charmed 600
note: Humanoid only.
icon: three-friends
```

A humanoid within 30 feet that fails a Wisdom save is charmed for up to 1 hour and gladly performs any services you ask of it.

Source reference: [D&D 5e (Acquisitions Incorporated) on 5e.tools](https://5e.tools/spells.html#fast%20friends_ai).

---

### Charm Monster

```yaml
id: love_4th_charm_monster
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Enchantment / Love and emotional influence
activation: action
use: save
save: wisSave
range: 30
condition: Charmed 600
note: Give advantage if fighting.
icon: monster-grasp
```

A creature within 30 feet is charmed by you for 1 hour on a failed Wisdom save, made with advantage if you're fighting it.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#charm%20monster_xphb).

---

### Antipathy/Sympathy

```yaml
id: love_8th_antipathy_sympathy
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: Enchantment / Love and emotional influence
use: save
save: wisSave
condition: Frightened
options: [{"name":"Frightened","condition":"Frightened","modifiers":{"attackDisadvantage":"*"}},{"name":"Drawn","condition":"Drawn"}]
note: Resolve for affected creatures of the chosen kind. Track the ten days manually.
icon: magnet-man
```

A creature or object repels or attracts a kind of creature you name for 10 days. Those creatures make a Wisdom save or are frightened of it or drawn to it.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#antipathy%2fsympathy_xphb).

---

### Compulsion

```yaml
id: v2_love_compulsion
tier: 4th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
concentration: true
use: save
save: wisSave
area: sphere 30
condition: Compelled 10
modifiers: {"repeatSave":"end"}
chooseTargets: 100
transientArea: true
note: Move affected creatures in your chosen direction on their turns.
icon: walk
```

Creatures of your choice within 30 feet that fail a Wisdom save must move in a direction you choose on each of their turns for up to 1 minute.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#compulsion_phb).

---

### Dominate Person

```yaml
id: v2_love_dominate_person
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
concentration: true
use: save
save: wisSave
range: 60
condition: Charmed 10
note: Direct the target by hand. Repeat the save when damaged.
icon: puppet
```

A Humanoid within 60 feet that fails a Wisdom save is charmed and follows your telepathic commands for up to 1 minute. It repeats the save when it takes damage.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#dominate%20person_phb).

---

### Geas

```yaml
id: v2_love_geas
tier: 5th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB)
use: save
save: wisSave
range: 60
condition: Geas
note: Apply 5d10 psychic damage for disobedience. Remove after 30 days.
icon: handcuffs
```

A creature within 60 feet that fails a Wisdom save must obey a command for 30 days, taking 5d10 psychic damage when it acts against it.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#geas_phb).

---

### Mass Suggestion

```yaml
id: v2_love_mass_suggestion
tier: 6th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
use: save
save: wisSave
area: sphere 60
condition: Suggestion 14400
chooseTargets: 12
transientArea: true
icon: human-pyramid
```

Up to twelve creatures within 60 feet that fail a Wisdom save follow a reasonable suggestion for 24 hours.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#mass%20suggestion_phb).

---

### Vicious Mockery

```yaml
id: torment_cantrip_vicious_mockery
tier: cantrip
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Enchantment / Torment
activation: action
use: save
save: wisSave
damage: 1d6
damageType: psychic
onSave: none
range: 60
condition: Disadvantage on next attack 1
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d6"}
modifiers: {"nextAttackDisadvantage":"*"}
endsOn: targetEnd
icon: tongue
```

A creature within 60 feet takes 1d6 psychic damage on a failed Wisdom save and has disadvantage on its next attack roll.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#vicious%20mockery_xphb).

---

### Tide of Emotions

```yaml
id: water_adept_tide_of_emotions
tier: adept
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Lluvia Tribe
location: Phudara / Isle of Whispers
activation: action
use: save
save: wisSave
area: sphere 30
condition: Overwhelmed 600
options: [{"name":"Calm","condition":"Calm"},{"name":"Fear","condition":"Fear"},{"name":"Joy","condition":"Joy"}]
transientArea: true
icon: opposite-hearts
```

By channelling the ebb and flow of water, you can influence the emotions of others within a 30-foot radius. Choose one emotion (calm, fear, or joy); affected creatures must succeed on a Wisdom saving throw or be overwhelmed by that emotion for 1 hour.

---

## Spells restored from V1

---

### Animal Friendship

```yaml
id: wood_1st_level_animal_friendship
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: save
save: wisSave
range: 30
condition: Charmed 14400
note: Beast only.
icon: paw-heart
```

A Beast within 30 feet is charmed by you for 24 hours on a failed Wisdom save.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#animal%20friendship_xphb).

---

### Speak with Animals

```yaml
id: wood_1st_level_speak_with_animals
tier: 1st
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
ritual: true
use: effect
condition: Speak with Animals 100
self: true
icon: cat
```

For 10 minutes you can talk with Beasts and use Influence skills with them.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#speak%20with%20animals_xphb).

---

### Dominate Beast

```yaml
id: wood_4th_level_dominate_beast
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
range: 60
condition: Charmed 10
note: Direct the target by hand. Repeat the save when damaged.
icon: paw
```

A Beast within 60 feet that fails a Wisdom save is charmed and obeys your commands for up to 1 minute. It repeats the save when it takes damage.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#dominate%20beast_xphb).

---

### Transfix

```yaml
id: v2_love_transfix
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (Arcana Unleashed)
activation: action
concentration: true
use: save
save: chaSave
range: 60
condition: Charmed and incapacitated 10
note: Walk the target toward you each turn.
icon: evil-eyes
```

A creature within 60 feet that fails a Charisma save is charmed and incapacitated for up to 1 minute, walking toward you each turn.

Source reference: [D&D 5e (Arcana Unleashed) on 5e.tools](https://5e.tools/spells.html#transfix_au).

---

### Tether Essence

```yaml
id: v2_love_tether_essence
tier: 7th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (EGW)
activation: action
concentration: true
use: save
save: conSave
area: sphere 60
includeSelf: true
condition: Tether Essence 600
chooseTargets: 2
transientArea: true
note: Choose two. If either saves, clear the tether. If both fail, mirror healing and damage manually.
icon: andromeda-chain
```

Two creatures within 60 feet that both fail a Constitution save share all damage and healing for up to 1 hour.

Source reference: [D&D 5e (EGW) on 5e.tools](https://5e.tools/spells.html#tether%20essence_egw).

---

### Dominate Monster

```yaml
id: v2_love_dominate_monster
tier: 8th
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
condition: Charmed 600
note: Direct the target by hand. Repeat the save when damaged.
icon: devil-mask
```

A creature within 60 feet that fails a Wisdom save is charmed and obeys your telepathic commands for up to 1 hour. It repeats the save when it takes damage.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#dominate%20monster_xphb).

---

### Telepathy

```yaml
id: v2_love_telepathy
tier: 8th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: effect
condition: Telepathy 14400
note: Choose a willing creature on the same plane.
icon: telepathy
```

You and a willing creature you know can speak mind to mind anywhere on the same plane for 24 hours.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#telepathy_xphb).

---

### Obsession

```yaml
id: v2_love_obsession
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: special
author: Abi-Dalzim's Abhorrent Adventurers
use: save
save: chaSave
condition: Obsessed
note: Repeat the save every seven days.
icon: locked-heart
```

A creature whose true name you know fails a Charisma save and becomes obsessed with a person you choose. The obsession deepens every 7 days it fails again.

Source reference: [Abi-Dalzim's Abhorrent Adventurers on 5e.tools](https://5e.tools/spells.html#obsession_abidalzims).

---

### Virus Charm

```yaml
id: v2_love_virus_charm
tier: 9th
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Blackstaff's Book of 1000 Spells
activation: action
use: save
save: wisSave
area: sphere 120
condition: Charmed
chooseTargets: 5
transientArea: true
note: Resolve further spread through conversation by hand.
icon: evil-love
```

Up to five creatures within 120 feet that fail a Wisdom save are charmed by you and spread the charm to others they talk to.

Source reference: [Blackstaff's Book of 1000 Spells on 5e.tools](https://5e.tools/spells.html#virus%20charm_bb1000s).


