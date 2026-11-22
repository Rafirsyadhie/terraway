import type { LatLng } from '../lib/geo';
import type { PhotoKey } from '../lib/photos';
import type { ExperienceSlug } from './experiences';
import { categoryName, regionName, type CategorySlug, type RegionSlug } from './taxonomy';

export interface SeasonMonths {
  best: number[];
  /** good for a particular reason (green hills, a festival, still possible year-round) */
  good?: number[];
  /** closed to visitors */
  closed?: number[];
}

const span = (from: number, to: number) => {
  const out: number[] = [];
  for (let m = from; ; m = (m % 12) + 1) {
    out.push(m);
    if (m === to) return out;
  }
};

export interface Destination {
  slug: string;
  name: string;
  region: RegionSlug;
  /** province or island, shown with the region */
  area: string;
  categories: CategorySlug[];
  /** the place the coordinates label refers to */
  anchor: string;
  coords: LatLng;
  /** one line for cards */
  summary: string;
  /** opening paragraph on the detail page */
  intro: string;
  overview: string[];
  highlights: { title: string; text: string }[];
  hero: PhotoKey;
  card: PhotoKey;
  gallery: PhotoKey[];
  experiences: ExperienceSlug[];
  facts: { bestTime: string; gettingThere: string; time: string; terrain: string };
  /** the best-time line as months (1-12), drawn as a calendar strip; must agree with facts.bestTime */
  months: SeasonMonths;
  notes: string[];
  related: string[];
}

export const destinations: Destination[] = [
  {
    slug: 'raja-ampat',
    name: 'Raja Ampat',
    region: 'papua',
    area: 'Southwest Papua',
    categories: ['islands', 'ocean'],
    anchor: 'Piaynemo',
    coords: [-0.5625, 130.2736],
    summary: 'Limestone islets, quiet homestays and some of the richest reefs on the planet, at the western tip of New Guinea.',
    intro:
      'Raja Ampat is roughly fifteen hundred islands scattered off the Bird’s Head Peninsula, where karst towers rise out of shallow green lagoons and the reefs below hold more species of coral than anywhere else that has been surveyed.',
    overview: [
      'Most visitors come for the water, and rightly so: drift along a reef wall at Cape Kri or Arborek and the fish are simply everywhere. But the islands themselves are just as memorable. From the viewpoint at Piaynemo the lagoons look like a map someone has spilled ink on, and in the villages of Waigeo the homestays are run by families who have fished these channels for generations.',
      'Distances are large and the boat rides can be long, so we plan Raja Ampat slowly, with two or three bases rather than a new bed every night. That leaves time for the mornings that matter: a paddle through a mangrove channel at first light, birds of paradise calling in the forest behind the village, an afternoon with nothing to do but snorkel off the jetty.',
    ],
    highlights: [
      { title: 'Reefs without rival', text: 'Coral gardens, manta cleaning stations and reef walls a short swim from shore, most of them inside a regency-wide marine protected area.' },
      { title: 'Karst from above', text: 'The climb to the Piaynemo lookout takes twenty minutes on wooden steps and repays it with the view that has come to define the region.' },
      { title: 'Village homestays', text: 'Simple stilt bungalows run by Papuan families, where meals are whatever came in on the boat and the house reef starts at the ladder.' },
    ],
    hero: 'raja-piaynemo',
    card: 'raja-aerial',
    gallery: ['raja-piaynemo', 'raja-cave', 'raja-shore', 'raja-phinisi', 'raja-aerial', 'raja-lagoon'],
    experiences: ['island-ocean', 'remote-escapes'],
    months: { best: span(10, 4) },
    facts: {
      bestTime: 'October to April, when seas are calmest',
      gettingThere: 'Fly to Sorong, then a two-hour fast ferry to Waisai',
      time: '7 to 10 days',
      terrain: 'Boat transfers, snorkelling, short island walks',
    },
    notes: [
      'Every visitor buys a Raja Ampat marine park entry permit on arrival; it funds the local patrols.',
      'Bring reef-safe sunscreen and a rash vest. Most homestays have limited power and no air conditioning.',
      'Mobile signal is patchy away from Waisai, so download what you need before you go.',
    ],
    related: ['wakatobi', 'banda-islands', 'komodo'],
  },
  {
    slug: 'komodo',
    name: 'Komodo National Park',
    region: 'bali-nusa-tenggara',
    area: 'East Nusa Tenggara',
    categories: ['islands', 'wilderness', 'ocean'],
    anchor: 'Padar Island',
    coords: [-8.6537, 119.5847],
    summary: 'Dragon country: bare golden hills, pink-sand coves and fast, clear water between Flores and Sumbawa.',
    intro:
      'Between Sumbawa and Flores, a cluster of dry, steep islands is home to the Komodo dragon, the largest lizard alive, and to some of the strongest currents and most colourful reefs in Indonesia.',
    overview: [
      'The park was created in 1980 to protect the dragons, and walking among them with a ranger on Rinca or Komodo is the experience most people come for. It is an odd, slightly prehistoric feeling: the animals are calm until they are not, and the rangers carry forked sticks for a reason.',
      'Above the water the landscape is just as striking. Padar’s ridgeline divides three bays of different colours, and the climb at sunrise is one of the best short walks in the country. Below the water, the currents that make the park challenging for divers also feed manta rays, turtles and reef sharks. We travel the park by phinisi, the traditional two-masted boat, sleeping on board in quiet anchorages after the day boats leave.',
    ],
    highlights: [
      { title: 'Walking with dragons', text: 'Ranger-led walks on Rinca and Komodo islands, timed for the cooler morning hours when the animals are most active.' },
      { title: 'Padar at first light', text: 'A steep half-hour climb to the ridge for the view across three bays, before the heat and the crowds arrive.' },
      { title: 'Nights at anchor', text: 'Sleeping on a phinisi in a sheltered bay, with flying foxes crossing the sky at dusk.' },
    ],
    hero: 'komodo-padar',
    card: 'komodo-dragon',
    gallery: ['komodo-padar', 'komodo-dragon-shore', 'komodo-pink', 'komodo-sandbar', 'komodo-padar-green', 'phinisi-sunset'],
    experiences: ['island-ocean', 'wild-wilderness'],
    months: { best: span(4, 12), good: [3] },
    facts: {
      bestTime: 'April to December; March to June for green hills',
      gettingThere: 'Direct flights from Bali or Jakarta to Labuan Bajo',
      time: '4 to 6 days',
      terrain: 'Boat-based, steep short hikes, snorkelling in current',
    },
    notes: [
      'Dragon walks are only allowed with park rangers. Keep the distance they set, and tell them beforehand if you are menstruating, as a precaution they take seriously.',
      'Currents can be strong; snorkel and dive sites are chosen each day with the tide.',
      'Padar is steep and loose in places. Shoes with grip matter more than fitness.',
    ],
    related: ['flores-highlands', 'mount-rinjani', 'sumba'],
  },
  {
    slug: 'flores-highlands',
    name: 'Flores Highlands',
    region: 'bali-nusa-tenggara',
    area: 'East Nusa Tenggara',
    categories: ['culture', 'mountains'],
    anchor: 'Wae Rebo',
    coords: [-8.7686, 120.2846],
    summary: 'Cloud-forest villages, coffee hills and the three coloured crater lakes of Kelimutu along the spine of Flores.',
    intro:
      'Most people see Flores from the deck of a boat in Labuan Bajo. Drive inland and the island changes completely: volcanic ridges, rice terraces shaped like spiders’ webs, and villages that still build their houses the way their grandparents did.',
    overview: [
      'Wae Rebo sits in a high valley in Manggarai, reached on foot from the last road at Denge. Its seven conical mbaru niang houses were rebuilt with community support and recognised by UNESCO for heritage conservation in 2012. Guests sleep in one of them on woven mats, and the welcome ceremony at the drum house comes before anything else.',
      'Further east, near Moni, the summit of Kelimutu holds three crater lakes that shift between turquoise, green, brown and nearly black as minerals and gases in the water change. Local belief holds that the lakes are resting places for souls. Arriving at the rim before sunrise, with mist pouring out of the craters, is the reason to make the long drive across the island.',
    ],
    highlights: [
      { title: 'A night in Wae Rebo', text: 'A three to four hour forest walk up to the village, then a night in a mbaru niang with the family who keeps it.' },
      { title: 'Kelimutu before dawn', text: 'Three crater lakes of different colours, seen from the rim as the cloud lifts.' },
      { title: 'The trans-Flores road', text: 'Coffee gardens, bamboo villages around Bajawa and stops for hot springs on a road few visitors drive end to end.' },
    ],
    hero: 'flores-waerebo',
    card: 'flores-waerebo-roof',
    gallery: ['flores-waerebo', 'flores-kelimutu', 'flores-waerebo-cloud', 'flores-kelimutu-dawn', 'flores-waerebo-roof', 'flores-kelimutu-cliff'],
    experiences: ['culture-heritage', 'mountains-highlands', 'remote-escapes'],
    months: { best: span(5, 10) },
    facts: {
      bestTime: 'May to October; Kelimutu is clearest in the dry season',
      gettingThere: 'Fly into Labuan Bajo, travel overland east, fly out from Ende or Maumere',
      time: '6 to 9 days',
      terrain: 'Long drives on winding roads, a moderate village hike',
    },
    notes: [
      'Wae Rebo asks visitors to arrive before dark and to join the welcome ritual before taking photographs.',
      'Highland nights are cold, around 12 to 15°C. Pack a warm layer.',
      'The road across Flores is slow and mountainous; motion sickness tablets help.',
    ],
    related: ['komodo', 'sumba', 'tana-toraja'],
  },
  {
    slug: 'mount-rinjani',
    name: 'Mount Rinjani',
    region: 'bali-nusa-tenggara',
    area: 'Lombok, West Nusa Tenggara',
    categories: ['mountains'],
    anchor: 'Rinjani summit',
    coords: [-8.4115, 116.4573],
    summary: 'Indonesia’s second-highest volcano, with a crater lake, hot springs and a summit at 3,726 metres.',
    intro:
      'Rinjani rises straight out of northern Lombok to 3,726 metres. Inside its caldera lies Segara Anak, a crescent lake around two thousand metres up, with a young volcanic cone, Barujari, still smoking at its edge.',
    overview: [
      'Trekking Rinjani is a real undertaking. Routes climb from the villages of Senaru or Sembalun to the crater rim, drop to the lake and its hot springs, and for those who want it, push on to the summit in the dark for sunrise over Bali, Sumbawa and the shadow of the mountain itself thrown across the clouds.',
      'The mountain is sacred to both the Sasak and Balinese Hindu communities, and it is a national park and part of a UNESCO Global Geopark. We work with porter teams who carry fair loads and are paid fairly, and we carry all rubbish down. The park closes in the rainiest months, usually from January to March.',
    ],
    highlights: [
      { title: 'Crater rim camps', text: 'Tents on the rim at Plawangan with the lake far below and the summit ridge glowing at sunset.' },
      { title: 'Segara Anak', text: 'A swim in the natural hot springs below the lake after a long descent on the caldera wall.' },
      { title: 'Summit sunrise', text: 'An optional pre-dawn climb on loose scree to the top of Lombok, for those with the legs for it.' },
    ],
    hero: 'rinjani-lake',
    card: 'rinjani-shadow',
    gallery: ['rinjani-lake', 'rinjani-shadow', 'rinjani-rim', 'rinjani-trail', 'rinjani-camp', 'rinjani-sembalun', 'rinjani-summit-view'],
    experiences: ['mountains-highlands'],
    months: { best: span(4, 12), closed: span(1, 3) },
    facts: {
      bestTime: 'April to December; the park usually closes January to March',
      gettingThere: 'Fly to Lombok, then about three hours by road to Sembalun or Senaru',
      time: '3 to 4 days on the mountain',
      terrain: 'Steep, loose volcanic trail; long days with large elevation gain',
    },
    notes: [
      'Night temperatures on the rim can fall close to freezing. A proper sleeping bag is provided; a warm jacket is yours to bring.',
      'Summit day starts around 2am and is the hardest part. It is optional, and plenty of trekkers choose the lake instead.',
      'Trekking permits are registered in advance with the national park.',
    ],
    related: ['east-java-volcanoes', 'flores-highlands', 'komodo'],
  },
  {
    slug: 'sumba',
    name: 'Sumba',
    region: 'bali-nusa-tenggara',
    area: 'East Nusa Tenggara',
    categories: ['culture', 'islands'],
    anchor: 'Bukit Wairinding',
    coords: [-9.776, 120.267],
    summary: 'Rolling savanna, megalithic tombs and villages of towering thatched roofs on an island that still follows its ancestors.',
    intro:
      'Sumba is an hour’s flight from Bali and feels a world away. The east is dry grassland that turns gold in the long dry season; the west is greener, hillier, and dotted with villages whose clan houses carry roofs taller than the houses themselves.',
    overview: [
      'Many Sumbanese still follow Marapu, a belief system centred on the ancestors, and its marks are everywhere: carved stone tombs in front of houses, buffalo horns hung on verandas, and ceremonies that set the rhythm of the year. In West Sumba the Pasola, a mounted spear-throwing contest between villages, takes place in February and March when the nyale sea worms appear on the beaches.',
      'In East Sumba, villages around Waingapu are known for hinggi ikat, cloth dyed thread by thread in indigo and red from roots and leaves, a process that can take months for a single piece. Between the villages are wide horizons: the hills of Wairinding at dawn, the lagoon at Weekuri, waterfalls stepping down through limestone in the forest.',
    ],
    highlights: [
      { title: 'Ikat in East Sumba', text: 'Time with weaving families who still dye with indigo and morinda root, and the patience to watch a pattern emerge.' },
      { title: 'Ancestral villages', text: 'Visits to hilltop villages in the west, guided by people from the community who explain the houses and tombs.' },
      { title: 'Savanna light', text: 'Sunrise on the folded hills of Wairinding, where horses and cattle graze the ridges.' },
    ],
    hero: 'sumba-wairinding',
    card: 'sumba-village',
    gallery: ['sumba-wairinding', 'sumba-village', 'sumba-horses', 'sumba-hills', 'sumba-lagoon', 'sumba-river'],
    experiences: ['culture-heritage', 'remote-escapes'],
    months: { best: span(5, 10), good: [2, 3] },
    facts: {
      bestTime: 'May to October for golden savanna; February to March for Pasola',
      gettingThere: 'Fly from Bali to Waingapu in the east or Tambolaka in the west',
      time: '5 to 7 days',
      terrain: 'Driving between villages, easy walks, warm and dry',
    },
    notes: [
      'Villages expect visitors to arrive with a local guide and to ask before photographing people, houses or tombs.',
      'Pasola dates are set each year by village elders from the lunar calendar, so they are confirmed only weeks ahead.',
      'Distances are longer than they look. The island is roughly the size of Bali and Lombok together.',
    ],
    related: ['flores-highlands', 'komodo', 'tana-toraja'],
  },
  {
    slug: 'east-java-volcanoes',
    name: 'Bromo and Ijen',
    region: 'java',
    area: 'East Java',
    categories: ['mountains'],
    anchor: 'Mount Bromo',
    coords: [-7.9425, 112.953],
    summary: 'A sea of sand inside an ancient caldera, and a crater lake where sulphur burns blue before dawn.',
    intro:
      'East Java is volcano country. In the Tengger caldera, Bromo smokes in the middle of a flat sea of sand, with Semeru, Java’s highest peak, venting behind it. A day’s drive east, the Ijen crater holds one of the most acidic lakes on Earth.',
    overview: [
      'The classic Bromo sunrise is watched from the caldera rim, as mist fills the sand sea and the cones of Bromo and Batok appear out of it. We go to quieter viewpoints when we can, then cross the sand on foot to climb the steps to Bromo’s crater lip. The Tengger people who live here hold Bromo sacred, and during Yadnya Kasada they climb to the crater with offerings.',
      'Ijen is a night walk. Starting in the early hours, the trail climbs to the rim and then down into the crater, where escaping sulphur gas ignites in blue flames visible only in darkness. At dawn the turquoise lake appears, and so do the miners who still carry baskets of sulphur up the crater wall by hand.',
    ],
    highlights: [
      { title: 'Into the sand sea', text: 'Crossing the caldera floor on foot and climbing to Bromo’s rim to look straight down into the vent.' },
      { title: 'Blue fire at Ijen', text: 'A pre-dawn descent into the crater, with gas masks, to see burning sulphur and then the lake at first light.' },
      { title: 'Tengger villages', text: 'Nights in the highland village of Cemoro Lawang, among vegetable terraces and cold mountain air.' },
    ],
    hero: 'bromo-sunrise',
    card: 'bromo-dawn-tall',
    gallery: ['bromo-sunrise', 'ijen-fire', 'bromo-mist', 'ijen-lake', 'bromo-caldera', 'ijen-walkers'],
    experiences: ['mountains-highlands'],
    months: { best: span(4, 10) },
    facts: {
      bestTime: 'April to October; mornings are clearest',
      gettingThere: 'Fly to Surabaya or Malang; leave via Banyuwangi for Bali',
      time: '4 to 5 days',
      terrain: 'Early starts, short steep climbs, cold pre-dawn temperatures',
    },
    notes: [
      'Ijen closes without notice when gas levels are high. We keep a spare morning in the plan for that reason.',
      'Gas masks are provided for the crater floor. Anyone with asthma or heart conditions should stay on the rim.',
      'Bromo mornings are around 5 to 10°C. Gloves and a hat are worth packing.',
    ],
    related: ['mount-rinjani', 'flores-highlands', 'gunung-leuser'],
  },
  {
    slug: 'tana-toraja',
    name: 'Tana Toraja',
    region: 'sulawesi',
    area: 'South Sulawesi',
    categories: ['culture', 'mountains'],
    anchor: 'Rantepao',
    coords: [-2.969, 119.898],
    summary: 'Boat-roofed houses, cliff graves and a culture that treats death as the greatest celebration of life.',
    intro:
      'High in the mountains of South Sulawesi, the Toraja live among rice terraces and bamboo groves in villages of tongkonan, ancestral houses whose sweeping roofs curve up at both ends like the prows of boats.',
    overview: [
      'Toraja is best known for its funerals. A rambu solo can take place months or years after a death, once the family has gathered and saved, and it may last several days, with processions, buffalo sacrifice and hundreds of guests. Visitors are often welcomed if they come with a local guide, dress respectfully and bring a small gift for the family, as any Torajan guest would.',
      'Between ceremonies the landscape does the talking. Effigies called tau tau look out from cliff balconies at Lemo, coffins rest in the caves at Londa, and from Batutumonga the view falls away over terraces to the valley below. Walking between villages on narrow paths is the best way to see it, stopping for Toraja coffee in a family kitchen.',
    ],
    highlights: [
      { title: 'Village walks', text: 'Day walks along terrace walls and through bamboo to villages that see few visitors.' },
      { title: 'Cliff graves and caves', text: 'The tau tau galleries of Lemo and the burial caves of Londa, visited with a guide who can explain them.' },
      { title: 'Ceremony, by invitation', text: 'Where a family welcomes guests, a few hours at a funeral or house ceremony, attended with care.' },
    ],
    hero: 'toraja-valley',
    card: 'toraja-roofs',
    gallery: ['toraja-tongkonan', 'toraja-taotao', 'toraja-valley', 'toraja-mist', 'toraja-buffalo', 'toraja-roofs'],
    experiences: ['culture-heritage'],
    months: { best: span(6, 9) },
    facts: {
      bestTime: 'June to September, when many ceremonies follow the harvest',
      gettingThere: 'Fly to Makassar, then a scenic eight-hour drive or a short connecting flight',
      time: '4 to 6 days',
      terrain: 'Gentle hill walks on village paths; cool highland climate',
    },
    notes: [
      'Funerals are family events. Wear dark, modest clothing and follow your guide on where to sit and when to leave.',
      'Bringing sugar or cigarettes for the host family is the local custom for guests.',
      'Sacrifice is part of some ceremonies and can be confronting; your guide will tell you what to expect.',
    ],
    related: ['flores-highlands', 'sumba', 'wakatobi'],
  },
  {
    slug: 'wakatobi',
    name: 'Wakatobi',
    region: 'sulawesi',
    area: 'Southeast Sulawesi',
    categories: ['ocean', 'islands'],
    anchor: 'Hoga Island',
    coords: [-5.466, 123.763],
    summary: 'Fringing reefs, seagrass shallows and Bajau stilt villages in a remote marine national park.',
    intro:
      'Wakatobi takes its name from its four main islands, Wangi-Wangi, Kaledupa, Tomia and Binongko. Together they form a national park off the southeastern arm of Sulawesi, with reefs that drop straight off the beach into deep blue water.',
    overview: [
      'The reefs here are in remarkably good shape, partly because of distance and partly because communities have worked to manage their own fishing grounds. Snorkelling is extraordinary straight from shore, and the walls off Hoga and Tomia are famous among divers for their hard corals and visibility.',
      'The Bajau, often called sea nomads, have long lived on and around the water here. In villages built on stilts over the reef flat, life is conducted by canoe. Spending time in these communities, with a local guide, is as much a part of Wakatobi as the reef.',
    ],
    highlights: [
      { title: 'House reefs', text: 'Some of the healthiest coral in Indonesia, reached by stepping off the beach.' },
      { title: 'Bajau villages', text: 'Stilt villages over the water, visited by canoe with guides from the community.' },
      { title: 'Island time', text: 'No crowds, little traffic and long, quiet evenings on the jetty.' },
    ],
    hero: 'waka-reef',
    card: 'waka-anemone',
    gallery: ['waka-reef', 'waka-anemone', 'waka-shallows', 'waka-path', 'waka-light', 'waka-school'],
    experiences: ['island-ocean', 'remote-escapes'],
    months: { best: [...span(4, 6), ...span(9, 12)] },
    facts: {
      bestTime: 'April to June and September to December for the calmest water',
      gettingThere: 'Fly via Makassar or Kendari to Wangi-Wangi, then by boat',
      time: '6 to 9 days',
      terrain: 'Snorkelling and diving, boat transfers, flat island walks',
    },
    notes: [
      'Flights to Wangi-Wangi are small and infrequent. Leave a day spare on either side.',
      'Bajau villages are homes, not attractions. Visits are arranged through community guides.',
      'There are few ATMs; bring enough cash in rupiah for your stay.',
    ],
    related: ['raja-ampat', 'banda-islands', 'tana-toraja'],
  },
  {
    slug: 'tanjung-puting',
    name: 'Tanjung Puting',
    region: 'kalimantan',
    area: 'Central Kalimantan',
    categories: ['wilderness'],
    anchor: 'Camp Leakey',
    coords: [-2.756, 111.946],
    summary: 'A slow boat up a black-water river into peat-swamp forest, home to wild and rehabilitated orangutans.',
    intro:
      'On the south coast of Borneo, the Sekonyer River winds into the peat-swamp and lowland forests of Tanjung Puting National Park. The way in is by klotok, a wooden river boat that becomes your home for the journey.',
    overview: [
      'Tanjung Puting is closely tied to Camp Leakey, the research station founded in 1971 by primatologist Biruté Galdikas, which has studied and rehabilitated orangutans ever since. Today rangers put out food at a few stations each afternoon, and orangutans from the surrounding forest, some once orphaned, some born wild, may or may not come in. Nothing is guaranteed, which is exactly as it should be.',
      'The river is half the experience. Proboscis monkeys settle in the trees along the banks at dusk, kingfishers dart ahead of the bow, and at night you sleep on deck under a mosquito net while the forest hums. The tributary leading to Camp Leakey turns tea-black with tannins, its surface still as a mirror.',
    ],
    highlights: [
      { title: 'Life on a klotok', text: 'Three days on the river with a cook, a captain and a guide, sleeping on deck under the forest canopy.' },
      { title: 'Orangutans, on their terms', text: 'Afternoons at the feeding stations of Tanjung Harapan, Pondok Tanggui and Camp Leakey, where wild visits are never promised.' },
      { title: 'River dusk', text: 'Proboscis monkeys gathering in the riverside trees, and fireflies once the engine stops.' },
    ],
    hero: 'tp-mother',
    card: 'tp-rope',
    gallery: ['tp-mother', 'tp-rope', 'klotok-river', 'tp-feeding', 'tp-gibbon'],
    experiences: ['wild-wilderness'],
    months: { best: span(5, 10) },
    facts: {
      bestTime: 'May to October; the dry season brings clearer river travel',
      gettingThere: 'Fly via Jakarta or Surabaya to Pangkalan Bun, then 20 minutes to Kumai harbour',
      time: '3 to 4 days',
      terrain: 'Boat-based with short, flat forest walks; hot and humid',
    },
    notes: [
      'Keep at least ten metres from orangutans, never feed them, and stay away if you have a cold: they catch human illnesses.',
      'Peat fires can cause haze late in severe dry seasons. We watch conditions and adjust dates if needed.',
      'Insect repellent, long sleeves and a head torch are essentials on the boat.',
    ],
    related: ['gunung-leuser', 'raja-ampat', 'tana-toraja'],
  },
  {
    slug: 'gunung-leuser',
    name: 'Gunung Leuser',
    region: 'sumatra',
    area: 'North Sumatra and Aceh',
    categories: ['wilderness', 'mountains'],
    anchor: 'Bukit Lawang',
    coords: [3.5528, 98.1197],
    summary: 'Primary rainforest on the edge of the Bohorok River, one of the last places where Sumatran orangutans live wild.',
    intro:
      'Gunung Leuser National Park covers a vast stretch of northern Sumatra, from the coast to mountains over three thousand metres high. It is one of the few places on Earth where orangutans, tigers, elephants and rhinoceros still share the same forest.',
    overview: [
      'Bukit Lawang, a riverside village on the park’s eastern edge, began as an orangutan rehabilitation centre in 1973. The centre has long since closed, but many of the orangutans released here, and their offspring, still live in the surrounding forest. Trekking with licensed guides from the village, sightings are frequent, though always on the animals’ terms.',
      'Treks range from a few hours to several days, with nights camped beside the river. The forest is steep, muddy and loud with gibbons and hornbills. Many treks end the traditional way, floating back down the Bohorok on tied-together rubber tubes.',
    ],
    highlights: [
      { title: 'Jungle trekking', text: 'Guided walks into primary forest with a good chance of seeing Sumatran orangutans, gibbons and Thomas’s leaf monkeys.' },
      { title: 'River camps', text: 'Simple camps on the Bohorok, swimming holes and a cook who makes far too much food.' },
      { title: 'A village on the edge', text: 'Guesthouses in Bukit Lawang run by families who have guided in the park for decades.' },
    ],
    hero: 'leuser-canopy',
    card: 'leuser-mother',
    gallery: ['leuser-canopy', 'leuser-mother', 'leuser-branch', 'leuser-feeding'],
    experiences: ['wild-wilderness'],
    months: { best: span(2, 6), good: [1, ...span(7, 12)] },
    facts: {
      bestTime: 'Year-round; drier from February to June',
      gettingThere: 'Fly to Medan (Kualanamu), then three to four hours by road',
      time: '3 to 5 days',
      terrain: 'Steep, slippery forest trails; high humidity',
    },
    notes: [
      'Only licensed guides may lead treks into the park, and group sizes are kept small.',
      'Keep ten metres from orangutans and never feed them. Some semi-habituated animals will approach; your guide will manage it.',
      'Leeches appear after rain. Leech socks are cheap and worth it.',
    ],
    related: ['tanjung-puting', 'lake-toba', 'east-java-volcanoes'],
  },
  {
    slug: 'lake-toba',
    name: 'Lake Toba',
    region: 'sumatra',
    area: 'North Sumatra',
    categories: ['culture', 'mountains'],
    anchor: 'Tuktuk, Samosir',
    coords: [2.6667, 98.8542],
    summary: 'A vast crater lake in the Sumatran highlands, with an island in the middle and the villages of the Batak Toba around its shores.',
    intro:
      'Lake Toba fills the caldera of a supervolcano that erupted around 74,000 years ago. It is roughly a hundred kilometres long, ringed by steep green walls, and holds an island, Samosir, about the size of Singapore.',
    overview: [
      'This is the homeland of the Batak Toba, and their culture is everywhere around the lake: houses with sweeping saddle-shaped roofs, carved stone tombs of old kings at Tomok, and the stone chairs of Huta Siallagan, where village councils once met. Ulos cloth, woven on backstrap looms, is still given at every important moment of life, from birth to burial.',
      'The pace is slow and the air is cool, about nine hundred metres above the sea. We base ourselves on Samosir, cross the island to the hot springs and weaving villages around Pangururan, walk the grassy ridge of Bukit Holbung, and leave by the northern rim, where the Sipiso-piso waterfall drops into a gorge above the lake.',
    ],
    highlights: [
      { title: 'Batak villages of Samosir', text: 'The royal tombs at Tomok and the stone council chairs at Huta Siallagan, explained by a Batak guide.' },
      { title: 'Ulos weaving', text: 'An afternoon with weavers near Pangururan, where the cloth that marks every Batak ceremony is still made by hand.' },
      { title: 'The caldera from above', text: 'A walk along Bukit Holbung’s grassy ridges, with the whole of the lake laid out below.' },
    ],
    hero: 'toba-aerial',
    card: 'toba-batak-roof',
    gallery: ['toba-aerial', 'toba-holbung', 'toba-batak-roof', 'toba-caldera', 'toba-mist', 'toba-boats'],
    experiences: ['culture-heritage', 'mountains-highlands'],
    months: { best: span(5, 9) },
    facts: {
      bestTime: 'May to September, the drier months',
      gettingThere: 'Fly to Silangit, or to Medan and drive about five hours; ferry to Samosir',
      time: '4 to 6 days',
      terrain: 'Easy walks and gentle hills; cool highland climate',
    },
    notes: [
      'Most of the Batak Toba are Christian, and Sunday is a day of church and rest in the villages.',
      'Ferries to Samosir run frequently from Parapat and Ajibata; the last crossings are in the early evening.',
      'Ulos are bought best from weavers directly. A natural-dye piece takes weeks to make, and is priced accordingly.',
    ],
    related: ['gunung-leuser', 'tana-toraja', 'east-java-volcanoes'],
  },
  {
    slug: 'banda-islands',
    name: 'Banda Islands',
    region: 'maluku',
    area: 'Maluku',
    categories: ['islands', 'culture', 'ocean'],
    anchor: 'Banda Neira',
    coords: [-4.5253, 129.8963],
    summary: 'The original Spice Islands: nutmeg groves, Dutch forts and a perfect volcano rising from a sheltered harbour.',
    intro:
      'For centuries the tiny Banda Islands, far out in the Banda Sea, were the only place in the world where nutmeg grew. Kingdoms and trading companies fought over them; today they are among the quietest, loveliest islands in Indonesia.',
    overview: [
      'Banda Neira’s small town still has colonial mansions, a seventeenth-century fort, Benteng Belgica, and the house where Indonesia’s independence leaders Hatta and Sjahrir were exiled in the 1930s. Across a narrow strait, the cone of Gunung Api rises straight from the sea. On Banda Besar, nutmeg still grows under tall kenari trees, as it has for hundreds of years.',
      'The islands’ history is not a gentle one. In 1621 the Dutch East India Company conquered Banda and killed or enslaved much of its population to control the nutmeg trade, a story the community remembers. In 1667 the Dutch kept tiny Run island and gave up their claim to Manhattan. Today, Banda offers coral gardens a short swim from the harbour wall, a climb up Gunung Api, and long afternoons in old perkenier houses.',
    ],
    highlights: [
      { title: 'Nutmeg groves', text: 'A morning walk through the shaded plantations of Banda Besar, ending with the scent of fresh mace drying in the sun.' },
      { title: 'Gunung Api', text: 'A steep climb up the island volcano for a view of the whole archipelago.' },
      { title: 'Reefs at the doorstep', text: 'Hard coral slopes and lava-flow reefs a short boat ride or a swim from town.' },
    ],
    hero: 'banda-gunung-api',
    card: 'banda-gunung-api-tall',
    gallery: ['banda-gunung-api', 'banda-neira', 'banda-gunung-api-tall'],
    experiences: ['remote-escapes', 'culture-heritage', 'island-ocean'],
    months: { best: [...span(10, 12), 3, 4] },
    facts: {
      bestTime: 'October to December and March to April; seas are rough June to August',
      gettingThere: 'Fly to Ambon, then a long day by fast boat or an occasional small flight',
      time: '6 to 8 days',
      terrain: 'Island walks, snorkelling, one steep volcano climb',
    },
    notes: [
      'Transport to Banda is irregular and weather-dependent. Plans need buffer days on both sides.',
      'The islands are conservative and almost entirely Muslim; dress modestly in town and around mosques.',
      'There is no ATM you should rely on. Bring cash.',
    ],
    related: ['raja-ampat', 'wakatobi', 'flores-highlands'],
  },
];

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);

/** Lowercase text the destination filter searches; shared by the cards and the overview map pins. */
export const destinationSearchText = (d: Destination) =>
  [d.name, d.area, regionName(d.region), d.summary, d.intro, d.anchor, ...d.categories.map(categoryName)].join(' ').toLowerCase();
