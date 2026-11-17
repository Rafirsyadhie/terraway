/** Shared vocabularies: regions, destination categories, difficulty levels. */

export const regions = [
  { slug: 'sumatra', name: 'Sumatra' },
  { slug: 'java', name: 'Java' },
  { slug: 'bali-nusa-tenggara', name: 'Bali & Nusa Tenggara' },
  { slug: 'kalimantan', name: 'Kalimantan' },
  { slug: 'sulawesi', name: 'Sulawesi' },
  { slug: 'maluku', name: 'Maluku' },
  { slug: 'papua', name: 'Papua' },
] as const;

export type RegionSlug = (typeof regions)[number]['slug'];

export const categories = [
  { slug: 'mountains', name: 'Mountains' },
  { slug: 'islands', name: 'Islands' },
  { slug: 'ocean', name: 'Ocean' },
  { slug: 'wilderness', name: 'Wilderness' },
  { slug: 'culture', name: 'Culture' },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];

export const difficulties = [
  { slug: 'easy', name: 'Easy', note: 'Short walks, comfortable transfers, no prior experience needed.' },
  { slug: 'moderate', name: 'Moderate', note: 'Several hours of walking or snorkelling on some days; reasonable fitness.' },
  { slug: 'challenging', name: 'Challenging', note: 'Long ascents, steep or rough ground, early starts; good fitness and some trekking experience.' },
] as const;

export type DifficultySlug = (typeof difficulties)[number]['slug'];

export const regionName = (slug: RegionSlug) => regions.find((r) => r.slug === slug)!.name;
export const categoryName = (slug: CategorySlug) => categories.find((c) => c.slug === slug)!.name;
export const difficultyName = (slug: DifficultySlug) => difficulties.find((d) => d.slug === slug)!.name;
