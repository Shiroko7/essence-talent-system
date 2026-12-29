export const PATCH = {
  slug: 'v2-2-5',
  version: 'V2.2.5',
  name: 'Gyeongju',
  date: '2026-12-21',
  title: 'Crypt, Tyranny and the Sects of Gyeongju',
  summary: 'You can now learn Crypt techniques and preview the sealed Tyranny path. Heart gains two Radiant Vein Blade forms, Elandor’s Grandmaster defense and 12 Sanctum bonuses.',
  image: '/og/patch-notes-v2-2-5.png'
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
    intro: 'For 4 Immortal Essence and a bonus action, hold a d10 for 1 minute in your Sanctum. While held, your AC is at least 10 + your main weapon’s normal attack bonus. Spend the die on a save to add its roll. The die and AC benefit return at the start of your next turn in the Sanctum.',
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
        'Radiant Vein Blade IV: Split the Lightning', 'Radiant Vein Blade V: Judgment from Heaven'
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
  }
];
