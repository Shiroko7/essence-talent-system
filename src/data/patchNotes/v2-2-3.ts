/**
 * Patch notes for V2.2.3: Metal's Loom of the Bronze Conduit, and Lunar's Phases of the Moon reworked.
 * Ability names must match the catalog names so the notes can open their full text. The rework
 * is shown as a diff of the old text below against the live one.
 */

export const PATCH = {
  slug: 'v2-2-3',
  version: 'V2.2.3',
  name: 'Rising Moon',
  date: '2026-12-08',
  title: 'Bronze Threads and a Rising Moon',
  summary: 'Metal gains Loom of the Bronze Conduit, a staged technique that links you and your allies. Phases of the Moon is reworked into a moonrise that builds toward one Full Moon turn.',
  image: '/og/patch-notes-v2-2-3.png'
};

export const LOOM_STAGES = ['Loom of the Bronze Conduit I', 'Loom of the Bronze Conduit II', 'Loom of the Bronze Conduit III'];

/** Phases of the Moon as V2.2 left it, diffed against the live text on the page. */
export const PHASES_BEFORE = `As a bonus action, you touch a willing creature and mark it with the moon for up to 1 minute. It starts at New Moon and moves to the next phase at the end of each of its turns, returning to New Moon after Waning Moon.
- **New Moon:** It's invisible until it attacks or casts a spell.
- **Waxing Moon:** Its attacks deal an extra 2d6 radiant damage on a hit.
- **Full Moon:** Its attacks deal an extra 2d6 radiant damage on a hit, it sheds bright light in a 20-foot radius, and it regains hit points equal to twice your PB at the start of each of its turns.
- **Waning Moon:** It has resistance to all damage.`;

/** The Domain Expansion line it no longer has. */
export const PHASES_OLD_DOMAIN = 'You choose its starting phase.';
