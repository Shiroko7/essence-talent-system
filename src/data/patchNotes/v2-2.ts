/**
 * Patch notes for V2.2: Navigation, Lunar, Water, and Wisdom. Navigation and Wisdom are new paths;
 * Lunar and Water gain new abilities. A snapshot of the change; ability names
 * must match the catalog names so the notes can open their full text.
 */

export const PATCH = {
  slug: 'v2-2',
  version: 'V2.2',
  name: 'Stars, Tides, and Names',
  date: '2026-11-18',
  title: 'Navigation, Lunar, Water, and Wisdom',
  summary: 'Navigation, the second Portfolio of Selûne, is a new path. Lunar keeps the moon and the stars themselves, with new abilities of its own. Water reaches Grandmaster. Wisdom, the Dao of memory, names, and deduction, is a new path.',
  image: '/og/patch-notes-v2-2.png'
};

export interface NewPath {
  id: string;
  /** "New Divine path", "New Immortal path". */
  kicker: string;
  /** What the path is about, for the page. */
  intro: string;
  /** Sealed paths can be seen but not learned. */
  sealed?: boolean;
  techniques: string[];
  cantrips: string[];
  /** New spells only. Spells that moved in are listed in MOVED. */
  spells: string[];
  domain: { label: string; name: string; examples: string };
  /** The path's Domain Expansions, one line each. */
  domainLines: { name: string; text: string }[];
  /** A note under the domain lines, such as a technique usable only in the domain. */
  domainNote?: string;
  /** The path's domain matchups. Every other path clashes with it evenly. */
  matchups: { path: string; result: string; why: string }[];
}

export const NEW_PATHS: NewPath[] = [
  {
    id: 'navigation',
    kicker: 'New Divine path',
    intro: 'The second Portfolio of Selûne teaches you to steer wagons, ships, and airships, to guide your party through rough terrain above and below ground, and to ward your vessel against scrying, teleportation, and the things that come aboard at night. At Great Grandmaster, Road Beyond the Stars carries a vehicle into open space or along a route through the Astral Plane.',
    techniques: [
      'True Bearing', 'Wanderer’s Road', 'Steady Hand', 'Zenith Mark', 'Watch Star',
      'Meteor Trail', 'Polestar', 'Thread the Passage', 'Clouded Stars',
      'Safest Course', 'Asterism', 'Star Road', 'Fixed Star',
      'Tears of Selûne', 'Voyage Among the Stars', 'Silver Lady’s Ward', 'Road Beyond the Stars'
    ],
    cantrips: ['Starry Wisp'],
    spells: [
      'Longstrider', 'Guiding Bolt',
      'Star Scry', 'Sagittarius’s Bow',
      'Compelling Fate', 'Lucky Stars',
      'Ghostly Crew', 'Celestial Pyre',
      'Find the Path', 'Star Step',
      'Cosmic Canvas',
      'Awaken Ship Guardian',
      'Night Sky'
    ],
    domain: {
      label: 'Consecrated Ground',
      name: 'The Charted Way',
      examples: 'Lighthouses, observatories, chart rooms, any ship or caravan holding its course'
    },
    domainLines: [
      { name: 'Wanderer’s Road', text: 'Difficult terrain doesn’t slow you in combat either.' },
      { name: 'Storm Navigator', text: 'The advantage applies in any weather.' },
      { name: 'Zenith Mark', text: 'It works within 1 mile.' },
      { name: 'Watch Star', text: 'You also know where aboard the creature is.' },
      { name: 'Meteor Trail', text: 'If the attack misses, the target still takes half damage.' },
      { name: 'Asterism', text: 'You choose which creatures the lines ignore.' },
      { name: 'Silver Lady’s Ward', text: 'While the vehicle is on your Consecrated Ground, creatures of that type automatically fail the saving throw.' }
    ],
    domainNote: 'Tears of Selûne can be used only on Consecrated Ground.',
    matchups: [
      { path: 'lunar', result: 'Coexist', why: 'The sky Selûne lights is the sky her navigators read.' },
      { path: 'sky', result: 'Coexist', why: 'The stars are read from the open sky.' },
      { path: 'water', result: 'Coexist', why: 'Sailors steer by the stars and ride the water.' },
      { path: 'tempest', result: 'Navigation overcomes', why: 'Selûne’s stars guide ships home through Umberlee’s storms.' },
      { path: 'undertow', result: 'Overcomes Navigation', why: 'No star can be read below the last light.' },
      { path: 'mysteries', result: 'Overcomes Navigation', why: 'Fold the road and every chart is wrong.' },
      { path: 'shadow', result: 'Opposites', why: 'Selûne and Shar, the stars and the dark.' }
    ]
  },
  {
    id: 'wisdom',
    kicker: 'New Immortal path',
    intro: 'The Dao of memory, names, and deduction, taught by Harphonia “Harpy” in Sirius. It works from what you have seen: what has happened, what a thing is, and what comes next.',
    techniques: [
      'Call by Name', 'Gleaned Knowledge', 'Lost Thought', 'Remember Yourself',
      'Foreseen Retreat', 'Name the Habit', 'Sworn Oath', 'Drowned in Memory',
      'Litany of Names', 'Locked Archive', 'Imposed Oath', 'Learned at a Glance', 'Never Twice',
      'Bestow Title', 'Ten Thousand Lives Unlived'
    ],
    cantrips: ['Encode Thoughts', 'Transfer Lore', 'Psychic Shock'],
    spells: [
      'Identify', 'Comprehend Languages', 'Faultfinder', 'Perfect Recollection',
      'Borrowed Knowledge', 'Detect Thoughts', 'Read Object',
      'Tongues', 'Intellect Fortress',
      'Raulothim’s Psychic Lance', 'Know Vulnerabilities',
      'Legend Lore', 'Modify Memory', 'Eidetic Memory',
      'Probe Thoughts',
      'Echoes of the Departed', 'Name the Unseen',
      'Mind Blank',
      'Hindsight', 'Mass Modify Memory'
    ],
    domain: {
      label: 'Sanctum',
      name: 'The Archive',
      examples: 'A library or archive where you study, or a place whose history you have learned by heart'
    },
    domainLines: [
      { name: 'Call by Name', text: 'Its damage dice are d12s.' },
      { name: 'Lost Thought', text: 'The target has disadvantage on the saving throw.' },
      { name: 'Remember Yourself', text: 'You can target one more ally.' },
      { name: 'Name the Habit', text: 'It lasts up to 1 minute instead, and the target repeats the saving throw at the end of each of its turns, ending the effect on a success.' },
      { name: 'Sworn Oath', text: 'A creature that breaks it takes 6d12 force damage instead.' },
      { name: 'Imposed Oath', text: 'The target has disadvantage on the saving throw.' },
      { name: 'Foreseen Retreat', text: 'You can read one more creature.' },
      { name: 'Drowned in Memory', text: 'Its damage dice are d12s.' }
    ],
    matchups: [
      { path: 'shadow', result: 'Wisdom overcomes', why: 'What is remembered can’t be lost to Shar’s forgetting.' },
      { path: 'mysteries', result: 'Opposites', why: 'The Dao that can be named is not the eternal Dao. Both collapse before the roll, even under Dao Domain.' }
    ]
  }
];

/** Abilities that moved path, with the path they left. */
export const MOVED: { name: string; from: string; to: string }[] = [
  { name: 'Storm Navigator', from: 'tempest', to: 'navigation' },
  { name: 'Locate Creature', from: 'lunar', to: 'navigation' },
  { name: 'Befuddlement', from: 'pestilence', to: 'wisdom' }
];

/** Lunar's Consecrated Ground, as it read in V2.1 and as it reads now. */
export const LUNAR_DOMAIN = {
  before: 'Under the Moon: moonlit or starlit nights, the open sea at night, observatories',
  after: 'Under the Night Sky: moonlit or starlit nights, temples of Selûne, shores at a full-moon tide'
};

/** Lunar's older techniques that changed, one line each. */
export const LUNAR_CHANGES: { name: string; text: string }[] = [
  { name: 'Waning Moon Sabers', text: 'Now takes an action. On Consecrated Ground, you can use it as a bonus action instead.' },
  { name: 'Moonfall Condemnation', text: 'Can only be used on Consecrated Ground.' }
];

/** Everything new in Lunar. */
export const LUNAR_TECHNIQUES = ['Moonsight', 'Keen Scent', 'Shower of Stars', 'Moonblood', 'Hunter’s Moon', 'Aspect of the Moon', 'Phases of the Moon', 'Moonburst', 'Howl of the Pack', 'Selûne’s Unveiling', 'Great Wolf of Selûne'];

export const LUNAR_CANTRIPS = ['Starburst', 'Howl'];

export const LUNAR_SPELLS = [
  'Moonbeam Form', 'Fount of Moonlight', 'Field of Stars', 'Labyrinthine Howl', 'Summon Star', 'Moonfall', 'Supernova'
];

/** Lunar abilities cut in this patch. */
export const LUNAR_REMOVED = ['Rain of Revelation', 'Wyrd Sight'];

/** Lunar's Domain Expansions, one line each. */
export const LUNAR_DOMAIN_LINES: { name: string; text: string }[] = [
  { name: 'Moonsight', text: 'Both ranges double.' },
  { name: 'Shower of Stars', text: 'The cone is 60 feet.' },
  { name: 'Keen Scent', text: 'The range is 300 feet.' },
  { name: 'Aspect of the Moon', text: 'You’re one size larger, and your reach is 10 feet longer.' },
  { name: 'Hunter’s Moon', text: 'The range is 5 miles.' },
  { name: 'Phases of the Moon', text: 'You choose its starting phase.' },
  { name: 'Moonburst', text: 'You choose which creatures in the area it affects.' },
  { name: 'Howl of the Pack', text: 'The range is 300 feet.' }
];

/** Existing paths that gain techniques in V2.2, in the order the page shows them. */
export const EXPANDED: {
  id: string; intro: string; techniques: string[]; domainLines: { name: string; text: string }[];
}[] = [
  {
    id: 'water',
    intro: 'Water gets two Master techniques and its first Grandmaster tier, and its older techniques get Domain Expansions.',
    techniques: ['Hydraulic Torrent', 'Riding the Current', 'Arctic Rift', 'Four Strands of the Unbreaking Wave', 'Deluge'],
    domainLines: [
      { name: 'Ice Form', text: 'Your speed isn’t reduced.' },
      { name: 'Restorative Rain', text: 'Each creature that starts its turn in the rain also loses 1 level of exhaustion, once per use.' },
      { name: 'Hydroportation', text: 'It needs no water or mist.' },
      { name: 'Hydraulic Torrent', text: 'It pushes creatures 30 feet instead.' },
      { name: 'Riding the Current', text: 'It pushes the target 20 feet instead.' },
      { name: 'Four Strands of the Unbreaking Wave', text: 'Domain-bound: you can use it only in your Favored Domain.' },
      { name: 'Deluge', text: 'Domain-bound: you can use it only in your Favored Domain.' }
    ]
  }
];
