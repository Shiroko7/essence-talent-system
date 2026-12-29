// Define the essence paths
export type EssencePathId =
  | 'water'
  | 'fire'
  | 'earth'
  | 'metal'
  | 'wood'
  | 'poison'
  | 'acid'
  | 'lightning'
  | 'wind';

// Define the tiers
export type TierId = 'initiate' | 'adept' | 'master' | 'grandmaster' | 'greatgrandmaster';

// Define spell levels
export type SpellLevel = 'cantrip' | '1st' | '2nd' | '3rd' | '4th' | '5th' | '6th' | '7th' | '8th' | '9th';

// Define ability types
export interface EssencePath {
  id: EssencePathId;
  name: string;
  color: string;
  textColor: string;
  borderColor: string;
  glowClass: string;
}

export interface Tier {
  id: TierId;
  name: string;
  levels: string;
  pointCost: number;
  levelRequirement: number;
}

export interface Ability {
  id: string;
  name: string;
  description: string;
  tier: TierId | SpellLevel;
  isActive: boolean;
  isPassive: boolean;
  isSpell: boolean;
  isCantrip: boolean;
  author?: string;
  location?: string;
  source?: string;
  /** What using it costs, shown as a tag. A spell's comes from its 5etools casting time. */
  activation?: 'action' | 'bonus action' | 'reaction' | 'free' | 'attack' | 'on hit' | 'special' | 'extended' | 'ritual';
  alternateActivation?: Ability['activation'];
  /** The technique's effect needs concentration, shown as a tag. */
  concentration?: boolean;
  /** Extra primary damage dice per level, or explicit per-level notes for manual effects. */
  upcast?: { dice?: string; details?: string[]; attacks?: number; speedStep?: number; summonStep?: number; summonDice?: number };
  /** The technique can be used only once per turn, shown as a tag. */
  oncePerTurn?: boolean;
  /** It can be performed as a ritual, shown as a tag. */
  ritual?: boolean;
  /**
   * How the ability answers its path's domain (Favored Domain, Consecrated Ground
   * or Sanctum). A Domain Expansion works everywhere and adds `domainText` there; a
   * restore is a nerfed technique whose `domainText` gives back its full strength there; a
   * domain-bound technique works only there. See docs/domain-expansion-design.md.
   */
  domain?: 'expansion' | 'restore' | 'bound';
  /** The one line a Domain Expansion or restore adds on the domain. */
  domainText?: string;
  /** Structured tabletop changes for this technique on its own domain. */
  domainBonus?: Record<string, unknown>;
  /** Facet ids from its path's Facets line (V2 only), used to filter the path's abilities. */
  facets?: string[];
  /**
   * Staged techniques (Stone Fist I, II, III...) share a series id. Each stage needs the one
   * before it, and only the highest learned passive stage of a series costs points and holds
   * essence. See data/cultivation/README.md.
   */
  series?: string;
  /** Its place in the series, from 1; assigned by the generator in tier order. */
  stage?: number;
  /** 'replace': each stage is a stronger copy of the last, so a sheet shows only the highest. 'add': each stage is its own ability. */
  stages?: 'replace' | 'add';
  /** How a virtual tabletop resolves it (data/cultivation/README.md, "Table fields"); published in the catalog. */
  table?: AbilityTable;
}

/**
 * How a virtual tabletop (Puzzle Slop) resolves an ability: what is rolled, against what, over which area and for how
 * long. Formulas are written against the table's 5e stat list (`1d20 + @spellAttack`, `@spellDc`, `dexSave`).
 */
export interface AbilityTable {
  /** A game-icons.net icon name, such as magnet. */
  icon?: string;
  /** Visual role for a non-damaging effect that the table cannot infer. */
  iconRole?: 'healing' | 'protection' | 'movement' | 'control' | 'summon' | 'utility';
  use?: 'attack' | 'save' | 'effect' | 'roll';
  /** attack: the roll to hit; roll: what is rolled. */
  toHit?: string;
  /** save, or an attack's save on a hit: the difficulty (the table's own default is the spell save DC). */
  dc?: string;
  /** save: the stat the target rolls. An attack or an effect with one asks it of a creature it lands on, against its condition. */
  save?: string;
  /** attack, save, effect: what it takes off, or gives back with heal. */
  damage?: string;
  damageType?: string;
  onSave?: 'half' | 'none';
  heal?: true;
  /** effect: gives the damage as temporary hit points instead. */
  tempHp?: true;
  /** effect: used on its user, with no target to pick. */
  self?: true;
  /** Range in feet. */
  range?: number;
  rangeSteps?: { stat: string; steps: { at: number; feet: number }[] };
  /** save, effect: the area it covers, in feet. */
  area?: { shape: 'circle' | 'cone' | 'cube' | 'line'; size: number; width?: number };
  /** Pick one layout for a ranged area. Lengths and radii are in feet. */
  layouts?: {
    label: string;
    kind: 'wall' | 'ring' | 'dome' | 'sphere' | 'cubes' | 'bursts' | 'cube';
    size: number;
    width?: number;
    height?: number;
    step?: number;
    count?: number;
    side?: number;
    color?: string;
  }[];
  /** How many rounds the area stays (none: until the end of the user's turn). */
  duration?: number;
  /** A condition it puts on those it lands on, and for how many rounds. */
  enchantRounds?: number;
  targetCondition?: { name: string; critical?: boolean; consume?: boolean };
  condition?: {
    stackable?: boolean;
    name: string;
    rounds?: number;
    endsOn?: 'source' | 'targetEnd' | 'sourceEnd';
    evenOnSave?: true;
    modifiers?: TableModifiers;
  };
  /** Explicitly keep a manual ability available as a card, including a passive. */
  shell?: true;
  passive?: TableModifiers;
  traits?: string[];
  durationFormula?: string;
  turnStartHeal?: number;
  turnStartDamage?: string;
  play?: {
    interaction?: Record<string,unknown>;
    grants?: Record<string,unknown>[];
    barrier?: boolean;
    burningAura?: {radius:number; dice:string; type:string};
    secondDamage?: { lastDice:number; type:string; ignoreResistance?:boolean };
    summonCount?: number;
    summonIcon?: string;
    confirmArea?: boolean; protectSave?: string; mobileSave?: boolean; enemiesOnly?: boolean; summonGroup?: boolean;
    training?: boolean;
    openingRound?: boolean;
    damageMark?: { name: string; stacks: number; die: number; type: string };
    detonate?: { name: string; radius: number };
    roundMark?: { mark: { name: string; stacks: number; die: number; type: string }; save: string; dc: string };
    turnMark?: { mark: { name: string; stacks: number; die: number; type: string }; save: string; dc: string };
    pairOpening?: { stages: string[]; rounds: number; restHp?: number };
    endSave?: { save: string; dc: string; stat: string };
    drain?: 'heal' | 'tempHp'; sacrifice?: string; atZero?: string[]; selfHeal?: string; healOthers?: string;
    execute?: number; executeBloodied?: boolean; hpLimit?: number; otherwiseSlow?: string;
    woundedDie?: number; walkRange?: boolean; blink?: boolean; splitAmount?: boolean;
    firstDisadvantage?: boolean; rollAdvantage?: boolean;
    strike?: { trait: string; advantage?: boolean; rush?: number; chain?: string[]; chainTiming?: 'attack' | 'turn'; cone?: boolean; slam?: number;
      doubleTempDamage?: boolean; dispelOnFail?: boolean;
      onHit?: { name: string; rounds: number; endsOn?: 'source' | 'sourceEnd'; suppressResistance?: string[]; maxAc?: string }; };
    burst?: { radius: number; save: string; dc: string; condition: string; onHit?: boolean; othersOnly?: boolean };
    push?: { feet: number; choose?: boolean; pull?: boolean; maxSize?: number };
    /** Each additional target must be in range of the first creature. */
    bounces?: { range: number; count: number };
    chainRange?: number;
    conditionRounds?: string;
    waiveWith?: string;
    travel?: { fixedRange?: boolean; fallDice?: string; follow?: { trait: string; damage: string; types?: string[]; name: string } };
    breakFocus?: boolean; clear?: string[]; costPerTarget?: boolean; repeatCheck?: string; repeatDc?: string;
    shareVitals?: boolean; bringSelf?: boolean;
    linkedAction?: 'senses' | 'share';
    link?: { limit: string; reach: number; upgrades: { learned: string; rounds: number; reach: number; grant: string }[] };
    phases?: { name: string; icon: string; detail: string }[];
    form?: { ac: string; maxHp: string; size: number; speed: number; strength: number; values: Record<string, number>; actions: Record<string, unknown>[] };
  };
  menu?: string;
  halfOnMiss?: true;
  growthDie?: string;
  zeroBurst?: { save: string; dc: string; blastSave: string; stats: string[]; die: string; damageType: string; radii: number[]; step: number };
  zoneTrigger?: 'later' | 'again' | 'detonate';
  focusRounds?: number;
  afterHit?: { trait: string; adjacent?: boolean; enchantment?: string };
  options?: { name: string; detail?: string; summon?: Extract<TableSummon, { op: 'create' }>; criticalDiceIncluded?: boolean; preparedForm?: boolean; form?: NonNullable<AbilityTable['play']>['form']; advantage?: boolean; modifiers?: TableModifiers; condition?: string; amount?: string; roll?: string; save?: string }[];
  attacks?: number;
  upgrades?: { learned: string; radius?: number; rangeFactor?: number; bonusDice?: string }[];
  sustain?: true;
  sustainStatus?: { uses?: number; rounds: number; activation: string; light?: [number, number] };
  weaponCast?: { trait: string; reach: number; reachTrait?: string; excludeTrait?: string; castingStat?: string; replaceStats?: string[]; attackRoll?: string };
  movementTrail?: true;
  areaColor?: string;
  slotDice?: string;
  scaling?: { stat: string; thresholds: number[]; dice: string };
  followsUser?: true;
  toggleCondition?: true;
  transientArea?: true;
  essenceCost?: number;
  alliesOnly?: true;
  includeSelf?: true;
  chooseTargets?: number;
  teleport?: true;
  resource?: { label: string; stats: string[] };
  negateHit?: true;
  tempHpRounds?: number;
  distanceAmounts?: { range: number; amount: string }[];
  summon?: TableSummon;
  /** What the table cannot work out by itself, shown with it ("1d12 instead if it is missing hit points"). */
  note?: string;
}

export interface TableModifiers {
  repairHealing?: number;
  craftCreation?: 'melee' | 'armor' | 'ranged' | 'spell' | 'vehicle' | 'construct';
  craftEnhancement?: { kind: 'melee' | 'armor' | 'ranged' | 'spell'; max: number; atLevel?: { level: number; max: number } };
  light?: { bright: number; dim: number };
  statSet?: Record<string, number>;
  walkSpeed?: number;
  invisible?: 'always' | 'turn' | 'untilAction';
  stable?: boolean;
  detectInvisible?: number;
  revealInvisible?: boolean;
  resistOrdinaryWeapons?: boolean;
  sightFeet?: number;
  extendSightFeet?: number;
  onRankSpend?: { label:string; count:number };
  checkMinimum?: Record<string, number>;
  statDelta?: Record<string, number>;
  absent?: boolean;
  appearance?: string;
  sizeFactor?: number;
  minimumSizeFeet?: number;
  reach?: number;
  blockConditions?: string[];
  startDamage?: { dice: string; damageType: string; perStack?: boolean; applyStacks?: number; bonus?: string };
  repeatCheck?: { save: string; dc: string };
  endDamage?: { dice: string; damageType: string; perRank?: boolean };
  repeatSave?: 'start' | 'end';
  repeatDisadvantage?: boolean;
  advantageStats?: string[];
  disadvantageStats?: string[];
  trainedWeapons?: string[];
  strikeBase?: { trait: string; die: number; addTrait: string };
  mark?: { advantage?: boolean; damage?: string; sourceOnly?: boolean; once?: boolean };
  markSource?: string;
  hitResponse?: { charges: number; dice: string; damageType?: string; meleeOnly?: boolean };
  retaliate?: { dice: string; damageType: string; cap?: boolean };
  nextHit?: { trait: string; alsoTrait?: string; damage: string };
  bloodiedBonus?: { trait: string; damage: string };
  advantageAgainst?: string;
  damageWard?: { range: number; amount: string };
  noHealing?: boolean;
  noTempHp?: boolean;
  maxHealing?: boolean;
  survive?: boolean;
  hpBonus?: number;
  healingBonus?: string;
  mend?: string;
  mendCharges?: number;
  mendRange?: number;
  mirrorDamage?: boolean;
  firstAdvantage?: boolean;
  attackDisadvantage?: string;
  concentrationDisadvantage?: boolean;
  noOpportunities?: boolean;
  attackDisadvantageAgainst?: 'source' | 'others';
  recoverOne?: boolean;
  singleDamage?: { faces: number; type: string; cost: { name: string; stacks: number; die: number; type: string } };
  attackDie?: string;
  nextSavePenalty?: string;
  saveDie?: { die: string; against?: string[] };
  nextStrike?: { trait: string; damage: string; types?: string[] };
  whileTempHp?: boolean;
  strikeBonus?: { trait: string; penalty?: string; hit?: number; damage?: string; damageType?: string };
  incomingAdvantage?: string;
  incomingDisadvantage?: string;
  resistDamage?: string[];
  immuneDamage?: string[];
  vulnerableDamage?: string[];
  speedDelta?: number;
  speedFactor?: number;
  speedCap?: number;
  lift?: number;
  swimAsWalk?: true;
  swimSpeed?: number;
  flySpeed?: number;
  startHeal?: string;
  minAc?: number;
  anchored?: boolean;
  reflectTemp?: string;
  rootDamage?: string;
  grantAttack?: { id: string; name: string; roll: string; amount: string; damageType: string; range: number };
  imbue?: { trait: string; ability: string; die: number; damageType?: string };
  ac?: number;
  aura?: number;
  saveAdvantage?: string[];
  /** Save stats rolled with advantage, taking half damage on failure and none on success. */
  evasion?: string[];
  nextAttackDisadvantage?: string;
  acBonus?: number;
  attackAdvantage?: string;
  onDamage?: { type: string; name: string; rounds: number; endsOn?: 'targetEnd'; attackAdvantage: string };
}

export type TableSummon =
  | { op: 'swap'; key: string }
  | { op: 'burst'; key: string; amount: string }
  | {
      op: 'create';
      key: string;
      name: string;
      rounds: number;
      max: number;
      replaceExisting?: true;
      count?: number;
      limit?: { stat: string; units: number };
      strength?: number;
      stats?: Record<string, number>;
      description?: string;
      boundToLife?: true;
      lasting?: true;
      appearance?: string;
      sizeFeet?: number;
      sightFeet?: number;
      blockConditions?: string[];
      mount?: { sizeFeet: number; timed?: true; strength?: number; stats?: Record<string, number>;
        flightRank?: number; flightSpeed?: number; shareHealing?: number;
        bonus?: { id: string; name: string; icon?: string; range: number; note?: string } & (
          | { kind: 'heal'; amount: string } | { kind: 'teleport' }
          | { kind: 'save'; save: string; dc: string; condition: NonNullable<AbilityTable['condition']> }) };
      extras?: { id: string; name: string; icon?: string; activation?: string; note?: string; kind: 'effect'|'save'; range?: number;
        save?: string; dc?: string; onSave?: 'half'|'none'; amount?: string; damageType?: string; condition?: AbilityTable['condition'] }[];
      movement?: { fly?: number; swim?: number };
      helper?: { appearance: string; leash: number; carry: number };
      projection?: { sizeFeet: number; sounds?: boolean };
      ac: string;
      maxHp: string;
      speed: string;
      channel?: ('spell' | 'cantrip' | 'active' | 'passive')[];
      immune?: string[];
      resist?: string[];
      vulnerable?: string[];
      attacks: { id: string; name: string; range: number; attacks?: string; roll: string; amount: string; damageType?: string }[];
      pulse?: { id: string; name: string; radius: string; icon: string; activation: string; note: string;
        mode: 'attack'|'save'|'heal'|'tempHp'|'equalize'|'cleanse'|'grant'|'absorb';
        amount?: string; roll?: string; damageType?: string; save?: string; dc?: string;
        condition?: NonNullable<AbilityTable['condition']>; harmful?: string[] };
      utilities?: { id: string; name: string; condition: NonNullable<AbilityTable['condition']> }[];
      upgrades?: { learned: string; max?: number; paired?: true; rounds?: number; dim?: number }[];
    };

/** A sub-theme within a path, such as Alchemy's poisons or Water's ice. */
export interface PathFacet {
  id: string;
  label: string;
}

// Define the character state
export interface Character {
  level: number;
  selectedAbilities: string[];
  activeEssenceByPath: Record<EssencePathId, number>;
}

// Define constants with new Arcane Grimoire color palette
export const ESSENCE_PATHS: EssencePath[] = [
  {
    id: 'water',
    name: 'Water',
    color: 'bg-essence-water',
    textColor: 'text-essence-water',
    borderColor: 'border-essence-water',
    glowClass: 'shadow-glow-water'
  },
  {
    id: 'fire',
    name: 'Fire',
    color: 'bg-essence-fire',
    textColor: 'text-essence-fire',
    borderColor: 'border-essence-fire',
    glowClass: 'shadow-glow-fire'
  },
  {
    id: 'earth',
    name: 'Earth',
    color: 'bg-essence-earth',
    textColor: 'text-essence-earth',
    borderColor: 'border-essence-earth',
    glowClass: 'shadow-glow-earth'
  },
  {
    id: 'metal',
    name: 'Metal',
    color: 'bg-essence-metal',
    textColor: 'text-essence-metal',
    borderColor: 'border-essence-metal',
    glowClass: 'shadow-glow-metal'
  },
  {
    id: 'wood',
    name: 'Wood',
    color: 'bg-essence-wood',
    textColor: 'text-essence-wood',
    borderColor: 'border-essence-wood',
    glowClass: 'shadow-glow-wood'
  },
  {
    id: 'poison',
    name: 'Poison',
    color: 'bg-essence-poison',
    textColor: 'text-essence-poison',
    borderColor: 'border-essence-poison',
    glowClass: 'shadow-glow-poison'
  },
  {
    id: 'acid',
    name: 'Acid',
    color: 'bg-essence-acid',
    textColor: 'text-essence-acid',
    borderColor: 'border-essence-acid',
    glowClass: 'shadow-glow-acid'
  },
  {
    id: 'lightning',
    name: 'Lightning',
    color: 'bg-essence-lightning',
    textColor: 'text-essence-lightning',
    borderColor: 'border-essence-lightning',
    glowClass: 'shadow-glow-lightning'
  },
  {
    id: 'wind',
    name: 'Wind',
    color: 'bg-essence-wind',
    textColor: 'text-essence-wind',
    borderColor: 'border-essence-wind',
    glowClass: 'shadow-glow-wind'
  },
];

export const TIERS: Tier[] = [
  { id: 'initiate', name: 'Initiate', levels: '1-4', pointCost: 1, levelRequirement: 1 },
  { id: 'adept', name: 'Adept', levels: '5-8', pointCost: 2, levelRequirement: 5 },
  { id: 'master', name: 'Master', levels: '9-12', pointCost: 3, levelRequirement: 9 },
  { id: 'grandmaster', name: 'Grandmaster', levels: '13-16', pointCost: 4, levelRequirement: 13 },
  { id: 'greatgrandmaster', name: 'Great Grandmaster', levels: '17-20', pointCost: 5, levelRequirement: 17 },
];

// Filters
export type FilterType = 'all' | 'active' | 'passive' | 'cantrip' | 'spell';

export interface FilterPill {
  id: FilterType;
  label: string;
}

export const FILTER_PILLS: FilterPill[] = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'passive', label: 'Passive' },
  { id: 'cantrip', label: 'Cantrip' },
  { id: 'spell', label: 'Spell' },
];

// Helper functions to get tier cost
export function getTierCost(tier: TierId | SpellLevel): number {
  if (tier === 'cantrip') return 1;
  if (tier === '1st') return 1;
  if (tier === '2nd') return 1;
  if (tier === '3rd') return 2;
  if (tier === '4th') return 2;
  if (tier === '5th') return 3;
  if (tier === '6th') return 3;
  if (tier === '7th') return 4;
  if (tier === '8th') return 4;
  if (tier === '9th') return 5;

  const foundTier = TIERS.find(t => t.id === tier);
  return foundTier ? foundTier.pointCost : 0;
}

// Helper function to get essence points based on level
export function calculateEssencePoints(level: number): number {
  let points = level; // Base points equal to level

  // Add bonus points at tier thresholds
  if (level >= 1) points += 4;
  if (level >= 5) points += 4;
  if (level >= 9) points += 4;
  if (level >= 13) points += 4;
  if (level >= 17) points += 4;

  return points;
}

// Helper to get essence path by ID
export function getEssencePath(id: EssencePathId): EssencePath | undefined {
  return ESSENCE_PATHS.find(path => path.id === id);
}
