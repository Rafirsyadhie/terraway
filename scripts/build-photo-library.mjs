// Builds src/data/photos.json from the curated picks below.
// Photos are free under the Unsplash License and hotlinked from images.unsplash.com with credit to the photographer.
// A caption only names a place when the Unsplash page confirms it (location field, description or tags) or the
// subject is unmistakable; otherwise it describes the subject without claiming a specific spot.
// Pixel dimensions come from the imgix metadata endpoint (?fm=json), so width/height attributes stay exact.
// A muted dominant colour comes from the palette endpoint (?palette=json); photo frames are painted with it, so a
// frame shows the photograph's own tone, never an empty box, while the image is still on its way.
//   node scripts/build-photo-library.mjs
import { writeFileSync } from 'node:fs'
import path from 'node:path'

// key | image id | photo page slug | photographer | caption
const picks = `
sumba-wairinding|1581090829934-64c631cefed5|person-walking-on-brown-grass-field-during-daytime-hYFt6InTIKE|Febiyan|Morning light on Bukit Wairinding, East Sumba
sumba-hills|1648873581098-3b37f8e10652|an-aerial-view-of-a-mountain-range-with-a-river-running-through-it-y3yUwNn6GeI|Reza Irawan|Folded grassland hills, Sumba
sumba-village|1776442564181-fd60b00b9afc|traditional-thatched-roof-houses-in-a-village-lEqszpHEWD4|Wahde Stock|High-peaked clan houses in a Sumbanese village
sumba-horses|1678150913309-cbebdf17d804|a-group-of-horses-running-along-the-beach-C-K880krjWo|Deepavali Gaind|Sumbanese horses on the West Sumba coast
sumba-lagoon|1618479357329-14dd10e76f5e|brown-wooden-dock-on-body-of-water-during-daytime-3fKqcL_3aF8|Delphine Fant|A saltwater lagoon on the Sumba coast
sumba-river|1561354543-64e3bf714587|person-standing-on-rock-at-river-during-daytime-mEjYP1sZ_vk|Umbu Tokung|Limestone river terraces, Sumba
raja-piaynemo|1703769605297-cc74106244d9|an-aerial-view-of-a-body-of-water-surrounded-by-rocks-FchaBnBLDk4|Simon Spring|Karst islets in the lagoons of Raja Ampat
raja-karst-tall|1702664045144-8c97b3034d26|an-aerial-view-of-a-lagoon-with-many-small-islands-Szabb9A5U4o|Simon Spring|Limestone islets and reef flats, Raja Ampat
raja-aerial|1650445332429-75ceee3f3226|an-aerial-view-of-an-island-in-the-middle-of-the-ocean-5IXlq_ZeaP4|Johnny Africa|Reef-fringed islands from the air, Raja Ampat
raja-shore|1715940094024-b704b7493be4|a-couple-of-people-in-a-boat-on-a-body-of-water-Z4H-c0xRBQ8|r0229 oke|A homestay shoreline in Raja Ampat
raja-phinisi|1650445363412-275a423da839|a-sailboat-in-the-middle-of-a-body-of-water-bo6lRBeQalc|Johnny Africa|A phinisi under sail in Raja Ampat
raja-cave|1745917784199-e5f331064b6c|ecGbAs_v7f0|Erick Morales Oyola|Light falling into an underwater passage, Raja Ampat
raja-lagoon|1745917784557-a93bf209232c|odfWue8fwuE|Erick Morales Oyola|Islands and shallow lagoons, Raja Ampat
komodo-padar|1571366343168-631c5bcca7a4|brown-mountain-beside-body-of-water-during-daytime-tqvF1JXzOxs|Rizknas|The three bays of Padar Island, Komodo National Park
komodo-padar-green|1604560929658-bbc3c2ba6a36|green-and-brown-mountains-near-body-of-water-under-white-clouds-and-blue-sky-during-daytime-TG50QzQzZm0|Fajruddin Mudzakkir|Padar Island after the rains
komodo-dragon|1725073696774-dc3c2dc0a35e|a-large-lizard-sitting-on-top-of-a-sandy-beach-B44J90o9Pow|Vivien Placzek|A Komodo dragon by the jetty
komodo-dragon-shore|1660280274563-767dd6b56374|a-lizard-on-a-beach-j1RbkaDVWSw|Mitch Hodiono|A Komodo dragon crossing the sand
komodo-pink|1700591698351-f8131b0f5d3c|a-beach-with-a-pink-sand-and-blue-water-XTH4JgHFbqA|Lisa van Vliet|Pink sand, Komodo National Park
komodo-sandbar|1736482135016-851fada49203|an-aerial-view-of-a-small-island-in-the-middle-of-the-ocean-BYxpClDwqjY|Simon Spring|A sandbar in the Komodo seas
komodo-dusk|1589309736404-2e142a2acdf0|body-of-water-between-mountains-during-sunset-tq_h8bCNhKQ|william kusno|Dusk over the bays of Komodo National Park
phinisi-anchor|1696488997773-3982fd023c20|a-boat-floating-on-top-of-a-body-of-water-Z18G0Dh_Yi0|Wayan Aditya|A phinisi at anchor among the harbour boats
phinisi-sunset|1665234811705-02e42eda85d2|a-boat-with-people-on-it-pvz4yDkfJmY|Rohim Ari|A phinisi at sunset
flores-waerebo|1643785879506-ec3e637a9f2d|a-group-of-huts-sitting-on-top-of-a-lush-green-hillside-EV2tTLVsiKU|Ash Hayes|The mbaru niang houses of Wae Rebo, Flores
flores-waerebo-cloud|1573397942508-6e4d9d97a8a0|thatch-buildings-on-grass-field-during-day-E7Ef4iBfwMc|Marcella Oscar|Rain cloud over Wae Rebo
flores-waerebo-roof|1643785879507-11a0c02205da|a-rainbow-in-the-sky-over-some-huts-MaVoDv1-pyk|Ash Hayes|Conical roofs of Wae Rebo after rain
flores-kelimutu|1519901246372-95385e087ff3|k6Vd-mbxx6A|Pierre-Yves Burgi|The crater lakes of Kelimutu, Flores
flores-kelimutu-dawn|1777995714032-6566b8695eea|QRaljBMjdPs|Yub 12|A Kelimutu crater lake at sunrise
rinjani-lake|1506255677943-8d8cb3619c10|dRi6xP2ZPBk|David Wollschlegel|Segara Anak crater lake and the Barujari cone, Rinjani
rinjani-shadow|1782676395854-7053c3d6a830|gi-kTC9Y8_0|Emilio Borraz Ortega|Sunrise from the summit of Mount Rinjani
rinjani-rim|1691721959504-02b5a9706a79|F-bO1qlhL50|Giorgi Shakarashvili|First light over the Rinjani caldera
rinjani-trail|1643421538369-edc2dae6b91b|ifIcyXMYCBg|Ari Saaski|Trekkers climbing a grassy ridge
rinjani-sembalun|1714645219293-106a5bb6d289|OXcjt2e5Z5A|Johnny Africa|The Sembalun valley below Rinjani
bromo-sunrise|1588668214407-6ea9a6d8c272|dzFB8xeWg1M|Kevin Zhang|Bromo, Batok and Semeru above the Tengger caldera
bromo-dawn-tall|1587651687979-77cf05d1b841|uktyDpxvKSg|Nindy Rahmadani|The Tengger caldera at dawn
bromo-mist|1778491598565-7d4b197c92ea|iANxleyH5b8|Fish SUN|Volcanic peaks over the caldera mist
bromo-caldera|1528214968864-8dd00782fa9e|VO1EisKqdEE|Melvin Tan|The sand sea of the Tengger caldera
ijen-lake|1555058170-94d5f5016a2c|00c1oHuQsnI|Fariez Nurkholiq|The acidic crater lake of Ijen
ijen-crater|1629735990937-8c24ffd1a413|qEuWC2YbQGs|Prasanta Kr Dutta|Sulphur vents on the Ijen crater wall
ijen-fire|1603718989452-e832af5e2b1e|WIx_fjdlAjg|Zongnan Bao|Blue flame of burning sulphur gas, Ijen
ijen-walkers|1678774267521-af5ea575d910|glLwARLK_Fs|Esaias Tan|Walkers on the path into the Ijen crater
toraja-taotao|1727672100642-c8e8dfa7dca3|a-bunch-of-wooden-chairs-sitting-in-front-of-a-cliff-skUXpDTtiuU|Fadhil Abhimantra|Tau tau effigies at a cliff grave, Toraja
toraja-roofs|1675206362603-b3c3c3ca47c6|a-row-of-wooden-buildings-sitting-next-to-each-other-eIksFlNEYi8|hasyir anshori|Tongkonan rooflines, Tana Toraja
toraja-tongkonan|1582426007790-f5a2e2392dd3|brown-wooden-house-surrounded-by-green-trees-under-blue-sky-during-daytime-9uJbHTrhe8U|Heru Haryanto|Tongkonan houses, Tana Toraja
toraja-valley|1734190684856-c0e072d726d3|a-lush-green-valley-surrounded-by-trees-and-clouds-PV_zu5hSLNs|Joshua Umboh|Villages and rice terraces, North Toraja
toraja-mist|1676134690674-fa97718b8510|an-aerial-view-of-a-house-in-the-middle-of-a-forest-CD4nKcF6n40|Faried Anzyari|A tongkonan roof in the morning mist
toraja-buffalo|1680415664919-6bd243add472|a-man-walking-a-cow-down-a-dirt-road-h39TyyUY20Y|Fadhil Abhimantra|Walking a water buffalo home
waka-reef|1602144586078-7d95c8d7808c|brown-coral-reef-under-water-sw3TPBDe1nU|Benjamin L. Jones|Hard coral garden, Wakatobi
waka-anemone|1602144586093-06c14ac4fe4a|orange-and-white-clown-fish-on-green-and-white-coral-reef-WoA0_ArM-2U|Benjamin L. Jones|An anemonefish at home, Wakatobi
waka-shallows|1631255202475-4011d3cc4837|brown-wooden-bridge-over-the-sea-during-daytime-IhB62nYgwIk|Benjamin L. Jones|Seagrass shallows below a fishing frame, Wakatobi
waka-light|1602144586067-2a0b51af7afd|black-coral-reef-in-water-IRvtfkdNoy4|Benjamin L. Jones|Sunlight over the reef, Wakatobi
tp-mother|1727004135367-05ca2ad5cad0|a-mother-oranguel-holding-her-baby-in-her-arms-To1rb1vVJHw|Simone Dinoia|A mother orangutan and infant, Tanjung Puting
tp-feeding|1727003497769-bbf0afd9e6c1|an-adult-oranguel-holding-a-baby-in-its-arms-JRNWWpFZ9M0|Simone Dinoia|At a feeding station, Tanjung Puting
tp-rope|1727003163993-f1b12e283ddb|an-oranguel-hanging-from-a-rope-in-a-tree-LS4RY_g8Src|Simone Dinoia|An orangutan swinging between trees, Tanjung Puting
tp-gibbon|1727004482999-7eba3d5c9502|a-monkey-hanging-from-a-tree-branch-in-a-forest-uChAT2O0ysU|Simone Dinoia|A gibbon in the canopy, Tanjung Puting
leuser-mother|1723153247780-02e191e1dd0c|an-orangutan-in-a-tree-in-the-jungle-rk__n7eAEA0|Nick Reijrink|A Sumatran orangutan near Bukit Lawang
leuser-canopy|1754546784315-c9ba50caa7e9|an-orangutan-is-resting-in-a-tree-ECkeJEX6Plc|Arne Wambeke|Resting in the canopy, Bukit Lawang
leuser-branch|1752604803487-0d4433da4abe|an-orangutan-hangs-from-a-tree-branch-6GtpEg1qrt4|Thomas Gabernig|A Sumatran orangutan in the Leuser forest
leuser-feeding|1754546781327-025bd116e592|an-orangutan-eats-in-the-treetop-canopy-vFv8e7tDxqw|Arne Wambeke|Feeding high in the treetops, Bukit Lawang
banda-gunung-api|1703081350237-ef57fafb6f6a|a-view-of-a-mountain-and-a-body-of-water-pnDB66U20NQ|Sanjia (Jay)|Gunung Api across the strait from Banda Neira
banda-gunung-api-tall|1701157795877-c04cdeca7cbc|a-view-of-a-mountain-and-a-body-of-water-8nYYNJGmqeo|Sanjia (Jay)|Gunung Api, Banda Islands
banda-neira|1715394898879-4bc0610a14bb|a-view-of-a-body-of-water-surrounded-by-trees-LpSVPpVYeRA|Sony Adam|Banda Neira and its sheltered harbour
toba-aerial|1569081562679-6d71c00aab86|aerial-photo-of-mountains-LU1dhnTY8ZU|Marc St|Lake Toba and the caldera wall from above, North Sumatra
toba-batak-roof|1553515831-1ee03d85e31c|brown-and-white-house-near-body-of-water-during-daytime-w-VTi8QUJE0|Leo Sagala|A Batak roof above Lake Toba, Sianjur Mulamula
toba-holbung|1693341195831-742a7b6f11ee|a-scenic-view-of-a-winding-road-in-the-mountains-0FCN9O_kO_E|Tohozi|The road over Bukit Holbung, Samosir
toba-caldera|1642762205001-aada86f9dbe2|a-large-body-of-water-surrounded-by-mountains-bF4iC-gK6iU|Rizaldie Project|Grassy slopes falling to Lake Toba
toba-hills|1642762428067-7ef09dee28f7|a-lush-green-hillside-covered-in-lush-green-grass-7fSRXNVI3SI|Rizaldie Project|Green ridges on Samosir
toba-mist|1724909627713-866347d7d00e|the-sun-shines-through-the-clouds-over-the-mountains-R5SStAMa7AI|supardi sinaga|Morning light over the hills around Lake Toba
toba-boats|1623692267429-45330c42bbd9|red-and-white-boat-on-sea-under-blue-sky-during-daytime-SjxtHrNdo9A|ari anhari harahap|Ferries crossing Lake Toba
craft-phinisi|1788332035200-2f564536abb0|people-working-on-wooden-boat-hull-wnfJ2XO_pbI|Ismail Nv|Shipwrights working on the hull of a phinisi
waka-path|1614601182916-b55eefa2460a|V-sDH-jR0OA|Benjamin L. Jones|A path through the palms on a Wakatobi island
waka-school|1602144586285-6495e9ec81e0|fu9tbjYPCpo|Benjamin L. Jones|A school of fish under the surface light, Wakatobi
rinjani-camp|1587008023164-48a9f88771c3|IUEF6umjaI4|Monteverdo Barnsley|Tents at the Pelawangan crater rim camp, Rinjani
rinjani-summit-view|1698267703889-06c41f9acba5|igX4iPNC4_A|Joshua Kettle|The Rinjani caldera from the summit at first light
flores-kelimutu-cliff|1786101781735-56794d377e31|CHmsyE58k44|ELISA KERSCHBAUMER|A Kelimutu crater lake below its cliff wall
klotok-river|1529686260016-2304e4e4a986|pkZmtHIDALw|Víctor Vázquez|A klotok moored on a forest river in Kalimantan
ambon-bay|1688281408627-f1aeaf7e7887|EtW4XSDUk0s|The Ian|Ambon Bay at low tide, Maluku
ambon-hills|1687958129750-fa7d1618c905|Z-hIcpWDo-0|The Ian|Forested hills falling to the sea at Ambon, Maluku
`
  .trim()
  .split('\n')
  .map((l) => l.split('|'))

const out = {}
for (const [key, id, slug, name, caption] of picks) {
  const meta = await (await fetch(`https://images.unsplash.com/photo-${id}?fm=json`)).json()
  // EXIF orientation 5-8 means the stored pixels are rotated; imgix serves the upright result.
  const rotated = [5, 6, 7, 8].includes(meta.Orientation)
  const width = rotated ? meta.PixelHeight : meta.PixelWidth
  const height = rotated ? meta.PixelWidth : meta.PixelHeight
  const palette = await (await fetch(`https://images.unsplash.com/photo-${id}?palette=json&colors=4`)).json()
  const d = palette.dominant_colors ?? {}
  const color = (d.muted ?? d.muted_dark ?? d.vibrant ?? palette.colors?.[0])?.hex ?? '#d9d0bd'
  out[key] = { id, width, height, color, caption, credit: { name, url: `https://unsplash.com/photos/${slug}` } }
  console.log(key.padEnd(24), `${width}x${height}`, color)
}
writeFileSync(path.resolve(import.meta.dirname, '..', 'src', 'data', 'photos.json'), `${JSON.stringify(out, null, 2)}\n`)
console.log(`wrote ${Object.keys(out).length} photos`)
