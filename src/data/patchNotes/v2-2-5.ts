export const PATCH = {
  slug: 'v2-2-5',
  version: 'V2.2.5',
  name: 'Gyeongju',
  date: '2026-12-21',
  title: 'The Heart Sanctum, Crypt, Tyranny and the Sects of Gyeongju',
  summary: 'Twelve Heart techniques gain a benefit in your Sanctum. Elandor teaches One Heart, One Stroke, a Grandmaster technique you can use only in your Sanctum. Radiant Vein Blade now links five forms. Gyeongju also introduces four signature techniques from Song Tae-eun and Damian, Crypt, the sealed Tyranny path and twelve techniques from Jun and the sects.',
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
    id: 'song-tae-eun', kicker: 'Crypt · Master and Grandmaster', title: 'Song Tae-eun',
    intro: 'Song draws a hollow lance from her forearm. The thread inside it carries the life of her victim back to her. As the Ossuary Queen, she strikes her breastbone and the living hear a funeral bell.',
    rows: [
      { path: 'crypt', names: ['Marrow Lance', 'Ossuary Queen'],
        note: 'Both techniques count toward Song’s learning limit and her maximum Divine Essence. At Master, Marrow Lance costs 3 Divine Essence. Make one ranged attack and heal for half the damage dealt. The Grandmaster form costs 4 Divine Essence and lasts up to 1 minute, once per long rest.' }
    ]
  },
  {
    id: 'damian', kicker: 'Ruin · Master and Grandmaster', title: 'Damian',
    intro: 'Damian opens a wound with his blade and calls seven black spears through it. As the Slayer he can make the same opening with his teeth.',
    rows: [
      { path: 'ruin', names: ['Seven Black Spears', 'Slayer Form'],
        note: 'Both techniques count toward Damian’s learning limit and his maximum Divine Essence. Seven Black Spears is now Master and costs 3 Divine Essence. When a weapon hit leaves the target alive at half HP or less, one Dexterity save avoids all 7d6 force damage. The Grandmaster form costs 4 Divine Essence and lasts up to 1 minute, once per long rest.' }
    ]
  },
  {
    id: 'elandor', kicker: 'Heart · Initiate to Great Grandmaster', title: 'Radiant Vein Blade',
    intro: 'Each form costs one attack and its own Essence. A hit opens the next form this turn or next, even on a successful save. A miss or skipped turn resets the sequence. Repeating a form never stacks its effect. Five hits in one turn cost 15 Immortal Essence.',
    rows: [
      { path: 'heart', updated: true, heading: 'I · Courage', names: ['Radiant Vein Blade I: First Light'],
        note: '+1d4. The target has disadvantage on concentration saves from this hit until your next turn starts. In your Sanctum, a miss deals half the weapon’s normal damage and still resets the sequence.' },
      { path: 'heart', updated: true, heading: 'II · Righteousness', names: ['Radiant Vein Blade II: Aegis of the Righteous'],
        note: '+2d6. Double damage to temporary HP only. A failed Charisma save ends one chosen magical effect.' },
      { path: 'heart', updated: true, heading: 'III · Hope', names: ['Radiant Vein Blade III: Pierce the Horizon'],
        note: '+3d8. Break one damage resistance for 1 minute, starting with this hit. A failed Strength save pushes the target 15 feet.' },
      { path: 'heart', heading: 'IV · Gratitude', names: ['Radiant Vein Blade IV: Split the Lightning'],
        note: '+4d10. Rush up to 30 feet. On a hit, cap AC at 10 + DEX modifier through your next turn. A failed Strength save also lifts the target 20 feet.' },
      { path: 'heart', heading: 'V · Judgment', names: ['Radiant Vein Blade V: Judgment from Heaven'],
        note: '+5d12. Slam the target prone. Others within 15 feet, except you, save Strength or fall prone. Requires level 17.' }
    ]
  },
  {
    id: 'heart-sanctum', kicker: 'Heart · Domain Expansions', title: 'The Training Hall',
    intro: 'Attune to Heart to gain these benefits in your Sanctum. Your training hall, a dueling ground where you train and any ground where you face a worthy opponent all count. At Grandmaster, Dao Domain lets you enter your Sanctum anywhere for an hour once a day.',
    rows: [
      { path: 'heart', heading: 'Elandor’s Grandmaster technique', names: ['One Heart, One Stroke'],
        note: 'As a bonus action, spend 4 Immortal Essence to read every opening across your Sanctum for 1 minute. Each weapon or unarmed hit deals extra damage equal to the amount by which your attack roll exceeds the target’s AC. A 27 against AC 18 deals 9 extra damage.' },
      { path: 'heart', updated: true, heading: 'Footwork', names: ['Rush Attack', 'Cyclone Step', 'Iron Stance (Brace)'],
        note: 'Rush up to 60 feet. Cyclone Step reaches 15 feet to either side of your path. Planting Iron Stance costs no movement.' },
      { path: 'heart', updated: true, heading: 'An opening in the guard', names: ['Pommel Strike', 'Disarming Feint', 'Skirmisher’s Volley (Mobile Shot)'],
        note: 'Roll the attack with advantage. For Disarming Feint, this applies to your side of the contest.' },
      { path: 'heart', updated: true, heading: 'Bleeding', names: ['Lacerating Edge'],
        note: 'At the start of each of its turns, a bleeding creature takes 1d6 necrotic damage instead of 1d4.' },
      { path: 'heart', updated: true, heading: 'Reach and control', names: ['Gale Force Strike', 'Sky-Piercing Execution'],
        note: 'Gale Force Strike pushes a foe 20 feet. Sky-Piercing Execution reaches an airborne foe 120 feet away. The fall still stops at 60 feet.' },
      { path: 'heart', updated: true, heading: 'Body and mind', names: ['Frozen Insight', 'Heart Exchange'],
        note: 'Frozen Insight grants advantage on all Intelligence checks. You can form a Heart Exchange bond from 300 feet away.' }
    ]
  },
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
