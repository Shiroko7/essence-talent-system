export const slugify = (text: string) =>
  text.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

/** "Level 3: Sneak Attack" or "Bombs (1st Level)" → { level: 3, name: 'Sneak Attack' } */
export function featureHeading(text: string): { level: number; name: string } | null {
  const t = text.trim();
  const a = t.match(/^Level\s+(\d+)\s*:\s*(.+)$/i);
  if (a) return { level: Number(a[1]), name: a[2].trim() };
  const b = t.match(/^(.+?)\s*\((\d+)(?:st|nd|rd|th)\s+Level\)$/i);
  if (b) return { level: Number(b[2]), name: b[1].trim() };
  return null;
}
