import type { LatLng } from '../lib/geo';
import type { PhotoKey } from '../lib/photos';

export interface RoutePoint {
  name: string;
  coords: LatLng;
  /** days this place appears on, for the map popup */
  days: string;
  /** true when the exact position of a camp or station is not published and the pin is an estimate */
  approx?: boolean;
}

export interface Day {
  title: string;
  place: string;
  text: string;
  /** walking / activity effort note */
  effort?: string;
  meals: string;
  overnight: string;
  /** a photograph of this day's place, shown when the day is open */
  photo?: PhotoKey;
}

/** A waypoint on the altitude profile of a trek, in travel order. */
export interface ProfilePoint {
  name: string;
  /** metres above sea level */
  alt: number;
  day: number;
  /** rounded figure for a place without a published survey height */
  approx?: boolean;
}

export interface Itinerary {
  intro: string;
  overview: string[];
  highlights: string[];
  route: RoutePoint[];
  days: Day[];
  included: string[];
  excluded: string[];
  stays: { name: string; nights: string; text: string }[];
  important: { title: string; text: string }[];
  gallery: PhotoKey[];
  related: string[];
  /** altitude profile, for journeys where the climbing is the point */
  profile?: ProfilePoint[];
}

const standardExcluded = [
  'International flights and Indonesian visa',
  'Travel insurance (required, including emergency evacuation)',
  'Alcoholic drinks and personal purchases',
  'Tips for guides and crew (optional)',
];

export const itineraries: Record<string, Itinerary> = {
  'karst-lagoons-raja-ampat': {
    intro:
      'Eight days in the islands off the Bird’s Head, staying in family-run homestays and moving slowly between three bases, so there is time for the reef, the forest and the people who live between them.',
    overview: [
      'The journey begins with the fast ferry from Sorong to Waisai and a longboat to Kri, where the house reef starts at the end of the jetty. From there we work west: the manta cleaning stations near Arborek, a pre-dawn walk on Gam to watch birds of paradise display, and finally the karst of Piaynemo and the Fam islands.',
      'Days are shaped by tide and weather rather than by a fixed timetable. Expect two snorkelling sessions most days, long, hot middays in the shade, and evenings on the jetty with whatever the boat brought in.',
    ],
    highlights: [
      'Drift snorkels at Cape Kri and Sardine Reef',
      'Manta rays at the cleaning stations near Arborek',
      'Red birds of paradise displaying at dawn on Gam',
      'The climb to the Piaynemo lookout and the Star Lagoon',
      'Kayaking among the Fam islands',
    ],
    route: [
      { name: 'Sorong', coords: [-0.8762, 131.2558], days: 'Days 1 and 8' },
      { name: 'Waisai', coords: [-0.4335, 130.8213], days: 'Days 1 and 7' },
      { name: 'Kri Island', coords: [-0.5556, 130.6833], days: 'Days 1 to 3' },
      { name: 'Arborek', coords: [-0.5654, 130.5165], days: 'Day 3' },
      { name: 'Sawinggrai, Gam Island', coords: [-0.5177, 130.5515], days: 'Day 4', approx: true },
      { name: 'Piaynemo', coords: [-0.5625, 130.2736], days: 'Days 5 and 6' },
    ],
    days: [
      { title: 'Into the islands', photo: 'raja-shore', place: 'Sorong to Kri', text: 'Meet your guide at Sorong airport, take the two-hour fast ferry to Waisai, then a longboat to Kri. Settle into the homestay and snorkel the house reef in the late afternoon.', meals: 'Lunch, dinner', overnight: 'Homestay, Kri Island' },
      { title: 'Cape Kri and Sardine Reef', place: 'Dampier Strait', text: 'Two of the richest reefs in the region, timed for a gentle current. The afternoon is free for the hammock, or a paddle around Kri in a dugout.', effort: 'Two snorkels of 60 to 90 minutes', meals: 'All meals', overnight: 'Homestay, Kri Island' },
      { title: 'Arborek and the mantas', place: 'Arborek', text: 'A morning at the manta cleaning stations near Arborek, keeping a respectful distance as the rays circle. Visit the village, known for its woven noken bags and community-managed reef.', effort: 'Snorkelling in light current', meals: 'All meals', overnight: 'Homestay, Kri Island' },
      { title: 'Birds of paradise at dawn', place: 'Gam Island', text: 'Leave before first light for Sawinggrai and walk up into the forest, where red birds of paradise gather to display in the treetops. Return for breakfast and an easy afternoon.', effort: 'A 30-minute walk, steep in places', meals: 'All meals', overnight: 'Homestay, Kri Island' },
      { title: 'West to Piaynemo', place: 'Piaynemo', text: 'A long boat ride west into the karst. Climb the wooden steps to the Piaynemo lookout, then visit the Star Lagoon before reaching a family homestay set among the islets.', effort: 'Around 2.5 hours by boat; 320 steps', meals: 'All meals', overnight: 'Homestay near Piaynemo' },
      { title: 'The Fam islands', photo: 'raja-lagoon', place: 'Fam', text: 'Kayak through narrow channels between the islands and snorkel coral gardens that see very few visitors. A quiet evening on the water.', effort: 'Kayaking, two snorkels', meals: 'All meals', overnight: 'Homestay near Piaynemo' },
      { title: 'The long way back', place: 'Friwen to Waisai', text: 'Return east, stopping for a final drift along the Friwen wall. Last night near Waisai with a farewell dinner.', meals: 'All meals', overnight: 'Guesthouse, Waisai' },
      { title: 'Departure', place: 'Waisai to Sorong', text: 'Morning ferry back to Sorong in time for flights onward.', meals: 'Breakfast', overnight: 'None' },
    ],
    included: [
      'Seven nights in homestays and a guesthouse',
      'All meals from lunch on day 1 to breakfast on day 8',
      'Private longboat with captain and English-speaking guide',
      'Ferry tickets Sorong to Waisai and return',
      'Raja Ampat marine park entry permit',
      'Snorkelling equipment and kayaks',
    ],
    excluded: [...standardExcluded, 'Flights to and from Sorong', 'Scuba diving (can be arranged with local dive centres)'],
    stays: [
      { name: 'Family homestay, Kri Island', nights: '4 nights', text: 'Wooden stilt bungalows over the reef with fans, mosquito nets and shared or private bathrooms. Power runs in the evening.' },
      { name: 'Family homestay near Piaynemo', nights: '2 nights', text: 'A simple beach homestay among the karst, run by a Papuan family. Bucket showers and very little signal.' },
      { name: 'Guesthouse, Waisai', nights: '1 night', text: 'A small guesthouse with air conditioning and hot water, close to the ferry harbour.' },
    ],
    important: [
      { title: 'Comfort level', text: 'Homestays are basic and charming: expect fans rather than air conditioning, and cold water.' },
      { title: 'Boat travel', text: 'Some transfers are long and can be bumpy when the wind picks up. Seasickness tablets are worth packing.' },
      { title: 'Swimming', text: 'You should be comfortable swimming in open water. Snorkel vests are provided.' },
    ],
    gallery: ['raja-piaynemo', 'raja-shore', 'raja-cave', 'raja-aerial', 'raja-lagoon', 'raja-phinisi'],
    related: ['komodo-by-phinisi', 'banda-nutmeg-islands', 'sekonyer-river-klotok'],
  },

  'komodo-by-phinisi': {
    intro:
      'Four nights aboard a wooden phinisi in Komodo National Park, timed so the dragon walks happen in the cool of the morning and the anchorages are quiet when the day boats have gone.',
    overview: [
      'Phinisi are the two-masted wooden ships built along the coast of South Sulawesi, and sailing on one is the natural way to travel the park. Our boat has a small number of cabins, a shaded deck and a crew who know the currents well.',
      'The days alternate between land and water: ranger-led walks among Komodo dragons on Rinca and Komodo, the sunrise climb on Padar, and snorkelling chosen each day by the tide, from the pink sand beach to the manta channels.',
    ],
    highlights: [
      'Thousands of flying foxes leaving Kalong island at dusk',
      'Dragon walks on both Rinca and Komodo with park rangers',
      'Sunrise from the ridge of Padar Island',
      'Snorkelling at Pink Beach and the Taka Makassar sandbar',
    ],
    route: [
      { name: 'Labuan Bajo', coords: [-8.4964, 119.8877], days: 'Days 1 and 5' },
      { name: 'Kalong island', coords: [-8.6206, 119.7085], days: 'Day 1', approx: true },
      { name: 'Rinca, Loh Buaya', coords: [-8.6517, 119.7183], days: 'Day 2' },
      { name: 'Padar Island', coords: [-8.6537, 119.5847], days: 'Day 3' },
      { name: 'Pink Beach', coords: [-8.5961, 119.5136], days: 'Day 3' },
      { name: 'Komodo, Loh Liang', coords: [-8.5667, 119.4917], days: 'Day 4' },
      { name: 'Taka Makassar', coords: [-8.5389, 119.6194], days: 'Day 4', approx: true },
    ],
    days: [
      { title: 'Set sail', place: 'Labuan Bajo to Kalong', text: 'Board the phinisi in Labuan Bajo harbour around midday. Sail into the park with a first snorkel on the way, and anchor off Kalong island to watch the flying foxes stream out at sunset.', meals: 'Lunch, dinner', overnight: 'On board' },
      { title: 'Rinca at first light', photo: 'komodo-dragon-shore', place: 'Rinca', text: 'An early ranger-led walk on Rinca, when the dragons are most active. Afternoon snorkelling in sheltered bays before sailing towards Padar.', effort: 'A 1 to 2 hour walk on dry, open trails', meals: 'All meals', overnight: 'On board' },
      { title: 'Padar and Pink Beach', photo: 'komodo-padar', place: 'Padar', text: 'Climb to the Padar ridge before sunrise for the view over its three bays. Later, snorkel the reef off Pink Beach, where the sand gets its colour from fragments of red coral.', effort: 'A steep 30 to 45 minute climb', meals: 'All meals', overnight: 'On board' },
      { title: 'Komodo Island and the sandbar', place: 'Komodo', text: 'Walk with rangers from Loh Liang on Komodo itself, then sail to the Taka Makassar sandbar and look for manta rays in the nearby channel.', effort: 'Walking and snorkelling in current', meals: 'All meals', overnight: 'On board' },
      { title: 'Return to Labuan Bajo', place: 'Labuan Bajo', text: 'A last swim in the morning, then sail back to Labuan Bajo, arriving around midday.', meals: 'Breakfast', overnight: 'None' },
    ],
    included: [
      'Four nights on a shared phinisi in a cabin with private bathroom',
      'All meals on board, drinking water, tea and coffee',
      'Komodo National Park entry and ranger fees',
      'English-speaking guide and boat crew',
      'Snorkelling equipment',
    ],
    excluded: [...standardExcluded, 'Flights to and from Labuan Bajo', 'Hotel nights in Labuan Bajo'],
    stays: [
      { name: 'Traditional phinisi', nights: '4 nights', text: 'A wooden two-masted boat with air-conditioned cabins, private bathrooms and a shaded upper deck for meals and lazy afternoons.' },
    ],
    important: [
      { title: 'Dragon safety', text: 'Walks follow ranger instructions at all times. Tell the rangers beforehand if you have an open wound.' },
      { title: 'Sea conditions', text: 'Routes can change with currents and weather; the captain has the final word.' },
      { title: 'Padar climb', text: 'Steep and loose underfoot. Shoes with grip are essential; sandals are not suitable.' },
    ],
    gallery: ['komodo-padar', 'komodo-dragon-shore', 'phinisi-sunset', 'komodo-pink', 'komodo-sandbar', 'komodo-dusk'],
    related: ['flores-overland', 'karst-lagoons-raja-ampat', 'rinjani-crater-rim'],
  },

  'flores-overland': {
    intro:
      'A week across the mountainous spine of Flores, from the harbour at Labuan Bajo to the coloured crater lakes of Kelimutu, with a night in the cloud-forest village of Wae Rebo.',
    overview: [
      'Few visitors drive the length of Flores, and that is exactly why it is worth doing. The road climbs through coffee gardens and bamboo forest, past the web-shaped rice fields of Manggarai and the stone-terraced villages of the Ngada people.',
      'The heart of the journey is Wae Rebo, reached on foot from the road end at Denge, where you will be welcomed into the village and sleep in one of its conical mbaru niang. It ends at dawn on the rim of Kelimutu.',
    ],
    highlights: [
      'The spider-web lingko rice fields near Cancar',
      'A night in a mbaru niang in Wae Rebo',
      'The megalithic village of Bena below Mount Inerie',
      'Sunrise over the three lakes of Kelimutu',
    ],
    route: [
      { name: 'Labuan Bajo', coords: [-8.4964, 119.8877], days: 'Day 1' },
      { name: 'Cancar lingko fields', coords: [-8.6283, 120.3089], days: 'Day 1', approx: true },
      { name: 'Ruteng', coords: [-8.6119, 120.4627], days: 'Days 1 and 3' },
      { name: 'Denge', coords: [-8.7489, 120.2919], days: 'Days 2 and 3', approx: true },
      { name: 'Wae Rebo', coords: [-8.7686, 120.2846], days: 'Day 2' },
      { name: 'Bena village', coords: [-8.8769, 120.9919], days: 'Day 4' },
      { name: 'Bajawa', coords: [-8.7889, 120.9761], days: 'Day 4' },
      { name: 'Moni', coords: [-8.744, 121.8171], days: 'Days 5 and 6' },
      { name: 'Kelimutu', coords: [-8.77, 121.82], days: 'Day 6' },
      { name: 'Ende', coords: [-8.8432, 121.6623], days: 'Day 7' },
    ],
    days: [
      { title: 'Into the highlands', place: 'Labuan Bajo to Ruteng', text: 'Drive east and up into the hills, stopping above Cancar to look down on the lingko, rice fields divided like a spider’s web. Overnight in the cool market town of Ruteng.', effort: 'Around 4 hours of driving', meals: 'Lunch, dinner', overnight: 'Guesthouse, Ruteng' },
      { title: 'Walk to Wae Rebo', photo: 'flores-waerebo-cloud', place: 'Denge to Wae Rebo', text: 'Drive to the road end at Denge and walk up through forest to Wae Rebo. Join the welcome ceremony at the drum house, then spend the evening with the family whose house you share.', effort: 'A 3 to 4 hour walk, steady climb', meals: 'All meals', overnight: 'Mbaru niang, Wae Rebo' },
      { title: 'Morning in the village', place: 'Wae Rebo to Ruteng', text: 'Watch the village wake as mist lifts from the valley, visit the coffee gardens, then walk down to Denge and drive back to Ruteng.', effort: 'A 2 to 3 hour descent', meals: 'All meals', overnight: 'Guesthouse, Ruteng' },
      { title: 'Bena and the Ngada villages', place: 'Ruteng to Bajawa', text: 'Drive east past rice terraces and the volcano Inerie to Bena, where megaliths and ancestral shrines stand between two rows of high-roofed houses.', effort: 'Around 5 hours of driving', meals: 'All meals', overnight: 'Guesthouse, Bajawa' },
      { title: 'The long road east', place: 'Bajawa to Moni', text: 'A full day on the trans-Flores road, along the south coast near Ende and back up into the hills to the village of Moni at the foot of Kelimutu.', effort: 'Around 6 hours of driving with stops', meals: 'All meals', overnight: 'Lodge, Moni' },
      { title: 'Kelimutu at dawn', photo: 'flores-kelimutu-dawn', place: 'Kelimutu', text: 'Leave Moni before 4am for the short walk to the rim and watch the three crater lakes appear as the light comes up. The rest of the day is unhurried: hot springs, a weaving village, an early night.', effort: 'A 30-minute walk', meals: 'All meals', overnight: 'Lodge, Moni' },
      { title: 'Departure', place: 'Moni to Ende', text: 'Drive to Ende for flights to Bali or Kupang.', meals: 'Breakfast', overnight: 'None' },
    ],
    included: [
      'Six nights in guesthouses, a lodge and a village house',
      'All meals as listed',
      'Private vehicle and driver for the whole journey',
      'English-speaking guide from Flores',
      'Wae Rebo village contribution and local guide',
      'Kelimutu national park entry',
    ],
    excluded: [...standardExcluded, 'Flights into Labuan Bajo and out of Ende'],
    stays: [
      { name: 'Guesthouses in Ruteng and Bajawa', nights: '3 nights', text: 'Simple, clean rooms with private bathrooms and hot water, run by local families.' },
      { name: 'Mbaru niang, Wae Rebo', nights: '1 night', text: 'A shared night on woven mats in a traditional house, with blankets provided and shared bathrooms nearby.' },
      { name: 'Lodge, Moni', nights: '2 nights', text: 'Bungalows in a garden at the foot of Kelimutu, with private bathrooms.' },
    ],
    important: [
      { title: 'Long drives', text: 'Flores roads are mountainous and winding. Days are long, with frequent stops.' },
      { title: 'Village etiquette', text: 'Wae Rebo asks visitors to take part in the welcome ritual before taking photographs, and to dress modestly.' },
      { title: 'Cold nights', text: 'Wae Rebo and Moni are cool at night. Bring a warm layer.' },
    ],
    gallery: ['flores-waerebo', 'flores-waerebo-cloud', 'flores-kelimutu', 'flores-waerebo-roof', 'flores-kelimutu-dawn', 'flores-kelimutu-cliff'],
    related: ['komodo-by-phinisi', 'sumba-savanna-and-ikat', 'toraja-highlands'],
  },

  'rinjani-crater-rim': {
    intro:
      'Three nights on Lombok’s great volcano: up from the savanna of Sembalun to the crater rim, down to the lake and its hot springs, and out through the forest to Senaru.',
    overview: [
      'This is a demanding trek, and we say so plainly. Days are long, the trail is steep and loose, and the summit climb starts in the dark. In return you get one of the finest mountain landscapes in Southeast Asia: a caldera with a lake inside it, and a young volcano smoking at its edge.',
      'Porter teams carry tents, food and water, and they are paid and equipped properly. The summit is optional; the journey works just as well without it.',
    ],
    highlights: [
      'Camping on the crater rim above Segara Anak',
      'An optional sunrise climb to the summit at 3,726 metres',
      'The hot springs below the crater lake',
      'Forest descent to Senaru, with macaques in the trees',
    ],
    route: [
      { name: 'Sembalun Lawang', coords: [-8.3594, 116.5328], days: 'Day 1' },
      { name: 'Plawangan Sembalun rim camp', coords: [-8.3915, 116.4767], days: 'Day 1', approx: true },
      { name: 'Rinjani summit', coords: [-8.4115, 116.4573], days: 'Day 2' },
      { name: 'Segara Anak lake camp', coords: [-8.3986, 116.4179], days: 'Day 2', approx: true },
      { name: 'Plawangan Senaru rim camp', coords: [-8.3762, 116.4093], days: 'Day 3', approx: true },
      { name: 'Senaru', coords: [-8.3088, 116.4058], days: 'Day 4' },
    ],
    days: [
      { title: 'Sembalun to the rim', photo: 'rinjani-camp', place: 'Sembalun', text: 'Register at the park office and walk out through open savanna. The afternoon climb over steep grassy ridges reaches the crater rim camp at Plawangan Sembalun in time for sunset over the lake.', effort: '7 to 8 hours; about 1,500 metres of ascent', meals: 'Lunch, dinner', overnight: 'Tent, crater rim' },
      { title: 'Summit and lake', photo: 'rinjani-summit-view', place: 'Rinjani summit and Segara Anak', text: 'Those who choose to climb leave around 2am for the summit on loose scree, returning for breakfast. Then everyone descends the inside of the caldera to the lake and its natural hot springs.', effort: 'Summit: 6 to 7 hours return. Lake descent: 3 to 4 hours', meals: 'All meals', overnight: 'Tent, lakeside' },
      { title: 'Up to the Senaru rim', place: 'Segara Anak to Plawangan Senaru', text: 'A morning by the lake, then a steep climb out of the caldera to the Senaru rim for a last night high on the mountain.', effort: '3 to 4 hours, steep and rocky', meals: 'All meals', overnight: 'Tent, crater rim' },
      { title: 'Down through the forest', place: 'Senaru', text: 'Descend through pine and then rainforest to the village of Senaru, with a stop at the Sendang Gile waterfall if your legs allow.', effort: '5 to 6 hours of descent', meals: 'Breakfast, lunch', overnight: 'None' },
    ],
    included: [
      'Licensed mountain guide and porter team',
      'Tents, sleeping mats, sleeping bags and camp toilet',
      'All meals and drinking water on the mountain',
      'National park trekking permit',
      'Transfers from Lombok airport or Senggigi and return',
    ],
    excluded: [...standardExcluded, 'Hotel nights before and after the trek', 'Personal trekking clothing and boots'],
    stays: [
      { name: 'Mountain camps', nights: '3 nights', text: 'Two-person tents on the crater rims and by the lake, with sleeping bags rated for near-freezing nights.' },
    ],
    important: [
      { title: 'Fitness', text: 'You should be able to walk 6 to 8 hours a day with large climbs and descents. Training on hills beforehand helps a great deal.' },
      { title: 'Season', text: 'The national park usually closes the trails from January to March.' },
      { title: 'Cold and altitude', text: 'Nights on the rim can approach freezing. Mild altitude symptoms are common near the summit.' },
    ],
    gallery: ['rinjani-lake', 'rinjani-rim', 'rinjani-shadow', 'rinjani-trail', 'rinjani-camp', 'rinjani-summit-view', 'rinjani-sembalun'],
    profile: [
      { name: 'Sembalun', alt: 1156, day: 1 },
      { name: 'Plawangan Sembalun', alt: 2639, day: 1 },
      { name: 'Summit', alt: 3726, day: 2 },
      { name: 'Segara Anak', alt: 2008, day: 2 },
      { name: 'Plawangan Senaru', alt: 2641, day: 3 },
      { name: 'Senaru', alt: 601, day: 4 },
    ],
    related: ['bromo-ijen-fire-and-sand', 'leuser-rainforest-trek', 'komodo-by-phinisi'],
  },

  'bromo-ijen-fire-and-sand': {
    intro:
      'East Java’s two great volcanic sights at an unhurried pace: sunrise over the Tengger caldera, a walk across its sand sea, and a night descent into the Ijen crater for the blue fire.',
    overview: [
      'Many tours rush Bromo and Ijen in a sleepless two days. We take five, which means proper sleep between the early starts, quieter viewpoints, and a spare morning in case Ijen closes because of gas.',
      'You will stay in the highland village of Cemoro Lawang on the caldera rim, and on the Banyuwangi side of Ijen among coffee and clove plantations.',
    ],
    highlights: [
      'Sunrise over Bromo, Batok and Semeru',
      'Walking across the sand sea to Bromo’s crater lip',
      'Blue fire inside the Ijen crater',
      'The turquoise crater lake at first light',
    ],
    route: [
      { name: 'Surabaya', coords: [-7.2575, 112.7521], days: 'Day 1' },
      { name: 'Cemoro Lawang', coords: [-7.931, 112.958], days: 'Days 1 and 2' },
      { name: 'Penanjakan viewpoint', coords: [-7.9031, 112.9667], days: 'Day 2', approx: true },
      { name: 'Mount Bromo crater', coords: [-7.9425, 112.953], days: 'Day 2' },
      { name: 'Banyuwangi', coords: [-8.2192, 114.3691], days: 'Days 3 to 5' },
      { name: 'Paltuding trailhead', coords: [-8.0306, 114.2122], days: 'Day 4', approx: true },
      { name: 'Ijen crater', coords: [-8.058, 114.242], days: 'Day 4' },
    ],
    days: [
      { title: 'Up to the caldera', place: 'Surabaya to Cemoro Lawang', text: 'Drive from Surabaya into the Tengger highlands, through vegetable terraces to Cemoro Lawang on the rim of the caldera. An evening walk along the edge as the light fades.', effort: 'Around 4 hours of driving', meals: 'Lunch, dinner', overnight: 'Lodge, Cemoro Lawang' },
      { title: 'Sunrise and the sand sea', photo: 'bromo-caldera', place: 'Bromo', text: 'Head out before dawn to a viewpoint above the caldera for sunrise. After breakfast, walk across the sand sea and climb the steps to look into Bromo’s smoking vent.', effort: 'An easy 2-hour walk plus 250 steps', meals: 'All meals', overnight: 'Lodge, Cemoro Lawang' },
      { title: 'East to Banyuwangi', place: 'Cemoro Lawang to Banyuwangi', text: 'A long scenic drive east along the coast and inland to Banyuwangi. Early dinner and an early night.', effort: 'Around 6 hours of driving', meals: 'All meals', overnight: 'Hotel, Banyuwangi' },
      { title: 'Blue fire at Ijen', photo: 'ijen-fire', place: 'Ijen crater', text: 'Leave around 1am for Paltuding and walk up to the rim, then descend into the crater with gas masks to see the blue flames. Watch the lake appear at dawn, then return for a late breakfast and a slow afternoon.', effort: '4 to 5 hours, steep; the crater path is rough', meals: 'All meals', overnight: 'Hotel, Banyuwangi' },
      { title: 'Departure', place: 'Banyuwangi', text: 'Transfer to Banyuwangi airport, or to the ferry for Bali. This morning also serves as the spare day if Ijen was closed.', meals: 'Breakfast', overnight: 'None' },
    ],
    included: [
      'Four nights in a mountain lodge and a hotel',
      'All meals as listed',
      'Private vehicle and driver throughout',
      'English-speaking guide',
      'Bromo Tengger Semeru and Ijen park entry',
      'Gas masks and headtorches for Ijen',
    ],
    excluded: [...standardExcluded, 'Flight into Surabaya and onward travel from Banyuwangi', 'Jeep or horse hire in the caldera (optional)'],
    stays: [
      { name: 'Mountain lodge, Cemoro Lawang', nights: '2 nights', text: 'Simple rooms with hot water and heavy blankets on the caldera rim. It is cold at night.' },
      { name: 'Hotel, Banyuwangi', nights: '2 nights', text: 'A comfortable hotel with a pool, for proper rest either side of the Ijen night walk.' },
    ],
    important: [
      { title: 'Ijen closures', text: 'Authorities close Ijen when gas levels are high. The plan keeps a spare morning for this.' },
      { title: 'Health', text: 'Anyone with asthma, heart or lung conditions should not enter the crater, and should stay on the rim.' },
      { title: 'Cold mornings', text: 'Pre-dawn temperatures at Bromo are around 5 to 10°C. Bring warm layers.' },
    ],
    gallery: ['bromo-sunrise', 'bromo-mist', 'ijen-fire', 'ijen-lake', 'bromo-caldera', 'ijen-walkers'],
    profile: [
      { name: 'Surabaya', alt: 10, day: 1, approx: true },
      { name: 'Cemoro Lawang', alt: 2200, day: 1, approx: true },
      { name: 'Sunrise viewpoint', alt: 2700, day: 2, approx: true },
      { name: 'Bromo crater', alt: 2329, day: 2 },
      { name: 'Banyuwangi', alt: 10, day: 3, approx: true },
      { name: 'Paltuding', alt: 1850, day: 4, approx: true },
      { name: 'Ijen crater rim', alt: 2400, day: 4, approx: true },
    ],
    related: ['rinjani-crater-rim', 'flores-overland', 'toraja-highlands'],
  },

  'sumba-savanna-and-ikat': {
    intro:
      'Six days across Sumba from east to west: weaving villages near Waingapu, dawn on the hills of Wairinding, the ancestral villages of the western highlands and the coast of Kodi.',
    overview: [
      'Sumba changes as you cross it. The east is dry and open, the home of hinggi ikat and wide golden savanna. The west is greener and hillier, and its villages, with their towering roofs and stone tombs, are among the most striking in Indonesia.',
      'Throughout, we travel with Sumbanese guides who can introduce you in villages and explain what you are seeing, from the meaning of a motif to the arrangement of a tomb.',
    ],
    highlights: [
      'Watching indigo and morinda dyeing in East Sumba',
      'Sunrise on the folded hills of Wairinding',
      'The hilltop villages of Waikabubak with a local guide',
      'Ratenggaro and the coast of Kodi',
      'A swim in the Weekuri lagoon',
    ],
    route: [
      { name: 'Waingapu', coords: [-9.6567, 120.2641], days: 'Days 1 and 2' },
      { name: 'Prailiu weaving village', coords: [-9.6676, 120.2766], days: 'Day 1', approx: true },
      { name: 'Bukit Wairinding', coords: [-9.776, 120.267], days: 'Day 2' },
      { name: 'Waikabubak', coords: [-9.645, 119.414], days: 'Days 2 to 4' },
      { name: 'Ratenggaro', coords: [-9.6355, 119.0256], days: 'Day 4', approx: true },
      { name: 'Weekuri lagoon', coords: [-9.429, 118.9816], days: 'Day 5', approx: true },
      { name: 'Tambolaka', coords: [-9.4097, 119.2445], days: 'Days 5 and 6' },
    ],
    days: [
      { title: 'Arrival in the east', place: 'Waingapu', text: 'Arrive in Waingapu and visit Prailiu, where families tie, dye and weave hinggi under their houses. Learn how the colours are made from indigo and morinda root.', meals: 'Lunch, dinner', overnight: 'Hotel, Waingapu' },
      { title: 'Wairinding to the west', place: 'Wairinding to Waikabubak', text: 'Dawn on the hills of Wairinding as horses graze the ridges, then the long drive west through changing landscapes to Waikabubak.', effort: 'Around 4 to 5 hours of driving', meals: 'All meals', overnight: 'Hotel, Waikabubak' },
      { title: 'Villages of the highlands', photo: 'sumba-village', place: 'Waikabubak', text: 'With a local guide, visit hilltop villages such as Praijing, with their high-peaked clan houses and carved stone tombs, and learn about Marapu belief.', effort: 'Easy village walks with some steps', meals: 'All meals', overnight: 'Hotel, Waikabubak' },
      { title: 'The coast of Kodi', place: 'Ratenggaro', text: 'Drive to the southwest coast and the village of Ratenggaro, whose roofs rise against the sea, then a lazy afternoon on the beaches nearby.', meals: 'All meals', overnight: 'Guesthouse near Tambolaka' },
      { title: 'Weekuri lagoon', photo: 'sumba-lagoon', place: 'Weekuri', text: 'A morning swim in the saltwater lagoon at Weekuri, filled by the sea through the rocks. The afternoon is free.', meals: 'All meals', overnight: 'Guesthouse near Tambolaka' },
      { title: 'Departure', place: 'Tambolaka', text: 'Transfer to Tambolaka airport for flights to Bali.', meals: 'Breakfast', overnight: 'None' },
    ],
    included: [
      'Five nights in hotels and guesthouses',
      'All meals as listed',
      'Private vehicle and driver across the island',
      'Sumbanese guide throughout, and village guides where needed',
      'Village visit contributions',
    ],
    excluded: [...standardExcluded, 'Flights into Waingapu and out of Tambolaka', 'Textiles and purchases from weavers'],
    stays: [
      { name: 'Hotels in Waingapu and Waikabubak', nights: '3 nights', text: 'Simple, comfortable town hotels with private bathrooms and air conditioning.' },
      { name: 'Guesthouse near Tambolaka', nights: '2 nights', text: 'A small coastal guesthouse with a garden, close to the western beaches.' },
    ],
    important: [
      { title: 'Respect in villages', text: 'Always ask before photographing people, houses or tombs, and follow your guide’s lead.' },
      { title: 'Pasola', text: 'In February and March, journeys can be timed for Pasola, though dates are fixed only weeks ahead by village elders.' },
      { title: 'Sun', text: 'East Sumba is hot and exposed. A hat and plenty of water are essential.' },
    ],
    gallery: ['sumba-wairinding', 'sumba-village', 'sumba-horses', 'sumba-hills', 'sumba-lagoon', 'sumba-river'],
    related: ['flores-overland', 'toraja-highlands', 'komodo-by-phinisi'],
  },

  'toraja-highlands': {
    intro:
      'Five days in the mountains of South Sulawesi, walking between villages of tongkonan houses, visiting cliff graves and burial caves, and, where a family invites guests, sharing part of a ceremony.',
    overview: [
      'The road from Makassar climbs for hours through Bugis country before the first boat-shaped roofs appear. From there, this journey is mostly on foot: village paths along terrace walls and through bamboo, with a guide from Toraja who can explain the houses, the graves and the ceremonies.',
      'We never promise a funeral. When one is taking place and the family welcomes visitors, your guide will arrange a respectful visit; otherwise there is more than enough to see in the villages and the landscape.',
    ],
    highlights: [
      'The tongkonan of Kete Kesu',
      'Tau tau effigies at Lemo and the burial caves of Londa',
      'Terrace walks from Batutumonga',
      'A ceremony, if a family invites guests',
    ],
    route: [
      { name: 'Makassar', coords: [-5.1477, 119.4327], days: 'Days 1 and 5' },
      { name: 'Rantepao', coords: [-2.969, 119.898], days: 'Days 1 to 4' },
      { name: 'Kete Kesu', coords: [-2.9939, 119.9101], days: 'Day 2' },
      { name: 'Lemo', coords: [-3.0397, 119.8806], days: 'Day 3' },
      { name: 'Londa', coords: [-3.013, 119.878], days: 'Day 3' },
      { name: 'Batutumonga', coords: [-2.9242, 119.8411], days: 'Day 4' },
    ],
    days: [
      { title: 'Up into Toraja', place: 'Makassar to Rantepao', text: 'A long, scenic drive north from Makassar, stopping above the strange folded hills near Enrekang. Arrive in Rantepao in the evening.', effort: 'Around 8 hours of driving with stops', meals: 'Lunch, dinner', overnight: 'Hotel, Rantepao' },
      { title: 'Kete Kesu and the rice terraces', photo: 'toraja-tongkonan', place: 'Kete Kesu', text: 'Walk through rice fields to Kete Kesu, a row of carved tongkonan facing their rice barns, with old graves in the cliff behind.', effort: 'A 3 to 4 hour walk on easy paths', meals: 'All meals', overnight: 'Hotel, Rantepao' },
      { title: 'Lemo and Londa', photo: 'toraja-taotao', place: 'Lemo and Londa', text: 'Visit the tau tau balconies at Lemo and the cave graves of Londa with your guide. In the afternoon, if a family is holding a ceremony and welcomes guests, a visit is arranged.', meals: 'All meals', overnight: 'Hotel, Rantepao' },
      { title: 'Above the clouds at Batutumonga', place: 'Batutumonga', text: 'Drive up to Batutumonga for views over the valley, then walk down through terraces and villages, stopping for coffee in a family kitchen.', effort: 'A 4-hour downhill walk', meals: 'All meals', overnight: 'Hotel, Rantepao' },
      { title: 'Departure', place: 'Rantepao to Makassar', text: 'Drive back to Makassar for evening flights, or take the short flight from Toraja when it is operating.', meals: 'Breakfast, lunch', overnight: 'None' },
    ],
    included: [
      'Four nights in a hotel in Rantepao',
      'All meals as listed',
      'Private vehicle and driver from Makassar and return',
      'Torajan guide throughout',
      'Site entry fees and a customary gift for any host family',
    ],
    excluded: [...standardExcluded, 'Flights to and from Makassar'],
    stays: [
      { name: 'Hotel, Rantepao', nights: '4 nights', text: 'A garden hotel with traditional-style buildings, private bathrooms and hot water.' },
    ],
    important: [
      { title: 'Ceremonies', text: 'Funerals are family events and may include animal sacrifice. Wear dark, modest clothing and follow your guide.' },
      { title: 'Not guaranteed', text: 'Ceremonies happen when families are ready, mostly in the dry season. We cannot promise one.' },
      { title: 'Cool climate', text: 'Toraja is pleasantly cool, and evenings call for a light layer.' },
    ],
    gallery: ['toraja-valley', 'toraja-tongkonan', 'toraja-taotao', 'toraja-mist', 'toraja-buffalo', 'toraja-roofs'],
    related: ['sumba-savanna-and-ikat', 'flores-overland', 'sekonyer-river-klotok'],
  },

  'sekonyer-river-klotok': {
    intro:
      'Three nights on a wooden river boat in Tanjung Puting National Park, sleeping on deck and spending afternoons at the forest feeding stations where orangutans may, or may not, come in.',
    overview: [
      'The klotok is your home for the journey: a two-deck boat with a captain, a cook and a guide below, and an open upper deck for you. From Kumai harbour it travels up the Sekonyer River, past nipa palms and proboscis monkeys, into the black-water tributary that leads to Camp Leakey.',
      'Each afternoon is built around a feeding station, where rangers bring food to support orangutans in the forest. The rest of the time is the river itself, which is reason enough to come.',
    ],
    highlights: [
      'Sleeping on deck under the forest canopy',
      'Feeding stations at Tanjung Harapan, Pondok Tanggui and Camp Leakey',
      'Proboscis monkeys at dusk along the river',
      'The black-water river near Camp Leakey',
    ],
    route: [
      { name: 'Pangkalan Bun', coords: [-2.7052, 111.6731], days: 'Days 1 and 4' },
      { name: 'Kumai harbour', coords: [-2.7414, 111.7247], days: 'Days 1 and 4' },
      { name: 'Tanjung Harapan', coords: [-2.796, 111.796], days: 'Day 1', approx: true },
      { name: 'Pondok Tanggui', coords: [-2.783, 111.853], days: 'Day 2', approx: true },
      { name: 'Camp Leakey', coords: [-2.756, 111.946], days: 'Days 2 and 3', approx: true },
    ],
    days: [
      { title: 'Up the Sekonyer', photo: 'klotok-river', place: 'Kumai to Tanjung Harapan', text: 'Transfer from Pangkalan Bun airport to Kumai and board the klotok. Lunch on board as you head upriver, then the afternoon feeding at Tanjung Harapan.', effort: 'Short forest walks on flat trails', meals: 'Lunch, dinner', overnight: 'On the klotok' },
      { title: 'Into the black water', photo: 'tp-feeding', place: 'Pondok Tanggui to Camp Leakey', text: 'Morning feeding at Pondok Tanggui, then into the tea-coloured tributary to Camp Leakey for the afternoon feeding and a walk to its small information centre.', meals: 'All meals', overnight: 'On the klotok' },
      { title: 'Forest and river', place: 'Camp Leakey', text: 'A guided forest walk on the trails around Camp Leakey in the morning, then drift downstream in the afternoon, watching for proboscis monkeys and hornbills. A night walk if conditions allow.', effort: 'A 2 to 3 hour forest walk', meals: 'All meals', overnight: 'On the klotok' },
      { title: 'Back to Kumai', place: 'Kumai', text: 'Breakfast on the river and return to Kumai for the transfer to Pangkalan Bun airport.', meals: 'Breakfast', overnight: 'None' },
    ],
    included: [
      'Three nights on a private klotok with captain, cook and guide',
      'All meals on board and drinking water',
      'Mattresses, bedding and mosquito nets',
      'National park entry and ranger fees',
      'Airport transfers in Pangkalan Bun',
    ],
    excluded: [...standardExcluded, 'Flights to and from Pangkalan Bun'],
    stays: [
      { name: 'Private klotok', nights: '3 nights', text: 'Mattresses on the open upper deck under mosquito nets, with curtains for privacy at night. A small shared bathroom below.' },
    ],
    important: [
      { title: 'Wildlife', text: 'Sightings are never guaranteed. Keep ten metres from orangutans and stay away if you are unwell.' },
      { title: 'Comfort', text: 'Life on a klotok is simple and very close to nature: heat, insects and a basic bathroom.' },
      { title: 'Haze', text: 'In very dry years, peat fires can cause haze in August and September. We monitor conditions.' },
    ],
    gallery: ['tp-mother', 'klotok-river', 'tp-rope', 'tp-feeding', 'tp-gibbon'],
    related: ['leuser-rainforest-trek', 'karst-lagoons-raja-ampat', 'toraja-highlands'],
  },

  'leuser-rainforest-trek': {
    intro:
      'Two nights camped in primary rainforest above Bukit Lawang, trekking with licensed guides in search of wild Sumatran orangutans, and floating home down the Bohorok River.',
    overview: [
      'Gunung Leuser National Park is one of the last places on Earth where orangutans live wild alongside tigers, elephants and rhinoceros. This trek starts in the riverside village of Bukit Lawang and climbs straight into steep, loud, beautiful forest.',
      'The walking is hard: muddy, root-tangled and humid. Your guides read the forest constantly, and sightings of orangutans, gibbons and Thomas’s leaf monkeys are frequent, though never promised.',
    ],
    highlights: [
      'Searching for wild Sumatran orangutans with licensed guides',
      'Two nights in riverside jungle camps',
      'Swimming holes on the Bohorok',
      'Tubing back down the river to the village',
    ],
    route: [
      { name: 'Medan, Kualanamu airport', coords: [3.6422, 98.8853], days: 'Days 1 and 4' },
      { name: 'Bukit Lawang', coords: [3.5528, 98.1197], days: 'Days 1 and 4' },
      { name: 'First river camp', coords: [3.536, 98.104], days: 'Day 2', approx: true },
      { name: 'Ridge and second camp', coords: [3.521, 98.087], days: 'Day 3', approx: true },
    ],
    days: [
      { title: 'To the edge of the forest', place: 'Medan to Bukit Lawang', text: 'Drive from Medan through plantations to Bukit Lawang on the Bohorok River. An afternoon walk around the village and a briefing with your guides.', effort: 'Around 4 hours of driving', meals: 'Lunch, dinner', overnight: 'Guesthouse, Bukit Lawang' },
      { title: 'Into the rainforest', photo: 'leuser-branch', place: 'Gunung Leuser National Park', text: 'Trek up into primary forest, moving slowly and quietly as your guides look for orangutans. Descend to a river camp for a swim and dinner by the fire.', effort: '5 to 6 hours of steep, slippery walking', meals: 'All meals', overnight: 'Jungle camp' },
      { title: 'Deeper in', place: 'Gunung Leuser National Park', text: 'A longer day climbing along ridges, with chances to see gibbons, hornbills and leaf monkeys, before dropping to a second camp on the river.', effort: '6 to 7 hours, demanding', meals: 'All meals', overnight: 'Jungle camp' },
      { title: 'Down the river', place: 'Bukit Lawang to Medan', text: 'A short morning walk, then float back to Bukit Lawang on tied rubber tubes. Lunch in the village and drive to Medan.', effort: 'Easy; tubing is optional', meals: 'Breakfast, lunch', overnight: 'None' },
    ],
    included: [
      'One night in a guesthouse and two nights camping',
      'All meals as listed and drinking water',
      'Licensed park guides and camp crew',
      'Tents, mats and camping equipment',
      'National park permits',
      'Private transfers from and to Medan',
    ],
    excluded: [...standardExcluded, 'Flights to and from Medan'],
    stays: [
      { name: 'Guesthouse, Bukit Lawang', nights: '1 night', text: 'A riverside guesthouse with fans, mosquito nets and private bathrooms.' },
      { name: 'Jungle camps', nights: '2 nights', text: 'Simple tarpaulin shelters on the riverbank with mats and mosquito nets. Washing is in the river.' },
    ],
    important: [
      { title: 'Fitness', text: 'This is a hard trek in heat and humidity, with steep, slippery climbs. Good fitness is essential.' },
      { title: 'Wildlife rules', text: 'Keep ten metres from orangutans and never feed them. Your guides manage any approach.' },
      { title: 'Leeches', text: 'Common after rain. Leech socks are provided.' },
    ],
    gallery: ['leuser-canopy', 'leuser-mother', 'leuser-branch', 'leuser-feeding'],
    related: ['sekonyer-river-klotok', 'rinjani-crater-rim', 'bromo-ijen-fire-and-sand'],
  },

  'toba-batak-highlands': {
    intro:
      'Six days around Lake Toba, the crater lake of a supervolcano in the Sumatran highlands, staying on Samosir and spending time with the Batak Toba communities who live around its shores.',
    overview: [
      'The journey starts at Silangit, drives along the southern shore through Balige and crosses by ferry to Samosir, the island in the middle of the lake. From a base near Tuktuk, the days move between Batak history, the weaving villages of the west coast and the high grassy ridges that look down on the caldera.',
      'It is a gentle journey: short walks, cool air and long evenings by the water. A Batak guide travels with you throughout, which makes the difference between seeing the villages and understanding them.',
    ],
    highlights: [
      'The tombs of the Sidabutar kings at Tomok',
      'The stone council chairs of Huta Siallagan',
      'An afternoon with ulos weavers near Pangururan',
      'Sunset walk on the ridge of Bukit Holbung',
      'The Sipiso-piso waterfall on the northern rim',
    ],
    route: [
      { name: 'Silangit airport', coords: [2.2598, 98.9919], days: 'Day 1' },
      { name: 'Balige', coords: [2.3337, 99.0662], days: 'Day 1' },
      { name: 'Ajibata ferry', coords: [2.6577, 98.9365], days: 'Days 1 and 5' },
      { name: 'Tuktuk, Samosir', coords: [2.6667, 98.8542], days: 'Days 1 to 4' },
      { name: 'Huta Siallagan, Ambarita', coords: [2.6889, 98.8358], days: 'Day 2', approx: true },
      { name: 'Pangururan', coords: [2.6111, 98.7031], days: 'Days 3 and 4' },
      { name: 'Bukit Holbung', coords: [2.5483, 98.7158], days: 'Day 3', approx: true },
      { name: 'Sipiso-piso waterfall', coords: [2.9175, 98.5197], days: 'Day 5' },
      { name: 'Medan, Kualanamu airport', coords: [3.6422, 98.8853], days: 'Day 6' },
    ],
    days: [
      { title: 'Across to Samosir', photo: 'toba-boats', place: 'Silangit to Tuktuk', text: 'Arrive at Silangit and drive along the south shore, stopping at the market town of Balige. Cross from Ajibata by ferry to Samosir and settle in by the water near Tuktuk.', effort: 'Around 2 hours of driving and a 45-minute ferry', meals: 'Lunch, dinner', overnight: 'Lakeside guesthouse, Tuktuk' },
      { title: 'Kings and councils', place: 'Tomok and Ambarita', text: 'With your Batak guide, visit the carved stone tombs of the Sidabutar kings at Tomok and the stone chairs of Huta Siallagan, where elders once met in council. The afternoon is free for swimming or a slow walk along the shore.', effort: 'Easy village walks', meals: 'All meals', overnight: 'Lakeside guesthouse, Tuktuk' },
      { title: 'Over the island', photo: 'toba-holbung', place: 'Pangururan and Bukit Holbung', text: 'Drive across Samosir’s uplands to the west coast and the hot springs near Pangururan. Late in the day, walk the grassy ridge of Bukit Holbung as the light falls across the lake.', effort: 'A 1 to 2 hour walk on open hillside', meals: 'All meals', overnight: 'Lakeside guesthouse, Tuktuk' },
      { title: 'Ulos and village life', place: 'Pangururan', text: 'Spend the morning with weaving families near Pangururan, learning how ulos are made and when they are given. Lunch in a village and an unhurried afternoon.', meals: 'All meals', overnight: 'Lakeside guesthouse, Tuktuk' },
      { title: 'The northern rim', place: 'Samosir to Sipiso-piso', text: 'Ferry back to the mainland and drive around the eastern and northern shore to the Sipiso-piso waterfall, which drops more than a hundred metres into a gorge at the head of the lake. Continue down from the highlands.', effort: 'Around 5 hours of driving with stops', meals: 'All meals', overnight: 'Hotel near Medan' },
      { title: 'Departure', place: 'Medan', text: 'Transfer to Kualanamu airport for onward flights.', meals: 'Breakfast', overnight: 'None' },
    ],
    included: [
      'Five nights in a lakeside guesthouse and a hotel near Medan',
      'All meals as listed',
      'Private vehicle and driver throughout, including ferry crossings',
      'Batak guide for the whole journey',
      'Village visit contributions and site entry',
    ],
    excluded: [...standardExcluded, 'Flights into Silangit and out of Medan', 'Ulos and purchases from weavers'],
    stays: [
      { name: 'Lakeside guesthouse, Tuktuk', nights: '4 nights', text: 'A small, family-run guesthouse with rooms facing the lake, private bathrooms with hot water and a jetty for swimming.' },
      { name: 'Hotel near Medan', nights: '1 night', text: 'A comfortable hotel within easy reach of Kualanamu airport.' },
    ],
    important: [
      { title: 'Sundays', text: 'Most Batak Toba are Christian. Village visits are planned around Sunday church.' },
      { title: 'Climate', text: 'The lake sits around 900 metres up. Evenings are cool and rain can arrive in any month.' },
      { title: 'Swimming', text: 'The lake is deep and cold away from the shore. Swim only where your guesthouse advises.' },
    ],
    gallery: ['toba-aerial', 'toba-holbung', 'toba-batak-roof', 'toba-caldera', 'toba-hills', 'toba-boats'],
    related: ['leuser-rainforest-trek', 'toraja-highlands', 'sumba-savanna-and-ikat'],
  },

  'wakatobi-reef-islands': {
    intro:
      'A week in Wakatobi National Park, off the southeastern tip of Sulawesi, based on a small island where the reef begins a few strokes from the beach.',
    overview: [
      'Wakatobi is far from anywhere, and its reefs show it: hard coral gardens and walls in remarkably good condition, partly thanks to communities that manage their own fishing grounds. Most days revolve around the water, snorkelling from the shore or by boat to sites chosen with the tide.',
      'The journey also spends time with the Bajau, who have long lived on and around the sea here. A visit to a stilt village is arranged through community guides and made by canoe, on the community’s terms.',
    ],
    highlights: [
      'Snorkelling the house reefs around Hoga',
      'Boat days to coral walls in the national park',
      'A canoe visit to a Bajau stilt village with community guides',
      'A forest and village walk on Kaledupa',
    ],
    route: [
      { name: 'Wangi-Wangi', coords: [-5.3236, 123.5394], days: 'Days 1, 2 and 7' },
      { name: 'Hoga Island', coords: [-5.466, 123.763], days: 'Days 2 to 6' },
      { name: 'Sampela Bajau village', coords: [-5.4825, 123.7395], days: 'Day 4', approx: true },
      { name: 'Kaledupa', coords: [-5.4886, 123.7186], days: 'Day 5', approx: true },
    ],
    days: [
      { title: 'Arrival in Wakatobi', place: 'Wangi-Wangi', text: 'Fly via Makassar or Kendari to Wangi-Wangi, the main island of the park, and settle into a guesthouse near the harbour.', meals: 'Dinner', overnight: 'Guesthouse, Wangi-Wangi' },
      { title: 'Out to Hoga', photo: 'waka-path', place: 'Hoga Island', text: 'Boat across to Hoga, a small island ringed by reef. First snorkel on the house reef in the afternoon.', effort: 'Around 2 hours by boat', meals: 'All meals', overnight: 'Island bungalows, Hoga' },
      { title: 'Coral walls', photo: 'waka-light', place: 'Wakatobi National Park', text: 'A boat day to the walls and coral gardens around Hoga and Kaledupa, with two or three snorkels chosen by tide and current.', effort: 'Snorkelling, sometimes in current', meals: 'All meals', overnight: 'Island bungalows, Hoga' },
      { title: 'The Bajau village', place: 'Sampela', text: 'With guides from the community, visit a Bajau stilt village built over the reef flat, travelling by canoe between the houses. A quiet afternoon back on Hoga.', meals: 'All meals', overnight: 'Island bungalows, Hoga' },
      { title: 'Kaledupa', place: 'Kaledupa', text: 'Cross to Kaledupa for a walk through village gardens and forest, and time with weavers who make the island’s traditional cloth.', effort: 'Easy walking in heat', meals: 'All meals', overnight: 'Island bungalows, Hoga' },
      { title: 'A last day on the reef', place: 'Hoga Island', text: 'An unscheduled day: snorkel from the beach, take a boat to a favourite site, or simply rest in the shade.', meals: 'All meals', overnight: 'Island bungalows, Hoga' },
      { title: 'Departure', place: 'Hoga to Wangi-Wangi', text: 'Boat back to Wangi-Wangi for the flight out.', meals: 'Breakfast', overnight: 'None' },
    ],
    included: [
      'Six nights in a guesthouse and island bungalows',
      'All meals as listed and drinking water',
      'Boat transfers and boat days with captain and guide',
      'Wakatobi National Park entry',
      'Community guides and village contributions',
      'Snorkelling equipment',
    ],
    excluded: [...standardExcluded, 'Flights to and from Wangi-Wangi', 'Scuba diving (can be arranged locally)'],
    stays: [
      { name: 'Guesthouse, Wangi-Wangi', nights: '1 night', text: 'A simple guesthouse with private bathrooms near the harbour.' },
      { name: 'Island bungalows, Hoga', nights: '5 nights', text: 'Wooden bungalows a short walk from the beach, with fans, mosquito nets and shared or private bathrooms. Power runs in the evening.' },
    ],
    important: [
      { title: 'Flights', text: 'Flights to Wangi-Wangi are small and infrequent. Plan a spare day on either side.' },
      { title: 'Cash', text: 'There are very few ATMs in the islands. Bring enough rupiah for the week.' },
      { title: 'Village visits', text: 'Bajau villages are homes. Visits follow the community guides’ lead, including on photography.' },
    ],
    gallery: ['waka-reef', 'waka-anemone', 'waka-path', 'waka-shallows', 'waka-school', 'waka-light'],
    related: ['karst-lagoons-raja-ampat', 'komodo-by-phinisi', 'banda-nutmeg-islands'],
  },

  'banda-nutmeg-islands': {
    intro:
      'A week in the original Spice Islands: the old town and forts of Banda Neira, the nutmeg groves of Banda Besar, a dawn climb up Gunung Api and reefs a short swim from the harbour.',
    overview: [
      'Getting to Banda is part of the story. From Ambon it is a long day on the water, and when the islands finally appear, the volcano rising from the strait, it is easy to imagine how they looked to traders four centuries ago.',
      'Once there, the pace slows right down. We stay in a heritage guesthouse in Banda Neira and spend the days between history, nutmeg and the sea, with buffer days on both sides because boats here run on the weather’s timetable.',
    ],
    highlights: [
      'Benteng Belgica and the colonial town of Banda Neira',
      'Walking the nutmeg perken of Banda Besar with growers',
      'A dawn climb up Gunung Api',
      'Snorkelling the lava-flow reef and the coral walls off Pulau Ai',
    ],
    route: [
      { name: 'Ambon', coords: [-3.6954, 128.1814], days: 'Days 1 and 7' },
      { name: 'Banda Neira', coords: [-4.5253, 129.8963], days: 'Days 2 to 6' },
      { name: 'Gunung Api', coords: [-4.521, 129.871], days: 'Day 4' },
      { name: 'Lonthoir, Banda Besar', coords: [-4.5456, 129.91], days: 'Day 5', approx: true },
      { name: 'Pulau Ai', coords: [-4.52, 129.77], days: 'Day 6' },
      { name: 'Pulau Run', coords: [-4.55, 129.68], days: 'Day 6' },
    ],
    days: [
      { title: 'Ambon', place: 'Ambon', text: 'Arrive in Ambon and settle in. An evening walk along the waterfront.', meals: 'Dinner', overnight: 'Hotel, Ambon' },
      { title: 'Across the Banda Sea', place: 'Ambon to Banda Neira', text: 'A long day by fast boat across the Banda Sea, arriving at Banda Neira in the afternoon, with Gunung Api rising straight out of the strait.', effort: 'Around 6 hours at sea', meals: 'All meals', overnight: 'Heritage guesthouse, Banda Neira' },
      { title: 'The old town', place: 'Banda Neira', text: 'Walk the town with a local guide: Benteng Belgica, the old church, the perkenier mansions and the house where Hatta and Sjahrir lived in exile.', effort: 'Easy walking', meals: 'All meals', overnight: 'Heritage guesthouse, Banda Neira' },
      { title: 'Gunung Api', place: 'Gunung Api', text: 'Cross the strait at dawn and climb the volcano for a view over the whole archipelago. In the afternoon, snorkel the reef that has grown over the 1988 lava flow.', effort: 'A steep 2 to 3 hour climb on loose ground', meals: 'All meals', overnight: 'Heritage guesthouse, Banda Neira' },
      { title: 'Nutmeg on Banda Besar', place: 'Lonthoir', text: 'Walk through the shaded perken of Banda Besar with a grower, see nutmeg and mace being sorted and dried, and climb the old stairway at Lonthoir.', meals: 'All meals', overnight: 'Heritage guesthouse, Banda Neira' },
      { title: 'Ai and Run', place: 'Pulau Ai and Pulau Run', text: 'A day by boat to Pulau Ai for snorkelling on its coral walls, and on to Run, the tiny island the Dutch kept when they gave up Manhattan.', effort: 'Snorkelling, boat transfers', meals: 'All meals', overnight: 'Heritage guesthouse, Banda Neira' },
      { title: 'Return to Ambon', place: 'Banda Neira to Ambon', text: 'Boat or small flight back to Ambon, weather permitting, for onward travel the next day.', meals: 'Breakfast', overnight: 'None' },
    ],
    included: [
      'Six nights in Ambon and a heritage guesthouse in Banda Neira',
      'All meals as listed',
      'Fast-boat tickets Ambon to Banda Neira and return',
      'Local guides in Banda and boat hire for island days',
      'Snorkelling equipment',
    ],
    excluded: [...standardExcluded, 'Flights to and from Ambon', 'Extra nights if boats are delayed'],
    stays: [
      { name: 'Hotel, Ambon', nights: '1 night', text: 'A simple, comfortable hotel near the harbour.' },
      { name: 'Heritage guesthouse, Banda Neira', nights: '5 nights', text: 'Rooms in an old colonial house with high ceilings, a veranda and a garden facing the strait.' },
    ],
    important: [
      { title: 'Transport', text: 'Boats and flights to Banda are irregular and depend on the weather. Allow buffer days.' },
      { title: 'Season', text: 'Seas are rough from June to August; this journey runs from October to December and in March and April.' },
      { title: 'Customs', text: 'The islands are conservative. Dress modestly in town and around mosques.' },
    ],
    gallery: ['banda-gunung-api', 'banda-neira', 'banda-gunung-api-tall', 'ambon-bay', 'ambon-hills'],
    related: ['karst-lagoons-raja-ampat', 'sumba-savanna-and-ikat', 'flores-overland'],
  },
};

export const getItinerary = (slug: string) => itineraries[slug];
