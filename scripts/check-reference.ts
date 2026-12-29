import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { ATTUNEMENTS, DOMAIN_PATH_IDS, DOMAIN_CLASH, GENERAL_RULES } from '../src/data/attunementRules'
import { calculateEssencePoints } from '../src/types/essence'
import { importCultivationData } from '../src/utils/cultivationData'

// Check the actual build artifacts against the catalog, including Markdown sources.
// A successful SPA build alone cannot detect a missing or empty crawler page.
const read = (file: string) => readFileSync(resolve('dist', file), 'utf8')
const data = importCultivationData('v2')
const base = '/reference/v2/'
const routes = [base, `${base}rules/`, ...data.paths.map(path => `${base}paths/${path.id}/`)]
const full = read('llms-full.txt')
const index = read('llms.txt')
const sitemap = read('sitemap.xml')
const redirects = read('_redirects')
const headers = read('_headers')
const origin = sitemap.match(/<loc>(https?:\/\/[^<]+)<\/loc>/)?.[1]
assert(origin, 'Sitemap must have an absolute origin')
const site = new URL(origin)
const root = read('index.html')
assert(root.includes(`href="${base}"`), 'Initial homepage HTML must link to the reference')
assert(!read('robots.txt').includes('<html'), 'robots.txt must be a real text file')
assert(read('robots.txt').includes(`Sitemap: ${site.origin}/sitemap.xml`))
assert(headers.includes('Content-Type: text/markdown; charset=utf-8'))
assert(headers.includes('Content-Type: text/plain; charset=utf-8'))
assert(redirects.indexOf(`${base}*`) < redirects.indexOf('/*    /index.html'), 'Reference 404 must precede SPA fallback')

for (const route of routes) {
  const html = read(`${route}index.html`.slice(1))
  assert(!/<script\b/i.test(html), `${route} must work without JavaScript`)
  assert(html.includes(`<link rel="canonical" href="${site.origin}${route}">`))
  assert(sitemap.includes(`<loc>${site.origin}${route}</loc>`), `Missing sitemap route: ${route}`)
  assert(index.includes(`${site.origin}${route}index.md`), `Missing agent index link: ${route}`)
  assert(redirects.includes(`${route}    ${route}index.html    200`), `Missing static route: ${route}`)
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1])
  assert.equal(new Set(ids).size, ids.length, `Duplicate HTML IDs on ${route}`)
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    const target = new URL(href.replace(/&amp;/g, '&'), site.origin + route)
    if (target.origin !== site.origin) continue
    const file = target.pathname.endsWith('/') ? `${target.pathname}index.html` : target.pathname
    assert(existsSync(resolve('dist', file.slice(1))), `Broken static link from ${route}: ${href}`)
    if (target.hash && target.pathname.startsWith(base) && file.endsWith('.html')) {
      const destination = read(file.slice(1))
      assert(destination.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `Broken anchor on ${route}: ${href}`)
    }
  }
}

let count = 0
assert.deepEqual(readdirSync('data/cultivation/v2').filter(file => file.endsWith('.md')).sort(), data.paths.map(path => `${path.id}.md`).sort(), 'Every Markdown path must be published')
for (const path of data.paths) {
  const route = `${base}paths/${path.id}/`
  const html = read(`${route}index.html`.slice(1))
  const md = read(`${route}index.md`.slice(1))
  const source = readFileSync(`data/cultivation/v2/${path.id}.md`, 'utf8')
  const sourceIds = [...source.matchAll(/^id:\s*(\S+)/gm)].map(match => match[1])
  const abilities = [...data.abilities[path.id], ...data.cantrips[path.id], ...data.spells[path.id]]
  assert.deepEqual([...html.matchAll(/<h2 id="([^"]+)"/g)].map(match => match[1]).sort(), sourceIds.sort(), `Every ability must appear exactly once on ${path.id}`)
  assert.equal(abilities.length, sourceIds.length)
  for (const ability of abilities) {
    assert(md.includes(ability.description), `Truncated description: ${ability.id}`)
    assert(full.includes(ability.description), `Missing combined description: ${ability.id}`)
    assert(md.includes(`ID: \`${ability.id}\``), `Missing stable ID: ${ability.id}`)
    for (const field of [ability.author, ability.location, ability.source, ability.domainText, ability.series]) {
      if (field) assert(md.includes(field) && full.includes(field), `Missing metadata: ${ability.id} / ${field}`)
    }
    assert(!md.includes('Minimum character level: undefined'), `Invalid level gate on ${path.id}`)
  }
  count += abilities.length
}

const rules = read('reference/v2/rules/index.md')
for (const text of [...GENERAL_RULES, ...DOMAIN_CLASH.steps, DOMAIN_CLASH.sovereign, DOMAIN_CLASH.coexist, DOMAIN_CLASH.opposite,
  ...ATTUNEMENTS.flatMap(a => [a.summary, ...a.notes, ...a.domains.flatMap(d => [d.name, d.examples]), ...a.tiers.flatMap(t => [t.name, t.text])])]) {
  assert(rules.includes(text) && full.includes(text), `Missing rule text: ${text}`)
}
for (let level = 1; level <= 20; level++) assert(rules.includes(`| ${level} | ${calculateEssencePoints(level)} |`))
const domainPaths = data.paths.filter(path => DOMAIN_PATH_IDS.has(path.id))
for (const path of domainPaths) for (const enemy of domainPaths) {
  assert(rules.includes(`| [${path.name}](${base}paths/${path.id}/) | [${enemy.name}](${base}paths/${enemy.id}/) |`), `Missing matchup ${path.id}/${enemy.id}`)
}
console.log(`Verified ${routes.length} static pages, ${data.paths.length} paths, ${count} complete abilities, all rules, ${domainPaths.length ** 2} domain matchups, discovery files, and internal links.`)
