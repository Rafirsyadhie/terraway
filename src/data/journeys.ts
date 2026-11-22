import type { PhotoKey } from '../lib/photos';
import type { ExperienceSlug } from './experiences';
import type { DifficultySlug } from './taxonomy';

/** Catalogue entry: everything needed to list, filter and compare journeys. Day-by-day detail lives in itineraries.ts. */
export interface Journey {
  slug: string;
  title: string;
  /** destination slugs, in travel order */
  destinations: string[];
  days: number;
  /** illustrative starting price per person, twin share, in rupiah */
  priceFrom: number;
  difficulty: DifficultySlug;
  experience: ExperienceSlug;
  /** the main thing you do, shown on cards */
  mainExperience: string;
  summary: string;
  card: PhotoKey;
  hero: PhotoKey;
  /** months shown as the best window */
  season: string;
  groupSize: string;
  featured?: boolean;
}

export const journeys: Journey[] = [
  {
    slug: 'karst-lagoons-raja-ampat',
    title: 'The Karst Lagoons of Raja Ampat',
    destinations: ['raja-ampat'],
    days: 8,
    priceFrom: 38_500_000,
    difficulty: 'moderate',
    experience: 'island-ocean',
    mainExperience: 'Reef snorkelling and island homestays',
    summary:
      'Eight days across the Dampier Strait and the karst of Piaynemo, staying with Papuan families and snorkelling some of the richest reefs on Earth.',
    card: 'raja-cave',
    hero: 'raja-piaynemo',
    season: 'October to April',
    groupSize: '2 to 8 guests',
    featured: true,
  },
  {
    slug: 'komodo-by-phinisi',
    title: 'Komodo by Phinisi',
    destinations: ['komodo'],
    days: 5,
    priceFrom: 21_500_000,
    difficulty: 'moderate',
    experience: 'island-ocean',
    mainExperience: 'Sailing, dragon walks and drift snorkels',
    summary:
      'Four nights aboard a traditional two-masted boat, with ranger-led dragon walks, a sunrise climb on Padar and quiet anchorages after the day boats leave.',
    card: 'phinisi-sunset',
    hero: 'phinisi-sunset',
    season: 'April to December',
    groupSize: '2 to 10 guests',
    featured: true,
  },
  {
    slug: 'flores-overland',
    title: 'Flores Overland: Wae Rebo to Kelimutu',
    destinations: ['flores-highlands', 'komodo'],
    days: 7,
    priceFrom: 16_900_000,
    difficulty: 'moderate',
    experience: 'culture-heritage',
    mainExperience: 'Village stays and a crater-lake sunrise',
    summary:
      'From Labuan Bajo across the spine of Flores: a night in a Wae Rebo clan house, bamboo villages near Bajawa and dawn at the coloured lakes of Kelimutu.',
    card: 'flores-waerebo',
    hero: 'flores-waerebo',
    season: 'May to October',
    groupSize: '2 to 8 guests',
  },
  {
    slug: 'rinjani-crater-rim',
    title: 'Rinjani Crater Rim Trek',
    destinations: ['mount-rinjani'],
    days: 4,
    priceFrom: 7_900_000,
    difficulty: 'challenging',
    experience: 'mountains-highlands',
    mainExperience: 'Multi-day volcano trek with camping',
    summary:
      'Three nights on Lombok’s great volcano: camps on the crater rim, a descent to the hot springs of Segara Anak and an optional summit push at 3,726 metres.',
    card: 'rinjani-shadow',
    hero: 'rinjani-lake',
    season: 'April to December',
    groupSize: '2 to 8 guests',
    featured: true,
  },
  {
    slug: 'bromo-ijen-fire-and-sand',
    title: 'Fire and Sand: Bromo to Ijen',
    destinations: ['east-java-volcanoes'],
    days: 5,
    priceFrom: 9_800_000,
    difficulty: 'moderate',
    experience: 'mountains-highlands',
    mainExperience: 'Caldera sunrise and a blue-fire night walk',
    summary:
      'East Java’s two great volcanic sights in one unhurried loop: sunrise over the Tengger sand sea, then a pre-dawn descent into the Ijen crater.',
    card: 'bromo-dawn-tall',
    hero: 'bromo-sunrise',
    season: 'April to October',
    groupSize: '2 to 10 guests',
  },
  {
    slug: 'sumba-savanna-and-ikat',
    title: 'Sumba: Savanna, Stone and Ikat',
    destinations: ['sumba'],
    days: 6,
    priceFrom: 14_200_000,
    difficulty: 'easy',
    experience: 'culture-heritage',
    mainExperience: 'Weaving villages and ancestral hamlets',
    summary:
      'East to west across Sumba: ikat dyers near Waingapu, the hills of Wairinding at dawn, megalithic villages in the west and the lagoon at Weekuri.',
    card: 'sumba-village',
    hero: 'sumba-wairinding',
    season: 'May to October',
    groupSize: '2 to 8 guests',
  },
  {
    slug: 'toraja-highlands',
    title: 'The Toraja Highlands',
    destinations: ['tana-toraja'],
    days: 5,
    priceFrom: 11_600_000,
    difficulty: 'easy',
    experience: 'culture-heritage',
    mainExperience: 'Village walks among tongkonan houses',
    summary:
      'Four nights in the mountains of South Sulawesi, walking between villages, visiting cliff graves and, where a family welcomes guests, a ceremony.',
    card: 'toraja-roofs',
    hero: 'toraja-valley',
    season: 'June to September',
    groupSize: '2 to 8 guests',
  },
  {
    slug: 'sekonyer-river-klotok',
    title: 'Up the Sekonyer by Klotok',
    destinations: ['tanjung-puting'],
    days: 4,
    priceFrom: 9_400_000,
    difficulty: 'easy',
    experience: 'wild-wilderness',
    mainExperience: 'River boat life and orangutan stations',
    summary:
      'Three nights on a wooden river boat into Tanjung Puting, sleeping on deck and spending afternoons at the forest feeding stations.',
    card: 'klotok-river',
    hero: 'tp-mother',
    season: 'May to October',
    groupSize: '2 to 6 guests',
  },
  {
    slug: 'leuser-rainforest-trek',
    title: 'Leuser Rainforest Trek',
    destinations: ['gunung-leuser'],
    days: 4,
    priceFrom: 8_200_000,
    difficulty: 'challenging',
    experience: 'wild-wilderness',
    mainExperience: 'Jungle trekking and river camps',
    summary:
      'Two nights camped in primary forest above Bukit Lawang, trekking with licensed guides in search of wild Sumatran orangutans, and tubing home.',
    card: 'leuser-mother',
    hero: 'leuser-canopy',
    season: 'February to June',
    groupSize: '2 to 6 guests',
  },
  {
    slug: 'toba-batak-highlands',
    title: 'Lake Toba and the Batak Highlands',
    destinations: ['lake-toba'],
    days: 6,
    priceFrom: 12_400_000,
    difficulty: 'easy',
    experience: 'culture-heritage',
    mainExperience: 'Batak villages, weaving and a caldera lake',
    summary:
      'Five nights around the great crater lake of North Sumatra: royal tombs and stone council chairs on Samosir, ulos weavers near Pangururan, the ridge of Bukit Holbung and the Sipiso-piso waterfall.',
    card: 'toba-batak-roof',
    hero: 'toba-aerial',
    season: 'May to September',
    groupSize: '2 to 8 guests',
  },
  {
    slug: 'wakatobi-reef-islands',
    title: 'The Reef Islands of Wakatobi',
    destinations: ['wakatobi'],
    days: 7,
    priceFrom: 27_500_000,
    difficulty: 'moderate',
    experience: 'island-ocean',
    mainExperience: 'House-reef snorkelling and Bajau villages',
    summary:
      'A week in a remote marine national park: snorkelling some of the healthiest reefs in Indonesia from the beach on Hoga, and visiting a Bajau stilt village by canoe with community guides.',
    card: 'waka-anemone',
    hero: 'waka-reef',
    season: 'April to June, September to December',
    groupSize: '2 to 8 guests',
  },
  {
    slug: 'banda-nutmeg-islands',
    title: 'The Nutmeg Islands of Banda',
    destinations: ['banda-islands'],
    days: 7,
    priceFrom: 19_800_000,
    difficulty: 'moderate',
    experience: 'remote-escapes',
    mainExperience: 'Spice history, reefs and a volcano climb',
    summary:
      'A week in the original Spice Islands: nutmeg groves on Banda Besar, the forts of Banda Neira, a climb up Gunung Api and reefs a swim from the harbour.',
    card: 'banda-gunung-api-tall',
    hero: 'banda-gunung-api',
    season: 'October to December, March to April',
    groupSize: '2 to 8 guests',
  },
];

export const getJourney = (slug: string) => journeys.find((j) => j.slug === slug);

export const journeysFor = (destinationSlug: string) => journeys.filter((j) => j.destinations.includes(destinationSlug));

/** Rupiah in millions for compact display: 38_500_000 -> "IDR 38.5 million" */
export function formatPrice(idr: number): string {
  const millions = idr / 1_000_000;
  return `IDR ${millions % 1 === 0 ? millions.toFixed(0) : millions.toFixed(1)} million`;
}

export const budgetBands = [
  { slug: 'under-10', name: 'Under IDR 10 million', test: (p: number) => p < 10_000_000 },
  { slug: '10-20', name: 'IDR 10 to 20 million', test: (p: number) => p >= 10_000_000 && p < 20_000_000 },
  { slug: '20-plus', name: 'IDR 20 million and above', test: (p: number) => p >= 20_000_000 },
] as const;

export const durationBands = [
  { slug: 'short', name: 'Up to 4 days', test: (d: number) => d <= 4 },
  { slug: 'medium', name: '5 to 6 days', test: (d: number) => d >= 5 && d <= 6 },
  { slug: 'long', name: '7 days or more', test: (d: number) => d >= 7 },
] as const;

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

/** "April to June, September to December" -> [4, 5, 6, 9, 10, 11, 12]. Throws on anything it cannot read. */
export function seasonMonths(season: string): number[] {
  const out: number[] = [];
  for (const part of season.split(/,|\band\b/)) {
    const m = part.trim().toLowerCase().match(/^(\w+) to (\w+)$/);
    const from = m ? MONTHS.indexOf(m[1]) + 1 : 0;
    const to = m ? MONTHS.indexOf(m[2]) + 1 : 0;
    if (!from || !to) throw new Error(`Cannot read season "${season}"`);
    for (let x = from; ; x = (x % 12) + 1) {
      out.push(x);
      if (x === to) break;
    }
  }
  return out;
}
