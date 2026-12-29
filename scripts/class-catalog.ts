/** The same Markdown the site renders. Classes form their own library sources.
 * They never enter path learning, Essence point budgets, or planner exports. */
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { featureHeading, slugify } from '../src/utils/classHeadings'

interface Feature {
  id: string
  name: string
  level: number
  subclass?: string
  choice?: boolean
  text: string
  link: string
}

const clean = (text: string) => text.trim().replace(/\u00a0/g, ' ')
  .replace(/^---+\s*$/gm, '').replace(/\n{3,}/g, '\n\n').trim()
const table = (text: string) => text.replace(/^\|(.+)\|[ \t]*$/gm, (_, line: string) => {
  const cells = line.split('|').map(cell => cell.trim()).filter(Boolean)
  return cells.every(cell => /^:?-+:?$/.test(cell)) ? '' : cells.join(' · ')
})

/** Keep headings, source links and identities stable when prose or file order changes. */
export function classFeatures(markdown: string, link: string): Feature[] {
  const text = markdown.replace(/\r/g, '')
  const headings = [...text.matchAll(/^(#{1,6})[ \t]+(.+?)\s*$/gm)]
  const used = new Map<string, number>()
  const stack: string[] = []
  const features: Feature[] = []
  for (const [index, match] of headings.entries()) {
    const [, hashes, raw] = match
    const title = raw.trim()
    const base = slugify(title)
    const number = (used.get(base) ?? 0) + 1
    used.set(base, number)
    const anchor = number === 1 ? base : base + '-' + number
    const body = clean(text.slice(match.index! + match[0].length, headings[index + 1]?.index))
    stack.length = hashes.length
    const parent = stack[hashes.length - 1]
    stack[hashes.length] = title
    const add = (name: string, level: number, description: string, subclass?: string, choice = false) => {
      const id = slugify([subclass, level, name].filter(Boolean).join(' '))
      const content = clean(table(description))
      if (!content || name.length > 60 || id.length > 64 || content.length > 6000 ||
          features.some(f => f.id === id)) throw new Error('Check class feature ' + link + '#' + anchor + ' ' + id)
      features.push({ id, name, level, text: content, link: link + '#' + anchor, ...(subclass && { subclass }), ...(choice && { choice }) })
    }
    const feature = featureHeading(title)
    if (feature) {
      const branch = /subclasses|implements/i.test(stack[hashes.length - 2] ?? '') ? parent : undefined
      // A heading such as "Cursebound Gifts (Choices)" groups level-gated options.
      // Keep their own anchors, but never grant the entire group on level up.
      const choices = parent?.match(/^(.+) \(Choices\)$/)?.[1]
      add(feature.name, feature.level, body, choices ?? branch, !!choices)
    } else if (/^(Spellcasting|Spells per Day|Weapon and Armor Proficiency|Ability Boost)$/i.test(title)) {
      add(title, title === 'Ability Boost' ? 2 : 1, body)
    } else if (parent === 'Apparitions') {
      add(title + ' Apparition', 2, body, parent, true)
    } else {
      // Discoveries and specializations use bold paragraphs rather than individual headings.
      const tier = title.match(/^Level (\d+) Discoveries$/)
      if (!tier && !parent?.includes('(Subclasses)')) continue
      const options = [...body.matchAll(/^\*\*([^*\n]+?)(?: \((\d+)(?:st|nd|rd|th)\))?:\*\*[ \t]*/gm)]
      for (const [i, option] of options.entries()) {
        const level = Number(tier?.[1] ?? option[2])
        if (!level) throw new Error('Missing level for ' + option[1])
        add(option[1], level, body.slice(option.index! + option[0].length, options[i + 1]?.index), tier ? 'Discoveries' : title, !!tier)
      }
    }
  }
  return features.sort((a, b) => a.level - b.level)
}

/** Class levels contributing to the shared spell-slot table. Prestige advances use the
 * actual marked rows, as some books skip levels. Never award a second class's features. */
function casterLevels(markdown: string, maxLevel: number) {
  const levels = Array.from({ length: maxLevel }, (_, i) => i + 1)
  if (/full spellcaster levels/i.test(markdown)) return levels
  if (/half-caster class|\|\s*(?:Prepared|Known) Spells\s*\|\s*1st\s*\|/i.test(markdown)) return levels.map(n => Math.ceil(n / 2))
  if (!/\|\s*Spells per Day\s*\|/i.test(markdown)) return
  const increases = new Set([...markdown.matchAll(/^\|\s*(\d+)(?:st|nd|rd|th)\s*\|.*\|\s*\+1 level of existing/igm)].map(m => Number(m[1])))
  if (!increases.size) throw new Error('Check prestige spellcasting table')
  return levels.map(n => levels.filter(level => level <= n && increases.has(level)).length)
}

export function classBooks(site: string) {
  return (['classes', 'prestige-classes'] as const).flatMap(folder => {
    const root = fileURLToPath(new URL('../data/' + folder + '/', import.meta.url))
    return readdirSync(root).filter(file => file.endsWith('.md')).sort().map(file => {
      const id = file.slice(0, -3)
      const name = id.split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' ')
      const link = site + '/' + folder + '/' + id
      const markdown = readFileSync(join(root, file), 'utf8')
      const hitDie = Number(markdown.match(/Hit (?:Point )?Die\W*1?d(\d+)/i)?.[1])
      if (![6, 8, 10, 12].includes(hitDie)) throw new Error('Check the Hit Die for ' + name)
      const features = classFeatures(markdown, link)
      if (!features.length) throw new Error('No features for ' + name)
      const maxLevel = folder === 'classes' ? 20 : 10
      return { id, name, kind: folder === 'classes' ? 'class' : 'prestige',
        hitDie, maxLevel, casterLevels: casterLevels(markdown, maxLevel), link, features }
    })
  })
}
