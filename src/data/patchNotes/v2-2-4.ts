export const PATCH = {
  slug: 'v2-2-4',
  version: 'V2.2.4',
  name: 'Paju',
  date: '2026-12-19',
  title: 'The Techniques of Paju',
  summary: '31 new techniques and 11 updated abilities across seven paths, plus rules for Burning and Frostbite.',
  image: '/og/patch-notes-v2-2-4.png'
};

type PathChanges = { path: string; names: string[]; note?: string; updated?: boolean; heading?: string };
type PatchSection = {
  id: string;
  kicker: string;
  title: string;
  intro: string;
  rows: PathChanges[];
};

export const SECTIONS: PatchSection[] = [
  {
    id: 'mountains', kicker: 'Earth · Four Grandmaster techniques', title: 'Go Geon',
    intro: 'Go Geon’s Dao of the Mountain',
    rows: [
      { path: 'earth', names: ['Middle Mountain', 'Severing Mountain', 'Avatar of the Mountain', 'Endless Mountains Beyond Mountains'] },
      { path: 'earth', names: ["Miner's Touch", 'Rock Whisperer', 'Earth Sense', 'Pebble Barrage', 'Terramancer', 'Stone Camouflage', 'Earthen Grasp', 'Earthen Ward'],
        updated: true, heading: 'Earth domain bonuses' }
    ]
  },
  {
    id: 'elements', kicker: 'Fire, Water, Earth and Sky · Eighteen new techniques', title: 'Halgrim Ironhand',
    intro: 'Halgrim’s Elemental Supremacy',
    rows: [
      { path: 'fire', names: ['Flame Shock', 'Flametongue', 'Searing Totem', 'Magma Totem', 'Lava Burst', 'Supremacy of Fire'] },
      { path: 'water', names: ['Frost Shock', 'Frostbrand', 'Cleansing Totem', 'Healing Stream Totem', 'Spirit Link Totem', 'Supremacy of Cold'] },
      { path: 'earth', names: ['Earth Shield', 'Earthgrab Totem', 'Stoneskin Totem'] },
      { path: 'sky', names: ['Lightning Shield', 'Grounding Totem', 'Windfury Totem'] }
    ]
  },
  {
    id: 'meditation', kicker: 'Heart · Four stages of meditation', title: 'Ji Hyun',
    intro: 'Ji Hyun’s Dao of Meditation',
    rows: [
      { path: 'heart', names: ['First Breath', 'Empty Palm', 'One Breath', 'Dual Cultivation'] }
    ]
  },
  {
    id: 'ice', kicker: 'Water · Four Ice techniques', title: 'Lee Yeon-hwa',
    intro: 'Lee Yeon-hwa’s Frostbite Techniques',
    rows: [
      { path: 'water', names: ['Glass Nerves', 'Shattered Winter', 'Red Snow', 'Winter Marrow'] }
    ]
  },
  {
    id: 'wings', kicker: 'Providence · Wings of Retribution', title: 'Kim So-ra',
    intro: 'Kim So-ra’s Signature Master Technique',
    rows: [{ path: 'providence', names: ['Wings of Retribution'] }]
  },
  {
    id: 'table', kicker: 'At the table', title: 'A hand you can move',
    intro: 'Select Mage Hand on the scene to move it, work a door or carry an object. Casting it again replaces the old hand.',
    rows: [{ path: 'mysteries', names: ['Mage Hand'], updated: true }]
  },
  {
    id: 'conditions', kicker: 'Combat rules', title: 'Burning and Frostbite',
    intro: 'Burning is persistent. At the start of each of your turns, you take 1d6 fire damage per stack and keep the stacks. Frostbite waits for the next attack or ability that damages you. That hit deals an extra 1d6 cold per stack and consumes them all. Burning can’t trigger Frostbite.',
    rows: [
      { path: 'fire', updated: true, names: ['Blazing Trail', 'Emberstorm'],
        note: 'Blazing Trail now applies 2 Burning on a failed save. Emberstorm applies 1 even on a success. A successful end-of-turn DEX save now clears one Burning stack. Previously, a CON save cleared them all.' }
    ]
  }
];
