import { expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ClassMarkdown from '../src/components/classes/ClassMarkdown'
import { classBooks, classFeatures } from './class-catalog'
import { ORACLE, PATCH } from '../src/data/patchNotes/v2-2-5'
import { slugify } from '../src/utils/classHeadings'

const markdown = readFileSync(new URL('../data/classes/oracle.md', import.meta.url), 'utf8')
const oracle = classBooks('https://example.test').find(b => b.id === 'oracle')!
const mysteries = ['Ancestors', 'Battle', 'Bones', 'Cosmos', 'Flames', 'Life', 'Lore', 'Tempest']

test('Oracle is a Wisdom full caster for all twenty levels, including the four feat levels', () => {
  expect(markdown).toContain('**Primary Ability:** Wisdom')
  expect(oracle).toMatchObject({ kind: 'class', name: 'Oracle', hitDie: 8, maxLevel: 20, link: 'https://example.test/classes/oracle' })
  expect(oracle.casterLevels).toEqual(Array.from({ length: 20 }, (_, i) => i + 1))
  expect(oracle.features.filter(f => f.name === 'Ability Score Improvement').map(f => f.level)).toEqual([4, 8, 12, 16])
  const rows = markdown.split(/\r?\n/).filter(line => /^\| \d+ \|/.test(line)).map(line => line.split('|').slice(1, -1).map(s => s.trim()))
  const progression = rows.slice(0, 20)
  const slots = rows.slice(20)
  expect(slots).toHaveLength(20)
  for (let i = 0; i < 20; i++) {
    const level = i + 1
    const unlocked = (...levels: number[]) => levels.filter(n => n <= level).length
    const [at, bonus, , cantrips, known, focus, dice, gifts, limit] = progression[i]
    expect(Number(known)).toBe([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 17, 17, 18][i])
    expect([at, bonus, Number(cantrips), Number(focus), dice, Number(gifts), Number(limit)]).toEqual([
      String(level), '+' + (2 + Math.floor(i / 4)), 3 + unlocked(4, 10), unlocked(1, 6, 14),
      unlocked(1, 5, 11, 17) + 'd6', unlocked(1, 2, 5, 9, 13, 17), 2 + unlocked(11, 17),
    ])
    expect(slots[i][0]).toBe(at)
    expect(slots[i]).toHaveLength(10)
    expect(slots[i].slice(1).filter(n => n !== '—')).toHaveLength(Math.min(9, Math.ceil(level / 2)))
  }
})

test('each mystery has its own curse, starting gift, spells and three revelations', () => {
  const branches = oracle.features.filter(f => f.subclass && !f.choice)
  const gifts = oracle.features.filter(f => f.choice)
  expect([...new Set(branches.map(f => f.subclass))].sort()).toEqual(mysteries)
  expect(gifts.every(f => f.subclass === 'Cursebound Gifts')).toBeTrue()
  expect(gifts.map(f => f.level)).toEqual([1, 1, 1, 1, 2, 2, 5, 5, 9, 9, 13, 13, 17])
  for (const mystery of mysteries) {
    const branch = branches.filter(f => f.subclass === mystery)
    expect(branch.map(f => f.level)).toEqual([1, 1, 3, 6, 10, 14])
    const intro = branch[0].text
    expect(intro).toContain('**Curse.**')
    const gift = intro.match(/\*\*First gift\.\*\* \[(.+?)\]\((#[^)]+)\)/)
    expect(gift).not.toBeNull()
    expect(gifts.find(f => f.name === gift![1])).toMatchObject({ level: 1, link: oracle.link + gift![2] })
    expect(intro.match(/\*\*Mystery spells\.\*\* (.+)\./)?.[1].split(', ')).toHaveLength(6)
    for (const [label, level] of [['Initial', 1], ['Advanced', 6], ['Greater', 14]] as const) {
      expect(branch.filter(f => f.level === level && f.text.startsWith('**' + label + ' revelation.**'))).toHaveLength(1)
    }
  }
})

test('catalog links and in-page shortcuts all reach the rendered class headings', () => {
  const html = renderToStaticMarkup(createElement(ClassMarkdown, { content: markdown }))
  expect(html.match(/<table /g)).toHaveLength(3)
  const anchors = new Set([...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]))
  for (const feature of oracle.features) expect(anchors.has(new URL(feature.link).hash.slice(1))).toBeTrue()
  for (const [, anchor] of html.matchAll(/ href="#([^"]+)"/g)) expect(anchors.has(anchor)).toBeTrue()
})

test('Gyeongju introduces the Oracle and links each mystery to a class heading', () => {
  expect(PATCH.name).toBe('Gyeongju')
  expect(PATCH.summary).toContain(oracle.name)
  expect(ORACLE.id).toBe(oracle.id)
  expect(ORACLE.mysteries).toEqual(mysteries)
  const html = renderToStaticMarkup(createElement(ClassMarkdown, { content: markdown }))
  for (const mystery of ORACLE.mysteries) expect(html).toContain(`id="${slugify(mystery)}"`)
})

test('a named choice group does not swallow later base features or ordinary subclasses', () => {
  const example = [
    '# Omens (Choices)', '## The Bell (2nd Level)', 'An optional omen.',
    '# Paths (Subclasses)', '## Seer', '### Level 3: Insight', 'A feature of the Seer.',
    '## Level 4: Foresight', 'A core feature.',
  ].join('\n')
  const [choice, branch, core] = classFeatures(example, 'https://example.test/classes/example')
  expect(choice).toMatchObject({ name: 'The Bell', subclass: 'Omens', choice: true, level: 2 })
  expect(branch.subclass).toBe('Seer')
  expect(branch.choice).toBeUndefined()
  expect(core.subclass).toBeUndefined()
  expect(core.choice).toBeUndefined()
})
