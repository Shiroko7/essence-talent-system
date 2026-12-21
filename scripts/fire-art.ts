/** Original 32-unit silhouettes for the tabletop. Layers follow the shared icon palette
 * contract: body, light strokes, coloured strokes, highlights. */
const glyph = (...paths: string[]) => paths;
const disc = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 -${2 * r} 0Z`;
const spark = (x: number, y: number, r = 5) =>
  `M${x} ${y - r}l${r / 4} ${3 * r / 4} ${3 * r / 4} ${r / 4} -${3 * r / 4} ${r / 4} -${r / 4} ${3 * r / 4} -${r / 4} -${3 * r / 4} -${3 * r / 4} -${r / 4} ${3 * r / 4} -${r / 4}Z`;
const ember = (x: number, y: number) =>
  `M${x} ${y}c-6 0 -7 -6 -4 -10l2 3q0 -4 4 -8c-1 7 5 7 3 12q-1 3 -5 3Z`;

export const fireArt: Record<string, string[]> = {
  // Pyre Bloom: a flower of flame over burning ground.
  'fire-flower': glyph('M16 3Q20 9 17 13Q22 8 27 10Q24 16 19 16Q25 18 25 25Q19 24 17 19Q18 26 16 30Q14 26 15 19Q13 24 7 25Q7 18 13 16Q8 16 5 10Q10 8 15 13Q12 9 16 3Z',
    'M16 8V13M22 12L18 15M22 22L18 18M10 22L14 18M10 12L14 15', 'M4 30Q16 26 28 30', disc(16, 16, 2.2)),
  'flame-shock': glyph('M12 2L23 3L18 12L29 11L8 31L13 18H4Z', 'M15 6L10 15H18L14 22', 'M3 7L7 9M25 20L30 23'),
  flametongue: glyph('M4 25L21 5L30 2L28 11L8 29Z', 'M8 25L25 7M3 17L15 29', 'M2 15Q2 6 12 2L9 10L14 6'),
  'lava-burst': glyph('M3 25L9 16L14 18L20 10L24 19L30 26L17 30Z', 'M7 25L14 22L19 25L24 23', 'M15 13L12 3M21 7L25 2M9 12L3 7'),
  'searing-totem': glyph(
    'M7 12H25L22 19V27L26 30H6L10 27V19Z' + ember(16, 13),
    'M9 15L16 19L23 15M16 20V26', 'M5 5L8 9M26 4L23 9'),
  'magma-totem': glyph(
    'M10 5H22L26 11L22 16V24L30 28L23 31L15 29L8 31L2 27L10 23V16L6 11Z',
    'M11 9H21M10 12L14 14M22 12L18 14M15 16L13 21L17 20L16 26', 'M2 20L6 16M30 20L26 16'),
  'supremacy-of-fire': glyph(
    'M4 29L1 9L10 16L16 2L22 16L31 9L28 29Z',
    'M6 25H26M16 12L13 19L16 22L19 19Z', 'M6 4L8 9M26 4L24 9'),
  // Ward, kinship, strike, lash, disengage, resilience, trail, ground, fury.
  'fire-ring': glyph(
    'M16 1L29 6V14Q29 25 16 31Q3 25 3 14V6Z' + ember(16, 24),
    'M7 9V13Q7 20 11 23M25 9V13Q25 20 21 23'),
  'spark-spirit': glyph(
    'M4 29L6 22Q0 16 4 10Q8 4 13 4L11 10Q19 8 20 1Q32 7 29 18Q27 27 14 25Z'
      + disc(11, 16, 2) + disc(22, 15, 2),
    'M14 19Q17 22 20 19'),
  'fire-punch': glyph(
    'M2 22L10 14L13 7L22 2L30 10L26 20L19 22L11 30L12 25L3 29L7 21Z',
    'M13 9L21 17L24 14L20 10M17 6L20 9M22 5L26 9M12 17L16 21'),
  whiplash: glyph(
    'M1 27Q8 13 19 14Q30 14 26 7Q22 2 15 8L18 3Q8 7 9 12Q7 1 21 1C34 1 34 19 21 19Q11 18 6 31Z',
    'M5 26Q11 17 18 17M13 25L18 22M19 27L26 25'),
  afterburn: glyph(
    'M2 11L8 13L4 6L12 10L15 2L19 9L26 5L23 12L31 11L25 18L30 22L20 21L15 30L11 22L2 24L7 17Z'
      + disc(15, 15, 5),
    'M10 16H26L22 12M26 16L22 20'),
  'burning-passion': glyph(
    'M16 30C-7 16 5 4 13 10L12 3Q19 5 20 10C29 5 38 17 16 30Z',
    'M6 17H12L15 12L18 22L21 16H26', 'M5 6L3 3M25 5L28 2'),
  'fire-tail': glyph(
    'M2 30C2 17 29 21 14 12Q7 8 12 2Q11 7 21 11C38 23 9 22 10 30Z',
    'M8 25Q11 22 17 21M22 18L20 15', 'M4 18L2 13M8 15L6 8M27 24L28 20'),
  'fire-zone': glyph(
    'M1 21L16 14L31 21L16 30Z' + ember(16, 17),
    'M7 21L13 22L11 25M24 21L20 22L17 26M16 20L15 17',
    'M6 14Q3 11 6 7M26 14Q29 11 26 7'),
  'burning-eye': glyph(
    'M1 17L6 15L2 7L12 12L14 2L19 11L28 5L25 14L31 17Q16 35 1 17Z' + disc(16, 18, 5),
    'M5 14L12 16M27 14L20 16M16 16V20'),
  // Cantrips.
  'flame-spin': glyph(
    'M1 15Q3 1 18 3L16 0L26 6L16 11L18 8Q7 6 1 15ZM31 17Q29 31 14 29L16 32L6 26L16 21L14 24Q25 26 31 17Z',
    'M5 19L5 15M27 13L27 17', 'M12 17H20', spark(16, 16, 6)),
  campfire: glyph(
    'M16 23Q3 22 6 8L11 14Q10 7 18 1Q16 11 21 13L25 7Q30 21 16 23Z',
    'M12 19Q12 17 16 13Q20 17 19 20M5 25L26 30M27 25L6 30'),
  'ember-shot': glyph(
    'M30 2L23 19L16 17L10 21L1 20L16 11L13 8Z',
    'M25 7L12 16M17 23L8 29', 'M7 14L2 16M11 24L3 27M22 24L20 27'),
  'sparkling-sabre': glyph(
    'M10 19L21 5L31 1L26 12L14 23ZM2 27L8 21L11 24L5 30Z',
    'M6 16L17 27M14 18L23 9', 'M4 13Q3 7 10 4M19 29Q26 26 27 19', spark(9, 7)),
  // Meteor Swarm through Flame Strike.
  'fragmented-meteor': glyph(
    'M26 1L10 8L4 15L10 20L17 17ZM31 12L21 17L16 25L21 30L27 27Z',
    'M18 7L12 12M25 20L22 24', 'M12 2L4 7M13 22L10 26', disc(5, 27, 3) + disc(28, 7, 2)),
  'fire-spell-cast': glyph(
    'M3 24L2 14L6 13L8 20L11 11L14 12L13 22L9 30ZM29 24L30 14L26 13L24 20L21 11L18 12L19 22L23 30Z',
    'M8 23L12 19M24 23L20 19M16 2V7M7 5L10 8M25 5L22 8', 'M4 9L2 7M28 9L30 7'),
  'fire-ray': glyph(
    'M1 26L25 5L24 2L31 1L30 9L27 7L8 31Z',
    'M6 26L26 6', 'M2 18L17 5M14 29L29 14'),
  'saber-slash': glyph(
    'M6 21C19 19 26 10 29 1C33 18 20 27 9 26ZM2 28L6 24L9 27L5 31Z',
    'M4 18L13 29M14 22Q22 20 26 12', 'M7 14L12 4L13 11L19 5'),
  fireball: glyph(
    'M2 20C1 12 8 9 13 8L11 4L30 1L25 11L31 9L21 25Q18 31 10 30Q2 29 2 20Z',
    'M7 22A6 6 0 1 1 14 26M18 13L23 8', 'M24 24L29 19', disc(12, 20, 2.5)),
  firewall: glyph(
    'M2 26V11L7 17L12 4L16 13L22 2L26 14L30 10V26Z',
    'M3 20H29M11 21V26M21 21V26M16 16V20M3 29H29'),
  'fire-silhouette': glyph(
    'M15 31Q2 29 3 11L9 19Q7 9 16 1Q15 9 23 14L26 8Q34 26 20 31L20 21L25 17L23 14L16 18L9 14L7 17L12 22Z'
      + disc(16, 13, 3),
    'M16 20V29'),
  wildfires: glyph(
    'M1 13Q1 6 8 7Q13 0 20 6Q31 4 31 13Q31 17 24 17H7Q1 17 1 13Z',
    'M6 12H14L18 9M18 13H25', 'M10 20L5 26M19 20L10 30M27 20L20 28', spark(25, 25, 4)),
  'orbital-rays': glyph(
    'M12 2H20L19 18L26 14L16 27L6 14L13 18Z',
    'M16 4V18M9 4V10M23 4V10', 'M7 21Q-6 29 16 30Q38 29 25 21'),
  // Produce Flame through Scorching Ray.
  'small-fire': glyph(
    ember(15, 17) + 'M2 24L12 21L20 22L28 17Q31 17 30 21L21 28H12L6 31Z',
    'M13 25L20 24M14 14L16 11', 'M5 16L3 13M23 10L26 6'),
  'cross-flare': glyph(
    'M3 28L12 14L16 17L29 2L22 17L18 14L9 30Z',
    'M6 28L26 6', 'M8 5L11 9M4 12L8 13M21 22L25 26M25 19L30 20', spark(19, 11, 10)),
  'candle-flame': glyph(
    'M10 17H22V30H10Z' + ember(16, 16),
    'M11 20H16V24M21 20H19M16 15V12', 'M6 7L3 4M26 7L29 4M6 14H2M26 14H30'),
  'burning-round-shot': glyph(
    disc(16, 17, 13) + disc(16, 17, 9),
    'M6 15Q12 7 24 14M9 21Q20 27 26 19', 'M16 3L19 1M9 5L6 2M25 7L30 4', spark(16, 17)),
  'laser-sparks': glyph(
    'M3 25L7 14L13 22L24 25L7 30Z',
    'M10 22L26 6M6 18L14 5M15 26L29 16', 'M11 15L5 11M21 25H30',
    spark(26, 6) + spark(14, 5, 4) + spark(28, 16, 4)),
  // Stride, arrows, shield, spellfire storm, investiture, delayed blast, cloud.
  'fire-dash': glyph(
    'M13 4L27 7L19 18L30 21L31 25L10 27L6 23L11 15L5 12L15 13L8 8L16 9Z',
    'M14 18L18 20M16 14L20 16M11 24L25 23', 'M3 19H7M2 29H14'),
  'flaming-arrow': glyph(
    'M2 23L10 20L8 26L21 15L14 14L30 2L28 19L24 16L10 30H3Z',
    'M6 27L25 8', 'M3 14L10 6L9 13L16 4'),
  'fire-shield': glyph(
    'M16 2L21 8L28 4L30 16Q26 26 16 31Q6 26 2 16L4 4L11 8Z',
    'M16 8V26M8 13L12 16M24 13L20 16M7 18L12 22M25 18L20 22'),
  'circle-sparks': glyph(
    'M1 11Q2 1 16 2Q30 1 31 11Q29 17 16 17Q3 17 1 11Z' + 'M7 11Q16 6 25 11Q16 16 7 11Z',
    'M12 11L9 24M20 11L23 24M16 12V19', 'M2 18L3 25M30 18L29 25', spark(16, 25, 6)),
  pyromaniac: glyph(
    disc(16, 7, 5) + 'M1 12L10 17L16 14L22 17L31 12L28 25L22 21L22 30H10V21L4 25Z',
    'M7 21L11 19M25 21L21 19M16 18V27M13 23H19', 'M5 11L2 4M27 11L30 4'),
  'fire-bomb': glyph(
    disc(13, 19, 12) + 'M18 7L22 3L28 9L24 13Z',
    'M13 11V19L18 22M6 17V21M11 26H15', 'M26 5L29 2M28 12H31', spark(25, 6, 5)),
  'heat-haze': glyph(
    'M4 20Q-1 17 3 11L7 10Q12 0 18 7Q25 3 27 12Q33 14 29 20Z',
    'M7 16Q12 9 19 15T28 15', 'M3 25Q8 21 15 24T29 24M8 30Q11 27 16 29T25 29'),
  // Infernal Strike through Lay Waste.
  'meteor-impact': glyph(
    'M5 2L21 9L23 18L15 21L6 15L11 14Z' + 'M1 25L10 26L5 20L16 25L28 16L25 24L31 22L27 30H7Z',
    'M12 10L17 15M13 28H23', 'M2 10L4 14M22 3L27 9'),
  'fire-gem': glyph(
    'M16 1L30 15L16 31L2 15Z' + 'M16 7L24 15L16 24L8 15Z',
    'M16 2V8M3 15H9M23 15H29M16 24V30', 'M4 7V3H9M23 3H28V7M4 23V28H8M24 28H28V23',
    spark(16, 15, 6)),
  'shoulder-scales': glyph(
    'M3 4L11 2L13 9L8 14L3 11ZM19 2L28 4V11L23 14L18 9ZM11 13L16 10L21 13L20 19L16 23L12 19Z'
      + 'M2 15L9 17L12 24L8 29L2 24ZM30 15L23 17L20 24L24 29L30 24Z',
    'M6 7L8 9M25 7L23 9M16 14V18M6 20L8 24M26 20L24 24'),
  'three-burning-balls': glyph(
    'M10 3L11 15Q9 22 3 20Q-2 17 4 10ZM22 8L21 24Q19 32 12 29Q7 26 12 19ZM31 1L30 14Q28 20 24 16Q21 12 26 7Z',
    'M7 13L5 17M17 21L14 26M28 10L26 14'),
  'burning-embers': glyph(
    'M2 14C6 1 26 0 30 10Q20 4 11 13Q6 19 19 18L28 15Q22 25 7 22L13 30Q3 29 2 14Z',
    'M6 16Q9 8 15 8M13 21H18', 'M24 23L27 26M17 29H20', spark(21, 13) + disc(30, 17, 1.5)),
  eruption: glyph(
    'M2 19L10 18L3 6L14 13L16 1L19 13L28 5L24 17L31 19L22 23L26 31H6L10 23Z',
    'M9 27L14 20H18L23 27M16 14V16', 'M2 25L5 23M27 23L30 25M7 3L9 5M25 3L24 5'),
  laserburn: glyph(
    'M2 12L24 14L20 7L30 16L19 26L23 19L2 22L8 17Z',
    'M9 17L26 16M4 9L14 10M4 25L16 23', 'M25 2L27 8M16 3L19 8M23 30L27 25',
    spark(26, 16, 6)),
};
