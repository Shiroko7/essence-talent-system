# Navigation Cultivation Path

Tradition: Divine
Concept: Reading Selûne's stars, piloting vehicles, and finding a way through land, sea, sky, the depths, and the Astral Plane.
Facets: Travel, Vehicles, Wayfinding, Starlight

### True Bearing

```yaml
id: navigation_initiate_true_bearing
tier: initiate
facets: wayfinding
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
shell: true
icon: compass
```

You always know which way is north, and you can't become lost except by magic. You also know the direction to any place you've been in the last 7 days.

---

### Wanderer's Road

```yaml
id: navigation_initiate_wanderers_road
tier: initiate
facets: travel
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: expansion
domainText: Difficult terrain doesn't slow you in combat either.
icon: stone-path
use: effect
range: 5
condition: Wanderer's Road
play: {"interaction":{"kind":"piece"}}
note: Choose your mount or vehicle. Apply travel and divination rules at the table.
```

Outside combat, difficult terrain doesn't slow you or the creatures traveling with you, whether you travel by land, by water, through the air, or underground. A vehicle you steer gains the same benefit and travels 1 mile per hour faster.

---

### Steady Hand

```yaml
id: navigation_initiate_steady_hand
tier: initiate
facets: vehicles
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
icon: ship-wheel
use: roll
toHit: 1d20 + @strMod + @prof
options: [{"name":"Land vehicle - STR","roll":"1d20 + @strMod + @prof","advantage":false},{"name":"Land vehicle - DEX","roll":"1d20 + @dexMod + @prof","advantage":false},{"name":"Land vehicle - CON","roll":"1d20 + @conMod + @prof","advantage":false},{"name":"Land vehicle - INT","roll":"1d20 + @intMod + @prof","advantage":false},{"name":"Land vehicle - WIS","roll":"1d20 + @wisMod + @prof","advantage":false},{"name":"Land vehicle - CHA","roll":"1d20 + @chaMod + @prof","advantage":false},{"name":"Water vehicle - STR","roll":"1d20 + @strMod + @prof","advantage":false},{"name":"Water vehicle - DEX","roll":"1d20 + @dexMod + @prof","advantage":false},{"name":"Water vehicle - CON","roll":"1d20 + @conMod + @prof","advantage":false},{"name":"Water vehicle - INT","roll":"1d20 + @intMod + @prof","advantage":false},{"name":"Water vehicle - WIS","roll":"1d20 + @wisMod + @prof","advantage":false},{"name":"Water vehicle - CHA","roll":"1d20 + @chaMod + @prof","advantage":false},{"name":"Air vehicle - STR","roll":"1d20 + @strMod + @prof","advantage":false},{"name":"Air vehicle - DEX","roll":"1d20 + @dexMod + @prof","advantage":false},{"name":"Air vehicle - CON","roll":"1d20 + @conMod + @prof","advantage":false},{"name":"Air vehicle - INT","roll":"1d20 + @intMod + @prof","advantage":false},{"name":"Air vehicle - WIS","roll":"1d20 + @wisMod + @prof","advantage":false},{"name":"Air vehicle - CHA","roll":"1d20 + @chaMod + @prof","advantage":false},{"name":"Underground vehicle - STR","roll":"1d20 + @strMod + @prof","advantage":false},{"name":"Underground vehicle - DEX","roll":"1d20 + @dexMod + @prof","advantage":false},{"name":"Underground vehicle - CON","roll":"1d20 + @conMod + @prof","advantage":false},{"name":"Underground vehicle - INT","roll":"1d20 + @intMod + @prof","advantage":false},{"name":"Underground vehicle - WIS","roll":"1d20 + @wisMod + @prof","advantage":false},{"name":"Underground vehicle - CHA","roll":"1d20 + @chaMod + @prof","advantage":false}]
passive: {"checkMinimum":{"LandvehicleProf":1,"WatervehicleProf":1,"AirvehicleProf":1,"UndergroundvehicleProf":1}}
note: Choose the ability called for by the DM. Tool and vehicle rolls include proficiency.
```

You gain proficiency in ability checks to steer vehicles, including wagons, ships, airships, and vehicles built for underground travel.

---

### Storm Navigator

```yaml
id: lightning_initiate_storm_navigator
tier: initiate
facets: wayfinding
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Lei Zhen
location: Phudara / Isle of Whispers
domain: expansion
domainText: The advantage applies in any weather.
icon: windsock
use: roll
toHit: 1d20 + @survival
options: [{"name":"Survival in a storm","roll":"1d20 + @survival","advantage":true},{"name":"Navigator - STR","roll":"1d20 + @strMod + @prof","advantage":false},{"name":"Navigator - DEX","roll":"1d20 + @dexMod + @prof","advantage":false},{"name":"Navigator - CON","roll":"1d20 + @conMod + @prof","advantage":false},{"name":"Navigator - INT","roll":"1d20 + @intMod + @prof","advantage":false},{"name":"Navigator - WIS","roll":"1d20 + @wisMod + @prof","advantage":false},{"name":"Navigator - CHA","roll":"1d20 + @chaMod + @prof","advantage":false}]
passive: {"checkMinimum":{"NavigatorProf":1}}
note: Choose the ability called for by the DM. Tool and vehicle rolls include proficiency.
```

Your understanding of storms helps you predict their patterns and avoid hazards. You gain proficiency in Navigator’s Tools and have advantage on Wisdom (Survival) checks made to navigate or map out sea routes in stormy weather.

---

### Zenith Mark

```yaml
id: navigation_initiate_zenith_mark
tier: initiate
facets: wayfinding
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: expansion
domainText: It works within 1 mile.
domainBonus: {"range":5280}
activation: action
use: save
save: conSave
range: 60
condition: Zenith Mark 600
options: [{"name":"Shining","condition":"Zenith Mark (shining)"},{"name":"Hidden","condition":"Zenith Mark (hidden)"}]
note: Track direction within 1,000 ft. Shining radii are 10 ft bright and 10 ft dim.
icon: star-pupil
```

As an action, you set a tiny star circling a creature you can see within 60 feet. It makes a Constitution saving throw against your essence ability save DC, and a willing creature can choose to fail. On a failure, the star stays with it and marks it for 1 hour: while it's within 1,000 feet of you, you know the direction to it. When you set the mark, choose whether the star shines, shedding bright light in a 10-foot radius and dim light for an additional 10 feet, or stays hidden, so that only you can perceive it.

---

### Watch Star

```yaml
id: navigation_initiate_watch_star
tier: initiate
facets: vehicles
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: expansion
domainText: You also know where aboard the creature is.
activation: action
use: effect
condition: Watch Star 4800
self: true
note: Name the crew and watch for intruders aboard the vessel.
icon: polar-star
```

As an action, you set a star above a vehicle you're aboard and name any creatures that belong there. For 8 hours, when a creature you didn't name comes aboard, you know, and you wake if you're asleep.

---

## Adept Tier

### Thread the Passage

```yaml
id: navigation_adept_thread_the_passage
tier: adept
facets: vehicles
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
activation: reaction
use: roll
toHit: 1d20 + @dexMod + @prof
options: [{"name":"Dexterity","roll":"1d20 + @dexMod + @prof"},{"name":"Wisdom","roll":"1d20 + @wisMod + @prof"},{"name":"Intelligence","roll":"1d20 + @intMod + @prof"}]
icon: crossroad
```

When you fail an ability check to steer a vehicle past a hazard, such as a reef, crosswind, rockfall, or washed-out road, you can use your reaction to glimpse a safer line and reroll the check. You must use the new roll.

---

### Meteor Trail

```yaml
id: navigation_adept_meteor_trail
tier: adept
facets: starlight
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: expansion
domainText: If the attack misses, the target still takes half damage.
domainBonus: {"halfOnMiss":true}
activation: attack
oncePerTurn: true
use: attack
toHit: 1d20 + @spellAttack
damage: 3d6 + @castMod
damageType: radiant
range: 120
icon: burning-meteor
```

When you take the Attack action, you can replace one ranged weapon attack with a shooting star: make a ranged spell attack against a creature within 120 feet. The star curves around anything in its way, so the attack ignores half and three-quarters cover, and even total cover if there's an open path to the target within range. On a hit, it takes 3d6 + your essence ability modifier radiant damage.

---

### Polestar

```yaml
id: navigation_adept_hold_the_course
tier: adept
facets: starlight
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
passive: {"saveAdvantage":["movement","banishment","teleport"]}
icon: seven-pointed-star
```

Like the one star that never moves, you hold your place. You have advantage on saving throws against being pushed, pulled, teleported, banished, or otherwise moved against your will.

---

### Clouded Stars

```yaml
id: navigation_adept_clouded_stars
tier: adept
facets: vehicles
isActive: false
isPassive: true
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
icon: sun-cloud
use: effect
range: 5
condition: Clouded Stars
play: {"interaction":{"kind":"piece"}}
note: Choose your mount or vehicle. Apply travel and divination rules at the table.
```

While you steer a vehicle, a creature casting a divination spell that would perceive the vehicle or anyone aboard must succeed on a spellcasting ability check against your essence ability save DC, or the spell can't perceive them. Creatures aboard also have advantage on saving throws against divination spells.

---

## Master Tier

### Safest Course

```yaml
id: navigation_adept_safest_course
tier: master
facets: travel
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
activation: bonus action
use: effect
teleport: true
range: 30
play: {"walkRange":true}
note: Choose a safe destination within your speed. Check the route with the DM.
icon: arrow-wings
```

As a bonus action, you read the safest course and move up to your speed. This movement doesn't provoke opportunity attacks, and difficult terrain doesn't slow it. If your route would enter a trap or hazard you don't know about, the DM tells you before you reach it, and you can choose another route.

---

### Fixed Star

```yaml
id: navigation_master_fixed_star
tier: master
facets: vehicles
isActive: true
isPassive: false
isSpell: false
isCantrip: false
activation: ritual
author: Selûne
location: Leatrux
ritual: true
use: effect
condition: Fixed Star 4800
self: true
icon: star-key
```

As a 10-minute ritual aboard a vehicle you're steering, you fix a star above it. For 8 hours, no creature can teleport onto or off the vehicle unless you allow it.

---

### Asterism

```yaml
id: navigation_master_asterism
tier: master
facets: starlight
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: expansion
domainText: You choose which creatures the lines ignore.
activation: action
concentration: true
use: save
save: dexSave
damage: 5d8
damageType: radiant
onSave: half
area: line 30
duration: 10
zoneTrigger: later
note: Place a line and trigger its save when crossed. Trace the other four segments with the drawing tool.
icon: star-formation
```

As an action, you trace a constellation: five 30-foot lines of burning starlight, each starting at you or at the end of an earlier line, all within 150 feet of you. They last for up to 1 minute and don't harm you. A creature that starts its turn on a line or crosses one on its turn makes a Dexterity saving throw against your essence ability save DC, taking 5d8 radiant damage on a failure or half as much on a success. A creature makes this save only once per turn, however many lines it touches.

---

### Star Road

```yaml
id: navigation_master_star_road
tier: master
facets: travel
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
activation: action
use: effect
area: line 120x10
duration: 100
icon: star-gate
```

As an action, you lay a 10-foot-wide road of starlight from a point within 30 feet, running up to 120 feet in a straight line, level or sloping up to 45 degrees. It hangs in the air without support and lasts 10 minutes. You and your allies can walk on it, and it bears any weight, so a ship can sail it and a wagon can roll along it. Other creatures and objects pass through it.

---

## Grandmaster Tier

### Tears of Selûne

```yaml
id: navigation_grandmaster_tears_of_selune
tier: grandmaster
facets: starlight
isActive: true
isPassive: false
isSpell: false
isCantrip: false
author: Selûne
location: Leatrux
domain: bound
activation: bonus action
use: save
save: dexSave
damage: 5d8
damageType: radiant
onSave: half
range: 300
area: sphere 10
transientArea: true
includeSelf: true
layouts: [{"label":"Three tears","kind":"bursts","size":10,"count":3}]
note: Choose three points. Overlap counts only once. Repeat at count 20.
icon: tear-tracks
```

Named for the trail of glittering shards that follows Selûne's moon across the sky. As a bonus action on your Consecrated Ground, you bare the night sky for 1 minute, whatever the hour and even through stone.
- **Falling Tears:** When you bare it, and at initiative count 20 each round after, up to three tears strike points you can see within 300 feet. Each creature you choose within 10 feet of a point makes a Dexterity saving throw against your essence ability save DC, taking 5d8 radiant damage on a failure or half as much on a success. A creature can be struck by only one tear each round.
- **Every Course Clear:** While the sky is bared, difficult terrain there doesn't slow you or your allies, and your movement there doesn't provoke opportunity attacks.

---

### Voyage Among the Stars

```yaml
id: navigation_grandmaster_voyage_among_the_stars
tier: grandmaster
facets: vehicles
isActive: true
isPassive: false
isSpell: false
isCantrip: false
activation: ritual
author: Selûne
location: Leatrux
ritual: true
use: effect
condition: Voyage Among the Stars 4800
range: 5
modifiers: {"speedFactor":2}
icon: shooner-sailboat
```

As a 10-minute ritual under the open sky, you touch a ship, wagon or other vehicle. For 8 hours it flies at twice its normal speed on whatever course you set, needing no wind or team to draw it. Creatures aboard can breathe normally and can't fall from it. When the ritual ends, it settles gently to the ground or the water.

---

### Silver Lady's Ward

```yaml
id: navigation_grandmaster_silver_ladys_ward
tier: grandmaster
facets: vehicles
isActive: true
isPassive: false
isSpell: false
isCantrip: false
activation: ritual
author: Selûne
location: Leatrux
domain: expansion
domainText: While the vehicle is on your Consecrated Ground, creatures of that type automatically fail the saving throw.
ritual: true
use: effect
condition: Silver Lady's Ward 14400
self: true
note: Choose the creature type. Resolve Charisma saves when boarding.
icon: bordered-shield
```

As a 10-minute ritual aboard a vehicle you're steering, you call Selûne's light over it and choose a creature type. For 24 hours, when a creature of that type tries to board the vehicle, it makes a Charisma saving throw against your essence ability save DC. On a failure, it can't come aboard until the ritual ends.

---

## Great Grandmaster Tier

### Road Beyond the Stars

```yaml
id: navigation_greatgrandmaster_road_beyond_the_stars
tier: greatgrandmaster
facets: vehicles
isActive: true
isPassive: false
isSpell: false
isCantrip: false
activation: ritual
author: Selûne
location: Leatrux
ritual: true
use: effect
condition: Road Beyond the Stars 14400
self: true
icon: comet-spark
```

As a 10-minute ritual aboard a vehicle you are steering, choose a landmark you know in open space or on the Astral Plane. For 24 hours, the vehicle can fly at its normal speed without wind or a team, the air aboard stays breathable, and you know the direction to the landmark while on the same plane as it. The vehicle can follow a route between planes through an existing crossing large enough for it to pass.

---

## Cantrips

### Starry Wisp

```yaml
id: v2_navigation_starry_wisp
tier: cantrip
facets: starlight
isActive: false
isPassive: false
isSpell: false
isCantrip: true
author: D&D 5e (PHB 2024)
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 1d8
damageType: radiant
range: 60
condition: Glowing 1
scaling: {"stat":"level","thresholds":[5,11,17],"dice":"1d8"}
endsOn: sourceEnd
icon: beveled-star
modifiers: {"revealInvisible":true}
```

A ranged spell attack within 60 feet deals 1d8 radiant damage. Until the end of your next turn, the target glows and can't benefit from the Invisible condition.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#starry%20wisp_xphb).

---

## Spells

### Longstrider

```yaml
id: v2_navigation_longstrider
tier: 1st
facets: travel
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: effect
condition: Longstrider 600
range: 5
modifiers: {"speedDelta":10}
icon: fast-arrow
```

For 1 hour a creature you touch gains 10 feet of speed.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#longstrider_xphb).

---

### Guiding Bolt

```yaml
id: v2_navigation_guiding_bolt
tier: 1st
facets: starlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
use: attack
toHit: 1d20 + @spellAttack
damage: 4d6
damageType: radiant
range: 120
condition: Guided 1
modifiers: {"mark":{"advantage":true,"once":true}}
endsOn: sourceEnd
upcast: {"dice":"1d6"}
icon: energy-arrow
```

A ranged spell attack within 120 feet deals 4d6 radiant damage, and the next attack roll against the target before the end of your next turn has advantage.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#guiding%20bolt_xphb).

---

### Star Scry

```yaml
id: v2_navigation_star_scry
tier: 2nd
facets: wayfinding
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Belzor's Magical Manifesto
activation: action
use: roll
toHit: 1d20 + @wisMod + @prof
icon: star-satellites
```

The midnight sky above a place, person or object you describe appears over you, and a Navigator's Tools check reveals its general region.

Source reference: [Belzor's Magical Manifesto on 5e.tools](https://5e.tools/spells.html#star%20scry_belzormm).

---

### Sagittarius's Bow

```yaml
id: v2_navigation_sagittariuss_bow
tier: 2nd
facets: starlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Yorviing's Arcane Grimoire
activation: bonus action
concentration: true
use: attack
toHit: 1d20 + @spellAttack
damage: 2d8
damageType: radiant
range: 150
sustain: true
focusRounds: 10
note: In dim light or darkness, resolve the additional Dexterity save for 1d4 radiant.
icon: bow-string
```

A longbow of starlight deals 2d8 radiant damage for up to 1 minute. Arrows striking targets in dim light or darkness also burst for 1d4 radiant damage on a failed Dexterity save.

Source reference: [Yorviing's Arcane Grimoire on 5e.tools](https://5e.tools/spells.html#sagittarius's%20bow_yag).

---

### Compelling Fate

```yaml
id: v2_navigation_compelling_fate
tier: 3rd
facets: starlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Deep Magic
activation: action
use: save
save: chaSave
range: 50
condition: Compelling Fate
onSave: none
modifiers: {"mark":{"advantage":true,"sourceOnly":true}}
icon: tarot-10-wheel-of-fortune
```

You read a creature within 50 feet in the stars. On a failed Charisma save you have advantage on attacks against it, can move when it moves, and can warn allies of its attacks.

Source reference: [Kobold Press Deep Magic on 5e.tools](https://5e.tools/spells.html#compelling%20fate_kpdm).

---

### Lucky Stars

```yaml
id: v2_navigation_lucky_stars
tier: 3rd
facets: starlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Belzor's Magical Manifesto
activation: action
concentration: true
use: effect
condition: Lucky Stars 10
self: true
note: Three rerolls. Track the remaining stars and choose which roll to use.
icon: clover
```

Three stars circle your head for up to 1 minute. Spend one to roll another d20 on your attack, check or save, or on an attack against you, and choose which die counts.

Source reference: [Belzor's Magical Manifesto on 5e.tools](https://5e.tools/spells.html#lucky%20stars_belzormm).

---

### Locate Creature

```yaml
id: wood_4th_level_locate_creature
tier: 4th
facets: wayfinding
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: D&D 5e (PHB 2024)
activation: action
concentration: true
use: effect
condition: Locate Creature 600
self: true
icon: crosshair
```

For up to 1 hour you sense the direction of a creature you know within 1,000 feet.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#locate%20creature_xphb).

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
range: 5
icon: floating-ghost
```

For up to 8 hours spirits crew a vessel you touch, as long as you stay within 30 feet of it.

Source reference: [Kobold Press Northlands Worldbook on 5e.tools](https://5e.tools/spells.html#ghostly%20crew_northlandsworldbook).

---

### Celestial Pyre

```yaml
id: v2_navigation_celestial_pyre
tier: 4th
facets: starlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: special
author: Belzor's Magical Manifesto
use: effect
condition: Celestial Pyre
range: 5
icon: star-altar
```

At night, you turn a creature dead for no more than a day into a constellation. Its time limit for being raised stops, and spells that need its body can target the stars instead.

Source reference: [Belzor's Magical Manifesto on 5e.tools](https://5e.tools/spells.html#celestial%20pyre_belzormm).

---

### Find the Path

```yaml
id: v2_navigation_find_the_path
tier: 6th
facets: wayfinding
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: extended
author: D&D 5e (PHB 2024)
concentration: true
use: effect
condition: Find the Path 14400
self: true
icon: star-flag
```

For up to 1 day you know the distance and direction to a familiar place on your plane, and which path is most direct at every fork.

Source reference: [D&D 5e (PHB 2024) on 5e.tools](https://5e.tools/spells.html#find%20the%20path_xphb).

---

### Star Step

```yaml
id: v2_navigation_star_step
tier: 6th
facets: travel
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: The Elements and Beyond
activation: action
use: save
save: conSave
damage: 6d8
damageType: force and radiant
range: 150
condition: Prone and blinded
onSave: half
area: sphere 30
transientArea: true
modifiers: {"incomingAdvantage":"*","attackDisadvantage":"*"}
play: {"blink":true}
note: Choose your destination. Move a willing companion with you at the table.
icon: star-shuriken
```

You teleport up to 150 feet with one willing creature. The blast deals 3d8 force and 3d8 radiant damage within 30 feet of you, knocking prone and blinding on a failed Constitution save, or half on a success.

Source reference: [The Elements and Beyond on 5e.tools](https://5e.tools/spells.html#star%20step_teb).

---

### Cosmic Canvas

```yaml
id: v2_navigation_cosmic_canvas
tier: 7th
facets: starlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
activation: special
author: Orana's Expanded Spellbook
concentration: true
use: save
save: wisSave
range: 10000
condition: Incapacitated
onSave: none
area: sphere 100
duration: 4800
note: Use the area for incapacitation. Resolve sky changes or delayed events at the table.
icon: star-cycle
```

For up to 8 hours you repaint the sky within 10 miles: guide or mislead those who navigate by it, incapacitate a 100-foot radius on a failed Wisdom save, or trigger effects tied to a time or celestial event.

Source reference: [Orana's Expanded Spellbook on 5e.tools](https://5e.tools/spells.html#cosmic%20canvas_oranasexpandedspellbook).

---

### Awaken Ship Guardian

```yaml
id: v2_navigation_awaken_ship_guardian
tier: 8th
facets: vehicles
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Kobold Press Northlands Worldbook
activation: action
use: effect
condition: Ship Guardian 14400
range: 30
modifiers: {"immuneDamage":["fire"]}
icon: ship-bow
```

For 24 hours a spirit guards a Large or larger ship within 30 feet. The ship is immune to fire, large attackers take 5d6 psychic damage on a failed Wisdom save, and you can spend slots to repair it.

Source reference: [Kobold Press Northlands Worldbook on 5e.tools](https://5e.tools/spells.html#awaken%20ship%20guardian_northlandsworldbook).

---

### Night Sky

```yaml
id: v2_navigation_night_sky
tier: 9th
facets: starlight
isActive: false
isPassive: false
isSpell: true
isCantrip: false
author: Belzor's Magical Manifesto
activation: action
use: effect
condition: Night Sky 600
self: true
note: Choose and resolve the changing sky effect each turn.
icon: evil-moon
```

The sky turns to night within 1 mile for 1 hour. Each turn you can reshape the land's appearance, raise a corpse, put a creature to sleep, grant temporary hit points or call down falling stars.

Source reference: [Belzor's Magical Manifesto on 5e.tools](https://5e.tools/spells.html#night%20sky_belzormm).
