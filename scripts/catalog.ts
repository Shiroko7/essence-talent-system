/**
 * The V2 catalog as a virtual tabletop add-on (Puzzle Slop's `puzzle-slop-addon/1` format), published beside the
 * reference at /reference/v2/catalog.json so the table always reads the same abilities and rules as this site: one
 * source of truth, the Markdown under data/cultivation/v2. Everything a table needs to enforce learning is worked out
 * here with the planner's own rules, so the table never keeps a copy of them:
 *
 *   cost      Essence points to learn it (getTierCost)
 *   minLevel  the lowest character level it opens at (isTierUnlocked)
 *   requires  every group must have one learned: the tier before it in the path, the stage before it in a series
 *   freeWith  learned beside any of these (a higher stage of its series), it costs nothing
 *   points    the Essence points a character has at each level (calculateEssencePoints)
 *
 * An ability with table fields (data/cultivation/README.md) also carries the action the table resolves.
 */
import { classBooks } from './class-catalog'
import { ATTUNEMENTS, DOMAIN_PATH_IDS, DOMAIN_CLASH, matchup } from '../src/data/attunementRules'
import { TIERS, calculateEssencePoints, getTierCost, type Ability, type SpellLevel, type TierId } from '../src/types/essence'
import { importCultivationData } from '../src/utils/cultivationData'
import { waterArt } from './water-art'
import { fireArt } from './fire-art'
import { isTierUnlocked } from '../src/utils/cultivationUtils'

/** Shared by the tabletop's sheet actions and illustrations for every path.
 * The first damage type is the primary one. These colours have no rules effect. */
export const iconPalette = {
  elemental: '#e6adfa', acid: '#c6ec51', bludgeoning: '#f2ac70', cold: '#5ecbff', fire: '#ff7145',
  force: '#fb72b4', lightning: '#929eff', necrotic: '#bb83e6', piercing: '#ff847c',
  poison: '#82d254', psychic: '#f187ee', radiant: '#fff093', slashing: '#f35768', thunder: '#8295ea',
  healing: '#4ee491', 'temporary hp': '#68efd0', 'maximum hp': '#a2f497',
  protection: '#ffd065', movement: '#36e1d1', control: '#b391ff',
  summon: '#f398d2', utility: '#c2d3e3', damage: '#e59480',
}

function artColor(table: NonNullable<Ability['table']>, text: string) {
  if (table.condition?.modifiers?.hpBonus || table.passive?.hpBonus || table.play?.pairOpening?.restHp)
    return iconPalette['maximum hp']
  if (table.tempHp || table.play?.drain === 'tempHp' || (table.summon?.op === 'create' && table.summon.pulse?.mode === 'tempHp') ||
      /\b(?:gains?|gaining|grants?|granting|gives?|receives?)\b[^.;:!?]{0,74}\btemporary hit points?\b/i.test(text))
    return iconPalette['temporary hp']
  const response = table.condition?.modifiers?.hitResponse
  if (response) {
    const type = response.damageType?.trim().toLowerCase()
    if (!type) return iconPalette.healing
    return Object.hasOwn(iconPalette, type) ? iconPalette[type as keyof typeof iconPalette] : iconPalette.damage
  }
  if (table.heal || table.turnStartHeal) return iconPalette.healing
  if (table.negateHit) return iconPalette.protection
  if (table.damageType) {
    const primary = table.damageType.toLowerCase().trim().split(/\s+and\s+|\s*[,/+&]\s*/)[0]
    return Object.hasOwn(iconPalette, primary) ? iconPalette[primary as keyof typeof iconPalette] : iconPalette.damage
  }
  if (table.iconRole) return iconPalette[table.iconRole]
  if (table.teleport || table.summon?.op === 'swap') return iconPalette.movement
  if (table.summon?.op === 'create') return iconPalette.summon
  if (table.damage) return iconPalette.damage
  return table.use === 'save' ? iconPalette.control : iconPalette.utility
}

const illustrations: Record<string, string[]> = { ...waterArt, ...fireArt }
const BASE = '/reference/v2/'
const TIER_IDS = TIERS.map(tier => tier.id)
const SPELL_TIER: Record<SpellLevel, TierId> = {
  cantrip: 'initiate', '1st': 'initiate', '2nd': 'initiate', '3rd': 'adept', '4th': 'adept',
  '5th': 'master', '6th': 'master', '7th': 'grandmaster', '8th': 'grandmaster', '9th': 'greatgrandmaster',
}
/** The tier an ability counts as for the prerequisite of the next one (spells count by their level). */
const tierOf = (ability: Ability): TierId => (TIER_IDS as string[]).includes(ability.tier) ? ability.tier as TierId : SPELL_TIER[ability.tier as SpellLevel]
/** How an ability's activation reads beside its cost on a table: "free" alone would read as a price. */
const ACTIVATION_TAGS: Record<NonNullable<Ability['activation']>, string> = {
  action: 'action', 'bonus action': 'bonus action', reaction: 'reaction', free: 'free action', attack: 'part of an attack', 'on hit': 'on hit', extended: 'extended casting', special: 'special', ritual: 'ritual',
}
const kindOf = (ability: Ability) => ability.isCantrip ? 'cantrip' : ability.isSpell ? 'spell' : ability.isPassive && !ability.isActive ? 'passive' : 'active'

/** The action a table resolves for an ability with table fields, in Puzzle Slop's SheetAction shape. */
function actionOf(ability: Ability) {
  const table = ability.table
  if (!table?.use) return undefined
  const out: Record<string, unknown> = { id: ability.id, name: ability.name, kind: table.use }
  if (table.toHit) out.roll = table.toHit
  if (table.damage) out.amount = table.damage
  if (table.heal) out.heal = true
  if (table.tempHp) out.tempHp = true
  if (table.self) out.self = true
  if (table.use === 'save' || (['attack', 'effect'].includes(table.use) && table.save)) { out.dc = table.dc ?? '@spellDc'; out.save = table.save }
  if (table.onSave) out.onSave = table.onSave
  if (table.damageType) out.damageType = table.damageType
  if (table.range) out.range = table.range
  if (table.rangeSteps) out.rangeSteps = table.rangeSteps
  if (table.area) out.area = table.area
  if (table.layouts) out.layouts = table.layouts
  if (table.duration) out.duration = table.duration
  for (const key of ['enchantRounds', 'targetCondition', 'traits', 'durationFormula', 'turnStartDamage', 'turnStartHeal', 'followsUser', 'toggleCondition', 'transientArea', 'alliesOnly', 'includeSelf', 'chooseTargets',
    'teleport', 'resource', 'negateHit', 'tempHpRounds', 'distanceAmounts', 'summon'] as const) {
    if (table[key] !== undefined) out[key] = table[key]
  }
  // Dismissing a timed personal buff is free. Leave spells, concentration and instant payloads to their own rules.
  if (kindOf(ability) === 'active' && table.use === 'effect' && table.self && table.condition?.rounds &&
      !ability.concentration && !table.damage && !table.area && !table.save && !table.summon && !table.teleport)
    out.toggleCondition = table.toggleCondition ?? true
  if (table.condition) out.condition = table.condition
  if (table.icon) out.icon = table.icon
  if (table.note) out.note = table.note
  return out
}

/** Expand the source's progression once. The tabletop needs no spell names or tier rules. */
function castLevels(ability: Ability) {
  const { upcast, table } = ability
  if (!upcast) return undefined
  const minimum = parseInt(ability.tier, 10)
  const [step, sides] = upcast.dice?.split('d').map(Number) ?? []
  const levels = Object.keys(SPELL_TIER).filter(key => parseInt(key, 10) >= minimum) as SpellLevel[]
  return levels.map((_, i) => {
    const count = step ? i * step : 0
    const bonusDice = count ? count + 'd' + sides : undefined
    const amount = (base: string) => {
      if (!bonusDice) return base
      const match = base.match(/^(\d+)d(\d+)$/)
      return match && Number(match[2]) === sides ? (Number(match[1]) + count) + 'd' + sides : base + ' + ' + bonusDice
    }
    const amounts = [...(table?.distanceAmounts ?? []).map(band => band.amount), ...(table?.damage ? [table.damage] : [])]
    const attacks = upcast.attacks && upcast.attacks + i
    const speed = upcast.speedStep && (table?.condition?.modifiers?.speedDelta ?? 0) + i * upcast.speedStep
    if (table?.summon?.op === 'create' && upcast.summonStep) {
      const summons = (table.summon.count ?? 1) + i * upcast.summonStep
      return { detail: summons + (summons === 1 ? ' servant' : ' servants'), summons }
    }
    if (upcast.summonDice) return { detail: i ? '+' + i * upcast.summonDice + (i * upcast.summonDice === 1 ? ' damage die' : ' damage dice') : 'Base damage', ...(i && { moreDice: i * upcast.summonDice }) }
    const detail = upcast.details?.[i] ?? (attacks ? attacks + ' × ' : '') + amounts.map(amount).join(' / ')
    return { detail, ...(bonusDice && { bonusDice }), ...(attacks && { attacks }), ...(speed && { speedDelta: speed }) }
  })
}

export function buildCatalog(site: string) {
  const data = importCultivationData('v2')
  const domainPaths = data.paths.filter(path => DOMAIN_PATH_IDS.has(path.id))
  const domains = {
    ranks: ['cr', 'level'], duration: 600, minimum: DOMAIN_CLASH.levels[0].level,
    levels: DOMAIN_CLASH.levels.map(({level, clash, overcome}) => ({
      level, die: clash.split('+')[0].slice(1), stronger: overcome.split('+')[0].slice(1),
      bonus: Number(clash.split('+')[1] ?? 0),
    })),
    paths: ATTUNEMENTS.flatMap(family => family.domains.map(domain => ({
      ...domain, label: family.domainLabel, expansion: family.tiers[3].name,
      pool: 'pool_' + family.family, tiers: family.tiers.map((t,i) => ({level:1+i*4, name:t.name, text:t.text})),
      ...(family.id === 'immortal' && { endures: true, initiativeHp: '10 + @rank' }),
      ...(family.id === 'divine' && { inspiration: 'inspiration' }),
      ...(family.id === 'elemental' && { supremacy: true }),
      ...(domain.path === 'water' && {movement:'swim'}),
      ...(domain.path === 'sky' && {movement:'fly'}),
    }))),
    pairs: domainPaths.flatMap(a => domainPaths.flatMap(b => {
      const {kind, why} = matchup(a.id,b.id)
      return kind === 'clash' || kind === 'overcome-by' ? [] : [{a:a.id,b:b.id,kind,why}]
    })),
  }
  const groups = [
    ...data.groups.map(group => ({ id: group.id, name: group.label })),
    ...data.paths.map(path => ({ id: path.id, name: path.name, parent: path.tradition, accentColor: path.accentColor, description: `${path.concept}. ${path.description}` })),
  ]
  const abilities = data.paths.flatMap(path => {
    const inPath = [...data.abilities[path.id], ...data.cantrips[path.id], ...data.spells[path.id]]
    return inPath.map(ability => {
      const tierIndex = TIER_IDS.indexOf(tierOf(ability))
      const requires: string[][] = []
      // A tier past the first needs one ability of the tier before it in this path (spells and cantrips count).
      if (!ability.isSpell && !ability.isCantrip && tierIndex > 0) {
        const before = inPath.filter(other => tierOf(other) === TIER_IDS[tierIndex - 1]).map(other => other.id)
        if (before.length) requires.push(before)
      }
      // Every stage of a series needs the one before it.
      if (ability.series && ability.stage && ability.stage > 1) {
        const previous = inPath.find(other => other.series === ability.series && other.stage === ability.stage! - 1)
        if (previous) requires.push([previous.id])
      }
      const freeWith = ability.series
        ? inPath.filter(other => other.series === ability.series && (other.stage ?? 0) > (ability.stage ?? 0)).map(other => other.id)
        : []
      // The lowest level it opens at, once its tier's prerequisite is met (every ability of the path learned).
      const minLevel = Array.from({ length: 20 }, (_, i) => i + 1).find(level => isTierUnlocked(ability.tier, inPath.map(other => other.id), inPath, level)) ?? 20
      const tags = [ability.activation && ability.activation !== 'ritual' && ACTIVATION_TAGS[ability.activation], ability.alternateActivation && ACTIVATION_TAGS[ability.alternateActivation], ability.concentration && 'concentration', ability.ritual && 'ritual', ability.oncePerTurn && 'once per turn']
        .filter((tag): tag is string => Boolean(tag))
      const out: Record<string, unknown> = {
        id: ability.id, name: ability.name, group: path.id, kind: kindOf(ability),
        progressionTier: TIERS.find(tier => tier.id === tierOf(ability))?.name,
        tier: TIERS.find(tier => tier.id === ability.tier)?.name ?? ability.tier,
        text: ability.description, link: `${site}${BASE}paths/${path.id}/#${ability.id}`,
        cost: getTierCost(ability.tier), minLevel,
      }
      // A second learnable ID shares the same rules and art, without membership in the path.
      if (ability.isSpell || ability.isCantrip) {
        out.independentId = 'independent_' + ability.id
        const reference = ability.description.match(/https:\/\/5e\.tools\/spells\.html#[^\s]+_[\w%:-]+/i)
        if (reference) out.spellLink = reference[0]
      }
      // The family, capacity and per-use payment are independent of the activation (a passive may have a reaction).
      const contribution = ability.isActive || ability.isSpell ? getTierCost(ability.tier) : 0
      out.pool = {
        stat: 'pool_' + path.tradition, label: path.traditionLabel + ' Essence',
        contribution, cost: ability.table?.essenceCost ?? contribution,
      }
      if (ability.isSpell && !ability.isCantrip && !ability.table?.resource) {
        out.payment = { poolAlternative: !!(ability.table?.essenceCost ?? contribution), label: 'Spell slot', stats: Array.from({ length: 9 }, (_, i) => 'slots' + (i + 1)),
          minimum: parseInt(ability.tier, 10), ...(ability.upcast && { levels: castLevels(ability) }), ...(ability.ritual && { waiver: 'Ritual' }) }
      }
      if (ability.table?.use === 'roll' && ability.table.resource) out.payment = { ...ability.table.resource, minimum: 1 }
      if (ability.table?.slotDice) {
        const sides = ability.table.slotDice.slice(1)
        out.payment = { label: 'Spell slot', stats: Array.from({ length: 9 }, (_, i) => 'slots' + (i + 1)), minimum: 1,
          levels: Array.from({ length: 9 }, (_, i) => ({ detail: (i + 1) + sides, ...(i && { bonusDice: i + sides }) })) }
      }
      for (const key of ['attacks', 'upgrades', 'afterHit', 'weaponCast', 'options', 'sustain', 'sustainStatus', 'movementTrail', 'areaColor', 'scaling', 'zoneTrigger', 'menu', 'halfOnMiss', 'growthDie', 'zeroBurst', 'play'] as const) {
        if (ability.table?.[key]) out[key] = ability.table[key]
      }
      // A table that predates selectable summons can still use the base creature.
      // Sending a summon as an ordinary roll choice would make it reject the entire catalog.
      if (ability.table?.options?.some(option => option.summon)) {
        out.summonOptions = out.options
        delete out.options
      }
      if (ability.series) out.series = ability.series
      if (ability.stages === 'replace' && freeWith.length) out.replacedBy = freeWith
      if (ability.concentration) {
        const rounds = ability.table?.focusRounds ?? ability.table?.duration ?? ability.table?.condition?.rounds
        out.concentration = { check: { save: 'conSave', minimum: 10, divisor: 2, maximum: 30 }, ...(rounds && { rounds }) }
      }
      if (ability.activation) out.activation = ACTIVATION_TAGS[ability.activation]
      if (tags.length) out.tags = tags
      if (ability.author || ability.location) out.source = [ability.author, ability.location].filter(Boolean).join(', ')
      if (requires.length) out.requires = requires
      if (freeWith.length) {
        out.freeWith = freeWith
        // Free lower active stages still count towards maximum Essence (calculatePathEssenceStatus).
        if (ability.isActive || ability.isSpell) out.groupValue = getTierCost(ability.tier)
      }
      if (ability.table?.shell) out.shell = true
      if (ability.table) {
        const { icon } = ability.table
        if (icon) out.icon = icon
        const paths = icon && illustrations[icon]
        const color = artColor(ability.table, ability.description)
        if (Array.isArray(paths)) out.art = { paths, color }
        else out.iconColor = color
      }
      if (ability.domain) out.domain = {kind:ability.domain, text:ability.domainText, bonus:ability.domainBonus}
      if (ability.table?.passive) out.passive = ability.table.passive
      const action = actionOf(ability)
      if (action && ability.table?.use === 'roll') delete action.resource
      // Keep the bonus on each damage roll, including alternative rolls and recurring effects.
      const supremacy = path.id === 'fire' ? 'fire_greatgrandmaster_supremacy_of_fire'
        : path.id === 'water' ? 'water_greatgrandmaster_supremacy_of_cold' : undefined
      const summon = ability.table?.summon
      const pulse = summon?.op === 'create' && summon.pulse
      if (supremacy && ((action?.damageType && !action.heal && !action.tempHp && (action.amount || action.turnStartDamage)) ||
          (pulse && pulse.damageType && pulse.amount))) {
        out.upgrades = [...(ability.table?.upgrades ?? []), { learned: supremacy, bonusStat: 'level' }]
      }
      if (action) out.action = action
      return out
    })
  })
  return {
    format: 'puzzle-slop-addon/1',
    id: 'essence-v2',
    name: 'Essence (V2 cultivation)',
    homepage: `${site}${BASE}`,
    libraryName: 'Essence',
    classBooks: classBooks(site),
    credit: 'Essence Dao by Shiroko7. Spells link to 5e.tools.',
    groups,
    domains,
    iconPalette,
    learning: {
      points: 'Essence points',
      /** The stat that gives a character's level, as the table's 5e stat list names it. */
      levelStat: 'level',
      byLevel: Array.from({ length: 20 }, (_, i) => calculateEssencePoints(i + 1)),
    },
    abilities,
  }
}
