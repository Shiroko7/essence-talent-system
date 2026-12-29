/** Validate structured table fields before generating any client or reference data. */
const text = (value, max = 200) => typeof value === 'string' && Boolean(value.trim()) && value.length <= max;
const key = value => text(value, 64) && /^[\w-]+$/.test(value);
const count = (value, max = 10000) => Number.isInteger(value) && value > 0 && value <= max;
const list = (items, max = 16) => Array.isArray(items) && items.length > 0 && items.length <= max;
const words = (items, chars = 40) => list(items) && items.every(word => text(word, chars));

const statChanges = data => data && list(Object.keys(data)) && Object.entries(data).every(([name, value]) =>
  /^[a-zA-Z]\w{0,23}$/.test(name) && Number.isInteger(value) && Math.abs(value) <= 100);

const validMark = m => text(m?.name,40) && count(m.stacks,5) && [4,6,8,10,12,20].includes(m.die) && key(m.type);
function validateModifiers(data, fail) {
  const dice = d => /^[1-9]d(4|6|8|10|12|20)$/.test(d);
  const bonus = v => text(v?.trait,40) && dice(v.damage);
  const flag = v => v === true;
  const valid = {
    mark: v => (v?.advantage === true || dice(v?.damage)) && (!v.damage || dice(v.damage)),
    hitResponse: v => count(v?.charges,100) && dice(v.dice) && (!v.damageType || text(v.damageType,24)) && (v.meleeOnly === undefined || typeof v.meleeOnly === 'boolean'),
    retaliate: v => dice(v?.dice) && text(v.damageType,24),
    nextHit: v => bonus(v) && (v.alsoTrait === undefined || text(v.alsoTrait,40)), bloodiedBonus: bonus, advantageAgainst: v => text(v,40),
    light: v => count(v?.bright) && count(v.dim) && v.bright <= v.dim,
    repairHealing: v => count(v, 10),
    craftCreation: v => ['melee', 'armor', 'ranged', 'spell', 'vehicle', 'construct'].includes(v),
    craftEnhancement: v => ['melee', 'armor', 'ranged', 'spell'].includes(v?.kind) && count(v.max, 6) &&
      (v.atLevel === undefined || (count(v.atLevel?.level, 20) && count(v.atLevel.max, 6) && v.atLevel.max > v.max)),
    damageWard: v => count(v?.range) && text(v.amount),
    noHealing: flag, noTempHp: flag, maxHealing: flag, survive: flag, mirrorDamage: flag, firstAdvantage: flag,
    hpBonus: v => count(v,1000), healingBonus: dice, mend: v => text(v), mendCharges: v => count(v,20), mendRange: v => count(v,1000), attackDisadvantage: v => text(v,40),
    concentrationDisadvantage: flag, noOpportunities: v => v === true, attackDisadvantageAgainst: v => ['source','others'].includes(v),
    recoverOne: flag,
    singleDamage: v => key(v?.type) && [4,6,8,10,12].includes(v?.faces) && validMark(v.cost),
    attackDie: dice, nextSavePenalty: dice, saveDie: v => dice(v?.die) && (!v.against || words(v.against)),
    resistDamage: words, immuneDamage: words, vulnerableDamage: words, saveAdvantage: words, evasion: words,
    acBonus: value => Number.isInteger(value) && Math.abs(value) <= 100,
    incomingAdvantage: value => text(value, 40),
    incomingDisadvantage: value => text(value, 40),
    invisible:v=>['always','turn','untilAction'].includes(v), detectInvisible:n=>count(n),
    revealInvisible:flag, resistOrdinaryWeapons:flag, stable:flag,
    sightFeet: n=>count(n), extendSightFeet:n=>count(n), onRankSpend:v=>text(v?.label,40) && count(v.count,10),
    checkMinimum: statChanges, statDelta: statChanges, statSet: statChanges,
    walkSpeed: value => Number.isFinite(value) && value >= 0 && value <= 10000,
    absent: value => value === true,
    appearance: value => text(value, 64) && /^[a-z0-9-]+$/.test(value),
    reach: value => count(value, 1000),
    minimumSizeFeet: value => count(value),
    sizeFactor: value => Number.isFinite(value) && value >= 0.25 && value <= 4,
    blockConditions: words,
    startDamage: value => /^(?:[1-9]|[12]\d|30)d(4|6|8|10|12|20)$/.test(value?.dice) && text(value.damageType, 40) &&
      (value.applyStacks === undefined || count(value.applyStacks,5)) && (value.perStack === undefined || flag(value.perStack)) && (value.bonus === undefined || text(value.bonus)),
    repeatCheck: value => key(value?.save) && text(value.dc),
    endDamage: value => /^(?:[1-9]|[12]\d|30)d(4|6|8|10|12|20)$/.test(value?.dice) && text(value.damageType, 40) && (value.perRank === undefined || value.perRank === true),
    repeatSave: value => ['start', 'end'].includes(value),
    repeatDisadvantage: value => value === true,
    advantageStats: words, disadvantageStats: words,
    trainedWeapons: words,
    strikeBase: v => text(v?.trait,40) && [4,6,8,10,12,20].includes(v.die) && text(v.addTrait,40),
    nextStrike: v => text(v?.trait,40) && /^[1-9]d(4|6|8|10|12|20)$/.test(v.damage),
    whileTempHp: flag,
    weaponGuard: v => v?.die === "d10" && Object.keys(v).length === 1,
    strikeBonus: data => (data?.alsoTrait === undefined || text(data.alsoTrait,40)) && (data?.damageType === undefined || (data.damage && text(data.damageType,40))) && (data?.penalty === undefined || /^(?:[1-9]|[12]\d|30)d(4|6|8|10|12|20)$/.test(data.penalty)) && text(data?.trait, 40) && (data.hit === undefined || (Number.isInteger(data.hit) && Math.abs(data.hit) <= 100))
      && (data.damage === undefined || (typeof data.damage === 'string' && /^[1-9]\d?(?:d(?:4|6|8|10|12|20))?$/.test(data.damage))),
    attackAdvantage: value => text(value, 40),
    onDamage: value => text(value?.type, 40) && text(value.name, 40) && count(value.rounds, 14400)
      && (!value.endsOn || value.endsOn === 'targetEnd') && text(value.attackAdvantage, 40),
    nextAttackDisadvantage: value => text(value, 40),
    aura: value => Number.isFinite(value) && value > 0 && value <= 10000,
    speedDelta: value => Number.isFinite(value) && Math.abs(value) <= 10000,
    speedFactor: value => Number.isFinite(value) && value >= 0 && value <= 10,
    speedCap: value => Number.isFinite(value) && value >= 0 && value <= 10000,
    lift: value => count(value, 1000),
    swimSpeed: value => Number.isFinite(value) && value >= 0 && value <= 10000,
    swimAsWalk: value => value === true,
    flySpeed: v => count(v), startHeal: v => dice(v) || /^[1-9]\d?$/.test(v),
    minAc: v => count(v,99), anchored: flag, reflectTemp: v => text(v,24), rootDamage: dice,
    grantAttack: v => key(v?.id) && text(v.name,40) && text(v.roll) && text(v.amount) && text(v.damageType,24) && count(v.range),
    imbue: v => key(v?.trait) && key(v.ability) && [4,6,8,10,12,20].includes(v.die) && (!v.damageType || text(v.damageType,24)),
    ac: value => Number.isInteger(value) && value >= 0 && value <= 99,
  };
  if (!data || !Object.keys(data).length) fail('provide at least one modifier.');
  for (const [name, value] of Object.entries(data)) {
    if (!Object.hasOwn(valid, name) || !valid[name](value)) fail(`invalid modifier "${name}".`);
  }
}

function validateSummon(table, fail) {
  const summon = table.summon;
  if (!key(summon?.key) || !['create', 'burst', 'swap'].includes(summon.op)) fail('a summon needs a key and op (create, burst or swap).');
  if (summon.op === 'burst') {
    if (!table.area || table.use !== 'save' || !text(summon.amount)) fail('a burst needs an area save and an amount formula.');
    return;
  }
  if (table.use !== 'effect' || table.area || table.self) fail('create and swap are targeted effects.');
  if (summon.op === 'swap') return;
  if (!table.range || !text(summon.name, 40) || !count(summon.rounds, 14400) || !count(summon.max, 20)
      || (summon.replaceExisting !== undefined && (summon.replaceExisting !== true || summon.max !== 1))
      || ![summon.ac, summon.maxHp, summon.speed].every(value => text(value))) fail('check summon range, name, rounds, max and stat formulas.');
  for (const field of ['immune', 'resist', 'vulnerable']) {
    if (summon[field] !== undefined && !words(summon[field], 24)) fail(`invalid summon ${field} damage types.`);
  }
  if (summon.strength !== undefined && !count(summon.strength,30)) fail('check the summon’s Strength.');
  if (summon.stats !== undefined && (!statChanges(summon.stats) || Object.values(summon.stats).some(n => n < 0 || n > 30)))
    fail('provide sheet stats between 0 and 30.');
  if (summon.blockConditions !== undefined && !words(summon.blockConditions,24)) fail('check the list of condition immunities.');
  if (summon.description !== undefined && !text(summon.description,500)) fail('check the summon description.');
  if (summon.boundToLife !== undefined && summon.boundToLife !== true) fail('boundToLife must be true or omitted.');
  if (summon.sightFeet !== undefined && !count(summon.sightFeet,1000)) fail('check the sight range.');
  if (summon.sizeFeet !== undefined && !(Number.isFinite(summon.sizeFeet) && summon.sizeFeet > 0 && summon.sizeFeet <= 100))
    fail('check the summon’s footprint.');
  if (summon.count !== undefined && (!count(summon.count, summon.max) || summon.replaceExisting)) fail('a group must fit its summon limit.');
  if (summon.limit !== undefined && (!key(summon.limit?.stat) || !count(summon.limit.units, 20))) fail('specify a stat and a positive cost per summon.');
  if (summon.lasting !== undefined && summon.lasting !== true) fail('lasting must be true or omitted.');
  if (summon.appearance !== undefined && !/^[a-z0-9-]{1,64}$/.test(summon.appearance)) fail('invalid summon icon.');
  if (summon.mount !== undefined) {
    const mount = summon.mount;
    if (!summon.replaceExisting || summon.helper || summon.projection || !count(mount?.sizeFeet,100) ||
        (mount.strength !== undefined && !count(mount.strength,30)) || (mount.stats && !statChanges(mount.stats)) ||
        (mount.flightRank && (!count(mount.flightRank,9) || !count(mount.flightSpeed,1000)))) fail('check the mount and its size, scores and flight.');
    const bonus = mount.bonus;
    if (bonus && (!key(bonus.id) || !text(bonus.name,50) || !count(bonus.range) || !['heal','teleport','save'].includes(bonus.kind) ||
      (bonus.kind === 'save' && (!key(bonus.save) || !text(bonus.dc) || !text(bonus.condition?.name,40))) ||
      (bonus.kind === 'heal' && !text(bonus.amount)))) fail('invalid mount bonus action.');
  }
  if (summon.channel !== undefined && !(list(summon.channel, 4) && summon.channel.every(kind => ['spell', 'cantrip', 'active', 'passive'].includes(kind)))) {
    fail('channel must list ability kinds.');
  }
  if (!Array.isArray(summon.attacks) || summon.attacks.length > 12) fail('provide up to 12 summon attacks.');
  const seen = new Set();
  for (const attack of summon.attacks) {
    if (!key(attack?.id) || attack.id.length > 50 || attack.id.startsWith('paired-') || seen.has(attack.id)
        || !text(attack.name, 50) || !count(attack.range) || !text(attack.roll) || !text(attack.amount)
        || (attack.damageType !== undefined && !text(attack.damageType, 24))) fail('check summon attack IDs, names, ranges, rolls and damage.');
    seen.add(attack.id);
  }
  if (summon.extras !== undefined && !list(summon.extras,12)) fail('provide up to 12 additional actions.');
  for (const extra of summon.extras ?? []) {
    if (!key(extra?.id) || extra.id.length > 50 || seen.has(extra.id) || !text(extra.name,50) ||
        !['effect','save'].includes(extra.kind) || (extra.range !== undefined && !count(extra.range)) ||
        (extra.kind === 'save' && (!key(extra.save) || !text(extra.dc))) ||
        (extra.amount !== undefined && !text(extra.amount))) fail('check the summon’s additional actions.');
    seen.add(extra.id);
  }
  if (summon.projection !== undefined) {
    const p = summon.projection;
    if (!count(p?.sizeFeet,1000) || (p.sounds !== undefined && typeof p.sounds !== 'boolean') ||
        !summon.replaceExisting || summon.helper || summon.movement || summon.attacks.length ||
        summon.channel || summon.pulse || summon.utilities || summon.teleport || summon.upgrades)
      fail('a projection needs a size and a single noncombat object that replaces its predecessor.');
  }
  if (summon.helper !== undefined) {
    const h = summon.helper;
    if (!/^[a-z0-9-]{1,64}$/.test(h?.appearance ?? '') || !count(h.leash) || !count(h.carry, 1000) ||
        !count(summon.movement?.fly, 1000) || !summon.replaceExisting || summon.attacks.length ||
        summon.channel || summon.pulse || summon.utilities || summon.teleport)
      fail('a utility summon needs a sprite, tether, flight and carrying limits. It replaces its predecessor and cannot fight.');
  }
  if (summon.pulse) {
    const p = summon.pulse
    if (!key(p.id) || !text(p.name,50) || !text(p.radius) || !text(p.note,500) || !key(p.icon)
      || !['attack','save','heal','tempHp','equalize','cleanse','grant','absorb'].includes(p.mode)) fail('check the summon action.')
  }
  if (summon.utilities !== undefined && !list(summon.utilities, 12)) fail('provide up to 12 summon utilities.');
  for (const utility of summon.utilities ?? []) {
    if (!key(utility?.id) || utility.id.length > 50 || utility.id.startsWith('paired-') || seen.has(utility.id)
        || !text(utility.name, 50) || !text(utility.condition?.name, 40)
        || (utility.condition.rounds !== undefined && !count(utility.condition.rounds, 14400))) fail('check summon utility IDs, names and conditions.');
    validateExtensions({ condition: utility.condition }, fail);
    seen.add(utility.id);
  }
  if (summon.upgrades !== undefined && !list(summon.upgrades, 12)) fail('provide up to 12 upgrades.');
  for (const upgrade of summon.upgrades ?? []) {
    if (!key(upgrade?.learned) || (upgrade.max !== undefined && !count(upgrade.max, 20))
        || (upgrade.paired !== undefined && upgrade.paired !== true) || (upgrade.rounds !== undefined && !count(upgrade.rounds))
        || (upgrade.dim !== undefined && !count(upgrade.dim, 300))) fail('check summon upgrade ID, max, paired, rounds and dim.');
  }
}

function validateLayouts(table, fail) {
  if (!['circle', 'cube'].includes(table.area?.shape) || !table.range || !list(table.layouts, 16))
    fail('layouts need a ranged circle or cube area and one to sixteen choices.');
  const dimension = value => Number.isFinite(value) && value > 0 && value <= 1000;
  const labels = new Set();
  for (const layout of table.layouts) {
    if (!text(layout?.label, 50) || labels.has(layout.label)) fail('each layout needs a distinct label.');
    labels.add(layout.label);
    const { kind, size, width, height, step, side, color } = layout;
    if (!['wall', 'ring', 'dome', 'sphere', 'cube', 'cubes', 'bursts'].includes(kind) || !dimension(size)) fail('check layout kind and size.');
    if ([width, height, step, side].some(value => value !== undefined && !dimension(value))) fail('layout dimensions must be positive and at most 1000 feet.');
    if (color !== undefined && !/^#[0-9a-f]{6}$/i.test(color)) fail('layout color must be #rrggbb.');
    const wall = kind === 'wall' || kind === 'ring';
    if (wall && (!height || !width)) fail('walls and rings need thickness and height.');
    if (['dome', 'sphere'].includes(kind) && !width) fail('a shell needs a thickness.');
    if (step !== undefined && (kind !== 'wall' || !Number.isInteger(size / step))) fail('wall length must be a multiple of its panel size.');
    if (side !== undefined && (!wall || table.zoneTrigger !== 'again')) fail('a damaging side needs a wall or ring with a repeat trigger.');
    if (kind === 'cubes' || kind === 'bursts') {
      if (!count(layout.count, 20) || !table.transientArea) fail('multiple shapes need a count and an instantaneous area.');
    } else if (layout.count !== undefined) fail('only cubes and bursts need a count.');
  }
}

export function validateExtensions(table, fail) {
  if (table.attacks !== undefined && (table.use !== 'attack' || !count(table.attacks, 10) || table.attacks < 2)) fail('check the volley attack count.');
  if (table.upgrades !== undefined && (!list(table.upgrades, 12) || table.upgrades.some(upgrade =>
    !key(upgrade?.learned) || (upgrade.radius !== undefined && (table.area?.shape !== 'circle' || !count(upgrade.radius, 1000)))
    || (upgrade.rangeFactor !== undefined && (!table.range || !count(upgrade.rangeFactor, 10) || upgrade.rangeFactor < 2))
    || (upgrade.bonusDice !== undefined && (!table.damage || !/^[1-9]d(4|6|8|10|12|20)$/.test(upgrade.bonusDice)))))) fail('check learned upgrades.');
  if (table.layouts !== undefined) validateLayouts(table, fail);
  const { condition, resource, distanceAmounts, durationFormula } = table;
  const damageDice = value => /^[1-9]d(4|6|8|10|12|20)$/.test(value);
  if (condition?.modifiers?.whileTempHp && (!table.tempHp || !table.tempHpRounds || !table.self || table.tempHpRounds !== condition.rounds)) fail('link the effect to its own timed temporary HP.');
  const play = table.play;
  if (play !== undefined) {
    if (!play || typeof play !== 'object') fail('play must describe an action.');
    if (play.grants && (!table.self || !condition || !list(play.grants) || !play.grants.every(g => key(g.id) && text(g.name) && ['effect','attack','save','roll'].includes(g.kind)))) fail('invalid granted actions.');
    if (play.openingRound && (condition?.rounds !== 1)) fail('opening round requires a one-round ritual.');
    if (play.roundMark && (!table.sustainStatus || !validMark(play.roundMark.mark) || !key(play.roundMark.save) || !text(play.roundMark.dc))) fail('check the round mark.');
    if (play.zoneEndCondition !== undefined && (play.zoneEndCondition !== true || !table.area || !table.duration || !condition)) fail('zoneEndCondition needs a timed area with a condition.');
    if (play.detonate && (!text(play.detonate.name,40) || !count(play.detonate.radius,120) || !table.damageType)) fail('check the burst condition and radius.');
    if ((play.roundMark || play.detonate) && (!table.chooseTargets || !table.transientArea || table.use !== 'effect' || table.damage || table.range || (play.roundMark && play.detonate))) fail('choose creatures in a centered area.');
    if (play.turnMark && (table.use !== 'effect' || !table.turnStartDamage || table.followsUser || !validMark(play.turnMark.mark) || !key(play.turnMark.save) || !text(play.turnMark.dc))) fail('check the turn damage mark.');
    const mark = play.damageMark;
    if (mark && (table.use !== 'save' || !validMark(mark))) fail('check the damage mark.');
    if (play.endSave && (!(table.tempHpRounds || condition?.rounds) || !key(play.endSave.save) || !text(play.endSave.dc) || !key(play.endSave.stat))) fail('check the save when an effect ends.');
    if (play.pairOpening && (!play.openingRound || !list(play.pairOpening.stages,5) || !play.pairOpening.stages.every(key) || (play.pairOpening.restHp !== undefined && !count(play.pairOpening.restHp,999)) || !count(play.pairOpening.rounds,10) || play.pairOpening.rounds < 2)) fail('check the paired ritual.');
    if (play.barrier && !table.layouts) fail('a barrier needs a wall layout.');
    if (play.burningAura && (!table.self || !condition || !count(play.burningAura.radius) || !damageDice(play.burningAura.dice) || !key(play.burningAura.type))) fail('invalid burning aura.');
    const interaction = play.interaction;
    if (interaction) {
      const kinds = ['piece','pull','draw','counter','clone','reroll','portal','fixedPortal','form','copy','restore','extract'];
      if (!kinds.includes(interaction.kind)) fail('unknown action interaction.');
      if (interaction.kind === 'restore' && !words(interaction.types)) fail('choose removable condition types.');
      if (interaction.kind === 'extract' && (!count(interaction.stage,4) || interaction.failure?.length !== 5 ||
        !interaction.failure.every(n => Number.isInteger(n) && n >= 0 && n <= 100) ||
        ![interaction.tiers,interaction.rewards].every(labels => words(labels,32) && labels.length === 5))) fail('check the extraction tiers.');
      if (['portal','fixedPortal'].includes(interaction.kind) && !table.area) fail('place a portal on an area.');
      if (interaction.kind === 'reroll' && (table.use !== 'roll' || !table.resource)) fail('a reroll needs a paid roll.');
    }
    if (play.summonIcon && (!key(play.summonIcon) || table.summon?.op !== 'create')) fail('choose a summon icon.');
    if (play.summonCount && !count(play.summonCount,table.summon?.max)) fail('too many summons.');
    if (play.secondDamage && (!count(play.secondDamage.lastDice,100) || !text(play.secondDamage.type,24) || table.use !== 'save')) fail('check typed damage.');
    if (play.training && (!table.self || !table.options?.every(o => Object.keys(o.modifiers?.statDelta ?? {}).length === 1))) fail('training needs a self effect with skill choices.');
    const strike = play.strike, hit = strike?.onHit;
    if (strike && ((strike.doubleTempDamage !== undefined && (strike.doubleTempDamage !== true || strike.cone)) ||
        (strike.dispelOnFail !== undefined && (strike.dispelOnFail !== true || !table.save || strike.cone || condition || hit)) ||
        (hit !== undefined && (strike.cone || !text(hit?.name,40) || !count(hit.rounds) ||
          (hit.endsOn !== undefined && !['source','sourceEnd'].includes(hit.endsOn)) ||
          (hit.maxAc !== undefined) === (hit.suppressResistance !== undefined) ||
          (hit.maxAc !== undefined && !text(hit.maxAc)) ||
          (hit.suppressResistance !== undefined && (!words(hit.suppressResistance,24) || hit.suppressResistance.includes('*')))))))
      fail('check the effects of a weapon hit and its saving throw.');
    if (play.strike && (!key(play.strike.trait) || (play.strike.cone ? table.use !== 'save' || table.area?.shape !== 'cone' : table.use !== 'attack') ||
        (play.strike.chain && (!list(play.strike.chain) || play.strike.chain.length < 2 ||
          !play.strike.chain.every(key) || new Set(play.strike.chain).size !== play.strike.chain.length)) ||
        (play.strike.chainTiming !== undefined && (!play.strike.chain || !['turn','attack'].includes(play.strike.chainTiming))) ||
        (play.strike.slam !== undefined && (!count(play.strike.slam, 1000) || play.strike.rush || play.strike.cone)) ||
        (play.strike.rush && !count(play.strike.rush, 1000)))) fail('check weapon and sequence.');
    if (play.burst && (!count(play.burst.radius, 1000) || !key(play.burst.save) || !text(play.burst.dc) ||
        !text(play.burst.condition, 40) || (play.burst.onHit !== undefined && typeof play.burst.onHit !== 'boolean') ||
        (play.burst.othersOnly !== undefined && typeof play.burst.othersOnly !== 'boolean'))) fail('check the secondary save and condition.');
    if (play.drain && (!['heal','tempHp'].includes(play.drain) || !table.damage)) fail('check drain amount and type.');
    if (play.atZero && (!play.sacrifice || !words(play.atZero))) fail('provide the effects of a lethal sacrifice.');
    if (play.otherwiseSlow && (!count(play.hpLimit) || !text(play.otherwiseSlow,40))) fail('provide a threshold and condition.');
    if (play.sacrifice && !table.heal) fail('a sacrifice requires healing.');
    if (play.blink && (!table.range || table.area?.shape !== 'circle')) fail('blink needs a destination and radius.');
    if (play.splitAmount && (!table.chooseTargets || !table.tempHp)) fail('split temporary HP among chosen targets.');
    if (play.push && (!count(play.push.feet) || (!table.save && table.use !== 'attack') || (play.push.maxSize && !count(play.push.maxSize,100)))) fail('a push needs a save or attack and distance.');
    if (play.waiveWith && !key(play.waiveWith)) fail('check the waiver prerequisite.');
    if (play.bounces && (!count(play.bounces.range) || !count(play.bounces.count, 100) ||
        table.use !== 'save' || !table.range || !table.damage || table.area || play.chainRange))
      fail('bounces need a ranged single-target damaging save, a distance and a count.')
    if (play.chainRange && (!count(play.chainRange) || table.use !== 'save' || table.area || !table.damage)) fail('chains require a single target damaging save.');
    if (play.conditionRounds && (!condition || !text(play.conditionRounds))) fail('duration formula needs a condition.');
    if (play.travel && (!table.transientArea || table.area?.shape !== 'line' || table.use !== 'save' ||
        (play.travel.follow && (!key(play.travel.follow.trait) || !text(play.travel.follow.name,40) || !damageDice(play.travel.follow.damage) ||
          (play.travel.follow.types && (!Array.isArray(play.travel.follow.types) || !play.travel.follow.types.length ||
            play.travel.follow.types.length > 8 || !play.travel.follow.types.every(t => text(t,40)))))) ||
        (play.travel.fallDice && !damageDice(play.travel.fallDice)))) fail('check the travel path and follow-up.');
    if (play.breakFocus && table.use !== 'save') fail('breaking concentration requires a save.');
    if (play.clear && (!words(play.clear) || table.use !== 'effect' || !condition)) fail('check conditions to remove.');
    if (play.repeatCheck && (!text(play.repeatDc) || !key(play.repeatCheck) || !condition?.modifiers?.repeatSave)) fail('check recurring save.');
    if (play.costPerTarget && !table.chooseTargets) fail('a target cost needs target selection.');
    if (play.shareVitals && (!condition || table.use !== 'effect' || table.self || table.area)) fail('choose one partner.');
    if (play.bringSelf && (!condition?.modifiers?.absent || table.use !== 'save')) fail('check paired departure.');
    if (play.link && (!table.condition || !table.chooseTargets || !text(play.link.limit) || !count(play.link.reach) ||
      !list(play.link.upgrades) || play.link.upgrades.some(u => !key(u.learned) || !count(u.rounds) || !count(u.reach) || !['share','senses'].includes(u.grant)))) fail('invalid link.');
    if (play.linkedAction && !['share','senses'].includes(play.linkedAction)) fail('unknown linked action.');
    if (play.mobileSave && (table.use !== 'save' || !table.duration || !table.area)) fail('a moving save zone needs a timed area save.');
    if (play.confirmArea && !table.area) fail('confirmation requires an area.');
    if (play.protectSave && (!key(play.protectSave) || !table.damage || !play.confirmArea)) fail('protectSave needs an amount and a confirmed area.');
    if (play.summonGroup && table.summon?.op !== 'create') fail('group summons need a creation rule.');
    if (play.phases && (!list(play.phases) || !play.phases.every(p => text(p.name,40) && key(p.icon) && text(p.detail)))) fail('invalid phases.');
    if (play.form && (!table.self || !table.condition || !text(play.form.ac) || !text(play.form.maxHp) ||
      !list(play.form.actions) || !play.form.actions.every(a => key(a.id) && text(a.name)))) fail('invalid action form.');
  }
  if (table.menu !== undefined && !text(table.menu, 40)) fail('provide a menu label.');
  if (table.halfOnMiss !== undefined && (table.halfOnMiss !== true || table.use !== 'attack' || !table.damage)) fail('halfOnMiss requires a damaging attack.');
  const die = value => /^d(4|6|8|10|12|20)$/.test(value);
  if (table.growthDie !== undefined && (!die(table.growthDie) || table.zoneTrigger !== 'detonate')) fail('growthDie requires a delayed blast.');
  const burst = table.zeroBurst;
  if (burst !== undefined && (table.use !== 'attack' || !key(burst?.save) || !key(burst.blastSave) || !text(burst.dc, 64) ||
    !words(burst.stats) || !die(burst.die) || !text(burst.damageType, 40) || !list(burst.radii) ||
    !burst.radii.every(n => count(n)) || !count(burst.step))) fail('invalid burst on reaching zero.');
  if (table.zoneTrigger && (!['later', 'again', 'detonate'].includes(table.zoneTrigger) || !table.area || !table.duration || table.use !== 'save')) fail('zoneTrigger requires a timed area save.');
  if (table.focusRounds !== undefined && !count(table.focusRounds, 14400)) fail('check concentration duration.');
  if (table.turnStartDamage !== undefined && (!text(table.turnStartDamage) || !table.area || !table.duration || table.turnStartHeal))
    fail('turnStartDamage requires a timed area and a roll.');
  if (condition?.stackable !== undefined && condition.stackable !== true) fail('stackable must be true.');
  if (table.enchantRounds !== undefined && (!count(table.enchantRounds, 14400) || table.use !== 'effect' ||
      !table.self || !table.damage || !table.damageType || table.heal || table.tempHp || condition || table.area))
    fail('Weapon enchantments need a duration and typed damage on a self effect.');
  if (table.targetCondition && (!text(table.targetCondition.name,40) || table.use !== 'attack' ||
      !table.targetCondition.critical || !table.targetCondition.consume)) fail('Check the condition for critical hits.');
  if (table.afterHit?.enchantment !== undefined && (!text(table.afterHit.enchantment, 60) || !table.damage ||
      !table.damageType || table.heal || table.tempHp || table.condition || table.afterHit.adjacent))
    fail('Weapon enchantments need a tag and a damage effect.');
  if (table.afterHit && (!text(table.afterHit.trait, 40) || table.use !== 'effect' || table.self || table.area)) fail('afterHit requires a trait and targeted effect.');
  if (table.options) {
    if (!list(table.options, 64) || table.options.length < 2) fail('provide at least two choices.');
    if (table.options.some(o => o?.summon) && !table.options.every(o => o?.summon)) fail('separate summon choices from other choices.');
    for (const option of table.options) {
      if (option.advantage !== undefined && (typeof option.advantage !== 'boolean' || table.use !== 'roll')) fail('advantage needs a check.');
      if ((option.form || option.preparedForm) && (table.play?.interaction?.kind !== 'form' || !condition ||
        (option.form && (!list(option.form.actions) || option.preparedForm)))) fail('invalid form choice.');
      if (option.detail !== undefined && !text(option.detail,80)) fail('keep the option detail under 81 characters.');
      if (!text(option.name, 36)) fail('name each option.');
      if ((option.modifiers || option.condition) && !condition) fail('a condition choice needs a condition.');
      if (option.modifiers) validateModifiers(option.modifiers, fail);
      if (option.condition && !text(option.condition,40)) fail('invalid condition label.');
      if (option.save && (!key(option.save) || !table.save)) fail('check the saving throw choice.');
      for (const [field,base] of [['amount','damage'],['roll','toHit']])
        if (option[field] && (!table[base] || !text(option[field]))) fail('check the dice choice.');
      if (option.criticalDiceIncluded !== undefined && (option.criticalDiceIncluded !== true || table.use !== 'attack' || !option.amount)) fail('Precomputed critical dice need an attack damage option.');
      if (option.summon !== undefined) {
        if (table.summon?.op !== 'create' || option.summon?.op !== 'create' || option.summon.key !== table.summon.key) fail('a summon choice needs the same creation key.');
        validateSummon({ ...table, summon: option.summon }, fail);
      }
      if (!(option.summon || option.modifiers || option.condition || option.save || option.amount || option.roll)) fail('empty choice.');
    }
  }
  if (table.areaColor !== undefined && (!table.area || !/^#[0-9a-f]{6}$/i.test(table.areaColor))) fail('areaColor needs an area and a hex colour.');
  if (table.movementTrail !== undefined && (table.movementTrail !== true || table.area?.shape !== 'circle' ||
    table.range || table.zoneTrigger !== 'later')) fail('movementTrail needs a delayed zone with a radius on its user.');
  if (table.weaponCast) {
    const { trait, reach, reachTrait, excludeTrait, castingStat, replaceStats, attackRoll } = table.weaponCast;
    if ((castingStat || replaceStats || attackRoll) && !(key(castingStat) && text(attackRoll) && list(replaceStats) && replaceStats.every(k => key(k)))) fail('check casting stats.');
    if (table.use !== 'effect' || table.afterHit || !table.range || table.area || !text(trait, 40) || !count(reach, 1000)
      || [reachTrait, excludeTrait].some(t => t !== undefined && !text(t,40))) fail('check weaponCast attack and reach.');
  }
  if (table.sustainStatus) {
    const { rounds, activation, light, uses } = table.sustainStatus;
    if (uses !== undefined && !count(uses,100)) fail('check sustained uses.');
    if (!table.sustain || !count(rounds,14400) || !text(activation,40) ||
      (light && (!Array.isArray(light) || light.length !== 2 || !light.every(n => count(n,1000)) || light[0] > light[1])))
      fail('check sustainStatus timing, duration and light radii.');
  }
  if (table.sustain && table.use !== 'attack' && !play?.roundMark) fail('sustain requires an attack.');
  if (table.slotDice && (table.damage !== table.slotDice || !/^1d(?:4|6|8|10|12|20)$/.test(table.slotDice))) fail('slotDice needs one matching damage die.');
  if (table.rangeSteps !== undefined) {
    const rules = table.rangeSteps;
    if (!table.range || !key(rules?.stat) || !list(rules.steps,20) ||
        !rules.steps.every((s,i) => count(s?.feet) && count(s.at) && (!i || rules.steps[i-1].at < s.at)))
      fail('range steps require a base range, a stat, and increasing thresholds with distances in feet.');
  }
  if (table.scaling && (!key(table.scaling.stat) || !list(table.scaling.thresholds, 10)
      || !table.scaling.thresholds.every(n => count(n)) || !text(table.scaling.dice))) fail('check scaling stat, thresholds and dice.');
  if (table.passive !== undefined) validateModifiers(table.passive, fail);
  if (condition?.modifiers !== undefined) validateModifiers(condition.modifiers, fail);
  if (condition?.endsOn !== undefined && !(condition.rounds && ['source', 'targetEnd', 'sourceEnd'].includes(condition.endsOn))) {
    fail('endsOn requires a timed condition and source, targetEnd or sourceEnd.');
  }
  if (condition?.evenOnSave !== undefined && (!table.save || condition.evenOnSave !== true)) fail('evenOnSave needs a save and must be true.');
  if (table.traits !== undefined && !words(table.traits)) fail('use a list of up to 16 traits.');
  if (table.summon !== undefined) validateSummon(table, fail);
  for (const field of ['followsUser', 'toggleCondition', 'transientArea', 'alliesOnly', 'includeSelf', 'teleport', 'negateHit']) {
    if (table[field] !== undefined && table[field] !== true) fail(`${field} is true or left out.`);
  }
  if (table.teleport && (table.use !== 'effect' || table.area || !table.range)) fail('teleport requires a ranged effect.');
  if (table.negateHit && !table.self) fail('negateHit requires a self effect.');
  if (resource !== undefined) {
    if ((!table.self && table.use !== 'roll') || !text(resource?.label, 60) || !list(resource.stats, 20) || new Set(resource.stats).size !== resource.stats.length
        || resource.stats.some(id => !text(id, 24) || !/^[a-zA-Z]\w*$/.test(id))) fail('resource needs a self effect, a label and up to 20 distinct stats.');
  }
  if (table.tempHpRounds !== undefined && !(table.tempHp && count(table.tempHpRounds))) fail('tempHpRounds needs temporary HP for 1 to 10000 rounds.');
  if (table.chooseTargets !== undefined && !count(table.chooseTargets, 100)) fail('choose 1 to 100 targets.');
  if ((table.chooseTargets || table.alliesOnly || table.includeSelf) && !table.area) fail('target filters need an area.');
  if (durationFormula !== undefined && (!table.area || !text(durationFormula) || table.duration)) fail('use a duration formula or fixed duration on an area.');
  if (table.essenceCost !== undefined && !(table.essenceCost === 0 || count(table.essenceCost, 1000))) fail('essenceCost must be 0 to 1000.');
  if (table.toggleCondition && (!table.self || !table.condition)) fail('toggleCondition needs a condition on the user.')
  if (table.transientArea && (!table.area || table.duration || durationFormula)) fail('transientArea needs an instantaneous area.')
  if (table.followsUser && (table.use !== 'effect' || table.area?.shape !== 'circle' || table.range ||
      table.damage || condition || table.chooseTargets || table.summon || table.teleport ||
      !(table.turnStartHeal || table.turnStartDamage) || !(durationFormula || table.duration)))
    fail('followsUser needs a timed healing or damaging circle on its user.');
  if (table.turnStartHeal !== undefined && (!table.area || table.use !== 'effect' || !count(table.turnStartHeal, 9999))) fail('turnStartHeal needs an area effect that restores 1 to 9999 HP.');
  if (distanceAmounts !== undefined) {
    if (table.use !== 'attack' || !table.damage || !list(distanceAmounts, 20)) fail('distanceAmounts needs attack damage and up to 20 bands.');
    let previous = 0;
    for (const band of distanceAmounts) {
      if (!count(band?.range) || band.range <= previous || !text(band.amount)) fail('list each range and amount in ascending distance order.');
      previous = band.range;
    }
  }
}
