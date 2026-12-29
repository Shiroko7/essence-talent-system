import { expect, test } from 'bun:test'
import { CRAFTING } from '../src/data/patchNotes/v2-2-5'
import { makeLookup } from '../src/pages/patchNotes/lookup'
import { buildV2System } from '../src/talents/systems'
import { importCultivationData } from '../src/utils/cultivationData'
import { calculatePathEssenceStatus, calculateTotalPointsSpent, MOVED_TALENT_IDS, settleRetieredTalents } from '../src/utils/cultivationUtils'
import { buildCatalog } from './catalog'

const data = importCultivationData('v2')
const catalog = buildCatalog('https://example.test')
const craft = catalog.abilities.filter(a => a.group === 'crafting')
const talents = data.abilities.crafting
const cards = [...talents, ...data.cantrips.crafting, ...data.spells.crafting]
const moves = [
  'v2_alchemy_mending', 'v2_metal_magic_weapon', 'acid_3rd_level_elemental_weapon',
  'metal_4th_level_fabricate', 'v2_navigation_ghostly_crew', 'metal_5th_level_animate_objects',
  'v2_alchemy_create_homunculus', 'v2_earth_mighty_fortress',
]

test('Crafting is an Immortal path with no domain and six creation lines and seven other techniques', () => {
  expect(data.paths.find(p => p.id === 'crafting')).toMatchObject({ tradition: 'human', traditionLabel: 'Immortal' })
  expect(craft).toHaveLength(61)
  expect(new Set(talents.map(a => a.series ?? a.id)).size).toBe(13)
  expect(craft.every(a => a.pool?.stat === 'pool_human')).toBeTrue()
  expect(catalog.domains.paths.some(p => p.path === 'crafting')).toBeFalse()
  expect(catalog.domains.pairs.some(p => [p.a, p.b].includes('crafting'))).toBeFalse()
  expect(cards.every(a => !a.domain && !a.domainText && !a.domainBonus && a.facets?.length)).toBeTrue()
  expect(talents.every(a => a.author && a.location)).toBeTrue()
  expect(talents.filter(a => !a.series).map(a => a.name)).toEqual(['Winch Bolt', 'Ablative Plating', 'Overclock', 'Field Repair', 'Breach Charge', 'Interceptor Array', 'Rekindle the Rune'])
  expect(talents.filter(a => !a.series).every(a => ['initiate', 'adept', 'master'].includes(a.tier))).toBeTrue()
  expect(craft.find(a => a.name === 'Field Repair')).toMatchObject({ kind: 'passive', minLevel: 5, passive: { repairHealing: 2 } })
  expect(craft.find(a => a.name === 'Ablative Plating')).toMatchObject({ activation: 'reaction', action: { kind: 'roll', roll: '2d8 + @castMod', range: 30 } })
  expect(craft.find(a => a.name === 'Breach Charge')?.action).toMatchObject({
    kind: 'save', save: 'dexSave', amount: '5d8', damageType: 'force', onSave: 'half', area: { shape: 'circle', size: 10 }
  })
  expect(craft.find(a => a.name === 'Rekindle the Rune')).toMatchObject({ minLevel: 9, action: { roll: '1d4' } })
})

test('combat techniques pull a target, empower the next hit and protect a chosen group', () => {
  expect(craft.find(a => a.name === 'Winch Bolt')).toMatchObject({
    minLevel: 1, pool: { cost: 1 }, play: { push: { pull: true, maxSize: 2, feet: 15 } },
    action: { kind: 'save', save: 'strSave', amount: '1d8', onSave: 'none', range: 30 }
  })
  expect(craft.find(a => a.name === 'Overclock')).toMatchObject({
    minLevel: 5, pool: { cost: 2 }, activation: 'bonus action', action: { kind: 'effect', range: 30,
      condition: { rounds: 1, endsOn: 'targetEnd', modifiers: { attackDie: '1d6', nextHit: { trait: '*', damage: '3d8' } } } }
  })
  expect(craft.find(a => a.name === 'Interceptor Array')).toMatchObject({
    minLevel: 9, pool: { cost: 3 }, action: { kind: 'effect', range: 60, area: { shape: 'circle', size: 15 },
      chooseTargets: 100, includeSelf: true, transientArea: true,
      condition: { rounds: 1, endsOn: 'source', modifiers: { incomingDisadvantage: '*', advantageStats: ['dexSave'] } } }
  })
})

test('six independent creation lines replace previous ranks and only equipment can be enhanced', () => {
  for (const kind of ['melee', 'armor', 'ranged', 'spell', 'vehicle', 'construct']) {
    const equipment = kind !== 'vehicle' && kind !== 'construct'
    const series = 'crafting_' + kind + (equipment ? '_enhancement' : '_creation')
    const stages = craft.filter(a => a.series === series)
    expect(stages.map(a => a.minLevel)).toEqual([1, 5, 9, 13, 17])
    expect(talents.filter(a => a.series === series).every(a => a.stages === 'replace')).toBeTrue()
    const selected: string[] = []
    for (const [index, stage] of stages.entries()) {
      expect(stage).toMatchObject({ kind: 'passive', passive: { craftCreation: kind } })
      expect(stage.name).toContain('Creation')
      expect(stage.text).toContain('of ' + stage.tier + ' tier')
      if (equipment) {
        expect(stage.name).toContain('Enhancement')
        expect(stage.passive).toMatchObject({ craftEnhancement: { kind, max: index + 1 } })
      } else expect(stage.passive).not.toHaveProperty('craftEnhancement')
      if (index > 0) expect(stage.requires).toContainEqual([selected.at(-1)])
      expect(stage.replacedBy ?? []).toEqual(stages.slice(index + 1).map(a => a.id))
      selected.push(stage.id)
      expect(calculateTotalPointsSpent(selected, cards)).toBe(index + 1)
    }
    if (equipment) expect(stages.at(-1)?.passive).toMatchObject({ craftEnhancement: { atLevel: { level: 20, max: 6 } } })
  }
})

test('cantrips and spells cover the full book, including both upper ranks', () => {
  expect(craft.some(a => a.name === 'Wish')).toBeFalse()
  expect(craft.filter(a => a.kind === 'cantrip').map(a => a.name)).toEqual(['Mending', 'Light'])
  expect(craft.find(a => a.name === 'Light')?.action?.condition?.modifiers?.light).toEqual({ bright: 20, dim: 40 })
  expect(craft.find(a => a.name === 'Create Spelljamming Helm')).toMatchObject({ minLevel: 9, pool: { cost: 3 }, payment: { minimum: 5 } })
  expect(craft.filter(a => a.kind === 'spell' && a.minLevel >= 13).map(a => [a.name, a.minLevel, a.payment?.minimum])).toEqual([
    ['Simulacrum', 13, 7], ['Mighty Fortress', 13, 8], ['Awaken Construct', 17, 9]
  ])
})

test('steering and material proficiencies still belong to their original paths', () => {
  for (const [id, group] of [['navigation_initiate_steady_hand', 'navigation'], ['metal_initiate_metalcrafting', 'metal'], ['wood_initiate_woodcraft', 'wood']]) {
    expect(catalog.abilities.filter(a => a.id === id).map(a => a.group)).toEqual([group])
    expect(MOVED_TALENT_IDS).not.toContain(id)
  }
})

test('older local builds refund retired picks and keep Field Repair only when qualified', () => {
  const repair = 'crafting_initiate_field_repair'
  const armor = 'crafting_initiate_armor_enhancement'
  const draft = { level: 5, selectedAbilities: [armor, repair, 'crafting_initiate_shore_up'], activeEssenceByPath: { crafting: 2 } }
  const settled = settleRetieredTalents(draft, data, data.paths)
  expect(settled.selectedAbilities).toEqual([armor, repair])
  expect(settled.activeEssenceByPath.crafting).toBe(0)
  expect(settleRetieredTalents({ ...draft, level: 1 }, data, data.paths).selectedAbilities).toEqual([armor])
  expect(settleRetieredTalents(settled, data, data.paths)).toBe(settled)
})

test('a retired spell is refunded without granting a replacement', () => {
  const selectedAbilities = ['crafting_initiate_melee_enhancement', 'crafting_9th_wish']
  const settled = settleRetieredTalents({ level: 17, selectedAbilities, activeEssenceByPath: {} }, data, data.paths)
  expect(settled.selectedAbilities).toEqual([selectedAbilities[0]])
})

test('every Crafting patch link resolves once and the new teachers match their cards', () => {
  const lookup = makeLookup(buildV2System())
  const ids = CRAFTING.rows.flatMap(row => row.names.map(name => {
    const found = lookup(row.path, name)
    expect(found?.path.id, name).toBe('crafting')
    if (!row.updated && !found!.ability.isSpell && !found!.ability.isCantrip) expect(found!.ability.author, name).toBe(row.heading)
    return found!.ability.id
  }))
  expect(ids.sort()).toEqual(craft.map(a => a.id).sort())
})

test('saved choices keep their IDs and only an orphaned technique is refunded', () => {
  for (const id of moves) {
    expect(MOVED_TALENT_IDS).toContain(id)
    expect(catalog.abilities.filter(a => a.id === id).map(a => a.group)).toEqual(['crafting'])
  }
  const saved = { level: 17, selectedAbilities: [...moves, 'metal_adept_enhanced_armor'], activeEssenceByPath: { metal: 5 } }
  const after = settleRetieredTalents(saved, data, data.paths)
  expect(after.selectedAbilities).toEqual(moves)
  expect(after.activeEssenceByPath.metal).toBe(0)
  expect(settleRetieredTalents(after, data, data.paths)).toBe(after)
})

test('a level 9 puppet maker can afford both paths and use Animate Objects without a fifth-level slot', () => {
  const names = ['Ablative Plating', 'Construct Creation I', 'Construct Creation II', 'Construct Creation III', 'Field Repair',
    'Tiny Servant', 'Fabricate', 'Rekindle the Rune', 'Animate Objects', 'Gravekeeper’s Sense', 'Claim the Fallen', 'Speak with Dead']
  const all = [...cards, ...data.abilities.crypt, ...data.spells.crypt]
  const selectedAbilities = names.map(name => all.find(a => a.name === name)!.id)
  const character = { level: 9, selectedAbilities, activeEssenceByPath: {} }
  expect(settleRetieredTalents(character, data, data.paths).selectedAbilities).toEqual(selectedAbilities)
  expect(calculateTotalPointsSpent(selectedAbilities, all)).toBe(21)
  expect(calculatePathEssenceStatus('crafting', character, data.abilities, data.cantrips, data.spells).available).toBe(11)
  expect(calculatePathEssenceStatus('crypt', character, data.abilities, data.cantrips, data.spells).available).toBe(4)
  const animate = craft.find(a => a.name === 'Animate Objects')!
  expect(animate).toMatchObject({ minLevel: 9, pool: { cost: 3 }, payment: { minimum: 5, poolAlternative: true } })
  const choices = animate.summonOptions!.map(o => o.summon!)
  expect(choices.filter(s => s.op === 'create' && s.limit?.stat === 'castMod' && s.limit.units * (s.count ?? 1) <= 2)
    .map(s => [s.sizeFeet, s.count])).toEqual([[5, 1], [5, 2], [10, 1]])
})

test('upcasting adds servants or damage dice, and only the riding forms carry a rider', () => {
  const get = (name: string) => craft.find(a => a.name === name)!
  expect(get('Tiny Servant').payment?.levels?.[1]).toMatchObject({ summons: 3 })
  expect(get('Animate Objects').payment?.levels?.[1]).toMatchObject({ moreDice: 1 })
  expect(get('Find Steed').summonOptions).toHaveLength(3)
  expect(get('Summon Construct').summonOptions).toHaveLength(3)
  for (const option of get('Find Steed').summonOptions!) expect(option.summon).toMatchObject({ mount: { sizeFeet: 10 } })
  for (const option of get('Summon Construct').summonOptions!) expect(option.summon).not.toHaveProperty('mount')
  expect(get('Homunculus Servant').action?.summon).toMatchObject({ key: 'homunculus-servant', max: 1 })
})
