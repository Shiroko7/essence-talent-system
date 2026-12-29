export const PATCH = {
  slug: 'v2-2-5',
  version: 'V2.2.5',
  name: 'Gyeongju',
  date: '2026-12-21',
  title: 'Oracle, Crafting, Crypt, Tyranny and the Sects of Gyeongju',
  summary: 'Choose one of eight mysteries as an Oracle. Learn Crafting through Great Grandmaster, study Crypt and preview the sealed Tyranny path. Heart gains two Radiant Vein Blade forms, Elandor’s Grandmaster defense and 12 Sanctum bonuses.',
  image: '/og/patch-notes-v2-2-5.png'
};

export const ORACLE = {
  id: 'oracle',
  title: 'Oracle',
  kicker: 'New class · Wisdom · Levels 1–20',
  intro: 'Choose a mystery at level 1. It gives you a curse, extra spells and your first revelation. You cast spontaneously from a repertoire of Cleric spells, so every spell you know is ready when you need it.',
  example: 'As a Tempest Oracle, spend 1 Focus on Rime and Undertow to pull a foe closer or push it away. After dealing damage, use Foretell Harm to wound that foe again at the start of its next turn. The gift costs no Focus, but it raises Cursebound by 1. Each point gives you a −1 penalty to ranged attacks until you refocus.',
  mysteries: ['Ancestors', 'Battle', 'Bones', 'Cosmos', 'Flames', 'Life', 'Lore', 'Tempest']
};

type PathChanges = { path: string; names: string[]; updated?: boolean; heading?: string };
type PatchSection = {
  id: string;
  kicker: string;
  title: string;
  navTitle?: string;
  intro?: string;
  rows: PathChanges[];
};

const ranks = (name: string) => ['I', 'II', 'III', 'IV', 'V'].map(rank => name + ' ' + rank);
const equipment = (kind: string) => ranks(kind + ' Creation and Enhancement');

export const CRAFTING: PatchSection = {
  id: 'crafting', kicker: 'Immortal · Initiate to Great Grandmaster', title: 'Crafting',
  intro: 'Learn to create melee weapons, armor, ranged weapons, spell items, vehicles and Constructs. Each line advances independently through Great Grandmaster. Equipment enhancements reach +6 at level 20. Pull a foe into reach with Winch Bolt, power a puppet’s strike with Overclock or shield a group with Interceptor Array. Awaken Construct gives a creation a mind of its own.',
  rows: [
    { path: 'crafting', heading: 'Hwang Da-bo',
      names: [...equipment('Melee Weapon'), ...equipment('Armor'), ...ranks('Construct Creation'), 'Ablative Plating', 'Field Repair', 'Overclock', 'Interceptor Array'] },
    { path: 'crafting', heading: 'Marcus Marpheus',
      names: [...equipment('Ranged Weapon'), ...equipment('Spell Item'), ...ranks('Vehicle Creation'), 'Winch Bolt', 'Breach Charge', 'Rekindle the Rune'] },
    { path: 'crafting', heading: 'New cantrip and spells',
      names: ['Light', 'Alarm', "Tenser's Floating Disk", 'Arcane Lock', 'Magic Mouth', 'Immovable Object', 'Find Steed', 'Homunculus Servant', 'Tiny Servant', "Galder's Tower", 'Summon Construct', 'Create Spelljamming Helm', 'Guards and Wards', "Drawmij's Instant Summons", 'Simulacrum', 'Awaken Construct'] },
    { path: 'crafting', heading: 'Moved to Crafting', updated: true,
      names: ['Mending', 'Magic Weapon', 'Elemental Weapon', 'Fabricate', 'Ghostly Crew', 'Animate Objects', 'Create Homunculus', 'Mighty Fortress'] },
  ],
};

export const SECTIONS: PatchSection[] = [
  {
    id: 'song-tae-eun', kicker: 'New · Crypt · Master and Grandmaster', title: 'Song Tae-eun',
    intro: 'The Ossuary Queen can still use Crypt techniques, including Marrow Lance, which heals you for half the damage it deals.',
    rows: [{ path: 'crypt', names: ['Marrow Lance', 'Ossuary Queen'] }]
  },
  {
    id: 'damian', kicker: 'New · Ruin · Master and Grandmaster', title: 'Damian',
    intro: 'Slayer Form’s bite and claws can trigger Seven Black Spears when the hit leaves an enemy alive at half HP or less.',
    rows: [{ path: 'ruin', names: ['Seven Black Spears', 'Slayer Form'] }]
  },
  {
    id: 'elandor', kicker: 'New · Heart · Grandmaster · Domain-bound', title: 'Elandor',
    intro: '“Countless experiences have shaped my martial arts, just as they have shaped my heart. They always return to me.”',
    rows: [{ path: 'heart', names: ['Myriad Forms Hold One Heart'] }]
  },
  {
    id: 'radiant-vein-blade', kicker: 'Heart · Initiate to Great Grandmaster', title: 'Kelemvor’s Radiant Vein Blade', navTitle: 'Radiant Vein Blade',
    intro: 'Forms I–III now disrupt concentration, remove magical effects and suppress resistance. Each form replaces one attack. A hit opens the next form this turn or next. A miss or skipped turn resets the sequence. In your Sanctum, Form I still deals half the weapon’s normal damage on a miss.',
    rows: [
      { path: 'heart', updated: true, heading: 'Updated · Forms I–III', names: [
        'Radiant Vein Blade I: First Light', 'Radiant Vein Blade II: Aegis of the Righteous', 'Radiant Vein Blade III: Pierce the Horizon'
      ] },
      { path: 'heart', heading: 'New · Forms IV–V', names: [
        'Radiant Vein Blade IV: Heavenward Salute', 'Radiant Vein Blade V: Judgment from Heaven'
      ] }
    ]
  },
  {
    id: 'heart-sanctum', kicker: 'Updated · Heart · Sanctum', title: 'Domain Expansions',
    intro: 'Use a technique in your Sanctum and its bonus lasts for the full effect, even if you leave.',
    rows: [
      { path: 'heart', updated: true, names: [
        'Frozen Insight', 'Rush Attack', 'Pommel Strike', 'Lacerating Edge',
        'Cyclone Step', 'Gale Force Strike', 'Iron Stance (Brace)', 'Disarming Feint', 'Skirmisher’s Volley (Mobile Shot)',
        'Tendon Sever (Maiming Strike)', 'Heart Exchange'
      ] }
    ]
  },
  {
    id: 'crypt', kicker: 'New path · Divine', title: 'Crypt',
    intro: 'Song Tae-eun’s techniques let you raise the dead and inflict exhaustion. Saved builds keep the eight spells that moved here.',
    rows: [
      { path: 'crypt', names: ['Gravekeeper’s Sense', 'Grave Weariness', 'Bone Spear', 'Ossuary Cage', 'Claim the Fallen', 'Marrow Armor', 'Charnel Tide', 'Body of the Barrow', 'Necropolis'] },
      { path: 'crypt', updated: true, heading: 'Moved to Crypt',
        names: ['Chill Touch', 'Toll the Dead', 'Speak with Dead', 'Blight', 'Circle of Death', 'Finger of Death', 'Abi-Dalzim’s Horrid Wilting', 'Wail of the Banshee'] }
    ]
  },
  {
    id: 'tyranny', kicker: 'New path · Divine · Sealed', title: 'Tyranny',
    intro: 'Bane’s techniques use fear and commands to control enemies. They remain locked until Tyranny opens in the campaign.',
    rows: [
      { path: 'tyranny', names: ['Black Hand', 'Chains of the Black Lord', 'Dread Gaze', 'Make an Example', 'Tribute of Fear', 'Iron Command', 'Iron Legion', 'Throne of Dread'] }
    ]
  },
  {
    id: 'gyeongju', kicker: 'New · Ten paths · Grandmaster', title: 'The sects of Gyeongju',
    intro: 'Each path gains one Grandmaster technique costing 4 Essence.',
    rows: [
      { path: 'fire', names: ['Pyre Bloom'] },
      { path: 'water', names: ['Drowning Grasp'] },
      { path: 'earth', names: ['Fault Line'] },
      { path: 'metal', names: ['Thousand Needle Rain'] },
      { path: 'wood', names: ['Strangling Grove'] },
      { path: 'sky', names: ['Heaven’s Lash'] },
      { path: 'alchemy', names: ['Transmuted Flesh'] },
      { path: 'heart', names: ['Shockwave Palm'] },
      { path: 'mysteries', names: ['Stolen Moment'] },
      { path: 'ruin', names: ['Unmaking Blow'] }
    ]
  },
  {
    id: 'jun', kicker: 'New · Ruin · Grandmaster and Great Grandmaster', title: 'Jun, the Soul Rider',
    rows: [
      { path: 'ruin', names: ['Soul Fold', 'Yoke of Ruin'] }
    ]
  },
  CRAFTING
];
