#!/usr/bin/env bun

import fs from 'fs';
import { YAML } from 'bun';
import { validateExtensions } from './shared/table-fields.js';
import path from 'path';
import { fileURLToPath } from 'url';

const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA_ROOT = path.join(PROJECT_ROOT, 'data', 'cultivation');
const OUTPUT_ROOT = path.join(PROJECT_ROOT, 'src', 'components', 'cultivation', 'consts');
const DATA_MODULE = path.join(PROJECT_ROOT, 'src', 'utils', 'cultivationData.ts');
const VERSIONS = ['v2'];

function extractName(section) {
  return section.match(/^###\s+(.+)$/m)?.[1]?.trim() ?? '';
}

function parseMarkdownFile(content, pathName) {
  const abilities = [];
  const cantrips = [];
  const spells = [];
  content = content.replace(/\r\n/g, '\n');
  const spellcasting = content.match(/^Spellcasting:\s*(.+)$/mi)?.[1]?.trim().toLowerCase() ?? 'catalog';
  // Facets: a path's optional sub-themes (Alchemy's acid, poison...), used only to filter the UI.
  const facets = splitList(content.match(/^Facets:\s*(.+)$/mi)?.[1]).map(label => ({ id: facetId(label), label }));
  const headings = [...content.matchAll(/^###\s+.+$/gm)];
  const sections = headings.map((heading, index) => content.slice(heading.index, headings[index + 1]?.index ?? content.length));

  for (const section of sections) {
    const yaml = section.match(/```yaml\s*\n([\s\S]*?)\n```/);
    if (!yaml) continue;
    const metadata = {};
    // Preserve existing unquoted formulas and notes. Parse nested fields as YAML, including indented lists.
    for (const line of yaml[1].split(/\n(?=\w+:)/)) {
      const match = line.match(/^(\w+):\s*([\s\S]*)$/);
      if (!match) continue;
      const [, key, raw] = match;
      if (key === 'upcast' || key === 'domainBonus' || STRUCTURED_FIELDS.includes(key)) {
        try { metadata[key] = YAML.parse(line)[key]; }
        catch { throw new Error(`Invalid ${key} YAML for "${extractName(section)}" in ${pathName}.`); }
      } else metadata[key] = raw === 'true' ? true : raw === 'false' ? false : raw;
    }
    // Section headings (## Master Tier, ## Spells...) belong to the file, not to the ability above them.
    const description = section.match(/```yaml[\s\S]*?```\s*\n\s*\n([\s\S]+)/)?.[1]
      ?.split(/^#{1,2}\s/m)[0].replace(/(\n+---\s*)+$/, '').trim() ?? '';
    const ability = {
      id: metadata.id || '',
      name: extractName(section),
      description,
      tier: metadata.tier || 'initiate',
      isActive: metadata.isActive || false,
      isPassive: metadata.isPassive || false,
      isSpell: metadata.isSpell || false,
      isCantrip: metadata.isCantrip || false,
      author: metadata.author || metadata.source || undefined,
      location: metadata.location || undefined,
      activation: metadata.activation || undefined,
      alternateActivation: metadata.alternateActivation || undefined,
      concentration: metadata.concentration || undefined,
      upcast: metadata.upcast,
      oncePerTurn: metadata.oncePerTurn || undefined,
      ritual: metadata.ritual || undefined,
      domain: metadata.domain || undefined,
      domainText: metadata.domainText || undefined,
      domainBonus: metadata.domainBonus,
      facets: metadata.facets ? splitList(metadata.facets).map(facetId) : undefined,
      series: metadata.series || undefined,
      stages: metadata.stages || undefined,
      table: tableOf(metadata)
    };
    if (ability.isCantrip) cantrips.push(ability);
    else if (ability.isSpell) spells.push(ability);
    else abilities.push(ability);
  }
  return { abilities, cantrips, spells, spellcasting, facets };
}

const splitList = value => (value ? value.split(',').map(item => item.trim()).filter(Boolean) : []);

/**
 * How a virtual tabletop resolves the ability (Puzzle Slop reads them from the catalog, scripts/catalog.ts): optional
 * fields beside the tags, written against the table's 5e stat list (`@spellDc`, `dexSave`). See data/cultivation/README.md.
 */
const STRUCTURED_FIELDS = ['targetCondition', 'play', 'zeroBurst', 'upgrades', 'layouts', 'areaColor', 'sustainStatus', 'weaponCast', 'afterHit', 'options', 'scaling', 'rangeSteps', 'durationFormula', 'passive', 'modifiers', 'traits', 'resource', 'distanceAmounts', 'summon'];
const TABLE_FIELDS = ['icon', 'iconRole', 'use', 'toHit', 'dc', 'save', 'damage', 'damageType', 'onSave', 'heal', 'tempHp', 'self',
  'attacks', 'range', 'area', 'duration', 'condition', 'enchantRounds', 'stackable', 'note', 'endsOn', 'evenOnSave', 'turnStartHeal', 'turnStartDamage', 'zoneTrigger', 'focusRounds', 'movementTrail', 'sustain', 'slotDice', 'followsUser', 'toggleCondition', 'transientArea', 'essenceCost', 'alliesOnly', 'includeSelf',
  'menu', 'halfOnMiss', 'growthDie', 'shell', 'chooseTargets', 'teleport', 'negateHit', 'tempHpRounds', ...STRUCTURED_FIELDS];
const TABLE_USES = ['attack', 'save', 'effect', 'roll'];
const AREA_SHAPES = { sphere: 'circle', circle: 'circle', radius: 'circle', cone: 'cone', cube: 'cube', line: 'line' };

function tableOf(metadata) {
  const table = {};
  for (const key of TABLE_FIELDS) if (metadata[key] !== undefined && metadata[key] !== '') table[key] = metadata[key];
  if (!Object.keys(table).length) return undefined;
  for (const key of ['attacks', 'range', 'duration', 'focusRounds', 'turnStartHeal', 'essenceCost', 'chooseTargets', 'tempHpRounds', 'enchantRounds']) {
    if (table[key] !== undefined) table[key] = Number(table[key]);
  }
  if (table.area !== undefined) {
    const match = String(table.area).trim().match(/^(\w+)\s+(\d+)(?:\s*x\s*(\d+))?$/i);
    const shape = match && AREA_SHAPES[match[1].toLowerCase()];
    table.area = shape ? { shape, size: Number(match[2]), ...(match[3] ? { width: Number(match[3]) } : {}) } : { invalid: String(table.area) };
  }
  if (table.condition !== undefined) {
    const match = String(table.condition).trim().match(/^(.+?)(?:\s+(\d+))?$/);
    table.condition = { name: match[1].trim(), ...(match[2] ? { rounds: Number(match[2]) } : {}) };
  }
  for (const key of ['modifiers', 'endsOn', 'evenOnSave', 'stackable']) {
    if (metadata[key] === undefined) continue;
    if (!table.condition) throw new Error(`${metadata.id} needs a condition to use ${key}.`);
    table.condition[key] = metadata[key];
    delete table[key];
  }
  return table;
}

/** The table fields must be ones a tabletop can resolve. */
function validateTable(ability, where) {
  const table = ability.table;
  if (ability.upcast !== undefined) {
    const { dice, details, attacks, speedStep, summonStep, summonDice } = ability.upcast ?? {};
    const level = parseInt(ability.tier, 10);
    if (!ability.isSpell || level < 1 || level >= 9 || !Number.isInteger(level) || table?.resource ||
        (attacks !== undefined && (table?.use !== 'attack' || !Number.isInteger(attacks) || attacks < 1 || attacks > 10)) ||
        (speedStep !== undefined && (!Number.isInteger(speedStep) || !table?.condition?.modifiers?.speedDelta)) ||
        (summonStep !== undefined && (table?.summon?.op !== 'create' || !Number.isInteger(summonStep) || summonStep < 1 ||
          (table.summon.count ?? 1) + (9 - level) * summonStep > table.summon.max)) ||
        (summonDice !== undefined && (table?.summon?.op !== 'create' || !table.summon.attacks?.length || !Number.isInteger(summonDice) || summonDice < 1 || summonDice > 10)) ||
        (!dice && !details && !attacks && !summonStep && !summonDice) || (dice && (!table?.damage || !/^[1-9]d(?:4|6|8|10|12|20)$/.test(dice))) ||
        (details && (!Array.isArray(details) || details.length !== 10 - level ||
          details.some(text => typeof text !== 'string' || !text.trim() || text.length > 90)))) {
      throw new Error(`Invalid upcast progression for ${ability.name} in ${where}.`);
    }
  }
  if (!table) return;
  const fail = message => { throw new Error(`"${ability.name}" in ${where}: ${message}`); };
  if (table.iconRole !== undefined && !['healing', 'protection', 'movement', 'control', 'summon', 'utility'].includes(table.iconRole))
    fail('Unknown iconRole.');
  if (table.icon !== undefined && !/^[a-z0-9-]{1,64}$/.test(table.icon)) fail(`icon "${table.icon}" must be a game-icons.net name such as magnet.`);
  const mechanics = Object.keys(table).some(key => !['icon', 'iconRole', 'passive', 'shell'].includes(key));
  if (table.shell !== undefined && (table.shell !== true || table.passive || mechanics)) fail('shell must be true and cannot carry mechanics.');
  if (mechanics && !TABLE_USES.includes(table.use)) fail(`use must be one of ${TABLE_USES.join(', ')} when it has table fields.`);
  if (table.use === 'attack' && !table.toHit) fail('an attack needs toHit, such as 1d20 + @spellAttack.');
  if (table.use === 'roll' && !table.toHit) fail('a roll needs toHit: what is rolled.');
  if (table.use === 'save' && !table.save) fail('a save needs save: the stat the target rolls, such as dexSave.');
  if (table.use === 'effect' && table.save && !table.condition) fail('an effect asks for a save once it lands only against its condition: give it one.');
  if (table.use === 'effect' && !(table.damage || table.condition || table.area || table.summon || table.teleport || table.negateHit)) {
    fail('an effect needs an amount, a condition, an area, a summon, a teleport or a reaction that negates a hit.');
  }
  if (table.play?.openingRound && !ability.ritual) fail('opening round requires a ritual.');
  validateExtensions(table, fail);
  if (table.note !== undefined && String(table.note).length > 500) fail('keep the note under 500 characters.');
  if (table.condition && table.condition.name.length > 40) fail(`keep the condition's name "${table.condition.name}" under 40 characters.`);
  if (table.condition?.rounds !== undefined && !(table.condition.rounds >= 1 && table.condition.rounds <= 14400)) fail('a condition lasts 1 to 14400 rounds; leave the rounds out for one that lasts until taken off.');
  if (table.damageType && String(table.damageType).length > 24) fail('keep damageType under 24 characters.');
  if (table.onSave !== undefined && !['half', 'none'].includes(table.onSave)) fail('onSave is half or none.');
  for (const key of ['heal', 'tempHp', 'self']) if (table[key] !== undefined && table[key] !== true) fail(`${key} is true or left out.`);
  for (const key of ['heal', 'tempHp', 'self']) if (table[key] && table.use !== 'effect') fail(`${key} is for an effect.`);
  if ((table.heal || table.tempHp) && !table.damage) fail('heal and tempHp need damage: what it gives.');
  if (table.heal && table.tempHp) fail('an effect heals or gives temporary hit points, not both.');
  if (table.self && table.area) fail('self is for an effect on its user alone: an area centred on the user has no range instead.');
  for (const key of ['range', 'duration']) if (table[key] !== undefined && !(Number.isInteger(table[key]) && table[key] > 0)) fail(`${key} must be a whole number above 0.`);
  if (table.area?.invalid) fail(`area "${table.area.invalid}" must be a shape and feet: sphere 20, cone 15, cube 10, line 60 or line 60x5.`);
  if (table.area && !['save', 'effect'].includes(table.use)) fail('only a save or an effect covers an area.');
  if (table.duration && !table.area) fail('duration is how long an area stays: give it an area.');
}
const facetId = label => label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const escapeString = value => value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\r/g, '\\r');

function formatAbility(ability) {
  let out = `  {\n    id: "${escapeString(ability.id)}",\n    name: "${escapeString(ability.name)}",\n    description: "${escapeString(ability.description)}",\n    tier: "${ability.tier}",\n    isActive: ${ability.isActive},\n    isPassive: ${ability.isPassive},\n    isSpell: ${ability.isSpell},\n    isCantrip: ${ability.isCantrip},`;
  if (ability.author) out += `\n    author: "${escapeString(ability.author)}",`;
  if (ability.location) out += `\n    location: "${escapeString(ability.location)}",`;
  if (ability.activation) out += `\n    activation: "${ability.activation}",`;
  if (ability.alternateActivation) out += `\n    alternateActivation: "${ability.alternateActivation}",`;
  if (ability.upcast) out += `\n    upcast: ${JSON.stringify(ability.upcast)},`;
  if (ability.concentration) out += `\n    concentration: true,`;
  if (ability.oncePerTurn) out += `\n    oncePerTurn: true,`;
  if (ability.ritual) out += `\n    ritual: true,`;
  if (ability.domain) out += `\n    domain: "${ability.domain}",`;
  if (ability.domainBonus) out += `\n    domainBonus: ${JSON.stringify(ability.domainBonus)},`;
  if (ability.domainText) out += `\n    domainText: "${escapeString(ability.domainText)}",`;
  if (ability.facets) out += `\n    facets: ${JSON.stringify(ability.facets)},`;
  if (ability.series) out += `\n    series: "${ability.series}",\n    stage: ${ability.stage},\n    stages: "${ability.stages}",`;
  if (ability.table) out += `\n    table: ${JSON.stringify(ability.table)},`;
  return `${out}\n  }`;
}

const SPELL_ACTIVATIONS = ['action', 'bonus action', 'reaction', 'extended', 'special', 'ritual'];
const ACTIVATIONS = [...SPELL_ACTIVATIONS, 'free', 'attack', 'on hit'];

/** Activation, concentration, ritual and once-per-turn are tags; a spell's come from its 5etools entry. */
function validateTags(ability, where) {
  const spell = ability.isSpell || ability.isCantrip;
  const allowed = spell ? SPELL_ACTIVATIONS : ACTIVATIONS;
  if (ability.alternateActivation && (!ability.activation || !allowed.includes(ability.alternateActivation) || ability.alternateActivation === ability.activation))
    throw new Error(ability.id + ' needs a different valid alternate activation.');
  if (ability.activation === 'ritual' && !ability.ritual) throw new Error(ability.id + ' needs the ritual tag.');
  if (ability.activation && !allowed.includes(ability.activation)) {
    throw new Error(`"${ability.name}" in ${where} has activation "${ability.activation}"; use ${allowed.join(', ')}.`);
  }
  if (ability.oncePerTurn && (spell || ability.activation === 'reaction')) {
    throw new Error(`"${ability.name}" in ${where} can't be once per turn: spells never are, and a reaction already limits it.`);
  }
  if (/^\*\*(Casting Time|Range|Components|Duration|Portfolio|Action)\b/m.test(ability.description)) {
    throw new Error(`"${ability.name}" in ${where} has a spell-style stat block; use activation and concentration tags.`);
  }
}

/**
 * A path with a Facets line tags every ability with at least one of them (there is no "Other"
 * bucket); a facet tag must name one of its path's Facets, and paths without Facets take no tags.
 */
function validateFacets(ability, facets, where) {
  if (!ability.facets) {
    if (facets.length) throw new Error(`"${ability.name}" in ${where} needs a facets tag: ${facets.map(facet => facet.id).join(', ')}.`);
    return;
  }
  if (!facets.length) throw new Error(`"${ability.name}" in ${where} has facets, but the path declares no Facets line.`);
  const known = facets.map(facet => facet.id);
  for (const facet of ability.facets) {
    if (!known.includes(facet)) throw new Error(`"${ability.name}" in ${where} has unknown facet "${facet}"; use ${known.join(', ')}.`);
  }
}

/**
 * Domain lines follow docs/domain-expansion-design.md: a Domain Expansion or restore is one line of text,
 * only Grandmaster or higher techniques can be domain-bound, and spells and cantrips get no domain line at all.
 */
function validateDomain(ability, where) {
  const push = ability.domainBonus?.pushUpTo;
  if (push !== undefined && (!ability.table?.play?.push?.choose || ability.domainBonus.push !== undefined ||
      !Number.isInteger(push) || push < 1 || push > 1000))
    throw new Error('A variable push needs a directional push and a maximum distance in feet: ' + ability.name);
  const rush = ability.domainBonus?.rush;
  if (rush !== undefined && (!ability.table?.play?.strike?.rush || !Number.isInteger(rush) || rush < 1 || rush > 1000))
    throw new Error('A rush expansion needs an existing rush and a distance in feet: ' + ability.name);
  if (ability.domainBonus && (!ability.domainText || !ability.table || ability.domain === 'bound'))
    throw new Error('A domain bonus needs a table entry and a domain line for ' + ability.name);
  if (!ability.domain) {
    if (ability.domainText) throw new Error(`"${ability.name}" in ${where} has domainText but no domain.`);
    return;
  }
  if (ability.isSpell || ability.isCantrip) throw new Error(`Spell "${ability.name}" in ${where} can't have a domain line; only techniques can.`);
  if (ability.domain === 'expansion' || ability.domain === 'restore') {
    if (!ability.domainText) throw new Error(`Domain line on "${ability.name}" in ${where} needs a domainText line.`);
    return;
  }
  if (ability.domain !== 'bound') throw new Error(`"${ability.name}" in ${where} has unknown domain "${ability.domain}"; use expansion, restore or bound.`);
  if (!['grandmaster', 'greatgrandmaster'].includes(ability.tier)) {
    throw new Error(`"${ability.name}" in ${where} is domain-bound below Grandmaster.`);
  }
}

const TIER_ORDER = ['initiate', 'adept', 'master', 'grandmaster', 'greatgrandmaster'];

/**
 * Staged techniques: every stage names its series and whether stages replace or add. Stages number
 * themselves in tier order, one per tier with no gaps, all in one path. Series ids are unique across paths.
 */
function assignStages(abilities, where, seen) {
  const series = new Map();
  for (const ability of abilities) {
    if (!ability.series) {
      if (ability.stages) throw new Error(`"${ability.name}" in ${where} has stages but no series.`);
      continue;
    }
    if (!['replace', 'add'].includes(ability.stages)) {
      throw new Error(`"${ability.name}" in ${where} is in series "${ability.series}" and needs stages: replace or stages: add.`);
    }
    if (!series.has(ability.series)) series.set(ability.series, []);
    series.get(ability.series).push(ability);
  }
  for (const [id, stages] of series) {
    if (seen.has(id)) throw new Error(`Series "${id}" in ${where} is also used in ${seen.get(id)}.`);
    seen.set(id, where);
    if (stages.length < 2) throw new Error(`Series "${id}" in ${where} has only one stage.`);
    if (new Set(stages.map(s => s.stages)).size > 1) throw new Error(`Series "${id}" in ${where} mixes stages: replace and add.`);
    stages.sort((a, b) => TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier));
    const first = TIER_ORDER.indexOf(stages[0].tier);
    stages.forEach((stage, index) => {
      if (TIER_ORDER.indexOf(stage.tier) !== first + index) {
        throw new Error(`Series "${id}" in ${where} needs one stage per tier with no gaps; "${stage.name}" is ${stage.tier}.`);
      }
      stage.stage = index + 1;
    });
  }
}

function generateTypeScriptFile(data, pathName) {
  return [
    `export const ${pathName}Abilities = [\n${data.abilities.map(formatAbility).join(',\n')}\n];`,
    `export const ${pathName}Cantrips = [\n${data.cantrips.map(formatAbility).join(',\n')}\n];`,
    `export const ${pathName}Spells = [\n${data.spells.map(formatAbility).join(',\n')}\n];`,
    `export const ${pathName}Facets = ${JSON.stringify(data.facets)};`,
    ''
  ].join('\n\n').trimEnd() + '\n';
}

const normalizeName = name => name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().trim().replace(/\s+/g, ' ');

function generateDataModule(filesByVersion) {
  const imports = [];
  const definitions = [];
  for (const version of VERSIONS) {
    const paths = filesByVersion[version];
    const definitionsForVersion = [];
    for (const pathName of paths) {
      const symbol = `${version}_${pathName}`;
      const modulePath = `../components/cultivation/consts/${version}/${pathName}`;
      imports.push(`import { ${pathName}Abilities as ${symbol}Abilities, ${pathName}Cantrips as ${symbol}Cantrips, ${pathName}Spells as ${symbol}Spells, ${pathName}Facets as ${symbol}Facets } from '${modulePath}';`);
      definitionsForVersion.push(`    ${JSON.stringify(pathName)}: { abilities: ${symbol}Abilities as Ability[], cantrips: ${symbol}Cantrips as Ability[], spells: ${symbol}Spells as Ability[], facets: ${symbol}Facets as PathFacet[] }`);
    }
    definitions.push(`  ${version}: {\n${definitionsForVersion.join(',\n')}\n  }`);
  }

  return `${imports.join('\n')}\n\nimport { Ability, PathFacet } from '../types/essence';
import { CultivationCatalog, CultivationPathId, CultivationVersion, getCultivationCatalog } from '../types/cultivation';

interface PathData { abilities: Ability[]; cantrips: Ability[]; spells: Ability[]; facets: PathFacet[] }
export interface CultivationData {
  paths: CultivationCatalog['paths'];
  groups: CultivationCatalog['groups'];
  catalog: CultivationCatalog;
  abilities: Record<CultivationPathId, Ability[]>;
  cantrips: Record<CultivationPathId, Ability[]>;
  spells: Record<CultivationPathId, Ability[]>;
  /** Each path's optional sub-themes, for filtering. Empty for most paths. */
  facets: Record<CultivationPathId, PathFacet[]>;
}

const dataByVersion: Record<CultivationVersion, Record<string, PathData>> = {
${definitions.join(',\n')}
};

export function importCultivationData(version: CultivationVersion): CultivationData {
  const catalog = getCultivationCatalog(version);
  const source = dataByVersion[version];
  const abilities: Record<CultivationPathId, Ability[]> = {};
  const cantrips: Record<CultivationPathId, Ability[]> = {};
  const spells: Record<CultivationPathId, Ability[]> = {};
  const facets: Record<CultivationPathId, PathFacet[]> = {};
  for (const path of catalog.paths) {
    const pathData = source[path.id];
    abilities[path.id] = pathData.abilities;
    cantrips[path.id] = pathData.cantrips;
    spells[path.id] = pathData.spells;
    facets[path.id] = pathData.facets;
  }
  return { catalog, paths: catalog.paths, groups: catalog.groups, abilities, cantrips, spells, facets };
}
`;
}

function main() {
  console.log('Generating cultivation catalogs from versioned Markdown...');
  fs.mkdirSync(OUTPUT_ROOT, { recursive: true });
  for (const file of fs.readdirSync(OUTPUT_ROOT)) {
    if (file.endsWith('.tsx') && fs.statSync(path.join(OUTPUT_ROOT, file)).isFile()) {
      fs.unlinkSync(path.join(OUTPUT_ROOT, file));
    }
  }
  const allParsed = {};
  const filesByVersion = {};

  for (const version of VERSIONS) {
    const dataDir = path.join(DATA_ROOT, version);
    const outputDir = path.join(OUTPUT_ROOT, version);
    if (!fs.existsSync(dataDir)) throw new Error(`Missing catalog source directory: ${dataDir}`);
    fs.mkdirSync(outputDir, { recursive: true });
    const files = fs.readdirSync(dataDir).filter(file => file.endsWith('.md')).sort();
    if (!files.length) throw new Error(`No Markdown path files found in ${dataDir}`);
    filesByVersion[version] = [];
    allParsed[version] = {};

    const expectedModules = new Set(files.map(file => `${path.basename(file, '.md')}.tsx`));
    for (const file of fs.readdirSync(outputDir)) {
      if (file.endsWith('.tsx') && !expectedModules.has(file)) {
        fs.unlinkSync(path.join(outputDir, file));
      }
    }

    const spellOwners = new Map();
    const abilityIds = new Map();
    const seriesOwners = new Map();
    for (const file of files) {
      const pathName = path.basename(file, '.md');
      const parsed = parseMarkdownFile(fs.readFileSync(path.join(dataDir, file), 'utf8'), pathName);
      if (parsed.spellcasting === 'none') {
        if (parsed.spells.length) {
          throw new Error(`${version}/${pathName} declares no spellcasting but contains leveled spells.`);
        }
      } else {
        if (!parsed.cantrips.length) console.warn(`Warning: No cantrip assigned to ${version}/${pathName}; every spellcasting path needs at least one.`);
        if (!parsed.spells.length) console.warn(`Warning: No leveled spell assigned to ${version}/${pathName}; every spellcasting path needs at least one.`);
      }
      for (const ability of [...parsed.abilities, ...parsed.cantrips, ...parsed.spells]) {
        if (!ability.id) throw new Error(`Missing ability id for "${ability.name}" in ${version}/${pathName}.`);
        if (!ability.name) throw new Error(`Missing heading/name in ${version}/${pathName}.`);
        const priorId = abilityIds.get(ability.id);
        if (priorId) throw new Error(`Duplicate ability id "${ability.id}" in ${version}/${priorId} and ${version}/${pathName}.`);
        abilityIds.set(ability.id, pathName);
        validateDomain(ability, `${version}/${pathName}`);
        validateTags(ability, `${version}/${pathName}`);
        validateTable(ability, `${version}/${pathName}`);
        validateFacets(ability, parsed.facets, `${version}/${pathName}`);
      }
      for (const ability of [...parsed.abilities, ...parsed.cantrips, ...parsed.spells]) {
        for (const { learned } of ability.table?.summon?.upgrades ?? []) {
          if (abilityIds.get(learned) !== pathName) throw new Error(`Unknown summon upgrade "${learned}" for ${ability.name} in ${pathName}.`);
        }
      }
      assignStages([...parsed.abilities, ...parsed.cantrips, ...parsed.spells], `${version}/${pathName}`, seriesOwners);
      for (const ability of [...parsed.cantrips, ...parsed.spells]) {
        const name = normalizeName(ability.name);
        const priorPath = spellOwners.get(name);
        if (priorPath) throw new Error(`Duplicate spell/cantrip "${ability.name}" in ${version}/${priorPath} and ${version}/${pathName}; each version can assign it once.`);
        spellOwners.set(name, pathName);
        validateTags(ability, `${version}/${pathName}`);
      }
      allParsed[version][pathName] = parsed;
      filesByVersion[version].push(pathName);
    }
  }

  for (const version of VERSIONS) {
    const outputDir = path.join(OUTPUT_ROOT, version);
    for (const pathName of filesByVersion[version]) {
      const parsed = allParsed[version][pathName];
      fs.writeFileSync(path.join(outputDir, `${pathName}.tsx`), generateTypeScriptFile(parsed, pathName), 'utf8');
      const custom = parsed.abilities;
      const active = custom.filter(ability => ability.isActive).length;
      const passive = custom.filter(ability => ability.isPassive).length;
      console.log(`${version.toUpperCase()} ${pathName}: ${active} active / ${passive} passive; ${parsed.cantrips.length} cantrips; ${parsed.spells.length} spells; ${custom.length + parsed.cantrips.length + parsed.spells.length} entries`);
    }
  }

  fs.writeFileSync(DATA_MODULE, generateDataModule(filesByVersion), 'utf8');
  console.log(`Generated ${VERSIONS.length} cultivation catalogs and ${Object.values(filesByVersion).flat().length} path modules.`);
}

main();
