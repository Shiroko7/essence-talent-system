# Crafting Cultivation Path

Tradition: Immortal
Concept: Create and enhance magic items, build constructs and vehicles, and keep mounts and fortifications in the fight.
Facets: Magic Items, Buildings, Constructs, Mounts, Vehicles

### Melee Weapon Creation and Enhancement I

```yaml
id: crafting_initiate_melee_enhancement
tier: initiate
series: crafting_melee_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: sword-mold
passive: {"craftCreation":"melee","craftEnhancement":{"kind":"melee","max":1}}
```

With the appropriate tools and materials, you can create magic melee weapons of Initiate tier. You can also give a melee weapon a bonus of up to +1 to attack and damage rolls with that weapon. Only the highest such enhancement applies.

---

### Armor Creation and Enhancement I

```yaml
id: crafting_initiate_armor_enhancement
tier: initiate
series: crafting_armor_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: armor-blueprint
passive: {"craftCreation":"armor","craftEnhancement":{"kind":"armor","max":1}}
```

With the appropriate tools and materials, you can create magic armor of Initiate tier. You can also give a suit of armor a bonus of up to +1 to the wearer’s AC. Only the highest such enhancement applies.

---

### Ranged Weapon Creation and Enhancement I

```yaml
id: crafting_initiate_ranged_enhancement
tier: initiate
series: crafting_ranged_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: bow-arrow
passive: {"craftCreation":"ranged","craftEnhancement":{"kind":"ranged","max":1}}
```

With the appropriate tools and materials, you can create magic ranged weapons of Initiate tier. You can also give a ranged weapon a bonus of up to +1 to attack and damage rolls with that weapon. Only the highest such enhancement applies.

---

### Spell Item Creation and Enhancement I

```yaml
id: crafting_initiate_spell_enhancement
tier: initiate
series: crafting_spell_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: spell-book
passive: {"craftCreation":"spell","craftEnhancement":{"kind":"spell","max":1}}
```

With the appropriate tools and materials, you can create magic spellcasting items of Initiate tier. You can also give a spellcasting item a bonus of up to +1 to spell attack rolls and spell save DCs when casting through it. Only the highest such enhancement applies.

---

### Vehicle Creation I

```yaml
id: crafting_initiate_vehicle_creation
tier: initiate
series: crafting_vehicle_creation
stages: replace
facets: vehicles
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: old-wagon
passive: {"craftCreation":"vehicle"}
```

With the appropriate tools and materials, you can create vehicles of Initiate tier. Projects at this tier include a freight wagon or a rowboat.

---

### Construct Creation I

```yaml
id: crafting_initiate_construct_creation
tier: initiate
series: crafting_construct_creation
stages: replace
facets: constructs, mounts
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: clockwork
passive: {"craftCreation":"construct"}
```

With the appropriate tools and materials, you can create Constructs of Initiate tier. Projects at this tier include a wind-up messenger or a clockwork bird.

---

### Winch Bolt

```yaml
id: crafting_initiate_winch_bolt
tier: initiate
facets: magic-items, buildings, vehicles
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
activation: action
icon: aerodynamic-harpoon
use: save
save: strSave
range: 30
damage: 1d8
damageType: piercing
onSave: none
play: {"push":{"feet":15,"pull":true,"maxSize":2}}
```

As an action, fire a barbed bolt on a retracting cable at a creature you can see within 30 feet. On a failed Strength saving throw, the target takes 1d8 piercing damage. If it is Large or smaller, the winch also pulls it up to 15 feet straight toward you. On a success, it shakes the bolt loose and suffers no effect.

---

### Ablative Plating

```yaml
id: crafting_initiate_ablative_plating
tier: initiate
facets: magic-items, buildings, constructs, mounts, vehicles
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
activation: reaction
icon: auto-repair
iconRole: protection
use: roll
range: 30
toHit: 2d8 + @castMod
note: When you or an ally within 30 feet takes damage, reduce the damage by this roll. You can also protect a mount, Construct, vehicle or structure.
```

When you or an ally you can see within 30 feet takes damage, use your reaction to snap a plate of force over the point of impact. The plate shatters, reducing the damage by 2d8 + your Essence ability modifier. You can also protect a mount, Construct, vehicle or section of a structure in range.

---

### Melee Weapon Creation and Enhancement II

```yaml
id: crafting_adept_melee_enhancement
tier: adept
series: crafting_melee_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: battle-axe
passive: {"craftCreation":"melee","craftEnhancement":{"kind":"melee","max":2}}
```

With the appropriate tools and materials, you can create magic melee weapons of Adept tier or lower. You can also give a melee weapon a bonus of up to +2 to attack and damage rolls with that weapon. Only the highest such enhancement applies.

---

### Armor Creation and Enhancement II

```yaml
id: crafting_adept_armor_enhancement
tier: adept
series: crafting_armor_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: chain-mail
passive: {"craftCreation":"armor","craftEnhancement":{"kind":"armor","max":2}}
```

With the appropriate tools and materials, you can create magic armor of Adept tier or lower. You can also give a suit of armor a bonus of up to +2 to the wearer’s AC. Only the highest such enhancement applies.

---

### Ranged Weapon Creation and Enhancement II

```yaml
id: crafting_adept_ranged_enhancement
tier: adept
series: crafting_ranged_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: crossbow
passive: {"craftCreation":"ranged","craftEnhancement":{"kind":"ranged","max":2}}
```

With the appropriate tools and materials, you can create magic ranged weapons of Adept tier or lower. You can also give a ranged weapon a bonus of up to +2 to attack and damage rolls with that weapon. Only the highest such enhancement applies.

---

### Spell Item Creation and Enhancement II

```yaml
id: crafting_adept_spell_enhancement
tier: adept
series: crafting_spell_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: orb-wand
passive: {"craftCreation":"spell","craftEnhancement":{"kind":"spell","max":2}}
```

With the appropriate tools and materials, you can create magic spellcasting items of Adept tier or lower. You can also give a spellcasting item a bonus of up to +2 to spell attack rolls and spell save DCs when casting through it. Only the highest such enhancement applies.

---

### Vehicle Creation II

```yaml
id: crafting_adept_vehicle_creation
tier: adept
series: crafting_vehicle_creation
stages: replace
facets: vehicles
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: chariot
passive: {"craftCreation":"vehicle"}
```

With the appropriate tools and materials, you can create vehicles of Adept tier or lower. Projects at this tier include a war chariot or a powered cargo skiff.

---

### Construct Creation II

```yaml
id: crafting_adept_construct_creation
tier: adept
series: crafting_construct_creation
stages: replace
facets: constructs, mounts
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: robot-grab
passive: {"craftCreation":"construct"}
```

With the appropriate tools and materials, you can create Constructs of Adept tier or lower. Projects at this tier include a workshop porter or a mechanical pack animal.

---

### Overclock

```yaml
id: crafting_adept_overclock
tier: adept
facets: magic-items, constructs, mounts, vehicles
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
activation: bonus action
icon: battery-100
use: effect
range: 30
condition: Overclock 1
endsOn: targetEnd
modifiers: {"attackDie":"1d6","nextHit":{"trait":"*","damage":"3d8"}}
play: {"interaction":{"kind":"piece"}}
```

As a bonus action, drive a surge of power through your gear or that of one ally you can see within 30 feet, including a Construct or mount. The target adds 1d6 to its attack rolls until the end of its next turn. The first time it hits, the attack deals an extra 3d8 damage of the attack’s type and the surge ends.

---

### Field Repair

```yaml
id: crafting_initiate_field_repair
tier: adept
facets: magic-items, buildings, constructs, mounts, vehicles
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: monkey-wrench
iconRole: healing
passive: {"repairHealing":2}
```

When a repair tool check restores hit points, double the check total for healing only, up to the target’s missing hit points. Compare the original total to any DC. For example, a 16 still checks against the DC as 16 and restores up to 32 HP. This has no effect on stabilization or repairs that use a separate healing roll.

---

### Breach Charge

```yaml
id: crafting_adept_breach_charge
tier: adept
facets: buildings, vehicles
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
activation: action
icon: claymore-explosive
use: save
save: dexSave
damage: 5d8
damageType: force
onSave: half
range: 60
area: sphere 10
transientArea: true
includeSelf: true
areaColor: "#f59e0b"
note: Unattended objects and structures in the blast take the full damage without a save.
```

As an action, hurl a shaped charge at a point you can see within 60 feet. Each creature within 10 feet of that point makes a Dexterity saving throw, taking 5d8 force damage on a failure or half as much on a success. Unattended objects and structures in the blast take the full damage.

---

### Melee Weapon Creation and Enhancement III

```yaml
id: crafting_master_melee_enhancement
tier: master
series: crafting_melee_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: ancient-sword
passive: {"craftCreation":"melee","craftEnhancement":{"kind":"melee","max":3}}
```

With the appropriate tools and materials, you can create magic melee weapons of Master tier or lower. You can also give a melee weapon a bonus of up to +3 to attack and damage rolls with that weapon. Only the highest such enhancement applies.

---

### Armor Creation and Enhancement III

```yaml
id: crafting_master_armor_enhancement
tier: master
series: crafting_armor_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: breastplate
passive: {"craftCreation":"armor","craftEnhancement":{"kind":"armor","max":3}}
```

With the appropriate tools and materials, you can create magic armor of Master tier or lower. You can also give a suit of armor a bonus of up to +3 to the wearer’s AC. Only the highest such enhancement applies.

---

### Ranged Weapon Creation and Enhancement III

```yaml
id: crafting_master_ranged_enhancement
tier: master
series: crafting_ranged_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: barbed-arrow
passive: {"craftCreation":"ranged","craftEnhancement":{"kind":"ranged","max":3}}
```

With the appropriate tools and materials, you can create magic ranged weapons of Master tier or lower. You can also give a ranged weapon a bonus of up to +3 to attack and damage rolls with that weapon. Only the highest such enhancement applies.

---

### Spell Item Creation and Enhancement III

```yaml
id: crafting_master_spell_enhancement
tier: master
series: crafting_spell_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: crystal-wand
passive: {"craftCreation":"spell","craftEnhancement":{"kind":"spell","max":3}}
```

With the appropriate tools and materials, you can create magic spellcasting items of Master tier or lower. You can also give a spellcasting item a bonus of up to +3 to spell attack rolls and spell save DCs when casting through it. Only the highest such enhancement applies.

---

### Vehicle Creation III

```yaml
id: crafting_master_vehicle_creation
tier: master
series: crafting_vehicle_creation
stages: replace
facets: vehicles
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: iron-hulled-warship
passive: {"craftCreation":"vehicle"}
```

With the appropriate tools and materials, you can create vehicles of Master tier or lower. Projects at this tier include an armored siege wagon or a patrol launch.

---

### Construct Creation III

```yaml
id: crafting_master_construct_creation
tier: master
series: crafting_construct_creation
stages: replace
facets: constructs, mounts
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: mecha-mask
passive: {"craftCreation":"construct"}
```

With the appropriate tools and materials, you can create Constructs of Master tier or lower. Projects at this tier include a human-shaped clockwork maid or a guardian puppet.

---

### Interceptor Array

```yaml
id: crafting_master_interceptor_array
tier: master
facets: buildings, constructs, vehicles
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
activation: action
icon: arrows-shield
iconRole: protection
use: effect
range: 60
area: sphere 15
areaColor: "#0891b2"
chooseTargets: 100
includeSelf: true
transientArea: true
condition: Interceptor Array 1
endsOn: source
modifiers: {"incomingDisadvantage":"*","advantageStats":["dexSave"]}
play: {"confirmArea":true}
```

As an action, release a swarm of clockwork interceptors at a point you can see within 60 feet. Choose creatures within 15 feet of that point, including yourself if you are there. An interceptor follows each chosen creature until the start of your next turn. Attack rolls against that creature have disadvantage, and it has advantage on Dexterity saving throws.

---

### Rekindle the Rune

```yaml
id: crafting_master_rekindle_the_rune
tier: master
facets: magic-items
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
activation: action
icon: battery-plus
iconRole: utility
use: roll
toHit: 1d4
note: Return the rolled number of expended charges to the item by hand, up to its maximum.
```

Touch a magic item that normally recovers charges at dawn. It regains 1d4 expended charges, up to its usual maximum. Once rekindled, the item must regain charges normally before this technique can affect it again.

---

### Melee Weapon Creation and Enhancement IV

```yaml
id: crafting_grandmaster_melee_enhancement
tier: grandmaster
series: crafting_melee_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: magic-trident
passive: {"craftCreation":"melee","craftEnhancement":{"kind":"melee","max":4}}
```

With the appropriate tools and materials, you can create magic melee weapons of Grandmaster tier or lower. You can also give a melee weapon a bonus of up to +4 to attack and damage rolls with that weapon. Only the highest such enhancement applies.

---

### Armor Creation and Enhancement IV

```yaml
id: crafting_grandmaster_armor_enhancement
tier: grandmaster
series: crafting_armor_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: layered-armor
passive: {"craftCreation":"armor","craftEnhancement":{"kind":"armor","max":4}}
```

With the appropriate tools and materials, you can create magic armor of Grandmaster tier or lower. You can also give a suit of armor a bonus of up to +4 to the wearer’s AC. Only the highest such enhancement applies.

---

### Ranged Weapon Creation and Enhancement IV

```yaml
id: crafting_grandmaster_ranged_enhancement
tier: grandmaster
series: crafting_ranged_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: bowman
passive: {"craftCreation":"ranged","craftEnhancement":{"kind":"ranged","max":4}}
```

With the appropriate tools and materials, you can create magic ranged weapons of Grandmaster tier or lower. You can also give a ranged weapon a bonus of up to +4 to attack and damage rolls with that weapon. Only the highest such enhancement applies.

---

### Spell Item Creation and Enhancement IV

```yaml
id: crafting_grandmaster_spell_enhancement
tier: grandmaster
series: crafting_spell_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: crescent-staff
passive: {"craftCreation":"spell","craftEnhancement":{"kind":"spell","max":4}}
```

With the appropriate tools and materials, you can create magic spellcasting items of Grandmaster tier or lower. You can also give a spellcasting item a bonus of up to +4 to spell attack rolls and spell save DCs when casting through it. Only the highest such enhancement applies.

---

### Vehicle Creation IV

```yaml
id: crafting_grandmaster_vehicle_creation
tier: grandmaster
series: crafting_vehicle_creation
stages: replace
facets: vehicles
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: air-balloon
passive: {"craftCreation":"vehicle"}
```

With the appropriate tools and materials, you can create vehicles of Grandmaster tier or lower. Projects at this tier include a submersible or a cargo airship.

---

### Construct Creation IV

```yaml
id: crafting_grandmaster_construct_creation
tier: grandmaster
series: crafting_construct_creation
stages: replace
facets: constructs, mounts
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: tracked-robot
passive: {"craftCreation":"construct"}
```

With the appropriate tools and materials, you can create Constructs of Grandmaster tier or lower. Projects at this tier include a sentry golem or a flying mechanical mount.

---

### Melee Weapon Creation and Enhancement V

```yaml
id: crafting_greatgrandmaster_melee_enhancement
tier: greatgrandmaster
series: crafting_melee_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: swords-power
passive: {"craftCreation":"melee","craftEnhancement":{"kind":"melee","max":5,"atLevel":{"level":20,"max":6}}}
```

With the appropriate tools and materials, you can create magic melee weapons of Great Grandmaster tier or lower. You can also give a melee weapon a bonus of up to +5 to attack and damage rolls with that weapon. At level 20, you can give it up to +6. Only the highest such enhancement applies.

---

### Armor Creation and Enhancement V

```yaml
id: crafting_greatgrandmaster_armor_enhancement
tier: greatgrandmaster
series: crafting_armor_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: spiked-armor
passive: {"craftCreation":"armor","craftEnhancement":{"kind":"armor","max":5,"atLevel":{"level":20,"max":6}}}
```

With the appropriate tools and materials, you can create magic armor of Great Grandmaster tier or lower. You can also give a suit of armor a bonus of up to +5 to the wearer’s AC. At level 20, you can give it up to +6. Only the highest such enhancement applies.

---

### Ranged Weapon Creation and Enhancement V

```yaml
id: crafting_greatgrandmaster_ranged_enhancement
tier: greatgrandmaster
series: crafting_ranged_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: supersonic-arrow
passive: {"craftCreation":"ranged","craftEnhancement":{"kind":"ranged","max":5,"atLevel":{"level":20,"max":6}}}
```

With the appropriate tools and materials, you can create magic ranged weapons of Great Grandmaster tier or lower. You can also give a ranged weapon a bonus of up to +5 to attack and damage rolls with that weapon. At level 20, you can give it up to +6. Only the highest such enhancement applies.

---

### Spell Item Creation and Enhancement V

```yaml
id: crafting_greatgrandmaster_spell_enhancement
tier: greatgrandmaster
series: crafting_spell_enhancement
stages: replace
facets: magic-items
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: wizard-staff
passive: {"craftCreation":"spell","craftEnhancement":{"kind":"spell","max":5,"atLevel":{"level":20,"max":6}}}
```

With the appropriate tools and materials, you can create magic spellcasting items of Great Grandmaster tier or lower. You can also give a spellcasting item a bonus of up to +5 to spell attack rolls and spell save DCs when casting through it. At level 20, you can give it up to +6. Only the highest such enhancement applies.

---

### Vehicle Creation V

```yaml
id: crafting_greatgrandmaster_vehicle_creation
tier: greatgrandmaster
series: crafting_vehicle_creation
stages: replace
facets: vehicles
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Marcus Marpheus
location: Sirius
icon: battleship
passive: {"craftCreation":"vehicle"}
```

With the appropriate tools and materials, you can create vehicles of Great Grandmaster tier or lower. Projects at this tier include a flying fortress or a planar dreadnought.

---

### Construct Creation V

```yaml
id: crafting_greatgrandmaster_construct_creation
tier: greatgrandmaster
series: crafting_construct_creation
stages: replace
facets: constructs, mounts
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Hwang Da-bo
location: Sirius
icon: mecha-head
passive: {"craftCreation":"construct"}
```

With the appropriate tools and materials, you can create Constructs of Great Grandmaster tier or lower. Projects at this tier include a colossal gatekeeper or a self-directed siege colossus.

---

### Mending

```yaml
id: v2_alchemy_mending
tier: cantrip
facets: magic-items, buildings, constructs, mounts, vehicles
isActive: false
isPassive: false
isSpell: false
isCantrip: true
activation: extended
author: D&D 5e (PHB 2024)
icon: sewing-needle
traits: ["spell","verbal"]
use: effect
range: 5
condition: Mending 1
play: {"interaction":{"kind":"piece"}}
```

Spend 1 minute repairing one break or tear no larger than 1 foot in any dimension in an object you touch. You can mend a damaged magic item this way. The repair cannot restore lost magic.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#mending_xphb).

---

### Light

```yaml
id: crafting_cantrip_light
tier: cantrip
facets: magic-items, buildings, mounts, vehicles
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: D&D 5e (PHB 2024)
activation: action
icon: old-lantern
iconRole: utility
traits: ["spell","verbal"]
use: effect
range: 5
condition: Light 600
modifiers: {"light":{"bright":20,"dim":40}}
play: {"interaction":{"kind":"piece"}}
note: Light one object. Cover it to block the light. Remove your old light if you cast again.
```

Touch a tool, lantern, harness or other object no larger than Large. For 1 hour it gives off bright light for 20 feet and dim light for another 20 feet. You choose the color. You cannot target an object another creature wears or carries. An opaque cover blocks the light, and recasting ends the previous light.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#light_xphb).

---

### Alarm

```yaml
id: crafting_1st_alarm
tier: 1st
facets: buildings, vehicles
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: extended
icon: ringing-alarm
iconRole: protection
traits: ["spell"]
ritual: true
use: effect
range: 30
area: cube 20
duration: 4800
note: Name who can pass and choose a mental or audible alarm.
```

Spend 1 minute warding an entrance or a 20-foot cube. For 8 hours an uninvited creature entering or touching it alerts you by sound or a mental signal.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#alarm_xphb).

---

### Tenser's Floating Disk

```yaml
id: crafting_1st_tensers_floating_disk
tier: 1st
facets: vehicles
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
icon: metal-disc
iconRole: movement
traits: ["spell"]
ritual: true
use: effect
range: 30
summon: {"op":"create","key":"floating-disk","name":"Floating Disk","rounds":600,"max":1,"replaceExisting":true,"ac":"0","maxHp":"1","speed":"0","attacks":[],"helper":{"appearance":"ufo","leash":100,"carry":500},"movement":{"fly":30}}
note: Move the disk behind its caster. It follows at 20 ft. End it if overloaded or more than 100 ft away.
```

A hovering disk follows you for 1 hour and carries up to 500 pounds. It stays level with the ground, follows when you move beyond 20 feet, and vanishes if you leave it more than 100 feet behind.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#tenser%27s%20floating%20disk_xphb).

---

### Arcane Lock

```yaml
id: crafting_2nd_arcane_lock
tier: 2nd
facets: magic-items, buildings, vehicles
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
icon: triple-lock
iconRole: protection
traits: ["spell"]
use: effect
range: 5
condition: Arcane Lock
play: {"interaction":{"kind":"piece"}}
note: Choose an entrance or container. Record access and the password privately.
```

Seal a closed door, window, gate or container by touch until dispelled. Name who can open it and an optional password that suppresses the lock temporarily. The spell consumes 25 gp of gold dust.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#arcane%20lock_xphb).

---

### Magic Mouth

```yaml
id: crafting_2nd_magic_mouth
tier: 2nd
facets: magic-items, buildings, constructs
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: extended
icon: door-watcher
iconRole: utility
traits: ["spell"]
ritual: true
use: effect
range: 30
condition: Magic Mouth
play: {"interaction":{"kind":"piece"}}
note: Record the message and trigger on the object.
```

Spend 1 minute and 10 gp of jade dust recording a message of up to 25 words in an object. A sight or sound within 30 feet triggers it. It can speak once or repeat whenever triggered.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#magic%20mouth_xphb).

---

### Immovable Object

```yaml
id: crafting_2nd_immovable_object
tier: 2nd
facets: buildings, vehicles
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (EGW)
activation: action
icon: clamp
iconRole: control
traits: ["spell"]
use: effect
range: 5
condition: Immovable Object 600
play: {"interaction":{"kind":"piece"}}
note: Place a fixed anchor. Adjust the duration by hand for a higher slot.
```

With 25 gp of gold dust, fix an object weighing up to 10 pounds in place for 1 hour. You and creatures you designate can move it. A higher slot increases the duration and load it can bear.

Source reference: [D&D 5e (EGW) on 5e.tools](https://5e.tools/spells.html#immovable%20object_egw).

---

### Find Steed

```yaml
id: crafting_2nd_find_steed
tier: 2nd
facets: mounts
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
icon: mounted-knight
iconRole: summon
traits: ["spell"]
use: effect
range: 30
summon: {"op":"create","key":"otherworldly-steed","name":"Steed","max":1,"replaceExisting":true,"rounds":1,"mount":{"sizeFeet":10,"flightRank":4,"flightSpeed":60,"shareHealing":5,"strength":18,"stats":{"dex":12,"con":14,"int":6,"wis":12,"cha":8}},"speed":"60","movement":{},"ac":"10 + @rank","maxHp":"5 + 10 * @rank","attacks":[{"id":"steed-slam","name":"Otherworldly Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d8 + @rank","damageType":"radiant"}],"appearance":"celestial-steed"}
options: [{"name":"Celestial","detail":"Radiant · Healing Touch","summon":{"op":"create","key":"otherworldly-steed","name":"Celestial Steed","max":1,"replaceExisting":true,"rounds":1,"mount":{"sizeFeet":10,"flightRank":4,"flightSpeed":60,"shareHealing":5,"strength":18,"stats":{"dex":12,"con":14,"int":6,"wis":12,"cha":8},"bonus":{"id":"healing-touch","name":"Healing Touch","icon":"healing","kind":"heal","amount":"2d8 + @rank","range":5}},"speed":"60","movement":{},"ac":"10 + @rank","maxHp":"5 + 10 * @rank","attacks":[{"id":"steed-slam","name":"Otherworldly Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d8 + @rank","damageType":"radiant"}],"appearance":"celestial-steed"}},{"name":"Fey","detail":"Psychic · Fey Step","summon":{"op":"create","key":"otherworldly-steed","name":"Fey Steed","max":1,"replaceExisting":true,"rounds":1,"mount":{"sizeFeet":10,"flightRank":4,"flightSpeed":60,"shareHealing":5,"strength":18,"stats":{"dex":12,"con":14,"int":6,"wis":12,"cha":8},"bonus":{"id":"fey-step","name":"Fey Step","icon":"teleport","kind":"teleport","range":60,"note":"Teleport with your rider to an unoccupied space."}},"speed":"60","movement":{},"ac":"10 + @rank","maxHp":"5 + 10 * @rank","attacks":[{"id":"steed-slam","name":"Otherworldly Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d8 + @rank","damageType":"psychic"}],"appearance":"celestial-steed"}},{"name":"Fiend","detail":"Necrotic · Fell Glare","summon":{"op":"create","key":"otherworldly-steed","name":"Fiend Steed","max":1,"replaceExisting":true,"rounds":1,"mount":{"sizeFeet":10,"flightRank":4,"flightSpeed":60,"shareHealing":5,"strength":18,"stats":{"dex":12,"con":14,"int":6,"wis":12,"cha":8},"bonus":{"id":"fell-glare","name":"Fell Glare","icon":"evil-eyes","kind":"save","range":60,"save":"wisSave","dc":"@spellDc","condition":{"name":"Frightened","rounds":1,"endsOn":"sourceEnd","modifiers":{"attackDisadvantage":"*"}}}},"speed":"60","movement":{},"ac":"10 + @rank","maxHp":"5 + 10 * @rank","attacks":[{"id":"steed-slam","name":"Otherworldly Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d8 + @rank","damageType":"necrotic"}],"appearance":"celestial-steed"}}]
note: Choose an origin, then place the mount. Select it to use its gift once per long rest.
```

Call one Large spirit mount in a form you choose. It shares your healing when nearby, has a gift determined by its origin and can fly when summoned with a slot of 4th level or higher.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#find%20steed_xphb).

---

### Homunculus Servant

```yaml
id: crafting_2nd_homunculus_servant
tier: 2nd
facets: constructs, magic-items
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (EFA)
activation: extended
icon: android-mask
iconRole: summon
traits: ["spell"]
ritual: true
use: effect
range: 10
summon: {"op":"create","max":1,"replaceExisting":true,"attacks":[{"id":"force-strike","name":"Force Strike","range":30,"roll":"1d20 + @spellAttack","amount":"1d6 + @rank","damageType":"force"}],"key":"homunculus-servant","name":"Homunculus Servant","rounds":14400,"appearance":"robot-golem","ac":"13","maxHp":"5 + 5 * @rank","speed":"20","movement":{"fly":30},"sightFeet":60,"sizeFeet":2.5,"immune":["poison"],"lasting":true,"strength":4,"stats":{"dex":15,"con":12,"int":10,"wis":10,"cha":7},"blockConditions":["Exhaustion","Poisoned"],"description":"Magic Bond adds the spell level to checks and saves. Use Evasion against Dexterity saves and a reaction to deliver touch spells within 120 ft of your maker."}
note: Acts after its maker. Use its reaction to deliver a touch spell. Account for Evasion on Dexterity saves.
```

Over 1 hour, shape a Tiny flying assistant around a gem worth at least 100 gp. It obeys you and can deliver your touch spells while within 120 feet. You can have one such assistant.

Source reference: [D&D 5e (EFA) on 5e.tools](https://5e.tools/spells.html#homunculus%20servant_efa).

---

### Magic Weapon

```yaml
id: v2_metal_magic_weapon
tier: 2nd
facets: magic-items
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB)
activation: bonus action
concentration: true
use: effect
condition: Magic Weapon 600
range: 5
modifiers: {"strikeBonus":{"trait":"weapon","hit":1,"damage":"1"}}
icon: rune-sword
traits: ["spell"]
iconRole: utility
```

A nonmagical weapon you touch becomes magic, with +1 to attack and damage rolls for 1 hour.

Source reference: [D&D 5e PHB on 5e.tools](https://5e.tools/spells.html#magic%20weapon_phb).

---

### Elemental Weapon

```yaml
id: acid_3rd_level_elemental_weapon
tier: 3rd
facets: magic-items
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
condition: Elemental Weapon 600
range: 5
modifiers: {"strikeBonus":{"trait":"weapon","hit":1,"damage":"1d4"}}
icon: lightning-bow
traits: ["spell"]
iconRole: utility
```

A weapon you touch gains +1 to attack rolls and an extra 1d4 damage of an element you choose for up to 1 hour.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#elemental%20weapon_xphb).

---

### Tiny Servant

```yaml
id: crafting_3rd_tiny_servant
tier: 3rd
facets: constructs
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (XGE)
activation: extended
icon: vintage-robot
iconRole: summon
traits: ["spell"]
use: effect
range: 5
summon: {"op":"create","max":13,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + 5","amount":"1d4 + 3","damageType":"bludgeoning"}],"key":"tiny-servant","name":"Tiny Servant","rounds":4800,"appearance":"robot-golem","ac":"15","maxHp":"10","speed":"30","movement":{},"sightFeet":60,"sizeFeet":2.5,"immune":["poison","psychic"],"count":1,"strength":4,"stats":{"dex":16,"con":10,"int":2,"wis":10,"cha":1},"blockConditions":["Blinded","Charmed","Deafened","Exhaustion","Frightened","Paralyzed","Petrified","Poisoned"],"description":"Blindsight 60 ft. Climbs at walking speed. Takes orders within 120 ft as a bonus action from the maker."}
upcast: {"summonStep":2}
note: Choose a loose Tiny object for each servant. They can climb at their walking speed.
```

Spend 1 minute bringing a loose, nonmagical Tiny object to life for 8 hours. A bonus action gives orders within 120 feet. Each higher spell slot animates two more objects.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#tiny%20servant_xge).

---

### Galder's Tower

```yaml
id: crafting_3rd_galders_tower
tier: 3rd
facets: buildings
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (LLK)
activation: extended
icon: clock-tower
iconRole: utility
traits: ["spell"]
use: effect
range: 30
area: cube 10
duration: 14400
note: Mark a 10-foot-square footprint. Choose the use of each floor at the table.
```

In 10 minutes, raise a furnished two-story tower for 24 hours. Each higher slot adds a story. Repeating the casting in the same place every day for a year makes the tower permanent.

Source reference: [D&D 5e (LLK) on 5e.tools](https://5e.tools/spells.html#galder%27s%20tower_llk).

---

### Fabricate

```yaml
id: metal_4th_level_fabricate
tier: 4th
facets: buildings, constructs, mounts, vehicles
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB 2024)
icon: hammer-nails
shell: true
```

In 10 minutes, turn raw materials within 120 feet into a finished nonmagical object of the same material. Fine work requires the appropriate artisan’s tool proficiency.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#fabricate_xphb).

---

### Ghostly Crew

```yaml
id: v2_navigation_ghostly_crew
tier: 4th
facets: vehicles
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Northlands Worldbook
activation: action
concentration: true
use: effect
condition: Ghostly Crew 4800
play: {"interaction":{"kind":"piece"}}
traits: ["spell"]
range: 5
icon: floating-ghost
```

For up to 8 hours spirits crew a vessel you touch, as long as you stay within 30 feet of it.

Source reference: [Kobold Press Northlands Worldbook on 5e.tools](https://5e.tools/spells.html#ghostly%20crew_northlandsworldbook).

---

### Summon Construct

```yaml
id: crafting_4th_summon_construct
tier: 4th
facets: constructs
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
icon: metal-golem-head
iconRole: summon
traits: ["spell"]
use: effect
range: 90
concentration: true
focusRounds: 600
summon: {"op":"create","max":1,"replaceExisting":true,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d8 + 4 + @rank","damageType":"bludgeoning","attacks":"floor(@rank / 2)"}],"key":"construct-spirit","name":"Construct Spirit · Clay","rounds":600,"appearance":"golem-head","ac":"13 + @rank","maxHp":"40 + 15 * (@rank - 4)","speed":"30","movement":{},"sightFeet":60,"resist":["poison"],"blockConditions":["Charmed","Exhaustion","Frightened","Paralyzed","Poisoned"],"strength":18,"stats":{"dex":10,"con":18,"int":14,"wis":11,"cha":5},"description":"After taking damage from a creature, use a reaction to Slam it if it is within reach."}
options: [{"name":"Clay","detail":"Lashes back when damaged","summon":{"op":"create","max":1,"replaceExisting":true,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d8 + 4 + @rank","damageType":"bludgeoning","attacks":"floor(@rank / 2)"}],"key":"construct-spirit","name":"Construct Spirit · Clay","rounds":600,"appearance":"golem-head","ac":"13 + @rank","maxHp":"40 + 15 * (@rank - 4)","speed":"30","movement":{},"sightFeet":60,"resist":["poison"],"blockConditions":["Charmed","Exhaustion","Frightened","Paralyzed","Poisoned"],"strength":18,"stats":{"dex":10,"con":18,"int":14,"wis":11,"cha":5},"description":"After taking damage from a creature, use a reaction to Slam it if it is within reach."}},{"name":"Metal","detail":"Burns what touches it","summon":{"op":"create","max":1,"replaceExisting":true,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d8 + 4 + @rank","damageType":"bludgeoning","attacks":"floor(@rank / 2)"}],"key":"construct-spirit","name":"Construct Spirit · Metal","rounds":600,"appearance":"metal-golem-head","ac":"13 + @rank","maxHp":"40 + 15 * (@rank - 4)","speed":"30","movement":{},"sightFeet":60,"resist":["poison"],"extras":[{"id":"heated-body","name":"Heated Body","icon":"burning-embers","kind":"effect","range":5,"amount":"1d10","damageType":"fire","activation":"free","note":"Against a creature that hits it with a melee attack or starts its turn grappling it."}],"blockConditions":["Charmed","Exhaustion","Frightened","Paralyzed","Poisoned"],"strength":18,"stats":{"dex":10,"con":18,"int":14,"wis":11,"cha":5}}},{"name":"Stone","detail":"Slows those nearby","summon":{"op":"create","max":1,"replaceExisting":true,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d8 + 4 + @rank","damageType":"bludgeoning","attacks":"floor(@rank / 2)"}],"key":"construct-spirit","name":"Construct Spirit · Stone","rounds":600,"appearance":"rock-golem","ac":"13 + @rank","maxHp":"40 + 15 * (@rank - 4)","speed":"30","movement":{},"sightFeet":60,"resist":["poison"],"extras":[{"id":"stony-lethargy","name":"Stony Lethargy","icon":"stone-pile","kind":"save","save":"wisSave","dc":"@spellDc","onSave":"none","range":10,"activation":"free","condition":{"name":"Stony Lethargy","rounds":1,"modifiers":{"speedFactor":0.5}},"note":"For a creature that starts its turn within 10 ft. No opportunity attacks either."}],"blockConditions":["Charmed","Exhaustion","Frightened","Paralyzed","Poisoned"],"strength":18,"stats":{"dex":10,"con":18,"int":14,"wis":11,"cha":5}}}]
note: Choose its material. Clay retaliates, metal radiates heat and stone slows nearby creatures.
```

With a lockbox worth 400 gp, call a spirit in a clay, metal or stone body. For up to 1 hour it follows your orders and acts after you. Its durability and attacks scale with the slot.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#summon%20construct_xphb).

---

### Animate Objects

```yaml
id: metal_5th_level_animate_objects
tier: 5th
facets: constructs
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
icon: robot-golem
iconRole: summon
traits: ["spell"]
use: effect
range: 120
concentration: true
focusRounds: 10
summon: {"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d4 + 3","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"10","speed":"30","movement":{},"sightFeet":30,"sizeFeet":5,"count":1,"limit":{"stat":"castMod","units":1},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}
options: [{"name":"1 Medium or smaller","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d4 + 3","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"10","speed":"30","movement":{},"sightFeet":30,"sizeFeet":5,"count":1,"limit":{"stat":"castMod","units":1},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"2 Medium or smaller","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d4 + 3","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"10","speed":"30","movement":{},"sightFeet":30,"sizeFeet":5,"count":2,"limit":{"stat":"castMod","units":1},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"3 Medium or smaller","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d4 + 3","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"10","speed":"30","movement":{},"sightFeet":30,"sizeFeet":5,"count":3,"limit":{"stat":"castMod","units":1},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"4 Medium or smaller","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d4 + 3","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"10","speed":"30","movement":{},"sightFeet":30,"sizeFeet":5,"count":4,"limit":{"stat":"castMod","units":1},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"5 Medium or smaller","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d4 + 3","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"10","speed":"30","movement":{},"sightFeet":30,"sizeFeet":5,"count":5,"limit":{"stat":"castMod","units":1},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"6 Medium or smaller","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d4 + 3","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"10","speed":"30","movement":{},"sightFeet":30,"sizeFeet":5,"count":6,"limit":{"stat":"castMod","units":1},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"7 Medium or smaller","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d4 + 3","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"10","speed":"30","movement":{},"sightFeet":30,"sizeFeet":5,"count":7,"limit":{"stat":"castMod","units":1},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"8 Medium or smaller","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d4 + 3","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"10","speed":"30","movement":{},"sightFeet":30,"sizeFeet":5,"count":8,"limit":{"stat":"castMod","units":1},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"9 Medium or smaller","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d4 + 3","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"10","speed":"30","movement":{},"sightFeet":30,"sizeFeet":5,"count":9,"limit":{"stat":"castMod","units":1},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"10 Medium or smaller","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"1d4 + 3","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"10","speed":"30","movement":{},"sightFeet":30,"sizeFeet":5,"count":10,"limit":{"stat":"castMod","units":1},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"1 Large","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"2d6 + 3 + @castMod","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"20","speed":"30","movement":{},"sightFeet":30,"sizeFeet":10,"count":1,"limit":{"stat":"castMod","units":2},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"2 Large","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"2d6 + 3 + @castMod","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"20","speed":"30","movement":{},"sightFeet":30,"sizeFeet":10,"count":2,"limit":{"stat":"castMod","units":2},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"3 Large","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"2d6 + 3 + @castMod","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"20","speed":"30","movement":{},"sightFeet":30,"sizeFeet":10,"count":3,"limit":{"stat":"castMod","units":2},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"4 Large","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"2d6 + 3 + @castMod","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"20","speed":"30","movement":{},"sightFeet":30,"sizeFeet":10,"count":4,"limit":{"stat":"castMod","units":2},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"5 Large","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"2d6 + 3 + @castMod","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"20","speed":"30","movement":{},"sightFeet":30,"sizeFeet":10,"count":5,"limit":{"stat":"castMod","units":2},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"1 Huge","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"2d12 + 3 + @castMod","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"40","speed":"30","movement":{},"sightFeet":30,"sizeFeet":15,"count":1,"limit":{"stat":"castMod","units":3},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"2 Huge","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"2d12 + 3 + @castMod","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"40","speed":"30","movement":{},"sightFeet":30,"sizeFeet":15,"count":2,"limit":{"stat":"castMod","units":3},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}},{"name":"3 Huge","summon":{"op":"create","max":10,"attacks":[{"id":"slam","name":"Slam","range":5,"roll":"1d20 + @spellAttack","amount":"2d12 + 3 + @castMod","damageType":"force"}],"key":"animated-object","name":"Animated Object","rounds":10,"appearance":"robot-golem","ac":"15","maxHp":"40","speed":"30","movement":{},"sightFeet":30,"sizeFeet":15,"count":3,"limit":{"stat":"castMod","units":3},"strength":16,"stats":{"dex":10,"con":10,"int":3,"wis":3,"cha":1}}}]
upcast: {"summonDice":1}
note: Choose how many objects to animate, then place them together. Use a bonus action to command them.
```

For up to 1 minute, animate loose nonmagical objects within 120 feet. They cannot be worn, carried, fixed in place or Gargantuan. Your spellcasting ability modifier sets the limit. Each Medium or smaller object counts as one, a Large object as two and a Huge object as three. They act after you.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#animate%20objects_xphb).

---

### Create Spelljamming Helm

```yaml
id: crafting_5th_create_spelljamming_helm
tier: 5th
facets: magic-items, vehicles
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (AAG)
activation: action
icon: armchair
iconRole: utility
traits: ["spell","verbal"]
use: effect
range: 5
condition: Spelljamming Helm
play: {"interaction":{"kind":"piece"}}
note: Consume the crystal rod, then record the helm on the ship. The pilot still needs to attune to it.
```

Touch an empty chair no larger than Large. A crystal rod worth at least 5,000 gp is consumed as you turn the chair into a spelljamming helm, the magic item a pilot uses to fly a ship through space.

Source reference: [D&D 5e (Astral Adventurer’s Guide) on 5e.tools](https://5e.tools/spells.html#create%20spelljamming%20helm_aag).

---

### Create Homunculus

```yaml
id: v2_alchemy_create_homunculus
tier: 6th
facets: constructs
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (XGE)
icon: imp
use: effect
range: 5
traits: ["spell"]
note: A bite calls for a DC 10 Constitution save against poison. Manage the poison, sleep and transfer of Hit Dice at the table.
summon: {"op":"create","key":"homunculus","name":"Homunculus","rounds":1,"lasting":true,"appearance":"imp","max":1,"ac":"13","maxHp":"5","speed":"20","sizeFeet":2.5,"movement":{"fly":40},"sightFeet":60,"immune":["poison"],"blockConditions":["Charmed","Poisoned"],"attacks":[{"id":"bite","name":"Bite","roll":"1d20 + 4","amount":"1","damageType":"piercing","range":5}],"strength":4,"stats":{"dex":15,"con":11,"int":10,"wis":10,"cha":7},"boundToLife":true}
```

Over 1 hour, you bleed onto prepared components and turn them into a homunculus, a construct companion that dies if you die. After a long rest, you can give it some of your Hit Dice as hit points.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#create%20homunculus_xge).

---

### Guards and Wards

```yaml
id: crafting_6th_guards_and_wards
tier: 6th
facets: buildings
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: extended
icon: locked-fortress
iconRole: protection
traits: ["spell"]
use: effect
range: 5
area: cube 50
duration: 14400
note: Mark the footprint. Record the affected floors, passages, extra ward and access rules with the DM.
```

Over 1 hour ward up to 2,500 square feet of a building for 24 hours. Doors lock, stairs fill with webs, and fog confuses intruders. Set exceptions and a password. Daily castings for a year can make the wards permanent.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#guards%20and%20wards_xphb).

---

### Drawmij's Instant Summons

```yaml
id: crafting_6th_drawmijs_instant_summons
tier: 6th
facets: magic-items
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: extended
icon: gem-chain
iconRole: utility
traits: ["spell"]
use: effect
range: 5
ritual: true
condition: Instant Summons
play: {"interaction":{"kind":"piece"}}
note: Link one sapphire to this item. Remove the link when the sapphire breaks.
```

During 1 minute, link a small object to a sapphire worth at least 1,000 gp. Crush it later to call the item into your hand across any distance. If someone holds or carries it, you learn who has it and where they are instead.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#drawmij%27s%20instant%20summons_xphb).

---

### Simulacrum

```yaml
id: crafting_7th_simulacrum
tier: 7th
facets: constructs
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: extended
icon: azul-flake
iconRole: summon
shell: true
```

Keep a Beast or Humanoid within 10 feet for 12 hours. Touch it and an equal-sized pile of snow or ice, consuming 1,500 gp of powdered ruby. The obedient Construct has half the original’s maximum HP. It acts on your turn, cannot rest, gain levels or cast Simulacrum, and vanishes at 0 HP or when you cast this spell again. During a Long Rest you can repair it within 5 feet for 100 gp per HP.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#simulacrum_xphb).

---

### Mighty Fortress

```yaml
id: v2_earth_mighty_fortress
tier: 8th
facets: buildings
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (XGE)
icon: castle
use: effect
range: 5280
area: cube 120
note: Mark the footprint. Place towers and servants separately.
```

A stone fortress 120 feet on a side rises within 1 mile, complete with towers and servants. It becomes permanent if cast every 7 days for a year.

Source reference: [D&D 5e (XGE) on 5e.tools](https://5e.tools/spells.html#mighty%20fortress_xge).

---

### Awaken Construct

```yaml
id: crafting_9th_awaken_construct
tier: 9th
facets: constructs
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Blackstaff's Book of 1000 Spells
activation: extended
icon: cyborg-face
iconRole: utility
shell: true
```

Spend 8 hours preparing the brain of a humanoid dead for less than 24 hours with 10,000 gp of alchemical reagents. Touch a Large or smaller Construct to give it a mind of its own, consuming the brain. Roll 2d6 + 6 separately for its Intelligence, Wisdom and Charisma. It starts friendly and is charmed by you for 30 days or until you or your companions harm it. When the charm ends, its treatment shapes whether it stays friendly.

Source reference: [Blackstaff's Book of 1000 Spells on 5e.tools](https://5e.tools/spells.html#awaken%20construct_bb1000s).
