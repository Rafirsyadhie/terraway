import type { PhotoKey } from '../lib/photos';

export type ExperienceSlug = 'mountains-highlands' | 'island-ocean' | 'wild-wilderness' | 'culture-heritage' | 'remote-escapes';

export interface Experience {
  slug: ExperienceSlug;
  name: string;
  /** short line for indexes */
  line: string;
  description: string;
  detail: string[];
  /** places in this category, linked when TERRAWAY has a destination page for them */
  places: { name: string; destination?: string }[];
  hero: PhotoKey;
  supporting: PhotoKey[];
  /** what the days feel like, written for people deciding */
  pace: string;
}

export const experiences: Experience[] = [
  {
    slug: 'mountains-highlands',
    name: 'Mountain & Highlands',
    line: 'Crater rims, caldera sunrises and cold mornings above the clouds.',
    description:
      'Indonesia sits on more than a hundred and twenty active volcanoes, and their slopes hold some of the country’s most dramatic walking. These journeys climb into thin, cool air for sunrises that justify a 2am alarm.',
    detail: [
      'The range runs from a gentle stroll to a viewpoint above the Tengger sand sea to three hard days on Rinjani’s crater rim. Every mountain journey uses local guides and porter teams, and every one has a slower alternative for the toughest day.',
      'What they share is the hour before dawn: headtorches on a ridge, the sky turning from black to violet, and then the view arriving all at once.',
    ],
    places: [
      { name: 'Mount Rinjani', destination: 'mount-rinjani' },
      { name: 'Mount Bromo', destination: 'east-java-volcanoes' },
      { name: 'Ijen crater', destination: 'east-java-volcanoes' },
      { name: 'Dieng Plateau' },
      { name: 'Kelimutu', destination: 'flores-highlands' },
    ],
    hero: 'bromo-sunrise',
    supporting: ['rinjani-shadow', 'ijen-walkers'],
    pace: 'Early starts, steady climbs, real effort on summit days.',
  },
  {
    slug: 'island-ocean',
    name: 'Island & Ocean',
    line: 'Reef walls, phinisi anchorages and lagoons the colour of glass.',
    description:
      'The Coral Triangle reaches its peak in eastern Indonesia, where the reefs hold more species than anywhere else on Earth. These journeys spend their days in and on the water, and their nights in quiet bays or village homestays.',
    detail: [
      'You do not need to dive. Most of the best reef in Raja Ampat, Komodo and Wakatobi is within reach of a mask and snorkel, and our guides choose sites by tide and current, not by habit.',
      'Travel between islands is by boat: wooden phinisi in Komodo, fast longboats in Raja Ampat. Expect sun, salt and very simple luxury.',
    ],
    places: [
      { name: 'Raja Ampat', destination: 'raja-ampat' },
      { name: 'Komodo', destination: 'komodo' },
      { name: 'Wakatobi', destination: 'wakatobi' },
      { name: 'Derawan Islands' },
      { name: 'Banda Islands', destination: 'banda-islands' },
    ],
    hero: 'raja-piaynemo',
    supporting: ['waka-anemone', 'phinisi-sunset'],
    pace: 'Easy to moderate; hours in the water each day, with rest in the heat of the afternoon.',
  },
  {
    slug: 'wild-wilderness',
    name: 'Wild & Wilderness',
    line: 'Rainforest rivers and the great apes that still live in them.',
    description:
      'Borneo and Sumatra are the only places on Earth where orangutans live in the wild. These journeys go into their forests by river boat and on foot, with guides who know the animals by name and keep a respectful distance.',
    detail: [
      'Wildlife does not keep a schedule, and we will never promise a sighting. What we can promise is time: long, quiet hours on a klotok deck or in a forest camp, which is how sightings actually happen.',
      'Every wilderness journey follows park rules on distance and behaviour, and contributes to the local guide and ranger economy that keeps these forests standing.',
    ],
    places: [
      { name: 'Tanjung Puting', destination: 'tanjung-puting' },
      { name: 'Gunung Leuser', destination: 'gunung-leuser' },
      { name: 'Gunung Halimun Salak' },
      { name: 'Komodo National Park', destination: 'komodo' },
    ],
    hero: 'leuser-canopy',
    supporting: ['tp-mother', 'komodo-dragon'],
    pace: 'Hot, humid, unhurried; a few demanding forest treks.',
  },
  {
    slug: 'culture-heritage',
    name: 'Culture & Heritage',
    line: 'Ancestral houses, living ceremonies and crafts passed hand to hand.',
    description:
      'Indonesia is more than seventeen thousand islands and several hundred languages. These journeys spend time with communities whose traditions are very much alive, guided by people from those communities.',
    detail: [
      'That means sleeping in a Wae Rebo clan house, learning how hinggi ikat is dyed in East Sumba, or, if a family invites you, sitting quietly at a Toraja funeral. It also means arriving with a guide who can introduce you, and following the customs of the place.',
      'We keep groups small for these journeys especially. A village can welcome six guests in a way it cannot welcome twenty.',
    ],
    places: [
      { name: 'Tana Toraja', destination: 'tana-toraja' },
      { name: 'Sumba', destination: 'sumba' },
      { name: 'Wae Rebo, Flores', destination: 'flores-highlands' },
      { name: 'Lake Toba', destination: 'lake-toba' },
      { name: 'Ubud' },
      { name: 'Yogyakarta' },
    ],
    hero: 'toraja-tongkonan',
    supporting: ['sumba-village', 'flores-waerebo-roof'],
    pace: 'Gentle walking, long conversations, evenings in village homes.',
  },
  {
    slug: 'remote-escapes',
    name: 'Remote Escapes',
    line: 'Far islands where the boat comes twice a week, if the sea allows.',
    description:
      'Some places are worth the effort precisely because they take effort to reach. These journeys go to islands with irregular boats and few visitors, where the reward is quiet, history and the sense of having arrived somewhere.',
    detail: [
      'Remote travel needs flexibility. Flights are small, ferries depend on weather, and we always build in buffer days. In return: the nutmeg groves of Banda, empty beaches on Sumba’s south coast, and nights with no signal at all.',
      'These are journeys for travellers who are comfortable with simple rooms and changed plans, and who would rather have a story than a schedule.',
    ],
    places: [
      { name: 'Banda Islands', destination: 'banda-islands' },
      { name: 'Sumba', destination: 'sumba' },
      { name: 'Alor' },
      { name: 'Flores', destination: 'flores-highlands' },
      { name: 'Wakatobi', destination: 'wakatobi' },
    ],
    hero: 'banda-gunung-api',
    supporting: ['sumba-horses', 'raja-shore'],
    pace: 'Slow and flexible; long travel days balanced by unhurried stays.',
  },
];

export const getExperience = (slug: ExperienceSlug) => experiences.find((e) => e.slug === slug)!;
