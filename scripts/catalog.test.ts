import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from 'bun:test'
import { buildCatalog } from './catalog'
import { validateExtensions } from './shared/table-fields.js'
import { importCultivationData } from '../src/utils/cultivationData'
import { calculatePathEssenceStatus, calculateTotalPointsSpent, settleRetieredTalents } from '../src/utils/cultivationUtils'

const catalog = buildCatalog('https://example.test')
test('the path and independent versions share current cantrip mechanics', () => {
  const ward = catalog.abilities.find(a => a.id === 'v2_providence_prayer_of_mending')!
  expect(ward.action?.condition).toMatchObject({rounds:10,modifiers:{mend:'1d8 + @castMod',mendRange:30,mendCharges:5}})
  const spare = catalog.abilities.find(a => a.id === 'providence_cantrip_spare_the_dying')!
  expect(spare.independentId).toBe('independent_providence_cantrip_spare_the_dying')
  expect(spare.action).toMatchObject({
    range: 15, rangeSteps: { stat: 'level', steps: [{ at:5, feet:30 }, { at:11, feet:60 }, { at:17, feet:120 }] },
    condition: { name:'Stable', modifiers: { stable:true } }, traits: ['spell','verbal'],
  })
  const illusion = catalog.abilities.find(a => a.id === 'void_cantrip_minor_illusion')!
  expect(illusion.independentId).toBe('independent_void_cantrip_minor_illusion')
  expect(illusion.action).toMatchObject({
    range:30, summon:{ key:'minor-illusion', rounds:10, max:1, replaceExisting:true, attacks:[],
      projection:{ sizeFeet:5, sounds:true } },
  })
  expect(illusion.play).toBeUndefined()
})

test('both Mage Hand entries summon the same noncombat helper', () => {
  const entry = catalog.abilities.find(entry => entry.id === 'v2_mystery_mage_hand')!
  expect(entry.independentId).toBe('independent_v2_mystery_mage_hand')
  expect(entry.action).toMatchObject({
    kind: 'effect', range: 30, summon: {
      key: 'mage-hand', max: 1, replaceExisting: true, rounds: 10, movement: { fly: 30 }, attacks: [],
      helper: { appearance: 'hand', leash: 30, carry: 10 },
    },
  })
})

test('the Great Wolf occupies 50 feet at any grid scale and has its own attacks', () => {
  const wolf = catalog.abilities.find(entry => entry.id === 'lunar_grandmaster_great_wolf_of_selune')
  expect(wolf).toMatchObject({
    text: expect.stringContaining('50-foot square'),
    play: { form: { sizeFeet: 50, size: 10, maxHp: '10 * @level', actions: [
      { id: 'wolf-bite' }, { id: 'wolf-claw' }, { id: 'wolf-howl' },
    ] } },
    action: { toggleCondition: true, condition: { rounds: 600, modifiers: { sightFeet: 120 } } },
  })
})

test('Radiant Vein Blade advances on hits and keeps five distinct attacks in order', () => {
  const ids = [
    'heart_initiate_radiant_vein_blade_form_1', 'heart_adept_radiant_vein_blade_form_2',
    'heart_master_radiant_vein_blade_form_3', 'heart_grandmaster_radiant_vein_blade_form_4',
    'heart_greatgrandmaster_radiant_vein_blade_form_5',
  ]
  const forms = ids.map(id => catalog.abilities.find(a => a.id === id)!)
  for (const [i, form] of forms.entries()) {
    expect(form).toMatchObject({
      source: 'Kelemvor, Leatrux', group: 'heart', kind: 'active', series: 'radiant_vein_blade', cost: i + 1, minLevel: 1 + 4*i,
      pool: { stat: 'pool_human', contribution: i + 1, cost: i + 1 },
      play: { strike: { chain: ids, chainTiming: 'attack' } }, activation: 'part of an attack',
      action: { kind: 'attack', amount: ['1d4','2d6','3d8','4d10','5d12'][i], damageType: 'radiant' },
    })
    expect(form.action?.area).toBeUndefined()
    expect(form.afterHit).toBeUndefined()
    expect(form.play?.strike?.advantage).toBeUndefined()
    expect(form.text).not.toMatch(/\+\d+ to hit/)
    const paragraphs = form.text!.trim().split(/\n\s*\n/)
    expect(paragraphs).toHaveLength(2)
    expect(paragraphs[0]).toStartWith('**' + ['Courage','Righteousness','Hope','Gratitude','Judgment'][i] + '.**')
    expect(paragraphs[0]).not.toMatch(/\bdamage\b|\d+d\d+|\bsave\b|\bHP\b/)
    expect(paragraphs[1]).toContain(form.action!.amount!)
    if (i) expect(form.requires).toContainEqual([ids[i - 1]])
  }
  expect(forms[0].action?.condition).toMatchObject({ rounds: 1, endsOn: 'source', modifiers: { concentrationDisadvantage: true } })
  expect(forms[0].action?.condition?.modifiers).not.toHaveProperty('noOpportunities')
  expect(forms[1]).toMatchObject({ play: { strike: { doubleTempDamage: true, dispelOnFail: true } }, action: { save: 'chaSave', dc: '@spellDc' } })
  expect(forms[1].action?.condition).toBeUndefined()
  expect(forms[2].play?.strike?.onHit).toMatchObject({ name: 'Hope', rounds: 10, suppressResistance: expect.arrayContaining(['cold', 'slashing', 'radiant']) })
  expect(forms[3].play?.strike?.onHit).toEqual({ name: 'Gratitude', rounds: 1, endsOn: 'sourceEnd', maxAc: '10 + @dexMod' })
  expect(forms[2]).toMatchObject({ play: { push: { feet: 15 } }, action: { save: 'strSave', dc: '@spellDc' } })
  expect(forms[3]).toMatchObject({
    play: { strike: { trait: 'slashing', rush: 30 } },
    action: { save: 'strSave', dc: '@spellDc', condition: { endsOn: 'sourceEnd', rounds: 1, modifiers: { lift: 20, speedCap: 0 } } },
  })
  expect(forms[4]).toMatchObject({
    play: { strike: { trait: 'weapon', slam: 30 }, burst: { radius: 15, onHit: true, othersOnly: true, save: 'strSave', dc: '@spellDc', condition: 'Prone' } },
    action: { condition: { name: 'Prone' } },
  })
  const data = importCultivationData('v2')
  for (const [size, level, cap] of [[3, 12, 6], [4, 16, 10], [5, 17, 15]] as const) {
    const selectedAbilities = ids.slice(0, size)
    const build = { selectedAbilities, activeEssenceByPath: { heart: cap }, level }
    expect(settleRetieredTalents(build, data, data.paths).selectedAbilities).toEqual(selectedAbilities)
    expect(calculateTotalPointsSpent(selectedAbilities, data.abilities.heart)).toBe(size)
    expect(calculatePathEssenceStatus('heart', build, data.abilities, data.cantrips, data.spells))
      .toMatchObject({ available: cap, passiveReduction: 0 })
  }
})

test('the Gyeongju signatures use the Divine costs and prerequisites for their respective tiers', () => {
  const signatures = [
    ['crypt_master_marrow_lance', 'crypt', 'Song Tae-eun', 'crypt_adept_ossuary_cage', 9, 3],
    ['ruin_grandmaster_seven_black_spears', 'ruin', 'Damian', 'ruin_adept_mark_for_death', 9, 3],
    ['crypt_grandmaster_ossuary_queen', 'crypt', 'Song Tae-eun', 'crypt_master_marrow_lance', 13, 4],
    ['ruin_grandmaster_slayer_form', 'ruin', 'Damian', 'ruin_grandmaster_seven_black_spears', 13, 4],
  ] as const
  for (const [id, group, author, prerequisite, minLevel, cost] of signatures) {
    const entry = catalog.abilities.find(a => a.id === id)
    expect(entry?.requires?.[0]).toContain(prerequisite)
    expect(entry).toMatchObject({
      group, kind: 'active', source: author + ', Sirius', minLevel, cost,
      pool: { stat: 'pool_divine', cost, contribution: cost },
    })
  }
})

test('Seven Black Spears offers one save for no damage and Marrow Lance drains a single target', () => {
  const spears = catalog.abilities.find(a => a.id === 'ruin_grandmaster_seven_black_spears')!
  expect(spears).toMatchObject({
    activation: 'on hit', tags: ['on hit', 'once per turn'],
    action: { kind: 'save', save: 'dexSave', dc: '@spellDc', onSave: 'none', amount: '7d6', damageType: 'force' },
  })
  // A prepared damage boost would spend Essence before the hit's HP threshold is known.
  expect(spears.afterHit).toBeUndefined()
  expect(spears.text).toContain('no more than half')
  const lance = catalog.abilities.find(a => a.id === 'crypt_master_marrow_lance')!
  expect(lance).toMatchObject({
    activation: 'action', play: { drain: 'heal' },
    action: { kind: 'attack', range: 60, roll: '1d20 + @spellAttack', amount: '6d10', damageType: 'piercing' },
  })
  expect(lance.action?.area).toBeUndefined()
  expect(catalog.abilities.find(a => a.id === 'crypt_initiate_bone_spear')).toMatchObject({
    cost: 1, action: { kind: 'save', area: { shape: 'line', size: 30 }, amount: '2d10', onSave: 'half' },
  })
})

test('the cheaper Spears keep their old ID and cannot leave a full Ruin pool over capacity', () => {
  const data = importCultivationData('v2')
  const selectedAbilities = ['ruin_initiate_blood_scent', 'ruin_adept_mark_for_death',
    'ruin_master_mass_inflict_wounds', 'ruin_grandmaster_seven_black_spears']
  const old = { level: 14, selectedAbilities, activeEssenceByPath: { ruin: 9 } }
  const migrated = settleRetieredTalents(old, data, data.paths)
  expect(migrated.selectedAbilities).toEqual(selectedAbilities)
  expect(migrated.activeEssenceByPath.ruin).toBe(8)
  expect(settleRetieredTalents(migrated, data, data.paths)).toBe(migrated)
  const spent = { ...old, activeEssenceByPath: { ruin: 5 } }
  expect(settleRetieredTalents(spent, data, data.paths)).toBe(spent)
})

test('the Ossuary Queen and Slayer use separate pools, fixed footprints and their own actions', () => {
  const queen = catalog.abilities.find(a => a.id === 'crypt_grandmaster_ossuary_queen')
  const slayer = catalog.abilities.find(a => a.id === 'ruin_grandmaster_slayer_form')
  for (const entry of [queen, slayer]) {
    expect(entry?.text).toContain('excess damage carries over')
    expect(entry).toMatchObject({
      activation: 'action', action: { self: true, toggleCondition: true, condition: { rounds: 10 } },
    })
  }
  expect(queen?.play).toMatchObject({ form: {
    size: 3, sizeFeet: 15, maxHp: '8 * @level', ac: '14 + @prof', speed: 30,
    actions: [
      { id: 'queen-hook', condition: { endsOn: 'source', modifiers: { speedCap: 0 } } },
      { id: 'queen-scythe', range: 15 },
      { id: 'queen-bell', activation: 'bonus action', save: 'conSave', onSave: 'half', condition: { modifiers: { noHealing: true } } },
    ],
  } })
  expect(slayer?.play).toMatchObject({ form: {
    size: 2, sizeFeet: 10, maxHp: '7 * @level', ac: '13 + @prof', speed: 50,
    actions: [
      { id: 'slayer-bite', condition: { endsOn: 'targetEnd', modifiers: { startDamage: { dice: '2d6' } } } },
      { id: 'slayer-claw', traits: ['weapon', 'melee'] },
      { id: 'slayer-leap', activation: 'bonus action', save: 'strSave', condition: { name: 'Prone' } },
    ],
  } })
})

test('path groups carry the same accent colours as the talent system', () => {
  for (const {id,accentColor} of importCultivationData('v2').paths) {
    expect(catalog.groups.find(group => group.id === id)).toMatchObject({accentColor})
  }
})

// Read the Markdown independently. Comparing only the generated arrays misses dropped sections.
test('each V2 source section reaches the board as an action, passive or explicit card', () => {
  const dir = join(import.meta.dir, '../data/cultivation/v2')
  const exported = new Map(catalog.abilities.map(entry => [entry.id, entry]))
  expect(exported.size).toBe(catalog.abilities.length)
  for (const file of readdirSync(dir).filter(file => file.endsWith('.md'))) {
    const path = file.slice(0, -3)
    const sections = readFileSync(join(dir, file), 'utf8').replaceAll('\r', '').split(/^### +/m).slice(1)
    expect(sections.length).toBeGreaterThan(0)
    for (const section of sections) {
      const id = section.match(/^id: *(\S+)/m)?.[1]
      const entry = exported.get(id)
      if (!entry) throw new Error(file + ' missing or duplicate entry: ' + section.split('\n')[0])
      expect(entry.group).toBe(path)
      expect(entry.name).toBe(section.split('\n')[0].trim())
      expect(entry.text).toBeTruthy()
      expect([entry.action || entry.passive, entry.shell].filter(Boolean)).toHaveLength(1)
      exported.delete(id)
    }
  }
  expect([...exported.keys()]).toEqual([])
})

const water = catalog.abilities.filter(item => item.group === 'water')
const find = (id: string) => {
  const entry = water.find(item => item.id === id)
  if (!entry) throw new Error(`Missing Water entry ${id}`)
  return entry
}

test('Ice trades protection for consequences and Heart prepares the opening round', () => {
  expect(find('water_grandmaster_winter_marrow')).toMatchObject({
    action: { tempHp: true, tempHpRounds: 10, amount: '15 * @prof' },
    play: { endSave: { save: 'conSave', dc: '@spellDc', stat: 'exhaustion' } },
  })
  expect(find('water_master_red_snow')).toMatchObject({
    domain:{kind:'bound'}, pool:{cost:4}, action:{kind:'effect',area:{size:5280}},sustain:true,sustainStatus:{rounds:10},
    play:{roundMark:{save:'conSave',dc:'@spellDc',mark:{name:'Frostbite',die:6,type:'cold',stacks:1}}},
  })
  expect(find('water_master_shattered_winter')).toMatchObject({
    pool:{cost:3}, action:{area:{size:120}},play:{detonate:{name:'Frostbite',radius:30}},
  })
  expect(find('water_initiate_frost_shock').play).toMatchObject({damageMark:{name:'Frostbite',die:6,type:'cold',stacks:1}})
  for (const a of catalog.abilities) if (a.kind === 'spell' || a.kind === 'cantrip') expect(a.play?.damageMark).toBeUndefined()
  expect(find('water_adept_glass_nerves').action?.condition?.modifiers).toMatchObject({singleDamage:{faces:8,type:'cold',cost:{name:'Frostbite',stacks:1}}})
  expect(catalog.abilities.find(item => item.id === 'heart_adept_empty_palm')?.action?.condition?.modifiers).toMatchObject({nextHit:{trait:'weapon',alsoTrait:'unarmed',damage:'2d8'}})
  for (const id of ['heart_initiate_first_breath','heart_adept_empty_palm', 'heart_master_one_breath', 'heart_grandmaster_dual_cultivation'])
    expect(catalog.abilities.find(item => item.id === id)).toMatchObject({ kind: 'passive', series:'heart_meditation', activation: 'ritual', text: expect.stringContaining('at least 10 minutes'), pool: {cost:0, contribution:0}, play: { openingRound: true } })
  expect(catalog.abilities.find(item => item.id === 'heart_grandmaster_dual_cultivation')?.play?.pairOpening).toEqual({
    stages:['heart_initiate_first_breath','heart_adept_empty_palm','heart_master_one_breath'], rounds:10, restHp:40,
  })
  expect(catalog.abilities.find(item => item.id === 'heart_master_one_breath')?.action).toMatchObject({
    area: { shape: 'circle', size: 60 }, condition: { rounds: 1, modifiers: { speedFactor: 2 } },
  })
})

test('every Water entry has a stable catalog ID and one of the expected table roles', () => {
  const source = importCultivationData('v2')
  const ids = [...source.abilities.water, ...source.cantrips.water, ...source.spells.water].map(item => item.id)
  expect(water.map(item => item.id)).toEqual(ids)
  expect(water.filter(item => item.action)).toHaveLength(56)
  expect(water.filter(item => item.passive)).toEqual([expect.objectContaining({
    id: 'water_adept_aqua_agility', passive: { swimAsWalk: true },
  })])
  expect(water.filter(item => !item.action && !item.passive)).toEqual(water.filter(item => item.shell))
  expect(water.filter(item => item.shell).map(item => item.name)).toEqual(['Supremacy of Cold'])
})

test('damage and effect colours are independent of path, shape and secondary damage', () => {
  const colors = catalog.iconPalette
  const color = (name: string) => (water.find(item => item.name === name)?.art as { color: string }).color
  for (const item of catalog.abilities) {
    const type = (item.action as { damageType?: string } | undefined)?.damageType
    if (!type) continue
    if (['Weight of Lives', 'Consume Soul'].includes(String(item.name))) {
      expect(item.iconColor).toBe(colors['temporary hp'])
      continue
    }
    const main = type.split(' and ')[0] as keyof typeof colors
    expect(colors[main]).toBeDefined()
    expect((item.art as { color: string } | undefined)?.color ?? item.iconColor).toBe(colors[main])
  }
  expect(color('Ice Knife')).toBe(colors.piercing)
  expect(color('Glacial Tide')).toBe(colors.cold)
  expect(color('Water Bullet')).toBe(colors.bludgeoning)
  expect(color('Restorative Rain')).toBe(colors.healing)
  expect(color('Tidal Surge')).toBe(colors.healing)
  expect(color('Glacial Shield')).toBe(colors['temporary hp'])
  expect(color('Hydroportation')).toBe(colors.movement)
  expect(color('Freezing Trap')).toBe(colors.control)
  expect(color('Ice Soldiers')).toBe(colors.summon)
  expect(color('Tidespeech')).toBe(colors.utility)
})

test('Fire uses generic catalog effects, main damage colors, typed triggers and ranked slot attacks', () => {
  const fire = catalog.abilities.filter(item => item.group === 'fire')
  const entry = (name: string) => fire.find(item => item.name === name)!
  expect(fire).toHaveLength(48)
  expect(fire.filter(item => item.shell).map(item => item.name)).toEqual(['Supremacy of Fire'])
  expect(fire.filter(item => item.action || item.passive || item.shell)).toHaveLength(48)
  expect(fire.every(item => item.art)).toBeTrue()
  expect(new Set(fire.map(item => JSON.stringify(item.art))).size).toBe(48)
  expect(entry('Ember Strike')).toMatchObject({ kind: 'passive', afterHit: { trait: 'weapon' }, pool: { cost: 0 }, payment: { minimum: 1 } })
  expect((entry('Ember Strike').payment as { levels: unknown[] }).levels[8]).toEqual({ detail: '9d12', bonusDice: '8d12' })
  expect(entry('Flame Blade')).toMatchObject({ sustain: true, concentration: { rounds: 100 }, action: { amount: '3d6 + @castMod' } })
  expect(entry('Flame Blade').text).toContain('spellcasting ability modifier')
  expect(entry('Scorched Ground').action).toMatchObject({ turnStartDamage: '4d6 + @castMod', duration: 10 })
  expect(entry('Blazing Trail')).toMatchObject({ movementTrail: true, zoneTrigger: 'later', action: { amount: '@groupMax', area:{ shape:'circle', size:5 } } })
  expect(entry('Green-Flame Blade')).toMatchObject({ weaponCast:{ trait:'weapon',reach:5,excludeTrait:'ranged' } })
  expect(entry('Green-Flame Blade').afterHit).toBeUndefined()
  expect(entry('Produce Flame')).toMatchObject({ sustain:true, sustainStatus:{ rounds:100, activation:'action', light:[20,40] } })
  expect(entry('Produce Flame').concentration).toBeUndefined()
  expect(entry('Continual Flame')).toMatchObject({kind:'spell',payment:{minimum:2}})
  expect(entry('Continual Flame').payment).not.toHaveProperty('levels')
  expect(entry('Burning Fury').passive).toMatchObject({ onDamage: { type: 'fire', attackAdvantage: '*' } })
  expect((entry('Scorching Ray').payment as { levels: unknown[] }).levels[2]).toMatchObject({ attacks: 5 })
  expect(entry('Fire Shield').options).toHaveLength(2)
  expect(fire.filter(a=>a.action?.area).every(a => (a.areaColor ?? (a.art as { color:string }).color) === catalog.iconPalette.fire)).toBeTrue()
  expect(entry('Spellfire Storm').art).toMatchObject({ color: catalog.iconPalette.radiant })
})

test('ranged layouts use real dimensions and apply the same cast to every affected creature', () => {
  const byName = (name: string) => catalog.abilities.find(entry => entry.name === name)!
  const layouts = catalog.abilities.filter(entry => entry.action?.layouts)
  expect(layouts).toHaveLength(21)
  expect(byName('Wind Wall').action).toMatchObject({layouts:[{kind:'wall',size:50,height:15,width:1}]})
  expect(byName('Wall of Thorns').action).toMatchObject({layouts:[{kind:'wall',size:60,height:10,width:5}]})
  expect(byName('Tears of Selûne').action).toMatchObject({layouts:[{kind:'bursts',size:10,count:3}]})
  expect(byName('Bones of the Earth').action).toMatchObject({layouts:[{kind:'cubes',size:5,count:6}]})
  expect(byName('Wall of Stone').action).toMatchObject({layouts:[{kind:'wall',size:100,step:10}]})
  expect(byName('Wall of Sand').action).toMatchObject({layouts:[{kind:'wall',size:30,width:10}]})
  expect(byName('Field of Stars').action).toMatchObject({layouts:[{kind:'bursts',size:5,count:4}]})
  expect(byName('Sulfurous Squall').action).toMatchObject({layouts:[{kind:'cubes',size:10,count:10}]})
  expect(byName('Forcecage').action).toMatchObject({layouts:[{kind:'cube',size:20},{kind:'cube',size:10}]})
  for (const entry of layouts) {
    expect(entry.action).not.toHaveProperty('chooseTargets')
    expect(entry.action).toMatchObject({ includeSelf: true })
  }
  expect(byName('Wall of Fire')).toMatchObject({ concentration: { rounds: 10 }, zoneTrigger: 'again',
    action: { range: 120, duration: 10, onSave: 'half', layouts: [
      { kind: 'wall', size: 60, width: 1, height: 20, side: 10 },
      { kind: 'ring', size: 10, width: 1, height: 20, side: 10 },
    ] } })
  expect(byName('Wall of Water')).toMatchObject({ concentration: { rounds: 100 },
    action: { range: 60, duration: 100, layouts: [
      { kind: 'wall', size: 30, width: 1, height: 10 }, { kind: 'ring', size: 10, width: 1, height: 20 },
    ] } })
  expect(byName('Wall of Ice')).toMatchObject({ concentration: { rounds: 100 },
    action: { range: 120, duration: 100, layouts: [
      ...[[100, 10], [50, 20], [30, 30], [20, 40], [20, 50], [10, 100]].map(([size, height]) => ({ kind: 'wall', width: 1, size, height, step: 10 })),
      { kind: 'dome', size: 10, width: 1 }, { kind: 'sphere', size: 10, width: 1 },
    ] } })
  expect(byName('Shape Water').action).toMatchObject({ range: 30, duration: 600, layouts: [{ kind: 'cube', size: 5 }] })
  expect(byName('Fire Storm').action).toMatchObject({ transientArea: true, range: 150, layouts: [{ kind: 'cubes', size: 10, count: 10 }] })
  expect(byName('Meteor Swarm').action).toMatchObject({ transientArea: true, range: 5280, layouts: [{ kind: 'bursts', size: 40, count: 4 }] })
})

test('activations publish statuses, instantaneous targeting and concentration rules separately', () => {
  const entry = (name: string) => water.find(item => item.name === name)!
  expect(entry('Tidespeech').action).toMatchObject({ self: true, toggleCondition: true, condition: { name: 'Tidespeech' } })
  expect(entry('Tidal Surge').action).toMatchObject({ transientArea: true })
  expect(entry('Control Water').concentration).toEqual({ rounds: 100, check: { save: 'conSave', minimum: 10, divisor: 2, maximum: 30 } })
  expect(entry('Wall of Water').concentration).toBeDefined()
  expect(entry('Watery Sphere').action).not.toHaveProperty('transientArea')
})

test('every higher clone stage remains a distinct action and upgrades creation by stable ID', () => {
  const ids = ['i', 'ii', 'iii'].map(stage => 'water_adept_tides_reflection_art_' + stage)
  const [first, second, third] = ids.map(find)
  expect(first.action).toMatchObject({ kind: 'effect', range: 30, summon: {
    op: 'create', key: 'water-clone', rounds: 10, max: 1, channel: ['spell', 'cantrip'],
    upgrades: [{ learned: ids[1], max: 2, paired: true }, { learned: ids[2], max: 3, rounds: 100, dim: 60 }],
  } })
  expect(first.action).toMatchObject({ summon: { utilities: [
    { id: 'dash', condition: { rounds: 1, modifiers: { speedFactor: 2 } } },
    { id: 'dodge', condition: { name: 'Dodge' } }, { id: 'disengage', condition: { name: 'Disengage' } },
  ] } })
  expect(second.action).toMatchObject({ kind: 'save', summon: { op: 'burst', key: 'water-clone', amount: 'floor(@maxHp / 2)' } })
  expect(third.action).toMatchObject({ kind: 'effect', summon: { op: 'swap', key: 'water-clone' } })
  expect(first.freeWith).toEqual(ids.slice(1))
  expect(first.groupValue).toBe(1)
  expect(second.groupValue).toBe(2)
  expect(third.groupValue).toBeUndefined()
  expect(third.requires).toContainEqual([ids[1]])
  const data = importCultivationData('v2')
  const character = { selectedAbilities: ids, activeEssenceByPath: {}, level: 20 }
  expect(calculatePathEssenceStatus('water', character, data.abilities, data.cantrips, data.spells).max).toBe(6)
})

test('area triggers, targeting and ranked costs survive catalog generation', () => {
  expect(find('water_initiate_restorative_rain').action).toMatchObject({
    area: { shape: 'circle', size: 20 }, durationFormula: '@groupMax', turnStartHeal: 1, followsUser: true,
  })
  expect(find('water_adept_tidal_surge').action).toMatchObject({ heal: true, alliesOnly: true, amount: '3d8 + @castMod' })
  const resource = { label: 'Spell slot', stats: Array.from({ length: 9 }, (_, i) => 'slots' + (i + 1)) }
  expect(find('water_adept_glacial_shield').action).toMatchObject({ resource, self: true, tempHp: true, tempHpRounds: 600, amount: '10 * @rank + @castMod' })
  expect(find('wind_adept_misty_escape').action).toMatchObject({ resource, self: true, negateHit: true })
  expect(find('water_adept_hydroportation').action).toMatchObject({ teleport: true, range: 60 })
  expect(find('water_1st_level_water_bullet').action).toMatchObject({
    distanceAmounts: [{ range: 10, amount: '5d6' }, { range: 60, amount: '4d6' }], amount: '3d6',
  })
})

test('timed modifiers ride on conditions and preserve zero values', () => {
  expect(find('water_initiate_ice_form').action).toMatchObject({
    condition: { rounds: 10, modifiers: { speedDelta: -10, resistDamage: ['cold', 'fire'] } },
  })
  expect(find('water_master_aura_of_the_deep_bulwark').action).toMatchObject({
    condition: { modifiers: { aura: 120, saveAdvantage: ['explosion', 'concussion'] } },
  })
  expect(find('water_2nd_level_rimes_binding_ice').action).toMatchObject({ condition: { modifiers: { speedCap: 0 } } })
  expect(find('v2_water_remorseless_winter').action).toMatchObject({
    condition: { evenOnSave: true, endsOn: 'targetEnd', modifiers: { speedCap: 10 } },
  })
})

test('pool contributions match the planner across all families, independent of activation and payment', () => {
  const data = importCultivationData('v2')
  expect(new Set(water.map(item => JSON.stringify(item.art))).size).toBe(58)
  for (const item of water) expect(item.art).toBeDefined()
  for (const path of data.paths) {
    const entries = catalog.abilities.filter(item => item.group === path.id)
    const selectedAbilities = entries.map(item => String(item.id))
    const status = calculatePathEssenceStatus(path.id, { selectedAbilities, activeEssenceByPath: {}, level: 20 },
      data.abilities, data.cantrips, data.spells)
    let capacity = 0
    for (const item of entries) {
      const pool = item.pool as { stat: string; contribution: number }
      expect(pool.stat).toBe('pool_' + path.tradition)
      capacity += pool.contribution
    }
    expect(capacity).toBe(status.available)
  }
  expect(find('wind_adept_misty_escape')).toMatchObject({ activation: 'reaction', pool: { cost: 0 } })
  expect(find('water_adept_glacial_shield')).toMatchObject({ kind: 'passive', activation: 'reaction', pool: { cost: 0, contribution: 0 } })
  expect(find('water_adept_tides_reflection_art_ii')).toMatchObject({ activation: 'reaction', series: 'tides_reflection_art', pool: { cost: 2 } })
  expect(find('water_1st_level_water_bullet')).toMatchObject({ payment: { minimum: 1, poolAlternative: true }, pool: { cost: 1 } })
})

test('each level offers a spell slot or its tier cost from the shared family', () => {
  const costs = [1, 1, 2, 2, 3, 3, 4, 4, 5]
  const levels = new Set<number>()
  for (const item of water.filter(item => item.kind === 'spell')) {
    const level = parseInt(String(item.tier))
    levels.add(level)
    expect(item).toMatchObject({ payment: { minimum: level, poolAlternative: true }, pool: { cost: costs[level - 1] } })
  }
  expect(levels.size).toBe(9)
})

test('Water spells declare each casting level, including changes to secondary effects and distance bands', () => {
  const levels = (id: string) => (find(id).payment as { levels?: unknown[] }).levels
  expect(water.filter(item => (item.payment as { levels?: unknown[] } | undefined)?.levels)).toHaveLength(15)
  expect(levels('water_2nd_level_rimes_binding_ice')?.[0]).toEqual({ detail: '3d8' })
  expect(levels('water_2nd_level_rimes_binding_ice')?.[1]).toEqual({ detail: '4d8', bonusDice: '1d8' })
  expect(levels('water_1st_level_water_bullet')?.[2]).toMatchObject({ detail: '7d6 / 6d6 / 5d6', bonusDice: '2d6' })
  expect(levels('water_6th_level_wall_of_ice')?.[3]).toEqual({ detail: '16d6 wall, 8d6 air', bonusDice: '6d6' })
  expect(levels('water_1st_level_ice_knife')?.[2]).toEqual({ detail: '4d6 cold explosion' })
  expect(levels('v2_water_ice_soldiers')?.[2]).toEqual({ detail: '4 soldiers' })
  expect(levels('water_3rd_level_water_walk')).toBeUndefined()
})

test('invalid nested fields fail generation', () => {
  const fail = (message: string) => { throw new Error(message) }
  for (const invalid of [
    { passive: { swimAsWalk: 'yes' } }, { traits: 'weapon' }, { condition: { modifiers: { speedCap: -1 } } },
    { self: true, resource: { label: 'Uses', stats: ['foo', 'foo'] } }, { summon: { op: 'create', key: 'copy' } },
    { layouts: [] },
    { area: { shape: 'cube' }, range: 60, layouts: [{ label: 'Wall', kind: 'wall', size: 30, height: 10, width: 1, step: 8 }] },
    { area: { shape: 'cube' }, range: 60, layouts: [{ label: 'Ring', kind: 'ring', size: 10, height: 10, width: 1, side: 5 }] },
    { area: { shape: 'cube' }, range: 60, layouts: [{ label: 'Targets', kind: 'bursts', size: 40, count: 4 }] },
    { durationFormula: '@groupMax' }, { area: {}, chooseTargets: 101 }, { tempHpRounds: 600 },
    { use: 'attack', damage: '1d6', distanceAmounts: [{ range: 20, amount: '2d6' }, { range: 10, amount: '3d6' }] },
  ]) expect(() => validateExtensions(invalid, fail)).toThrow()
})

test('Alchemy, Metal and Lunar publish all stages with an action or explicit manual card', () => {
  for (const [group, count] of [['alchemy',78],['metal',33],['lunar',44]] as const) {
    const entries = catalog.abilities.filter(item => item.group === group)
    expect(entries).toHaveLength(count)
    expect(entries.every(item => item.icon && (item.art || item.iconColor))).toBeTrue()
    expect(entries.every(item => !!(item.action || item.passive) !== !!item.shell)).toBeTrue()
    for (const item of entries) {
      for (const upgrade of item.upgrades as {learned:string}[] ?? []) {
        expect(entries.some(other => other.id === upgrade.learned)).toBeTrue()
      }
    }
  }
  const entry = (id: string) => catalog.abilities.find(a => a.id === id)
  expect(entry('acid_initiate_caustic_bomb')).toMatchObject({ action: { amount:'4d6',range:30 }, upgrades:[
    {radius:10}, {rangeFactor:2}, {bonusDice:'1d6'},
  ] })
  expect(entry('poison_adept_enhanced_mutagen')).toMatchObject({
    action:{condition:{modifiers:{statDelta:{str:2,int:-2}}}},
  })
  expect(entry('metal_adept_enhanced_armor')?.options).toHaveLength(13)
  expect(entry('wind_master_essence_waning_moon_sabers')).toMatchObject({attacks:3,action:{save:'conSave'}})
  expect(entry('v2_sun_crown_of_stars')).toMatchObject({sustain:true,sustainStatus:{uses:7,rounds:600}})
  expect(entry('v2_lunar_supernova')).toMatchObject({action:{amount:'30d8'}})
})

test('reject invalid learned upgrades, volleys and strike modifiers', () => {
  const fail = (error: string) => { throw new Error(error) }
  for (const table of [{attacks:3,use:'save'},{upgrades:[{learned:'a',radius:10}]},
    {passive:{strikeBonus:{trait:'weapon',damage:'0d3'}}},{passive:{statDelta:{focus:101}}}]) {
    expect(() => validateExtensions(table,fail)).toThrow()
  }
})

test('Earth, Wisdom and Heart have complete books and publish their play rules', () => {
  for (const [group, count] of [['earth',48],['wisdom',39],['heart',41]] as const) {
    const entries = catalog.abilities.filter(item => item.group === group)
    expect(entries).toHaveLength(count)
    for (const entry of entries) {
      expect(entry.icon).toBeTruthy()
      expect(!!(entry.action || entry.passive)).toBe(!entry.shell)
    }
  }
  const entry = (name: string) => catalog.abilities.find(a => a.name === name)
  expect(entry('Earthen Grasp')).toMatchObject({play:{repeatCheck:'strSave'},action:{condition:{modifiers:{repeatSave:'end'}}}})
  expect(entry('Sandstorm')).toMatchObject({action:{turnStartDamage:'1d6',duration:10}})
  expect(entry('Remember Yourself')).toMatchObject({play:{clear:['Charmed','Frightened']}})
  expect(entry('Lost Thought')).toMatchObject({play:{breakFocus:true}})
  expect(entry('Entangling Reach')).toMatchObject({action:{chooseTargets:5},pool:{cost:1},play:{costPerTarget:true}})
  expect(entry('Heart Exchange')).toMatchObject({play:{shareVitals:true}})
  expect(entry('Stone Fist V')).toMatchObject({kind:'passive',passive:{strikeBase:{trait:'unarmed',die:12}}})
  expect(entry('Stone Fist V')?.action).toBeUndefined()
  expect(entry('Borrowed Knowledge')?.options).toHaveLength(18)
  expect(entry('Rush Attack')).toMatchObject({play:{strike:{rush:30}}})
  expect(entry('Gale Force Strike')).toMatchObject({play:{push:{feet:10,choose:true}}})
  expect(entry('Azure Dragon Ascending the Waves')).toMatchObject({action:{area:{shape:'line',width:20}},play:{travel:{fallDice:'2d6',follow:{types:['thunder','cold']}}}})
})

test('only spells and cantrips offer a distinct, stable independent learning ID', () => {
  const ids = new Set(catalog.abilities.map(item => item.id))
  for (const item of catalog.abilities) {
    if (item.kind !== 'spell' && item.kind !== 'cantrip') {
      expect(item.independentId).toBeUndefined()
      continue
    }
    expect(item.independentId).toBe('independent_' + item.id)
    expect(String(item.independentId).length).toBeLessThanOrEqual(64)
    expect(ids.has(item.independentId)).toBe(false)
    ids.add(item.independentId)
  }
})

test('the four divine paths publish complete books and preserve mechanical rules', () => {
  for (const [group, count] of [['providence',41],['ruin',47],['tempest',31],['navigation',32]] as const) {
    const entries = catalog.abilities.filter(item => item.group === group)
    expect(entries).toHaveLength(count)
    for (const item of entries) {
      expect(item.icon).toBeTruthy()
      expect(!!(item.action || item.passive)).toBe(!item.shell)
      if (item.kind === 'spell') expect(item.payment).toBeTruthy()
    }
  }
  const named = (name:string) => catalog.abilities.find(item => item.name === name)
  expect(named('Wings of Retribution')?.concentration).toBeUndefined()
  expect(named('Wings of Retribution')).toMatchObject({
    pool:{cost:3},activation:'bonus action',
    action:{self:true,tempHp:true,tempHpRounds:10,amount:'4 * @level',condition:{modifiers:{
      whileTempHp:true,flySpeed:40,strikeBonus:{trait:'weapon',damage:'2d8',damageType:'radiant'},
    }}},
  })
  expect(named('Death Ward')?.action).toMatchObject({ condition:{ rounds:4800,modifiers:{survive:true} } })
  expect(named('Spirit Guardians')?.play).toMatchObject({mobileSave:true,enemiesOnly:true})
  expect(named('Mark for Death')?.action).toMatchObject({condition:{modifiers:{mark:{sourceOnly:true},noHealing:true}}})
  expect(named('Vampiric Touch')).toMatchObject({sustain:true,play:{drain:'heal'}})
  expect(named('Lightning Lure')).toMatchObject({play:{push:{pull:true,feet:10}},scaling:{dice:'1d8'}})
  expect(named('Ride the Lightning')).toMatchObject({action:{range:60},play:{travel:{fixedRange:true}}})
  expect(named('Star Step')).toMatchObject({play:{blink:true},action:{range:150,area:{size:30}}})
  expect(named('Longstrider')?.action).toMatchObject({condition:{modifiers:{speedDelta:10}}})
})

test('Sky and Wood publish complete books and their movement and turn effects', () => {
  for (const [group, count] of [['sky',54],['wood',46]] as const) {
    const entries = catalog.abilities.filter(item => item.group === group)
    expect(entries).toHaveLength(count)
    for (const item of entries) {
      expect(item.icon).toBeTruthy()
      expect(!!(item.action || item.passive)).toBe(!item.shell)
      if (item.kind === 'spell') expect(item.payment).toBeTruthy()
    }
  }
  const entry = (name:string) => catalog.abilities.find(item => ['sky','wood'].includes(item.group) && item.name === name)
  expect(entry('Arc Chain')?.play).toMatchObject({chainRange:30})
  expect(entry('Wind Sprint')).toMatchObject({play:{conditionRounds:'@prof'},action:{self:true,toggleCondition:true}})
  expect(entry('Verdant Armor')?.action).toMatchObject({toggleCondition:true})
  expect(entry('Chain Lightning')).toMatchObject({play:{bounces:{range:30,count:3}},action:{range:150,amount:'10d8'}})
  expect(entry('Chain Lightning')?.action).not.toHaveProperty('area')
  expect(entry('Fly')?.action).toMatchObject({condition:{modifiers:{flySpeed:60}}})
  expect(entry('Thorn Whip')?.play).toMatchObject({push:{feet:10,pull:true,maxSize:2}})
  expect(entry('Verdant Armor')?.action).toMatchObject({condition:{modifiers:{startHeal:'1d6'}}})
  expect(entry('Tree Form')?.options).toHaveLength(2)
})

test('the remaining paths export complete books with explicit manual entries', () => {
  for (const [group, count] of Object.entries({undertow:32, mysteries:33, shadow:48, pestilence:40, love:24, crypt:38, tyranny:33})) {
    const entries = catalog.abilities.filter(item => item.group === group)
    expect(entries).toHaveLength(count)
    for (const item of entries) {
      expect(item.icon).toBeTruthy()
      expect(!!(item.action || item.passive)).toBe(!item.shell)
      if (item.kind === 'spell') expect(item.payment).toBeTruthy()
    }
  }
})

test('the practice paths retain targeting, durations, choices and upgrade costs', () => {
  const entry = (group:string, name:string) => catalog.abilities.find(item => item.group === group && item.name === name)
  expect(entry('undertow', "Kraken's Grasp")).toMatchObject({play:{push:{pull:true,feet:15}},action:{range:120,amount:'6d10'}})
  expect(entry('undertow', "Leviathan's Maw")?.action).toMatchObject({condition:{modifiers:{absent:true}}})
  expect(entry('mysteries', 'Haste')?.action).toMatchObject({condition:{rounds:10,modifiers:{speedFactor:2,acBonus:2}}})
  expect(entry('mysteries', 'Fishing the Moon from the Well')?.options).toHaveLength(3)
  expect(entry('shadow', 'Armor of Darkness')?.action).toMatchObject({toggleCondition:true,condition:{modifiers:{acBonus:2,resistDamage:['necrotic','radiant']}}})
  const fists = catalog.abilities.filter(item => item.series === 'netherdark_fist')
  expect(fists.map(item => item.pool?.cost)).toEqual([1,2,3,4,5])
  for (let cost = 1; cost <= 5; cost++) {
    expect(fists.find(item => item.pool?.cost === cost)?.action).toMatchObject({amount:2 * cost + 'd10',save:'chaSave'})
  }
  expect(entry('pestilence','Venomous Touch')?.action).toMatchObject({condition:{modifiers:{startDamage:{dice:'1d6'},repeatSave:'end'}}})
  expect(entry('pestilence','Lifesink')?.action).toMatchObject({area:{size:15},turnStartDamage:'4d6',followsUser:true})
  expect(entry('love','Tide of Emotions')?.options).toHaveLength(3)
  expect(entry('love','Vicious Mockery')?.action).toMatchObject({condition:{modifiers:{nextAttackDisadvantage:'*'}}})
})

test('the domain catalog carries the rules, pairings and ability overrides', () => {
  expect(catalog.domains.paths).toHaveLength(21)
  expect(catalog.domains.paths.find(p => p.path === 'alchemy')).toMatchObject({endures:true, expansion:'Dao Domain'})
  expect(catalog.domains.levels.at(-1)).toMatchObject({level:20, bonus:7, die:'d10', stronger:'d12'})
  expect(catalog.domains.pairs).toContainEqual(expect.objectContaining({a:'sky',b:'fire',kind:'coexist'}))
  const entries = catalog.abilities.filter(a => a.domain)
  expect(entries).toHaveLength(97)
  expect(entries.filter(a => (a.domain as {kind:string}).kind === 'bound')).toHaveLength(16)
  expect(entries.find(a => a.name === 'Grasping Tentacle')?.domain).toMatchObject({kind:'expansion',bonus:expect.any(Object)})
})

test('Crypt, Tyranny and the Gyeongju techniques publish complete actions', () => {
  const byId = (id: string) => catalog.abilities.find(a => a.id === id)!
  expect(catalog.groups.filter(g => g.id === 'crypt' || g.id === 'tyranny').map(g => g.parent)).toEqual(['divine', 'divine'])
  for (const id of ['ruin_cantrip_chill_touch', 'ruin_6th_circle_of_death', 'ruin_7th_finger_of_death', 'pestilence_4th_blight']) expect(byId(id).group).toBe('crypt')
  expect(byId('fire_grandmaster_pyre_bloom')).toMatchObject({ cost: 4, minLevel: 13, play: { zoneEndCondition: true }, action: { kind: 'save', save: 'dexSave', amount: '10d8', area: { shape: 'circle', size: 120 }, duration: 10, condition: { name: 'Burning', stackable: true } } })
  expect(byId('sky_grandmaster_heavens_lash')).toMatchObject({ play: { bounces: { range: 30, count: 3 }, push: { feet: 20, pull: true } }, action: { amount: '10d8', range: 120 } })
  expect(byId('heart_grandmaster_shockwave_palm')).toMatchObject({ activation: 'part of an attack', play: { push: { feet: 30 } }, action: { kind: 'save', save: 'strSave', amount: '8d10', area: { shape: 'cone', size: 60 }, condition: { name: 'Prone' } } })
  expect(byId('ruin_grandmaster_unmaking_blow')).toMatchObject({ activation: 'part of an attack', action: { kind: 'attack', amount: '6d10', save: 'chaSave', dc: '@spellDc' } })
  expect(byId('ruin_grandmaster_soul_fold')).toMatchObject({ activation: 'reaction', action: { self: true, negateHit: true } })
  expect(byId('ruin_greatgrandmaster_yoke_of_ruin')).toMatchObject({ cost: 5, minLevel: 17, action: { amount: '12d10', area: { shape: 'circle', size: 40 }, condition: { modifiers: { speedCap: 0, noHealing: true } } } })
  expect(catalog.abilities.find(a => a.id === 'wisdom_grandmaster_unspoken_name')).toBeUndefined()
  expect(catalog.abilities.find(a => a.id === 'ruin_greatgrandmaster_raise_the_wed')).toBeUndefined()
  expect(byId('tyranny_initiate_chains_of_the_black_lord')).toMatchObject({ domain: { kind: 'expansion' }, action: { save: 'strSave', condition: { name: 'Grappled' } } })
  expect(byId('tyranny_grandmaster_throne_of_dread')).toMatchObject({ domain: { kind: 'bound' }, action: { self: true } })
})

test('training, typed dice, practice summons and portal destinations are catalog rules', () => {
  const entry = (name:string) => catalog.abilities.find(a=>a.name===name)!
  expect(entry('Acidic Insight').options).toMatchObject([{advantage:true},{advantage:true}])
  expect(entry('Acidic Precision').passive).toMatchObject({trainedWeapons:['thrown','improvised-thrown']})
  expect(entry('Heavenstorm').play).toMatchObject({bounces:{count:9},secondDamage:{lastDice:10,type:'thunder',ignoreResistance:true}})
  expect(entry('Ice Soldiers').play).toMatchObject({summonCount:2})
  expect(entry("Mordenkainen's Magnificent Mansion").play).toMatchObject({interaction:{kind:'fixedPortal'}})
  expect(entry('Shapechange').options).toHaveLength(3)
  expect(entry('Gleaned Knowledge').options).toHaveLength(28)
  expect(entry('Magic Mirror').shell).toBeTrue()
  expect(entry('Ethereal Phase Barrier').shell).toBeTrue()
})

test('self forms, granted actions, detection and barriers are authored in the catalog', () => {
  const entry = (name:string) => catalog.abilities.find(a=>a.name===name)!
  for (const name of ['Shapechange','Alter Self','Polymorph','True Polymorph','Mass Polymorph']) {
    expect(entry(name).options).toContainEqual(expect.objectContaining({preparedForm:true}))
  }
  for (const element of ['Flame','Ice','Stone','Wind','Venom','Shadow']) {
    const spell = entry('Investiture of '+element)
    expect(spell.concentration).toBeDefined()
    expect(spell.play).toMatchObject({grants:[expect.objectContaining({id:expect.any(String)})]})
  }
  expect(entry('Wall of Force').play).toMatchObject({barrier:true})
  expect(entry('Greater Invisibility').action).toMatchObject({condition:{modifiers:{invisible:'always'}}})
  expect(entry('True Seeing').action).toMatchObject({condition:{modifiers:{detectInvisible:120}}})
  expect(entry('Faerie Fire').action).toMatchObject({condition:{modifiers:{revealInvisible:true}}})
})

test('the Training Hall enhances lower Heart techniques and gates one Grandmaster stroke', () => {
  const heart = catalog.abilities.filter(a => a.group === 'heart')
  const lower = heart.filter(a => ['active', 'passive'].includes(String(a.kind)) && Number(a.cost) < 4)
  const expanded = lower.filter(a => a.domain)
  expect(expanded).toHaveLength(12)
  expect(expanded.length).toBeGreaterThanOrEqual(Math.ceil(lower.length * 0.4))
  for (const a of expanded) {
    const domain = a.domain as {kind:string, text:string, bonus:object}
    expect(domain.kind).toBe('expansion')
    expect(domain.text.length).toBeGreaterThan(0)
    expect(domain.bonus).toBeObject()
  }
  const get = (name:string) => heart.find(a => a.name === name)!
  expect(get('True Strike').domain).toBeUndefined()
  expect(get('Radiant Vein Blade I: First Light')).toMatchObject({
    domain:{bonus:{halfOnMiss:true}}, play:{strike:{chainTiming:'attack'}}, action:{amount:'1d4'},
  })
  for (const name of ['Stone Fist I','Stone Fist II','Stone Fist III','Stone Fist IV','Stone Fist V',
    'First Breath','Empty Palm','One Breath','Dual Cultivation']) {
    expect(get(name)).toBeDefined()
    expect(get(name).domain).toBeUndefined()
  }
  expect(get('Rush Attack')).toMatchObject({play:{strike:{rush:30}}, domain:{bonus:{rush:60,range:65}}})
  expect(get('Gale Force Strike')).toMatchObject({play:{push:{feet:10,choose:true}}, domain:{bonus:{pushUpTo:120}}})
  expect(get('Sky-Piercing Execution').action).toMatchObject({range:60})
  expect(get('Tendon Sever (Maiming Strike)')).toMatchObject({
    action:{amount:'2d8',save:'conSave',condition:{modifiers:{speedCap:0,repeatSave:'end'}}},
    domain:{bonus:{amount:'2d12'}},
  })
  for (const name of ['Pommel Strike', 'Disarming Feint', "Skirmisher's Volley (Mobile Shot)"]) expect(get(name).domain).toMatchObject({bonus:{advantage:true}})
  for (const name of ['Concussive Smash','Sky-Piercing Execution','Entangling Reach']) expect(get(name).domain).toBeUndefined()
  expect(get('Lacerating Edge')).toMatchObject({
    action:{condition:{modifiers:{startDamage:{dice:'1d4',damageType:'necrotic'},repeatSave:'end'}}},
    domain:{bonus:{modifiers:{startDamage:{dice:'1d8',damageType:'necrotic'}}}},
  })
  expect(get('Heart Exchange').domain).toMatchObject({bonus:{range:300}})
  expect(get('Cyclone Step')).toMatchObject({action:{area:{size:10}},movementTrail:true,domain:{bonus:{size:30}}})
  expect(get('Frozen Insight').domain).toMatchObject({
    bonus:{modifiers:{advantageStats:['int','intMod','arcana','history','investigation','nature','religion']}},
  })
  expect(get('Iron Stance (Brace)').domain).toMatchObject({text:expect.stringContaining('no movement')})
  const bound = heart.filter(a => a.domain && !lower.includes(a))
  expect(bound).toHaveLength(1)
  expect(bound[0]).toMatchObject({
    id:'heart_grandmaster_one_heart_one_stroke', cost:4, minLevel:13, activation:'bonus action',
    domain:{kind:'bound'}, pool:{stat:'pool_human',cost:4,contribution:4},
    action:{kind:'effect',self:true,condition:{name:'Myriad Forms Hold One Heart',rounds:10,
      modifiers:{weaponGuard:{die:'d10'}}}},
  })
  expect(bound[0].name).toBe('Myriad Forms Hold One Heart')
  expect(bound[0].action?.condition?.modifiers).not.toHaveProperty('strikeBonus')
  expect(bound[0].action).not.toHaveProperty('range')
  expect(bound[0].action).not.toHaveProperty('amount')
  expect(bound[0].play).toBeUndefined()
})

test('Earth expands at least 40% of its lower techniques and gates the three mountain techniques', () => {
  const earth = catalog.abilities.filter(a => a.group === 'earth')
  const lower = earth.filter(a => ['active', 'passive'].includes(String(a.kind)) && Number(a.cost) < 4)
  const lines = lower.filter(a => a.domain)
  expect(lines.length).toBeGreaterThanOrEqual(Math.ceil(lower.length * 0.4))
  for (const a of lines) {
    expect(a.domain).toMatchObject({kind:'expansion'})
    expect(typeof (a.domain as {text:string}).text).toBe('string')
  }
  const bound = earth.filter(a => a.domain && !lower.includes(a))
  expect(bound.map(a => a.name).sort()).toEqual(['Avatar of the Mountain','Endless Mountains Beyond Mountains','Middle Mountain'])
  for (const a of bound) expect(a).toMatchObject({cost:4,minLevel:13,domain:{kind:'bound'}})
  const get = (name:string) => earth.find(a => a.name === name)!
  expect(get('Rock Whisperer').domain).toMatchObject({text:expect.stringContaining('anywhere in your Favored Domain')})
  expect(get('Earth Sense').domain).toMatchObject({text:expect.stringContaining('120 feet')})
  expect(get('Terramancer').domain).toMatchObject({text:expect.stringContaining('by four')})
  expect(get('Stone Camouflage').domain).toMatchObject({text:expect.stringContaining('become invisible')})
  expect(get('Pebble Barrage')).toMatchObject({action:{amount:'4d4'},domain:{bonus:{amount:'4d8'}}})
  expect(get('Earthen Ward')).toMatchObject({action:{amount:'1d10 + @conMod'},domain:{bonus:{amount:'1d10 + @conMod + @prof'}}})
  expect(get('Avatar of the Mountain')).toMatchObject({
    activation:'bonus action',concentration:{rounds:10},action:{condition:{modifiers:{
      minimumSizeFeet:100,reach:30,strikeBonus:{trait:'weapon',damage:'2d10'},
    }}},
  })
  expect(get('Earthen Grasp')).toMatchObject({
    action:{range:30},domain:{text:'The hands can reach a creature within 120 feet.',bonus:{range:120}},
  })
  expect(earth.find(a => a.name === 'Severing Mountain')).toMatchObject({
    action:{amount:'15d10',area:{shape:'line',size:90,width:15}},play:{secondDamage:{lastDice:5,type:'force'}},
  })
  const signatures = catalog.abilities.filter(a => String(a.source).startsWith('Go Geon,'))
  expect(signatures.map(a => a.name).sort()).toEqual([
    'Avatar of the Mountain', 'Endless Mountains Beyond Mountains', 'Middle Mountain', 'Severing Mountain',
  ])
  expect(signatures.every(a => a.group === 'earth')).toBeTrue()
})

test('totems share a summon limit within each path and use the summoner’s level and proficiency', () => {
  const totems = catalog.abilities.filter(a => String(a.name).endsWith(' Totem'))
  expect(totems).toHaveLength(9)
  expect(new Set(totems.map(a => a.group))).toEqual(new Set(['earth','fire','sky','water']))
  for (const a of totems) {
    expect(a.action).toMatchObject({kind:'effect',range:20,summon:{
      key:'totem-' + a.group,replaceExisting:true,max:1,rounds:10,ac:'10 + @prof',maxHp:'3 * @level',speed:'0',
    }})
    expect(a.action).toMatchObject({summon:{pulse:{id:'pulse', radius:'10 * @level'}}})
    expect(a.text).toContain('10 ft. × your level')
    expect(a.concentration).toBeUndefined()
  }
})

test('totem progressions stay separate and keep their lower stages available', () => {
  for (const path of ['fire','water','earth','sky']) {
    const stages = catalog.abilities.filter(a => a.series === path + '_totems')
    expect(stages).toHaveLength(path === 'water' ? 3 : 2)
    for (const [i, ability] of stages.entries()) {
      expect(ability.freeWith ?? []).toEqual(stages.slice(i + 1).map(a => a.id))
      if (i) expect(ability.requires).toContainEqual([stages[i - 1]!.id])
    }
  }
})

test('Supremacy boosts path damage and leaves healing alone', () => {
  for (const [name, learned] of [['Flametongue','fire_greatgrandmaster_supremacy_of_fire'],
    ['Frostbrand','water_greatgrandmaster_supremacy_of_cold'],['Lava Burst','fire_greatgrandmaster_supremacy_of_fire']]) {
    expect(catalog.abilities.find(a => a.name === name)?.upgrades).toContainEqual({learned,bonusStat:'level'})
  }
  expect(catalog.abilities.find(a => a.name === 'Tidal Surge')?.upgrades).toBeUndefined()
})

test('weapon enchantments are timed bonus actions, paid once, with matching Supremacy', () => {
  for (const [name, type] of [['Flametongue','fire'], ['Frostbrand','cold']]) {
    const entry = catalog.abilities.find(a => a.name === name)
    expect(entry).toMatchObject({ kind:'active', activation:'bonus action', pool:{cost:2,contribution:2},
      action:{kind:'effect',self:true,enchantRounds:300,amount:'1d8',damageType:type}, upgrades:[{bonusStat:'level'}] })
    expect(entry?.afterHit).toBeUndefined()
    expect(entry?.concentration).toBeUndefined()
  }
})

test('Earth Shield and Stoneskin Totem use distinct tabletop icons', () => {
  const earth = catalog.abilities.filter(item => item.group === 'earth')
  expect(earth.find(a => a.name === 'Earth Shield')).toMatchObject({icon:'healing-shield',iconColor:catalog.iconPalette.healing})
  expect(earth.find(a => a.name === 'Stoneskin Totem')).toMatchObject({icon:'totem-head',iconColor:catalog.iconPalette['temporary hp']})
})

test('each tabletop ability has distinct artwork, including every stage', () => {
  // The game-icons set exposes alternate names for the same masks.
  const aliases = new Map([['star-sattelites', 'star-satellites'], ['sattelite', 'satellite'], ['eskimo', 'person-in-blizzard']])
  const owners = new Map<string, string>()
  function check(shape: string, family: string, name: string) {
    const key = aliases.get(shape) ?? shape
    expect(owners.get(key) ?? family, name + ' shares ' + key).toBe(family)
    owners.set(key, family)
  }
  type Action = { icon?: string, name: string }
  type Form = { actions?: Action[] }
  for (const item of catalog.abilities) {
    const art = item.art as { paths: string[] } | undefined
    check(art ? JSON.stringify(art.paths) : String(item.icon), String(item.id), item.name)
    const play = item.play as { grants?: Action[], form?: Form } | undefined
    const options = item.options as { form?: Form }[] | undefined
    const forms = [play?.form, ...(options ?? []).map(option => option.form)]
    for (const action of [...(play?.grants ?? []), ...forms.flatMap(form => form?.actions ?? [])]) {
      if (action.icon) check(action.icon, action.name, action.name)
    }
  }
})

test('Burning stacks on application and Lava Burst reads its target without a damage menu', () => {
  const techniques = catalog.abilities.filter(a=>a.kind==='active')
  const byTier = ['Initiate','Adept','Master','Grandmaster','Great Grandmaster']
  for (const a of techniques) {
    const stacks = byTier.indexOf(a.tier) + 1
    const direct = a.action?.condition
    const pulse = a.action?.summon?.pulse?.condition
    for (const c of [direct,pulse]) if (c?.name === 'Burning') {
      expect(c.modifiers).toMatchObject({startDamage:{applyStacks:stacks},recoverOne:true,repeatCheck:{save:'dexSave'}})
    }
    if (a.play?.damageMark?.name === 'Frostbite') expect(a.play.damageMark.stacks).toBe(stacks)
  }
  const burst = catalog.abilities.find(a=>a.name==='Lava Burst')
  expect(burst?.options).toBeUndefined()
  expect(burst?.action).toMatchObject({targetCondition:{name:'Burning',critical:true,consume:true}})
  for (const name of ['Flame Shock','Blazing Trail','Emberstorm']) {
    expect(catalog.abilities.find(a=>a.name===name)?.action).toMatchObject({condition:{name:'Burning',stackable:true,modifiers:{startDamage:{perStack:true,dice:'1d6'},recoverOne:true,repeatSave:'end',repeatCheck:{save:'dexSave',dc:'@spellDc'}}}})
  }
})

test('timing, ritual and concentration remain independently discoverable', () => {
  for (const entry of catalog.abilities) {
    if (entry.kind !== 'passive') expect(entry.activation, entry.name).toBeTruthy()
    if (entry.concentration) expect(entry.tags).toContain('concentration')
    if (entry.activation) expect(entry.tags).toContain(entry.activation)
  }
  expect(catalog.abilities.find(a => a.name === 'Grounding Totem')?.tags).toEqual(['bonus action','reaction'])
})

test('shields are charged responses and damaging pulses use learned bonuses', () => {
  const find = (name:string) => catalog.abilities.find(a => a.name === name)!
  expect(find('Earth Shield').action).toMatchObject({condition:{modifiers:{hitResponse:{charges:6,dice:'3d8'}}}})
  expect(find('Lightning Shield').iconColor).toBe(catalog.iconPalette.lightning)
  expect(find('Lightning Shield').action).toMatchObject({condition:{modifiers:{hitResponse:{charges:6,meleeOnly:true,damageType:'lightning'}}}})
  for (const name of ['Magma Totem','Searing Totem']) expect(find(name).upgrades).toContainEqual({learned:'fire_greatgrandmaster_supremacy_of_fire',bonusStat:'level'})
})

test('the reference exports base classes, prestige classes and direct spell references apart from path learning', () => {
  expect(catalog.classBooks.filter(book => book.kind === 'class').map(book => book.name))
    .toEqual(['Alchemist', 'Animist', 'Bloodrager', 'Oracle', 'Slayer', 'Thaumaturge'])
  expect(catalog.classBooks.filter(book => book.kind === 'prestige')).toHaveLength(6)
  expect(catalog.classBooks.find(b => b.id === 'dharma-protector')).toMatchObject({ hitDie: 10, maxLevel: 10 })
  expect(catalog.classBooks.find(b => b.id === 'arcane-trickster')).toMatchObject({ hitDie: 6 })
  expect(catalog.classBooks.find(b => b.id === 'animist')).toMatchObject({ hitDie: 8, maxLevel: 20 })
  for (const book of catalog.classBooks) {
    expect(new Set(book.features.map(f => f.id)).size).toBe(book.features.length)
    expect(book.features.every(f => f.level > 0 && f.text && f.link.startsWith(book.link + '#'))).toBeTrue()
  }
  const caster = (id: string) => catalog.classBooks.find(b => b.id === id)?.casterLevels
  expect(caster('arcane-trickster')).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  expect(caster('dharma-protector')?.[6]).toBe(4)
  expect(caster('animist')?.[19]).toBe(20)
  expect(caster('slayer')).toBeUndefined()
  const features = (id: string) => catalog.classBooks.find(c => c.id === id)!.features
  expect(features('arcane-trickster')).toContainEqual(expect.objectContaining({ name: 'Surprise Spells', level: 1 }))
  expect(features('dharma-protector')).toContainEqual(expect.objectContaining({ name: 'Spellcasting', level: 1 }))
  expect(features('alchemist')).toContainEqual(expect.objectContaining({ name: 'Bombs', level: 1 }))
  expect(features('alchemist')).toContainEqual(expect.objectContaining({ name: 'Cluster Bombs', level: 6, subclass: 'Bomber' }))
  expect(features('alchemist')).toContainEqual(expect.objectContaining({ name: 'Smoke Bomb', level: 1, subclass: 'Discoveries', choice: true }))
  expect(features('animist')).toContainEqual(expect.objectContaining({ name: 'Wood Apparition', level: 2, choice: true }))
  expect(features('slayer')).toContainEqual(expect.objectContaining({ name: 'Apex Prey', subclass: 'Apex Hunter' }))
  expect(features('thaumaturge')).toContainEqual(expect.objectContaining({ name: 'Borrowed Pages', subclass: 'Tome' }))
  const spells = catalog.abilities.filter(a => a.independentId)
  expect(spells.every(a => /^https:\/\/5e\.tools\/spells\.html#.+_.+/.test(String(a.spellLink)))).toBeTrue()
})

test('temporary and maximum hit points each have a green distinct from healing and protection', () => {
  const palette = catalog.iconPalette
  expect(new Set(Object.values(palette)).size).toBe(Object.keys(palette).length)
  for (const a of catalog.abilities) {
    const color = (a.art as { color: string } | undefined)?.color ?? a.iconColor
    if ((a.action as { tempHp?: boolean } | undefined)?.tempHp || ['Blood Tithe', 'Consume Soul', 'Weight of Lives'].includes(String(a.name)))
      expect(color).toBe(palette['temporary hp'])
    if (['Aid', 'Vampiric Blood', 'Dual Cultivation'].includes(String(a.name))) expect(color).toBe(palette['maximum hp'])
    if (a.name === 'Unbroken Spirit') expect(color).toBe(palette.utility)
  }
})
