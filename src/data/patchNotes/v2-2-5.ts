export const PATCH = {
  slug: 'v2-2-5',
  version: 'V2.2.5',
  name: 'Gyeongju',
  date: '2026-12-21',
  title: 'Crypt, Tyranny and the Sects of Gyeongju',
  summary: 'Heart Domain Expansions and techniques from Song Tae-eun, Damian, Elandor, Kelemvor, Jun and the sects of Gyeongju.',
  image: '/og/patch-notes-v2-2-5.png'
};

type PathChanges = { path: string; names: string[]; updated?: boolean; heading?: string };
type PatchSection = {
  id: string;
  kicker: string;
  title: string;
  rows: PathChanges[];
};

export const SECTIONS: PatchSection[] = [
  {
    id: 'song-tae-eun', kicker: 'Crypt · Master and Grandmaster', title: 'Song Tae-eun',
    rows: [{ path: 'crypt', names: ['Marrow Lance', 'Ossuary Queen'] }]
  },
  {
    id: 'damian', kicker: 'Ruin · Master and Grandmaster', title: 'Damian',
    rows: [{ path: 'ruin', names: ['Seven Black Spears', 'Slayer Form'] }]
  },
  {
    id: 'elandor', kicker: 'Heart · Grandmaster · Domain-bound', title: 'Elandor',
    rows: [{ path: 'heart', names: ['Myriad Forms Hold One Heart'] }]
  },
  {
    id: 'radiant-vein-blade', kicker: 'Heart · Initiate to Great Grandmaster', title: 'Radiant Vein Blade',
    rows: [
      { path: 'heart', updated: true, heading: 'Kelemvor', names: [
        'Radiant Vein Blade I: First Light', 'Radiant Vein Blade II: Aegis of the Righteous', 'Radiant Vein Blade III: Pierce the Horizon'
      ] },
      { path: 'heart', heading: 'Elandor', names: ['Radiant Vein Blade IV: Split the Lightning'] },
      { path: 'heart', heading: 'Kelemvor', names: ['Radiant Vein Blade V: Judgment from Heaven'] }
    ]
  },
  {
    id: 'heart-sanctum', kicker: 'Heart · Sanctum', title: 'Domain Expansions',
    rows: [
      { path: 'heart', updated: true, heading: 'Bingsan Mun Sect', names: [
        'Rush Attack', 'Pommel Strike', 'Lacerating Edge', 'Iron Stance (Brace)', 'Disarming Feint', 'Skirmisher’s Volley (Mobile Shot)'
      ] },
      { path: 'heart', updated: true, heading: 'Lluvia Tribe', names: ['Frozen Insight', 'Cyclone Step', 'Gale Force Strike'] },
      { path: 'heart', updated: true, heading: 'Yoo Tae-yang', names: ['Sky-Piercing Execution'] },
      { path: 'heart', updated: true, heading: 'Ha Yeon-ae', names: ['Heart Exchange'] }
    ]
  },
  {
    id: 'crypt', kicker: 'Divine · New path', title: 'Crypt',
    rows: [
      { path: 'crypt', heading: 'Song Tae-eun', names: ['Gravekeeper’s Sense', 'Grave Weariness', 'Bone Spear', 'Ossuary Cage', 'Claim the Fallen', 'Marrow Armor', 'Charnel Tide', 'Body of the Barrow', 'Necropolis'] },
      { path: 'crypt', updated: true, heading: 'Moved to Crypt',
        names: ['Chill Touch', 'Toll the Dead', 'Speak with Dead', 'Blight', 'Circle of Death', 'Finger of Death', 'Abi-Dalzim’s Horrid Wilting', 'Wail of the Banshee'] }
    ]
  },
  {
    id: 'tyranny', kicker: 'Divine · Sealed path', title: 'Tyranny',
    rows: [
      { path: 'tyranny', heading: 'Bane', names: ['Black Hand', 'Chains of the Black Lord', 'Dread Gaze', 'Make an Example', 'Tribute of Fear', 'Iron Command', 'Iron Legion', 'Throne of Dread'] }
    ]
  },
  {
    id: 'gyeongju', kicker: 'Ten paths · Grandmaster techniques', title: 'The sects of Gyeongju',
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
    id: 'jun', kicker: 'Ruin · Two techniques', title: 'Jun, the Soul Rider',
    rows: [
      { path: 'ruin', names: ['Soul Fold', 'Yoke of Ruin'] }
    ]
  }
];
