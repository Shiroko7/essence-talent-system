import { BookOpen, Crosshair, Droplet, Eye, Flame, FlaskConical, Ghost, ShieldHalf, Sword, Swords, Target, VenetianMask, WandSparkles, type LucideIcon } from 'lucide-react';

/** Icon and accent per class, by file name. A new class without an entry gets crossed swords in gold. */
const IDENTITY: Record<string, { icon: LucideIcon; accent: string }> = {
  alchemist: { icon: FlaskConical, accent: '#5eead4' },
  animist: { icon: Ghost, accent: '#86efac' },
  bloodrager: { icon: Droplet, accent: '#f87171' },
  oracle: { icon: Eye, accent: '#a5d8ff' },
  slayer: { icon: Crosshair, accent: '#fbbf24' },
  thaumaturge: { icon: WandSparkles, accent: '#c084fc' },
  'arcane-archer': { icon: Target, accent: '#7dd3fc' },
  'arcane-trickster': { icon: VenetianMask, accent: '#e879f9' },
  'dharma-protector': { icon: ShieldHalf, accent: '#fcd34d' },
  'dragon-disciple': { icon: Flame, accent: '#fb923c' },
  duelist: { icon: Sword, accent: '#cbd5e1' },
  loremaster: { icon: BookOpen, accent: '#a5b4fc' }
};

export const classIdentity = (slug: string) => IDENTITY[slug] ?? { icon: Swords, accent: '#c9a959' };
