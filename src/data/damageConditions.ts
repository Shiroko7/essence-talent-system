export const CLEAR_STACKS = 'Spend an action to clear all stacks of one condition on yourself or someone within your physical reach.';
export const STACK_RULE = 'An effect only applies Burning or Frostbite if it says so. Use the number of stacks it specifies. Both conditions can coexist without a cap.';

export const DAMAGE_DETAILS = [
  ['Direct damage', 'Damage absorbed by temporary HP and half damage on a save trigger Frostbite. Misses, zero damage, healing and recurring damage such as Burning leave stacks intact.'],
  ['Damage order', 'Spend existing Frostbite before adding new stacks. Apply cold defenses separately. Frostbite dice cannot crit.'],
  ['Shattered Winter', 'Detonate selected stacks simultaneously. Overlapping bursts add together. Bystanders who take damage spend their own Frostbite once without another burst.'],
  ['Lava Burst', 'A hit consumes all Burning on the target and becomes a critical hit.'],
  ['Cleansing', 'Cleansing Totem can remove either condition. Ordinary healing removes neither.'],
] as const;

export const DAMAGE_CONDITIONS = [
  ['Stacks', STACK_RULE],
  ['Burning', 'At the start of your turn, take 1d6 fire damage per stack. Keep all stacks.'],
  ['Frostbite', 'The next attack or ability that deals direct damage consumes all stacks for 1d6 extra cold damage each.'],
  ['End of turn', 'Make one free save per condition against its latest source’s Essence save DC. A success removes one stack. Roll DEX for Burning and CON for Frostbite.'],
  ['Removal', CLEAR_STACKS + ' Smother the flames to remove Burning or warm the affected area to remove Frostbite.'],
  ...DAMAGE_DETAILS,
] as const;
