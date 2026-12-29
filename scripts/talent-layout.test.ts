import { expect, test } from 'bun:test'
import { SECTIONS } from '../src/data/patchNotes/v2-2-4'
import { SECTIONS as V2_2_5 } from '../src/data/patchNotes/v2-2-5'
import { makeLookup } from '../src/pages/patchNotes/lookup'
import { groupByTier, matchesFacet, seriesOf, tierRows } from '../src/talents/model'
import { buildV1System, buildV2System } from '../src/talents/systems'

const system = buildV2System()

test('Fire uses the first row on both sides of the two totem stages', () => {
  const fire = system.abilitiesByPath.fire
  const series = seriesOf(fire)
  const first = groupByTier(fire).map(({ abilities }) => tierRows(abilities, series).aligned[0])
  expect(first[0]?.tier).toBe('initiate')
  expect(first[1]?.name).toBe('Searing Totem')
  expect(first[2]?.name).toBe('Magma Totem')
  expect(first[3]?.tier).toBe('grandmaster')
  expect(first[4]?.tier).toBe('greatgrandmaster')
})

test('each tier shows every card once and keeps related stages aligned across all paths and filters', () => {
  for (const { paths, abilitiesByPath } of [buildV1System(), system]) {
    for (const path of paths) {
      for (const filter of ['all', ...(path.facets ?? []).map(f => f.id)]) {
        const shown = abilitiesByPath[path.id].filter(a => matchesFacet(a, filter))
        const series = seriesOf(shown)
        for (const { abilities } of groupByTier(shown)) {
          const { aligned, remaining } = tierRows(abilities, series)
          const displayed = [...aligned, ...remaining].filter(a => a !== undefined)
          expect(displayed.map(a => a.id).sort()).toEqual(abilities.map(a => a.id).sort())
          if (abilities.length && series.length) expect(aligned[0]).toBeDefined()
          for (const a of abilities) {
            if (a.series) expect(aligned[series.indexOf(a.series)]).toBe(a)
          }
        }
      }
    }
  }
})

test('V2.2.4 links distinct additions and updates to the right path', () => {
  const lookup = makeLookup(system)
  expect(new Set(SECTIONS.map(s => s.id)).size).toBe(SECTIONS.length)
  const rows = SECTIONS.flatMap(section => section.rows)
  const additions = rows.filter(row => !row.updated)
  const changes = rows.filter(row => row.updated)
  expect(SECTIONS[0].rows.find(row => row.heading === 'Earth domain bonuses')?.names).toHaveLength(8)
  const ids = [...additions, ...changes].flatMap(({path, names}) => names.map(name => {
    const found = lookup(path, name)
    expect(found?.path.id).toBe(path)
    if (path === 'earth' && changes.some(row => row.names.includes(name))) expect(found?.ability.domainText).toBeTruthy()
    return found?.ability.id
  }))
  expect(additions.flatMap(row => row.names)).toHaveLength(31)
  expect(changes.flatMap(row => row.names)).toHaveLength(11)
  expect(new Set(rows.map(row => row.path)).size).toBe(7)
  expect(new Set(ids).size).toBe(42)
})

test('V2.2.4 introduces new techniques in actor order with their catalog authors', () => {
  const lookup = makeLookup(system)
  const sections = SECTIONS.filter(section => section.rows.some(row => !row.updated))
  expect(sections.map(s => s.title)).toEqual(['Go Geon', 'Halgrim Ironhand', 'Ji Hyun', 'Lee Yeon-hwa', 'Kim So-ra'])
  for (const {title, rows} of sections) {
    for (const {path, names} of rows.filter(row => !row.updated)) {
      for (const name of names) expect(lookup(path, name)?.ability.author).toBe(title)
    }
  }
})

test('V2.2.5 links every new technique and moved spell to its path and teacher', () => {
  const lookup = makeLookup(system)
  expect(V2_2_5.slice(0, 3).map(section => section.id)).toEqual(['song-tae-eun', 'damian', 'elandor'])
  const creditedRows = new Set(['heart-sanctum', 'crypt', 'tyranny'])
  const expansions = new Set<string>()
  const updated = new Set<string>()
  const ids = new Set<string>()
  for (const section of V2_2_5) {
    for (const row of section.rows) {
      for (const name of row.names) {
        const found = lookup(row.path, name)
        expect(found?.path.id, name).toBe(row.path)
        if (!found?.ability.isSpell && !found?.ability.isCantrip) {
          const teacher = section.id === 'radiant-vein-blade' ? 'Kelemvor'
            : creditedRows.has(section.id) ? row.heading : section.title
          expect(found?.ability.author?.split(' / ')[0], name).toBe(teacher)
        }
        if (section.id === 'elandor') expect(found?.ability.domain, name).toBe('bound')
        if (section.id === 'heart-sanctum') {
          expect(found?.ability.domain, name).toBe('expansion')
          expect(found?.ability.domainText, name).toBeTruthy()
          expansions.add(found!.ability.id)
        }
        if (row.path === 'heart' && row.updated) updated.add(found!.ability.id)
        ids.add(found!.ability.id)
      }
    }
  }
  expect(expansions.size).toBe(12)
  expect(updated.size).toBe(14)
  const forms = V2_2_5.find(s => s.id === 'radiant-vein-blade')!
  expect(forms.title).toContain('Kelemvor')
  expect(forms.rows.map(row => [!!row.updated, row.names.length])).toEqual([[true, 3], [false, 2]])
  expect(ids.size).toBe(58)
  expect(lookup('heart', 'Radiant Vein Blade I: Twin Strike of Conviction')?.ability.id).toBe('heart_initiate_radiant_vein_blade_form_1')
  expect(lookup('heart', 'Radiant Vein Blade III: Cascading Judgment')?.ability.id).toBe('heart_master_radiant_vein_blade_form_3')
  // First Light appears in both the revised sequence and the Sanctum bonuses.
  const names = V2_2_5.flatMap(section => section.rows.flatMap(row => row.names))
  expect(names.filter((name, i) => names.indexOf(name) !== i)).toEqual(['Radiant Vein Blade I: First Light'])
  expect(system.paths.find(path => path.id === 'tyranny')?.locked).toBeTrue()
})
