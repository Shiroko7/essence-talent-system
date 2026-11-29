/**
 * Patch notes for V2.2.1: spells from the official D&D World of Warcraft sourcebook.
 * Ability names must match the catalog names so the notes can open their full text.
 */

export const PATCH = {
  slug: 'v2-2-1',
  version: 'V2.2.1',
  name: 'Spells of Azeroth',
  date: '2026-11-29',
  title: 'World of Warcraft Spells',
  summary: 'Thirty-eight spells from the official D&D World of Warcraft sourcebook join twelve cultivation paths across Primordial, Divine, and Immortal families.',
  image: '/og/patch-notes-v2-2-1.png'
};

export interface PathSpellDrop {
  pathId: string;
  note: string;
  spells: string[];
}

export interface FamilySpellGroup {
  id: 'primordial' | 'divine' | 'immortal';
  kicker: string;
  title: string;
  intro: string;
  paths: PathSpellDrop[];
}

export const SPELL_GROUPS: FamilySpellGroup[] = [
  {
    id: 'primordial',
    kicker: 'Primordial paths',
    title: 'Primordial',
    intro: 'Fourteen new spells across five elemental paths: frost control for Water, combustion and area fire for Fire, volcanic upheaval for Earth, a sprouting healing blossom for Wood, and chain-binding force for Metal.',
    paths: [
      {
        pathId: 'fire',
        note: 'Fiery leaps, delayed heat sigils, explosive ally scales, sustained hellfire, burning embers, a personal flame form, and a molten cinder blink.',
        spells: ['Infernal Strike', 'Sigil of Flame', 'Blistering Scales', 'Rain of Fire', 'Emberstorm', 'Combustion', 'Lay Waste']
      },
      {
        pathId: 'water',
        note: 'All four join the Ice facet: single-target speed halving, an invisible frost snare, a close-range freeze, and Water’s first 3rd-level ice blast.',
        spells: ['Chains of Ice', 'Freezing Trap', 'Frost Nova', 'Remorseless Winter']
      },
      {
        pathId: 'earth',
        note: 'An offensive 4th-level volcanic eruption that hurls targets skyward to fall onto smoldering stone.',
        spells: ['Upheaval']
      },
      {
        pathId: 'wood',
        note: 'A sprouting spectral bulb that pulses healing to nearby allies, bridging Goodberry and Regenerate.',
        spells: ['Emerald Blossom']
      },
      {
        pathId: 'metal',
        note: 'A force-binding sigil that drags nearby foes inward and restrains them, sitting beside Metal’s force cages and wards.',
        spells: ['Sigil of Chains']
      }
    ]
  },
  {
    id: 'divine',
    kicker: 'Divine portfolios',
    title: 'Divine',
    intro: 'Twenty new spells across five portfolios: lunar fire for Selûne, reactive wards and angelic empowerment for Ilmater, essence drain and torment for Ruin, corruption and escalating curses for Talona, and Void manifestations for Shar.',
    paths: [
      {
        pathId: 'providence',
        note: 'Consecrated ground, a bloodied-triggered prayer, a bouncing healing ward, a personal invulnerability shield, a burst of holy light, and an angelic 9th-level form.',
        spells: ['Consecration', 'Guided Prayer', 'Prayer of Mending', 'Divine Shield', 'Holy Nova', 'Apotheosis']
      },
      {
        pathId: 'ruin',
        note: 'Essence drain, a bonus-action yank into melee, a lingering word of pain, vampiric self-sustain, a life-draining strike, and a whirl of bone and gore.',
        spells: ['Consume Soul', 'Death Grip', 'Shadow Word: Pain', 'Vampiric Blood', 'Leeching Strike', 'Bonestorm']
      },
      {
        pathId: 'shadow',
        note: 'A Void shroud triggered on doubles, a 4th-level Void blast, paralyzing visions of the Void, and a sustained Void form invisible in darkness.',
        spells: ['Entropic Embrace', 'Collapsing Star', 'Psychic Horror', 'Void Eruption']
      },
      {
        pathId: 'pestilence',
        note: 'An escalating agony curse, an area corruption mark, and a venomous weapon sting that works at range as well as melee.',
        spells: ['Curse of Agony', 'Death and Decay', 'Serpent Sting']
      },
      {
        pathId: 'lunar',
        note: 'A bonus-action beam of lunar light that reveals invisible foes and burns a second time on their next turn.',
        spells: ['Moonfire']
      }
    ]
  },
  {
    id: 'immortal',
    kicker: 'Immortal paths',
    title: 'Immortal',
    intro: 'Four new spells across Mysteries and Alchemy: space-cutting bolts, staggered time wounds, remote ally extraction, and an invisible explosive mine.',
    paths: [
      {
        pathId: 'mysteries',
        note: 'A reality-cutting cosmic bolt with exploding dice, a reaction that staggers incoming damage across turns, and a bonus-action teleport that pulls an ally to safety.',
        spells: ['Soul Reap', 'Time Dilation', 'Rescue']
      },
      {
        pathId: 'alchemy',
        note: 'Joins the Explosives facet, filling the gap between Wine Bomb and Unstable Reaction with an invisible concussive mine.',
        spells: ['Explosive Trap']
      }
    ]
  }
];
