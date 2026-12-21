# Providence Cultivation Path

Tradition: Divine
Concept: Ilmater’s endurance, hope, martyrdom, protection, and freedom from bonds.
Facets: Endurance, Martyrdom, Wards

### Spare the Dying

```yaml
id: providence_cantrip_spare_the_dying
tier: cantrip
facets: endurance
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Cleric / Necromancy
activation: action
use: effect
range: 15
rangeSteps: {"stat":"level","steps":[{"at":5,"feet":30},{"at":11,"feet":60},{"at":17,"feet":120}]}
traits: ["spell","verbal"]
condition: Stable
modifiers: {"stable":true}
icon: half-heart
```

Stabilize a living creature at 0 hit points. Your range starts at 15 feet and increases with your total level. It reaches 30 feet at level 5, 60 feet at level 11, and 120 feet at level 17.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#spare%20the%20dying_xphb).

---

### Unbroken Spirit

```yaml
id: providence_initiate_unbroken_spirit
tier: initiate
facets: endurance
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Order of the Broken Arrow (Ilmater)
location: Leatrux
passive: {"aura":15,"saveDie":{"die":"1d4","against":["Frightened","Charmed","Death"]}}
icon: templar-heart
```

Your resolve remains steadfast under trial. When you or an ally within 15 feet makes a saving throw against being frightened or charmed, or rolls a death saving throw, the creature adds a d4 to the result. Additionally, when you are below half your maximum hit points, your movement speed cannot be reduced by difficult terrain.

---

### Touch of Respite

```yaml
id: providence_initiate_touch_of_respite
tier: initiate
facets: endurance
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Ilmater / Portfolio (Endurance)
location: Leatrux
activation: action
use: effect
damage: 1d4
tempHp: true
range: 5
note: It may repeat a save against being poisoned or one level of exhaustion.
icon: hand-bandage
```

As an action, you touch a willing creature, granting it immediate relief from minor physical burdens. The target gains **1d4 temporary hit points** and can immediately repeat a saving throw against one condition affecting it: **poisoned** or **one level of exhaustion**. If the target succeeds, the condition or exhaustion level ends.

---

### Boon of Fortitude

```yaml
id: providence_initiate_boon_of_fortitude
tier: initiate
facets: endurance
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Ilmater / Portfolio (Endurance)
location: Leatrux
activation: action
concentration: true
use: effect
range: 60
condition: Boon of Fortitude 10
modifiers: {"saveAdvantage":["Frightened","Charmed"]}
icon: hand-of-god
```

As an action, choose one creature you can see within 60 feet. For up to 1 minute, the target gains **advantage on saving throws against the frightened and charmed conditions**.

Additionally, the target becomes **immune to the stunned and incapacitated conditions** if the effect is caused by pain, torture, or physical trauma (such as damage that causes shock, not magical effects). The target is considered to be acting normally despite grievous physical wounds.

## Adept Tier

---

### Gift of Enduring Faith

```yaml
id: providence_adept_gift_of_enduring_faith
tier: adept
facets: martyrdom
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Ilmater / Portfolio (Endurance)
location: Leatrux
activation: action
use: effect
damage: 10d10
heal: true
range: 5
note: You take necrotic damage equal to half of it.
play: {"sacrifice":"necrotic","atZero":["Stable","Exhaustion"]}
icon: shining-heart
```

As an action, you touch a living, willing creature. The target instantly regains **10d10 hit points**. You take **necrotic damage equal to half the number of hit points restored**. If this damage reduces you to 0 hit points, you immediately stabilize, but you gain **one level of exhaustion**.

---

### Endurance of Ilmater

```yaml
id: providence_adept_endurance_of_ilmater
tier: adept
facets: endurance
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Ilmater / Portfolio (Endurance)
location: Leatrux
activation: action
concentration: true
use: effect
damage: 40
tempHp: true
range: 5
condition: Endurance of Ilmater 10
tempHpRounds: 10
modifiers: {"advantageStats":["strSave","conSave"]}
icon: temporary-shield
```

As an action, you touch a willing creature, which gains **40 temporary hit points** for up to 1 minute. While the target has these temporary hit points, it has **advantage on Strength and Constitution saving throws**, and **advantage on death saving throws**.

Additionally, the target **cannot be knocked prone, moved, or grappled** against its will by any nonmagical means.

---

### Wings of Retribution

```yaml
id: providence_master_wings_of_the_martyr
tier: master
facets: endurance, wards
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Kim So-ra
location: Sirius
icon: martyr-wings
activation: bonus action
use: effect
self: true
damage: 4 * @level
tempHp: true
tempHpRounds: 10
condition: Wings of Retribution 10
modifiers: {"whileTempHp":true,"flySpeed":40,"strikeBonus":{"trait":"weapon","damage":"2d8","damageType":"radiant"}}
note: Gain temporary HP equal to four times your level. While they last, fly 40 feet and deal an extra 2d8 radiant damage on every weapon hit. Up to 1 minute, no concentration.
```

As a bonus action, a pair of **golden wings of radiant light** springs from your back. You gain temporary hit points equal to **four times your level** for up to 1 minute. This technique requires no concentration.

While you have these temporary hit points, you have a **flying speed of 40 feet** and your weapon attacks deal an extra **2d8 radiant damage** on a hit.

With each blow the wings absorb, golden feathers scatter and fade. The wings vanish and both benefits end when these temporary hit points run out, expire or are replaced. If you are airborne without another means of flight, you fall.

---

### Martyr’s Flame Aura

```yaml
id: fire_essence_martyrs_flame_aura
tier: master
facets: martyrdom, wards
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Mario (Ilmater's Chosen)
location: Leatrux
concentration: true
activation: action
use: effect
self: true
condition: Martyr's Flame Aura 10
note: Allies within 30 feet resist fire, and gain 2d6 + your Charisma modifier temporary hit points as they enter it or start their turn in it.
modifiers: {"aura":30,"resistDamage":["fire"]}
icon: fire-shrine
```

You wreathe yourself in holy fire for up to 1 minute (requires concentration), creating a 30-foot protective aura centered on you:
- Friendly creatures within the aura gain resistance to fire damage.
- When an ally enters the aura or starts its turn inside it, it gains temporary hit points equal to 2d6 + your Charisma modifier.

The flames warm and protect, never harming your allies.

---

### Liberation’s Gale

```yaml
id: wind_master_essence_liberations_gale
tier: master
facets: wards
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Mario (Ilmater's Chosen)
location: Leatrux
activation: action
use: effect
condition: Unyielding Force 10
area: sphere 60
chooseTargets: 6
includeSelf: true
transientArea: true
note: End one condition on each chosen creature. Track advantage against that condition for 1 minute.
icon: winged-sword
```

A cleansing wind sweeps from you to creatures within 60 feet. Choose up to six targets:
- Each target immediately ends one of the following conditions affecting it: **Blinded**, **Charmed**, **Deafened**, **Frightened**, **Grappled**, **Paralyzed**, **Petrified**, **Poisoned**, **Restrained**, or **Stunned**.
- For 1 minute, those creatures also have advantage on saving throws against those same conditions.

In addition, for 1 minute, you become an unyielding force:
- You cannot be knocked prone, grappled, restrained, paralyzed, stunned, or moved against your will.
- Whenever you hit a creature with a melee attack, you may push it 10 feet or knock it prone.

## Cantrips

---

### Guidance

```yaml
id: providence_cantrip_guidance
tier: cantrip
facets: endurance
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Cleric / Divination
activation: action
concentration: true
use: effect
range: 5
condition: Guidance (+1d4) 10
icon: pointing
```

A willing creature you touch adds 1d4 to ability checks with one skill you choose, for up to 1 minute.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#guidance_xphb).

---

### Resistance

```yaml
id: providence_cantrip_resistance
tier: cantrip
facets: wards
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: Cleric / Abjuration
activation: action
concentration: true
use: effect
range: 5
condition: Resistance (-1d4) 10
icon: round-shield
```

A willing creature you touch reduces damage of one type you choose by 1d4, once per turn, for up to 1 minute.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#resistance_xphb).

## Spells

---

### Beacon of Hope

```yaml
id: providence_3rd_beacon_of_hope
tier: 3rd
facets: endurance
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric (Life & Peace)
activation: action
concentration: true
use: effect
condition: Beacon of Hope 10
modifiers: {"maxHealing":true,"advantageStats":["wisSave"]}
area: sphere 30
chooseTargets: 100
includeSelf: true
transientArea: true
icon: sunrise
```

Any number of creatures within 30 feet have advantage on Wisdom and death saves, and regain maximum hit points from healing, for up to 1 minute.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#beacon%20of%20hope_xphb).

---

### Death Ward

```yaml
id: providence_4th_death_ward
tier: 4th
facets: endurance
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Paladin
activation: action
use: effect
condition: Death Ward 4800
range: 5
modifiers: {"survive":true}
icon: skull-shield
```

The first time a creature you touch would drop to 0 hit points within 8 hours, it drops to 1 instead.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#death%20ward_xphb).

---

### Aid

```yaml
id: providence_2nd_aid
tier: 2nd
facets: endurance
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Paladin
activation: action
use: effect
condition: Aid 4800
modifiers: {"hpBonus":5}
area: sphere 30
chooseTargets: 3
includeSelf: true
transientArea: true
icon: attached-shield
```

Up to three creatures within 30 feet gain 5 to their hit point maximum and current hit points for 8 hours.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#aid_xphb).

---

### Warding Bond

```yaml
id: providence_2nd_warding_bond
tier: 2nd
facets: martyrdom
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Peace Domain
activation: action
use: effect
condition: Warding Bond 600
range: 5
modifiers: {"acBonus":1,"resistDamage":["*"],"mirrorDamage":true,"statDelta":{"strSave":1,"dexSave":1,"conSave":1,"intSave":1,"wisSave":1,"chaSave":1}}
icon: chained-heart
```

A willing creature you touch gains +1 AC and saves and resistance to all damage for 1 hour, and you take the same damage it does.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#warding%20bond_xphb).

---

### Freedom of Movement

```yaml
id: providence_4th_freedom_of_movement
tier: 4th
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Cleric / Paladin
activation: action
use: effect
condition: Freedom of Movement 600
range: 5
modifiers: {"blockConditions":["Paralyzed","Restrained","Slowed"]}
icon: winged-leg
```

For 1 hour a willing creature you touch ignores difficult terrain and can't be paralyzed, restrained or slowed by magic.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#freedom%20of%20movement_xphb).

---

### Agony of the Martyr

```yaml
id: providence_master_agony_of_the_martyr
tier: master
facets: martyrdom
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Ilmater / Portfolio (Endurance)
location: Leatrux
activation: action
concentration: true
use: save
save: wisSave
damage: 4d10
damageType: necrotic
onSave: half
range: 120
condition: Stunned 1
note: The first save has disadvantage. It repeats the save each turn for up to 4 rounds.
focusRounds: 4
play: {"firstDisadvantage":true}
endsOn: source
icon: bleeding-heart
```

As an action, you strike one creature you can see within 120 feet with a beam of gray energy. The target makes a **Wisdom saving throw with disadvantage**. On a failed save, the target takes **4d10 necrotic damage** and is **stunned by blinding pain** until the start of your next turn. On a successful save, the target takes half damage and is not stunned, and the effect ends.

At the start of each of your subsequent turns for up to 4 rounds, the target must repeat the Wisdom saving throw, this time **without disadvantage**. On a failure, the target takes **4d10 necrotic damage** and remains stunned until the start of your next turn. On a success, the target takes half damage, and the effect ends.

## Cantrips

---

### Bless

```yaml
id: v2_providence_bless
tier: 1st
facets: endurance
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: action
concentration: true
use: effect
condition: Bless 10
modifiers: {"attackDie":"1d4","saveDie":{"die":"1d4"}}
area: sphere 30
chooseTargets: 3
includeSelf: true
transientArea: true
icon: holy-grail
```

Up to three creatures within 30 feet add 1d4 to attack rolls and saving throws for up to 1 minute.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#bless_phb).

---

### Heroism

```yaml
id: providence_1st_heroism
tier: 1st
facets: endurance
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Paladin / Cleric (Peace Domain)
activation: action
concentration: true
use: effect
condition: Heroism 10
range: 5
modifiers: {"blockConditions":["Frightened"]}
damage: @castMod
tempHp: true
tempHpRounds: 10
note: Renew these temporary hit points at the start of each turn.
icon: crowned-heart
```

A willing creature you touch is immune to fear and gains temporary hit points equal to your spellcasting modifier each turn for up to 1 minute.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#heroism_xphb).

---

### Fortune Favors the Swift

```yaml
id: wind_adept_fortune_favors_the_swift
tier: adept
facets: endurance
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Wang Dabao
location: Phudara / Isle of Whispers
icon: dice-shield
passive: {"onRankSpend":{"label":"Wind die","count":1}}
```

Whenever you expend a spell slot, you gain a d6 “wind die”. You can add it to one d20 roll before the end of your next turn.

---

## Spells restored from V1

---

### Absorb Elements

```yaml
id: acid_1st_level_absorb_elements
tier: 1st
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: reaction
use: effect
condition: Absorb Elements 1
self: true
options: [{"name":"Acid","modifiers":{"resistDamage":["acid"],"nextHit":{"damage":"1d6","trait":"melee"}}},{"name":"Cold","modifiers":{"resistDamage":["cold"],"nextHit":{"damage":"1d6","trait":"melee"}}},{"name":"Fire","modifiers":{"resistDamage":["fire"],"nextHit":{"damage":"1d6","trait":"melee"}}},{"name":"Lightning","modifiers":{"resistDamage":["lightning"],"nextHit":{"damage":"1d6","trait":"melee"}}},{"name":"Thunder","modifiers":{"resistDamage":["thunder"],"nextHit":{"damage":"1d6","trait":"melee"}}}]
icon: bolt-shield
```

As a reaction to elemental damage, you gain resistance to it, and your next melee hit deals an extra 1d6 of that type.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#absorb%20elements_xge).

---

### Glyph of Warding

```yaml
id: acid_3rd_level_glyph_of_warding
tier: 3rd
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB 2024)
use: save
save: dexSave
damage: 5d8
damageType: elemental
range: 5
onSave: half
area: sphere 20
duration: 10000
zoneTrigger: later
upcast: {"dice":"1d8"}
note: Trigger the explosive glyph when its condition is met. Remove the area afterward. Stored spells are adjudicated separately.
icon: wax-seal
```

You inscribe a glyph that triggers an explosion of 5d8 elemental damage or a stored spell when its condition is met.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#glyph%20of%20warding_xphb).

---

### Leomund's Tiny Hut

```yaml
id: wood_3rd_level_leomunds_tiny_hut
tier: 3rd
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: ritual
author: D&D 5e (PHB 2024)
ritual: true
use: effect
area: sphere 10
duration: 4800
note: The dome blocks passage and spells by table ruling.
icon: house
```

A 10-foot dome forms around you for 8 hours, keeping out creatures, spells and weather.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#leomund's%20tiny%20hut_xphb).

---

### Spirit Guardians

```yaml
id: wood_3rd_level_spirit_guardians
tier: 3rd
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: save
save: wisSave
damage: 3d8
damageType: radiant
condition: Slowed 1
onSave: half
modifiers: {"speedFactor":0.5}
play: {"mobileSave":true,"enemiesOnly":true}
area: sphere 15
duration: 100
upcast: {"dice":"1d8"}
icon: winged-emblem
```

Spirits fill a 15-foot emanation around you for up to 10 minutes. Enemies there have half speed and take 3d8 radiant or necrotic damage on a failed Wisdom save.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#spirit%20guardians_xphb).

---

### Guardian of Faith

```yaml
id: wood_4th_level_guardian_of_faith
tier: 4th
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: save
save: dexSave
damage: 20
damageType: radiant
range: 30
onSave: half
area: sphere 10
duration: 4800
zoneTrigger: later
note: Trigger on entry. Remove the guardian after 60 total damage.
icon: templar-shield
```

A spectral guardian within 30 feet deals 20 radiant damage to enemies that come within 10 feet of it on a failed Dexterity save, up to 60 in total.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#guardian%20of%20faith_xphb).

---

### Planar Ally

```yaml
id: wood_6th_level_planar_ally
tier: 6th
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB 2024)
shell: true
icon: shaking-hands
```

A god or other great power sends a Celestial, Elemental or Fiend to help you, for a price you negotiate.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#planar%20ally_xphb).

---

### Circle of Power

```yaml
id: v2_providence_circle_of_power
tier: 5th
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
condition: Circle of Power 100
modifiers: {"aura":30,"saveAdvantage":["spell","magical"]}
self: true
icon: surrounded-shield
```

Allies in a 30-foot aura have advantage on saves against magic and take no damage on a successful save for up to 10 minutes.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#circle%20of%20power_xphb).

---

### Holy Weapon

```yaml
id: v2_providence_holy_weapon
tier: 5th
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: bonus action
concentration: true
use: effect
condition: Holy Weapon 600
range: 5
modifiers: {"strikeBonus":{"trait":"weapon","damage":"2d8"}}
note: Use on the wielder. Resolve the optional blinding burst separately.
icon: holy-hand-grenade
```

A weapon you touch deals an extra 2d8 radiant damage for up to 1 hour. You can end it to blind nearby enemies.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#holy%20weapon_xge).

---

### Heroes' Feast

```yaml
id: v2_providence_heroes_feast
tier: 6th
facets: endurance
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB 2024)
use: effect
condition: Heroes’ Feast 14400
modifiers: {"blockConditions":["Poisoned","Frightened"]}
area: sphere 30
chooseTargets: 12
includeSelf: true
transientArea: true
note: Apply the feast’s 2d10 HP increase and remove disease and poison at the table.
icon: meal
```

A feast for up to twelve creatures cures disease and poison, grants immunity to poison and fear, and adds 2d10 hit points for 24 hours.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#heroes'%20feast_xphb).

---

### Power Word Fortify

```yaml
id: v2_providence_power_word_fortify
tier: 7th
facets: endurance
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: effect
damage: 120
tempHp: true
area: sphere 60
chooseTargets: 6
includeSelf: true
transientArea: true
play: {"splitAmount":true}
note: Shares the 120 temporary HP evenly among selected creatures.
icon: shieldcomb
```

Up to six creatures within 60 feet share 120 temporary hit points as you divide them.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#power%20word%20fortify_xphb).

---

### Holy Aura

```yaml
id: v2_providence_holy_aura
tier: 8th
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
condition: Holy Aura 10
modifiers: {"incomingDisadvantage":"*","saveAdvantage":["*"]}
area: sphere 30
chooseTargets: 100
includeSelf: true
transientArea: true
icon: angel-outfit
```

Creatures of your choice in a 30-foot aura have advantage on all saves, and attacks against them have disadvantage, for up to 1 minute.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#holy%20aura_xphb).

---

### Perfection

```yaml
id: v2_providence_perfection
tier: 9th
facets: endurance
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
use: effect
condition: Perfection
range: 60
damage: 9999
heal: true
play: {"clear":["Poisoned"]}
note: Set low scores to 18 and choose the archangel blessing at the table.
icon: star-medal
```

A creature within 60 feet is healed to full, cured of poison, has its low ability scores raised to 18, and gains an archangel's blessing.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#perfection_grimhollowpg24).

---

### Phoenix Flames

```yaml
id: v2_providence_phoenix_flames
tier: 9th
facets: martyrdom
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Grim Hollow Player's Guide
activation: action
use: save
save: conSave
damage: 30d6
damageType: radiant
condition: Exhaustion
onSave: half
area: sphere 30
transientArea: true
note: Resolve the caster’s death and return at the table.
icon: flame-claws
```

You burn yourself to death. Creatures in a 30-foot emanation take 30d6 radiant damage and gain exhaustion on a failed Constitution save, and you can return to life.

Source reference: [Grim Hollow Player's Guide on 5e.tools](https://5e.tools/spells.html#phoenix%20flames_grimhollowpg24).

---

### Power Word Shield

```yaml
id: v2_providence_power_word_shield
tier: 7th
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Heliana's Guide to Monster Hunting
activation: reaction
use: effect
condition: Power Word Shield 1
range: 60
modifiers: {"immuneDamage":["bludgeoning","slashing","piercing","force","poison","necrotic","radiant","acid","cold","fire","lightning","thunder"],"saveAdvantage":["*"]}
endsOn: targetEnd
icon: energy-shield
```

A creature within 60 feet is immune to all damage except psychic and has advantage on saves until the end of its next turn.

Source reference: [Heliana's Guide to Monster Hunting on 5e.tools](https://5e.tools/spells.html#power%20word%20shield_helianasguidetomonsterhunting).

---

### Conjure Celestial

```yaml
id: wood_7th_level_conjure_celestial
tier: 7th
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
range: 90
area: sphere 10
duration: 100
note: Choose healing or radiant damage in the pillar and resolve the amount at the table.
icon: sun-priest
```

A pillar of celestial light within 90 feet heals your allies or deals radiant damage to your foes in a 10-foot-radius cylinder for up to 10 minutes.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#conjure%20celestial_xphb).

---

### Consecration

```yaml
id: v2_providence_consecration
tier: 2nd
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
concentration: true
use: effect
damageType: radiant
turnStartDamage: 1d8
area: sphere 15
duration: 10
note: Apply damage to chosen creatures. Difficult terrain for fiends and undead.
icon: holy-symbol
```

Holy light consecrates a 15-foot emanation around you for up to 1 minute. Chosen creatures starting their turn there take 1d8 radiant damage, and the area is difficult terrain for Fiends and Undead.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#consecration_wow).

---

### Guided Prayer

```yaml
id: v2_providence_guided_prayer
tier: 3rd
facets: endurance
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: reaction
use: effect
condition: Guided Prayer 1
modifiers: {"firstAdvantage":true}
heal: true
damage: 8d4 + @castMod
self: true
endsOn: sourceEnd
upcast: {"dice":"2d4"}
icon: prayer-beads
```

As a reaction when you become Bloodied or take damage while Bloodied, you regain 8d4 + your spellcasting modifier hit points and gain advantage on your next attack roll before the end of your next turn.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#guided%20prayer_wow).

---

### Prayer of Mending

```yaml
id: v2_providence_prayer_of_mending
tier: 3rd
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: effect
condition: Prayer of Mending 10
range: 60
modifiers: {"mend":"1d8 + @castMod","mendCharges":5,"mendRange":30}
note: Damage triggers healing, then the ward jumps to the nearest other ally within 30 ft. Up to five heals in 1 minute.
icon: prayer
```

You place a holy ward on an ally within 60 feet for 1 minute. The next time it takes damage, it regains 1d8 + your spellcasting modifier hit points, and the ward jumps to another ally within 30 feet, healing up to five times.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#prayer%20of%20mending_wow).

---

### Divine Shield

```yaml
id: v2_providence_divine_shield
tier: 4th
facets: wards
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: reaction
use: effect
condition: Divine Shield 1
modifiers: {"immuneDamage":["*"]}
self: true
note: Undo any triggering damage already applied.
icon: shield-impact
```

As a reaction when you take damage, you gain immunity to all damage (including the triggering hit) until the start of your next turn, your speed can't be reduced, and nothing can move you against your will.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#divine%20shield_wow).

---

### Holy Nova

```yaml
id: v2_providence_holy_nova
tier: 4th
facets: endurance
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: action
use: save
save: conSave
damage: 5d6
damageType: radiant
onSave: half
area: sphere 30
chooseTargets: 100
includeSelf: true
transientArea: true
play: {"healOthers":"3d6"}
icon: sun
```

Holy light erupts in a 30-foot emanation around you. Chosen creatures take 5d6 radiant damage on a failed Constitution save (or half on a success), while every other creature in the area regains 3d6 hit points.

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#holy%20nova_wow).

---

### Apotheosis

```yaml
id: v2_providence_apotheosis
tier: 9th
facets: endurance
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (World of Warcraft)
activation: bonus action
use: effect
condition: Apotheosis 10
modifiers: {"resistDamage":["bludgeoning","piercing","slashing","radiant"]}
self: true
note: Fly 90 ft. Choose the adjusted slot level for healing and radiant spells.
icon: queen-crown
```

For 1 minute you take a spectral angelic form with a 90-foot fly speed and resistance to bludgeoning, piercing, slashing, and radiant damage. Your leveled spells that heal or deal radiant damage take effect as if cast two slot levels higher (up to 9th).

Source reference: [D&D 5e (World of Warcraft) on 5e.tools](https://5e.tools/spells.html#apotheosis_wow).



