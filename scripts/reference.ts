import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { Plugin } from 'vite'
import { DAMAGE_CONDITIONS } from '../src/data/damageConditions'
import { ATTUNEMENTS, DOMAIN_PATH_IDS, DOMAIN_CLASH, DOMAIN_LABELS, GENERAL_RULES, VAULT_URL, matchup } from '../src/data/attunementRules'
import { TIERS, calculateEssencePoints, getTierCost, type SpellLevel } from '../src/types/essence'
import type { CultivationPath } from '../src/types/cultivation'
import { importCultivationData } from '../src/utils/cultivationData'
import { isTierUnlocked, missingPreviousStage } from '../src/utils/cultivationUtils'
import { buildCatalog } from './catalog'

const BASE = '/reference/v2/'
const SPELL_LEVELS: SpellLevel[] = ['cantrip', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th']
const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const markdown = (content: string) => renderToStaticMarkup(createElement(ReactMarkdown, { remarkPlugins: [remarkGfm], children: content }))
const list = (items: string[]) => items.map(item => `- ${item}`).join('\n')
const table = (headers: string[], rows: (string | number)[][]) => [headers, headers.map(() => '---'), ...rows]
  .map(row => `| ${row.map(cell => String(cell).replace(/\|/g, '\\|')).join(' | ')} |`).join('\n')

interface Section { id: string; title: string; content: string }
interface Document { route: string; title: string; description: string; intro: string; sections: Section[] }

export function referenceDocuments(): Document[] {
  const data = importCultivationData('v2')
  const domainPaths = data.paths.filter(path => DOMAIN_PATH_IDS.has(path.id))
  const abilitiesOf = (path: CultivationPath) => [...data.abilities[path.id], ...data.cantrips[path.id], ...data.spells[path.id]]
  const pathRoute = (id: string) => `${BASE}paths/${id}/`
  const pathName = (id: string) => data.paths.find(path => path.id === id)?.name ?? id
  const pathLink = (id: string) => `[${pathName(id)}](${pathRoute(id)})`
  const pathDocuments: Document[] = data.paths.map(path => {
    const abilities = abilitiesOf(path)
    const ids = abilities.map(ability => ability.id)
    return {
      route: pathRoute(path.id),
      title: `${path.name} · V2 Path`,
      description: `${path.concept}. ${path.description}`,
      intro: `${path.description}\n\n${list([
        `Path ID: ${path.id}`, `Family: ${path.traditionLabel}`, `Concept: ${path.concept}`,
        ...(path.thematicFoundation ? [`Thematic foundation: ${path.thematicFoundation}`] : []),
        ...(data.facets[path.id].length ? [`Facets: ${data.facets[path.id].map(facet => facet.label).join(', ')}`] : []),
        `Catalog: V2; ${abilities.length} abilities (all tiers, techniques, cantrips, and spells).`,
        `[Open ${path.name} in the talent planner](/?path=${path.id})`,
        `[Progression, Essence, attunement, and domain rules](${BASE}rules/)`
      ])}\n\n## Abilities\n\n${list(abilities.map(ability => `[${ability.name}](#${ability.id}) — ${ability.tier}`))}`,
      sections: abilities.map(ability => {
        const cost = getTierCost(ability.tier)
        const minimumLevel = Array.from({ length: 20 }, (_, i) => i + 1)
          .find(level => isTierUnlocked(ability.tier, ids, abilities, level))
        const tierIndex = TIERS.findIndex(tier => tier.id === ability.tier)
        const previous = missingPreviousStage(ability, [], abilities)
        const kind = [ability.isActive && 'Active technique', ability.isPassive && 'Passive', ability.isCantrip && 'Cantrip', ability.isSpell && 'Spell'].filter(Boolean).join(', ')
        const metadata = [
          `ID: \`${ability.id}\``, `Path: ${path.name}`, `Family: ${path.traditionLabel}`,
          `Tier or spell level: ${ability.tier}`, `Kind: ${kind}`, `Minimum character level: ${minimumLevel}`,
          `Learning cost: ${cost} Essence point${cost === 1 ? '' : 's'}${ability.series ? ' (only the highest learned stage in this series costs points)' : ''}`,
          ability.isPassive || ability.isCantrip
            ? `Essence reserved while learned: ${cost}${ability.series ? ' (only the highest learned stage reserves Essence)' : ''}`
            : `Use cost: ${ability.table?.essenceCost ?? cost} Essence${ability.isSpell ? ' or one eligible spell slot' : ''}${ability.table?.resource ? ' plus one ' + ability.table.resource.label.toLowerCase() : ''}. Adds ${cost} to the family's usable Essence capacity while learned.`,
          ...(ability.isPassive && ability.table?.resource ? ['Activation cost: one ' + ability.table.resource.label.toLowerCase()] : []),
          ...(tierIndex > 0 ? [`Tier prerequisite: learn at least one ability in ${TIERS[tierIndex - 1].name} in this path; spells and cantrips in that tier count.`] : []),
          ...(previous ? [`Stage prerequisite: [${previous.name}](#${previous.id})`] : []),
          ...(ability.activation ? [`Activation: ${ability.activation}`] : []),
          `Concentration: ${ability.concentration ? 'yes' : 'no'}`,
          `Ritual: ${ability.ritual ? 'yes' : 'no'}`,
          `Once per turn: ${ability.oncePerTurn ? 'yes' : 'no'}`,
          ...(ability.facets?.length ? [`Facets: ${ability.facets.map(id => data.facets[path.id].find(f => f.id === id)?.label ?? id).join(', ')}`] : []),
          ...(ability.series ? [`Series: ${ability.series}; stage ${ability.stage}; ${ability.stages === 'replace' ? 'replaces earlier stages on the character sheet' : 'each stage remains a separate ability'}`] : []),
          ...(ability.author ? [`Author / teacher: ${ability.author}`] : []),
          ...(ability.location ? [`Location: ${ability.location}`] : []),
          ...(ability.source ? [`Source: ${ability.source}`] : [])
        ]
        const domain = ability.domain ? `\n\n**${DOMAIN_LABELS[path.tradition]} · ${ability.domain === 'expansion' ? 'Domain Expansion' : ability.domain === 'restore' ? 'Restored effect' : 'Domain-bound'}.** ${ability.domain === 'bound' ? 'This technique works only in its domain.' : ability.domainText}` : ''
        return { id: ability.id, title: ability.name, content: `${list(metadata)}\n\n${ability.description}${domain}` }
      })
    }
  })

  const rules: Document = {
    route: `${BASE}rules/`,
    title: 'V2 Rules',
    description: 'Progression, Essence costs and pools, staged techniques, attunement, and every domain matchup.',
    intro: `Rules for the current V2 catalog in the talent planner. All three attunements and all domain matchups are included below.\n\n${list([
      '[Progression and costs](#progression)', '[Essence pools and recovery](#essence)', '[Staged techniques](#stages)',
      '[Domain effects](#domain-effects)', ...ATTUNEMENTS.map(a => `[${a.name}](#${a.id})`),
      '[Domain clashes](#domain-clash)', '[All domain matchups](#matchups)'
    ])}`,
    sections: [
      { id: 'progression', title: 'Progression and costs', content: [
        'Learning abilities spends your Essence point budget. The budget is separate from the Essence you spend when using abilities.',
        table(['Tier', 'Character levels', 'Learning / use cost', 'Spell levels'], TIERS.map(tier => [tier.name, tier.levels, tier.pointCost, SPELL_LEVELS.filter(level => getTierCost(level) === tier.pointCost).join(', ')])),
        'Custom techniques above Initiate require at least one learned ability in the preceding tier of the same path, as well as the minimum character level. A spell or cantrip in the preceding tier counts. Spells and cantrips use their character-level gate without this preceding-tier requirement.',
        'Your Essence point budget at each character level:',
        table(['Character level', 'Essence points'], Array.from({ length: 20 }, (_, i) => [i + 1, calculateEssencePoints(i + 1)]))
      ].join('\n\n') },
      { id: 'essence', title: 'Essence pools and recovery', content: list([
        'For a leveled spell, spend either its tier cost from the path’s family pool or one eligible spell slot. Ritual casting waives both costs. Specific ability descriptions can override normal payment.',
        'V2 has three shared Essence pools: Primordial, Divine, and Immortal. Each path contributes to its family; an ability spends from its own family pool.',
        'Each learned active technique and spell contributes its tier cost to the usable capacity of its family pool. An active technique normally spends that cost from the pool.',
        'Passives and cantrips reserve their tier cost while learned. They do not require a per-use Essence payment and their reserved Essence is unavailable to active techniques and spells.',
        'A long rest refills every Essence pool. Attunement can restore the corresponding family pool on a short rest in your chosen domain; see the attunements below.',
        'Activation, concentration, ritual, and once-per-turn tags apply where specified. The ability description states its effects and exceptions.'
      ]) },
      { id: 'stages', title: 'Staged techniques', content: list([
        'Every stage requires the previous stage in its series. Removing a stage also removes later stages that depend on it.',
        'Only the highest learned stage of a series costs learning points. If passive, only the highest learned stage reserves Essence. For example, stages costing 1, 2, and 3 cost 3 learning points together.',
        'Active stages each add their own cost to the family pool and each costs Essence when used. Stages costing 1, 2, and 3 therefore add 6 usable Essence together.',
        'In a replace series, the character sheet shows only the highest learned stage. In an add series, every learned stage remains a separate ability.'
      ]) },
      { id: 'damage-conditions', title: 'Burning and Frostbite', content: list(DAMAGE_CONDITIONS.map(([label,text]) => '**' + label + '.** ' + text)) },
      { id: 'domain-effects', title: 'Domain effects on techniques', content: list([
        ...GENERAL_RULES,
        'A Domain Expansion works everywhere and gains its extra domain text inside its domain.',
        'A restored effect works everywhere, with its domain text restoring its full strength inside its domain.',
        'A domain-bound technique works only in its domain. Spells and cantrips do not have these technique domain modifiers.'
      ]) },
      ...ATTUNEMENTS.map(attunement => ({
        id: attunement.id, title: attunement.name,
        content: [
          `**${attunement.domainLabel}.** ${attunement.summary}`,
          table(['Path', 'Domain', 'Examples'], attunement.domains.map(domain => [pathLink(domain.path), domain.name, domain.examples])),
          table(['Tier', 'Levels', 'Benefit', 'Effect'], attunement.tiers.map(tier => [tier.tier, tier.levels, tier.name, tier.text])),
          list(attunement.notes)
        ].join('\n\n')
      })),
      { id: 'domain-clash', title: 'Domain clashes', content: [
        DOMAIN_CLASH.steps.map((step, i) => `${i + 1}. ${step}`).join('\n'),
        table(['Level or CR', 'Clash roll', 'Overcome roll'], DOMAIN_CLASH.levels.map(level => [level.level, level.clash, level.overcome])),
        `**Coexist.** ${DOMAIN_CLASH.coexist}`, `**Opposites.** ${DOMAIN_CLASH.opposite}`,
        '**Clash.** Neither path has the edge. **Overcome.** The overcoming path rolls one die size larger.',
        `**Sovereign Domain.** ${DOMAIN_CLASH.sovereign}`,
        `Attunement is adapted from the [campaign vault](${VAULT_URL}).`
      ].join('\n\n') },
      { id: 'matchups', title: 'All domain matchups', content: domainPaths.map(path =>
        `### ${path.name}\n\n${table(['Your path', 'Enemy path', 'Result', 'Reason'], domainPaths.map(enemy => {
          const result = matchup(path.id, enemy.id)
          const verdict = { coexist: 'Both coexist', overcome: `${path.name} overcomes ${enemy.name}`, 'overcome-by': `${enemy.name} overcomes ${path.name}`, opposite: 'Both collapse before the roll', clash: 'Clash evenly' }[result.kind]
          return [pathLink(path.id), pathLink(enemy.id), verdict, result.why]
        }))}`
      ).join('\n\n') }
    ]
  }
  const index: Document = {
    route: BASE, title: 'Essence Dao · V2 Reference',
    description: 'Complete V2 rules and every cultivation path, technique, passive, cantrip, and spell.',
    intro: `The complete current V2 catalog: **${data.paths.length} paths and ${data.paths.reduce((sum, path) => sum + abilitiesOf(path).length, 0)} abilities**. Read any path without selecting a character or learning abilities.\n\n[Read the V2 rules](${rules.route}) · [Download the complete reference](/llms-full.txt)\n\n${data.catalog.subtitle}. ${data.catalog.principle}`,
    sections: data.groups.map(group => ({ id: group.id, title: group.label, content: list(data.paths.filter(path => path.tradition === group.id).map(path => `${pathLink(path.id)} — ${path.concept}. ${abilitiesOf(path).length} abilities.`)) }))
  }
  return [index, rules, ...pathDocuments]
}

const documentMarkdown = (document: Document, site: string) => `# ${document.title}\n\nSource: ${site}${document.route}\n\n${document.intro}\n\n${document.sections.map(section => `## ${section.title}\n\n${section.content}`).join('\n\n')}\n`

/** Generate static files for every visitor; no user-agent detection or browser state. */
export function generateReference(outDir: string, site: string, noindex = false) {
  site = new URL(site).origin
  const documents = referenceDocuments()
  const write = (route: string, content: string) => {
    const file = resolve(outDir, route.replace(/^\//, ''))
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, content)
  }
  for (const document of documents) {
    const textRoute = `${document.route}index.md`
    write(textRoute, documentMarkdown(document, site))
    write(`${document.route}index.html`, `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(document.title)} · Essence Talent System</title>
<meta name="description" content="${escape(document.description)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${escape(site + document.route)}">
<link rel="alternate" type="text/markdown" href="${textRoute}" title="Markdown">
<link rel="stylesheet" href="${BASE}reference.css">
</head><body>
<header><a class="brand" href="${BASE}">Essence Dao <span>V2 Reference</span></a><nav aria-label="Main"><a href="/">Talent planner</a><a href="${BASE}">All paths</a><a href="${BASE}rules/">Rules</a><a href="/llms-full.txt">Complete text</a></nav></header>
<main id="main"><p class="eyebrow">Primordial · Divine · Immortal</p><h1>${escape(document.title)}</h1>
${markdown(document.intro)}
${document.sections.map(section => `<section aria-labelledby="${escape(section.id)}"><h2 id="${escape(section.id)}"><a href="#${escape(section.id)}">${escape(section.title)}</a></h2>${markdown(section.content)}</section>`).join('\n')}
</main><footer><a href="${textRoute}">This page as Markdown</a> · <a href="${BASE}">All V2 paths</a> · <a href="/llms.txt">Reference index for agents</a></footer>
</body></html>\n`)
  }
  write(`${BASE}reference.css`, readFileSync(new URL('./reference.css', import.meta.url), 'utf8'))
  // The same catalog for a virtual tabletop (Puzzle Slop), so it reads the abilities and rules from here (scripts/catalog.ts).
  write(`${BASE}catalog.json`, `${JSON.stringify(buildCatalog(site))}\n`)
  write(`${BASE}404.html`, '<!doctype html><html lang="en"><meta charset="utf-8"><title>Reference not found</title><h1>Reference not found</h1><a href="/reference/v2/">Browse all V2 rules and paths</a></html>\n')
  write('/llms.txt', `# Essence Dao — V2\n\n> Complete rules and abilities for the current V2 cultivation catalog. V1 and archived catalogs are separate; use the reference below for V2.\n\n## Complete reference\n\n- [All rules and all paths in one document](${site}/llms-full.txt): Complete descriptions and metadata; no JavaScript required.\n\n## Rules and paths\n\n${documents.map(document => `- [${document.title}](${site}${document.route}index.md): ${document.description}`).join('\n')}\n\nHTML versions are available at the same URLs without index.md. Each HTML ability heading has a stable anchor matching its ability ID.\n`)
  write('/llms-full.txt', documents.map(document => documentMarkdown(document, site)).join('\n---\n\n'))
  write('/robots.txt', `User-agent: *\n${noindex ? 'Disallow: /' : 'Allow: /'}\n\nSitemap: ${site}/sitemap.xml\n`)
  write('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', ...documents.map(document => document.route)].map(route => `  <url><loc>${escape(site + route)}</loc></url>`).join('\n')}\n</urlset>\n`)
  // Explicit rewrites precede the SPA catch-all; missing references get a real 404.
  const redirects = resolve(outDir, '_redirects')
  const rewrites = documents.map(document => `${document.route}    ${document.route}index.html    200`).join('\n')
  writeFileSync(redirects, `${rewrites}\n${BASE}*    ${BASE}404.html    404\n${readFileSync(redirects, 'utf8')}`)
  const headers = resolve(outDir, '_headers')
  const existingHeaders = existsSync(headers) ? readFileSync(headers, 'utf8') : ''
  write('/_headers', `${existingHeaders}\n${BASE}*\n  X-Content-Type-Options: nosniff\n${noindex ? '  X-Robots-Tag: noindex\n' : ''}\n${BASE}*.md\n  Content-Type: text/markdown; charset=utf-8\n\n${BASE}catalog.json\n  Content-Type: application/json; charset=utf-8\n  Access-Control-Allow-Origin: *\n\n/llms*.txt\n  Content-Type: text/plain; charset=utf-8\n${noindex ? '  X-Robots-Tag: noindex\n' : ''}\n/robots.txt\n  Content-Type: text/plain; charset=utf-8\n\n/sitemap.xml\n  Content-Type: application/xml; charset=utf-8\n`)
  console.log(`Generated V2 reference: ${documents.length - 2} paths, rules, Markdown, llms.txt, llms-full.txt, and sitemap.`)
}

export const staticReference = (): Plugin => {
  let outDir = 'dist'
  return {
    name: 'static-v2-reference', apply: 'build',
    configResolved(config) { outDir = resolve(config.root, config.build.outDir) },
    closeBundle() {
      const noindex = process.env.VITE_BETA === 'true' || ['branch-deploy', 'deploy-preview'].includes(process.env.CONTEXT ?? '')
      generateReference(outDir, process.env.URL || 'https://essence-dao.netlify.app', noindex)
    }
  }
}
