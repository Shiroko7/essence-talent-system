export const PATCH = {
  slug: 'v2-2-5',
  version: 'V2.2.5',
  name: 'Gyeongju',
  date: '2026-12-21',
  title: 'Heart Domain Expansions, two new paths and Grandmaster techniques',
  summary: 'Twelve Heart techniques gain Sanctum bonuses. Myriad Forms Hold One Heart raises AC while you hold a d10 you can spend on a saving throw. Radiant Vein Blade now has five linked attacks. Crypt is available, eight spells move to it, and Tyranny is visible but locked.',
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
    id: 'song-tae-eun', kicker: 'Crypt · Song Tae-eun', title: 'Self-healing and transformation',
    intro: 'Both techniques count toward the learning limit and maximum Divine Essence.',
    rows: [
      { path: 'crypt', heading: 'Master · 3 Divine Essence', names: ['Marrow Lance'],
        note: 'As an action, make a ranged Essence attack within 60 feet. On a hit, deal 6d10 piercing damage and regain half the damage dealt as HP, rounded down.' },
      { path: 'crypt', heading: 'Grandmaster · 4 Divine Essence', names: ['Ossuary Queen'],
        note: 'Once per long rest, use an action to transform for up to 1 minute. The form has AC 14 + proficiency bonus, 8 HP per level, two attacks and one use of Grave Bell. You can use only the form’s actions and Crypt abilities.' }
    ]
  },
  {
    id: 'damian', kicker: 'Ruin · Damian', title: 'Damage at half HP and transformation',
    intro: 'Both techniques count toward the learning limit and maximum Divine Essence.',
    rows: [
      { path: 'ruin', heading: 'Master · 3 Divine Essence', names: ['Seven Black Spears'],
        note: 'Once on your turn, after a weapon hit leaves a target alive at half HP or less, force a Dexterity save. The target takes 7d6 force damage on a failure and none on a success. A critical hit does not double these dice.' },
      { path: 'ruin', heading: 'Grandmaster · 4 Divine Essence', names: ['Slayer Form'],
        note: 'Once per long rest, use an action to transform for up to 1 minute. The form has AC 13 + proficiency bonus, 7 HP per level and three attacks. You can use only the form’s actions and Ruin abilities. Its bite and claws can trigger Seven Black Spears.' }
    ]
  },
  {
    id: 'elandor', kicker: 'Heart · Initiate to Great Grandmaster', title: 'Radiant Vein Blade sequence',
    intro: 'Each form replaces one attack and costs its tier’s Immortal Essence. A hit unlocks the next form this turn or next, even if the target succeeds on its save. A miss or a skipped turn resets the sequence. Repeating a form does not stack its effect. All five forms cost 15 Immortal Essence in total. The extra damage can be radiant or the weapon’s damage type.',
    rows: [
      { path: 'heart', updated: true, heading: 'I · Concentration saves', names: ['Radiant Vein Blade I: First Light'],
        note: 'Add 1d4 damage. The target has disadvantage on concentration saves until your next turn, including the save from this hit. In your Sanctum, a miss deals half the weapon’s normal damage and still resets the sequence.' },
      { path: 'heart', updated: true, heading: 'II · Temporary HP and dispelling', names: ['Radiant Vein Blade II: Aegis of the Righteous'],
        note: 'Add 2d6 damage. Each point of damage removes up to 2 temporary HP. Apply any remaining damage normally. On a failed Charisma save, end one magical effect of your choice.' },
      { path: 'heart', updated: true, heading: 'III · Damage resistance and push', names: ['Radiant Vein Blade III: Pierce the Horizon'],
        note: 'Suppress one damage resistance for 1 minute before dealing damage. Add 3d8 damage. On a failed Strength save, push the target 15 feet.' },
      { path: 'heart', heading: 'IV · AC cap and suspension', names: ['Radiant Vein Blade IV: Split the Lightning'],
        note: 'Rush up to 30 feet without provoking opportunity attacks. On a hit, add 4d10 damage and cap the target’s AC at 10 + its Dexterity modifier until the end of your next turn. On a failed Strength save, the target also hangs 20 feet up with speed 0 until then.' },
      { path: 'heart', heading: 'V · Prone in a 15-foot radius', names: ['Radiant Vein Blade V: Judgment from Heaven'],
        note: 'Requires level 17. You can reach up to 30 feet overhead. On a hit, add 5d12 damage and knock the target prone. Other creatures within 15 feet of impact, except you, must succeed on a Strength save or fall prone.' }
    ]
  },
  {
    id: 'heart-sanctum', kicker: 'Heart · Domain Expansions', title: 'Sanctum bonuses',
    intro: 'With Heart attuned, 12 techniques gain bonuses in your Sanctum, including First Light above. A training hall or dueling ground where you train counts, as does any ground where you face a worthy opponent. At Grandmaster, Dao Domain lets you enter your Sanctum anywhere for 1 hour once per day.',
    rows: [
      { path: 'heart', heading: 'Grandmaster · AC and saving throws', names: ['Myriad Forms Hold One Heart'],
        note: 'In your Sanctum, spend a bonus action and 4 Immortal Essence to gain one d10 for 1 minute without concentration. While you hold it, use 10 + your main weapon’s attack bonus as your AC if higher. Ignore temporary attack bonuses. Spend the die to add 1d10 to a saving throw and lose the AC benefit. Regain the die at the start of your turn in your Sanctum.' },
      { path: 'heart', updated: true, heading: 'Movement costs and distances', names: ['Rush Attack', 'Cyclone Step', 'Iron Stance (Brace)'],
        note: 'Rush Attack increases from 30 to 60 feet. Cyclone Step affects creatures within 15 feet of your path, up from 10. Iron Stance no longer costs 15 feet of movement.' },
      { path: 'heart', updated: true, heading: 'Advantage on attack rolls', names: ['Pommel Strike', 'Disarming Feint', 'Skirmisher’s Volley (Mobile Shot)'],
        note: 'Each of these techniques gives you advantage on its attack roll. For Disarming Feint, only your side of the contest gains advantage.' },
      { path: 'heart', updated: true, heading: 'Bleeding damage', names: ['Lacerating Edge'],
        note: 'At the start of each of its turns, a bleeding creature takes 1d6 necrotic damage instead of 1d4.' },
      { path: 'heart', updated: true, heading: 'Push distance and reaction range', names: ['Gale Force Strike', 'Sky-Piercing Execution'],
        note: 'Gale Force Strike pushes 20 feet instead of 10 on a failed save. Sky-Piercing Execution reaches airborne or suspended targets within 120 feet instead of 60. The maximum fall stays at 60 feet.' },
      { path: 'heart', updated: true, heading: 'Intelligence checks and bond range', names: ['Frozen Insight', 'Heart Exchange'],
        note: 'Frozen Insight grants advantage on all Intelligence checks. Heart Exchange can form a bond with a willing creature within 300 feet instead of 60.' }
    ]
  },
  {
    id: 'crypt', kicker: 'Divine · New path', title: 'Crypt',
    intro: 'Crypt adds nine techniques alongside Marrow Lance and Ossuary Queen. On its Consecrated Ground, Places of the Dead, Necropolis halves healing and imposes disadvantage on death saves for living creatures you choose for 1 minute.',
    rows: [
      { path: 'crypt', names: ['Gravekeeper’s Sense', 'Grave Weariness', 'Bone Spear', 'Ossuary Cage', 'Claim the Fallen', 'Marrow Armor', 'Charnel Tide', 'Body of the Barrow', 'Necropolis'] },
      { path: 'crypt', updated: true, heading: 'Moved to Crypt',
        note: 'These spells now belong to Crypt. Saved builds keep them and are checked again on load.',
        names: ['Chill Touch', 'Toll the Dead', 'Speak with Dead', 'Blight', 'Circle of Death', 'Finger of Death', 'Abi-Dalzim’s Horrid Wilting', 'Wail of the Banshee'] }
    ]
  },
  {
    id: 'tyranny', kicker: 'Divine · Locked path', title: 'Tyranny',
    intro: 'You can inspect all eight techniques, but you cannot learn them yet. The path grants bonuses against frightened targets. Its Consecrated Ground is Places of Dominion.',
    rows: [
      { path: 'tyranny', names: ['Black Hand', 'Chains of the Black Lord', 'Dread Gaze', 'Make an Example', 'Tribute of Fear', 'Iron Command', 'Iron Legion', 'Throne of Dread'] }
    ]
  },
  {
    id: 'gyeongju', kicker: 'Grandmaster · 4 Essence each', title: 'New techniques by path',
    intro: 'Ten paths each gain a technique at level 13. Shockwave Palm and Unmaking Blow replace one attack. The other eight take an action.',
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
    id: 'jun', kicker: 'Ruin · Jun', title: 'Attack redirection and area damage',
    intro: 'Soul Fold uses your reaction. Yoke of Ruin takes an action and affects every other creature within 40 feet.',
    rows: [
      { path: 'ruin', heading: 'Grandmaster · 4 Divine Essence', names: ['Soul Fold'],
        note: 'When an attack would hit you, swap places with a creature within 60 feet that is willing or charmed by you. The attack hits that creature instead.' },
      { path: 'ruin', heading: 'Great Grandmaster · 5 Divine Essence', names: ['Yoke of Ruin'],
        note: 'On a failed Wisdom save, a creature takes 12d10 necrotic damage and falls prone. Until the end of its next turn, its speed is 0 and it cannot take reactions or regain HP. A successful save halves the damage and prevents the other effects.' }
    ]
  }
];
