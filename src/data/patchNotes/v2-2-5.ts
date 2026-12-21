export const PATCH = {
  slug: 'v2-2-5',
  version: 'V2.2.5',
  name: 'Gyeongju',
  date: '2026-12-21',
  title: 'Crypt, Tyranny and the Sects of Gyeongju',
  summary: 'Two new Divine paths, Crypt and the sealed Tyranny, and twelve Grandmaster and Great Grandmaster techniques from Gyeongju.',
  image: '/og/patch-notes-v2-2-5.png'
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
    id: 'crypt', kicker: 'Divine · A new path', title: 'Crypt',
    intro: 'Myrkul’s death as an ending: corpses, bones, the dead who serve, decay and the weariness of the grave. Song Tae-eun teaches its techniques in Sirius. Its domain is Places of the Dead.',
    rows: [
      { path: 'crypt', names: ['Gravekeeper’s Sense', 'Grave Weariness', 'Bone Spear', 'Ossuary Cage', 'Claim the Fallen', 'Marrow Armor', 'Charnel Tide', 'Body of the Barrow', 'Necropolis'] },
      { path: 'crypt', updated: true, heading: 'Moved to Crypt',
        note: 'These spells now belong to Crypt. Saved builds keep them and are checked again on load.',
        names: ['Chill Touch', 'Toll the Dead', 'Speak with Dead', 'Blight', 'Circle of Death', 'Finger of Death', 'Abi-Dalzim’s Horrid Wilting', 'Wail of the Banshee'] }
    ]
  },
  {
    id: 'tyranny', kicker: 'Divine · A sealed path', title: 'Tyranny',
    intro: 'Bane’s rule by fear and one iron will: commands, chains, dread and the obedience of many. Tyranny is sealed. You can read it on the tree, but no one can learn it until it opens in the campaign. Its domain is Places of Dominion.',
    rows: [
      { path: 'tyranny', names: ['Black Hand', 'Chains of the Black Lord', 'Dread Gaze', 'Make an Example', 'Tribute of Fear', 'Iron Command', 'Iron Legion', 'Throne of Dread'] }
    ]
  },
  {
    id: 'gyeongju', kicker: 'Ten paths · Grandmaster techniques', title: 'The sects of Gyeongju',
    intro: 'The grandmasters of the Gyeongju sects each mastered one path. Every technique costs 4 Essence.',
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
    intro: 'Jun’s Ruin techniques: Soul Fold at Grandmaster and Yoke of Ruin at Great Grandmaster.',
    rows: [
      { path: 'ruin', names: ['Soul Fold', 'Yoke of Ruin'] }
    ]
  }
];
