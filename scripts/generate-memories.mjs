import fs from 'node:fs';

/** @typedef {{ date: string, id: string, title: string, location: string }} Stub */

/** New memories only — Twin Mountain, Hobbs, Cafe Leonida, Sir Peds kept in source. */
const stubs = /** @type {Stub[]} */ ([
  { date: '2026-01-13', id: 'first-january-outing', title: 'First January Outing', location: 'First January outing' },
  { date: '2026-02-18', id: 'benrose-pink', title: 'Benrose', location: 'Benrose' },
  {
    date: '2026-02-28',
    id: 'feb-28-outing',
    title: "Massage, Cely's Sikwati, Café Leonida, Tipsy Butter",
    location: "Massage, Cely's Sikwati, Café Leonida, Tipsy Butter",
  },
  { date: '2026-03-04', id: 'car-date-mar-4', title: 'Car Date', location: 'Car date' },
  { date: '2026-03-09', id: 'jollibee-mar-9', title: 'Jollibee', location: 'Jollibee' },
  { date: '2026-03-20', id: 'gmall-mamertos', title: 'Gmall, Mamertos', location: 'Gmall, Mamertos' },
  {
    date: '2026-03-22',
    id: 'beach-house-crocodile-hill',
    title: 'Beach House Padada, Crocodile Hill',
    location: 'Beach House Padada, Crocodile Hill',
  },
  { date: '2026-03-27', id: 'car-date-mango', title: 'Car Date (Mango)', location: 'Car date (mango)' },
  { date: '2026-04-07', id: 'jollibee-car-palabok', title: 'Jollibee, Car, Palabok', location: 'Jollibee, car, palabok' },
  { date: '2026-04-10', id: 'dawis-palabok', title: 'Dawis, Palabok', location: 'Dawis, palabok' },
  {
    date: '2026-04-17',
    id: 'post-demo-gmall-car',
    title: 'Post-demo, Gmall, Car',
    location: 'Post-demo, Gmall, car',
  },
  {
    date: '2026-04-18',
    id: 'hobbs-sikwatihan-apo-grand',
    title: 'Hobbs, Sikwatihan sa Apo, Grand',
    location: 'Hobbs, Sikwatihan sa Apo, Grand',
  },
  {
    date: '2026-04-29',
    id: 'grand-buko-american-korean',
    title: 'Grand Buko, American Backyard, Korean Mart',
    location: 'Grand Buko, American Backyard, Korean Mart',
  },
  {
    date: '2026-05-05',
    id: 'grand-amigos-green-coffee',
    title: 'Grand, Amigos Place, Green Coffee',
    location: 'Grand, Amigos Place, Green Coffee',
  },
  {
    date: '2026-05-09',
    id: 'may-9-outing',
    title: 'Gmall, Grand, Flower Shop, Guihing & Padada, Crocodile Hill, Chowking',
    location: 'Gmall, Grand, flower shop, Guihing House, Padada House, Crocodile Hill, Chowking, car',
  },
  {
    date: '2026-05-22',
    id: 'post-5th-sikwatihan-berries-amigos',
    title: 'Post 5th, Sikwatihan, Berries Farm, Amigos Place',
    location: 'Post 5th, Sikwatihan, Berries Farm, Amigos Place',
  },
  { date: '2026-05-24', id: 'kleenest-home-opi', title: 'Kleenest, Home, OPI', location: 'Kleenest, my home, OPI' },
  { date: '2026-05-28', id: 'sub-saharan-car-may-28', title: 'Sub Saharan, Car', location: 'Sub Saharan, car' },
  {
    date: '2026-05-29',
    id: 'boyfriends-house-crocodile-beach',
    title: "Boyfriend's House, Crocodile Hill, Beach House",
    location: "Boyfriend's house, Crocodile Hill, Beach House, car",
  },
  { date: '2026-05-31', id: 'padada-sub-saharan', title: 'Padada, Sub Saharan', location: 'Padada, Sub Saharan' },
  { date: '2026-06-05', id: 'ecopark-sub-saharan', title: 'Ecopark, Sub Saharan', location: 'Ecopark, Sub Saharan' },
  {
    date: '2026-06-14',
    id: 'kuyas-home-forest-lake',
    title: "Kuya's Home, Forest Lake",
    location: "Kuya's home, Forest Lake",
  },
  {
    date: '2026-06-18',
    id: 'palabok-dawis-dunkin',
    title: "Palabok sa Animal, Dawis Pantalan, Dunkin' Donuts",
    location: "Palabok sa Animal, Dawis Pantalan, Dunkin' Donuts, car",
  },
  {
    date: '2026-06-23',
    id: 'dawis-buko-barneys',
    title: "Dawis Pantalan with Buko, Barney's",
    location: "Dawis Pantalan with buko, Barney's, car",
  },
  { date: '2026-06-30', id: 'benrose-jun-30', title: 'Benrose', location: 'Benrose' },
  {
    date: '2026-07-03',
    id: 'dawis-kayoo-dunkin',
    title: "Dawis, Kayoo, Dunkin' Donuts",
    location: "Dawis, Kayoo, Dunkin' Donuts, car",
  },
  {
    date: '2026-07-10',
    id: 'mers-gmall-jollibee',
    title: 'Mers, Gmall Shopping, Jollibee',
    location: 'Mers, Gmall shopping, Jollibee',
  },
  {
    date: '2026-07-18',
    id: '7th-monthsary',
    title: '7th Monthsary',
    location: 'Gmall Port Food Cafe, Lantawan, Sub Saharan Food House',
  },
  {
    date: '2026-07-22',
    id: 'girlfriends-house-matcha-santos',
    title: "Girlfriend's House (Matcha), Santos Restaurant",
    location: "Girlfriend's house (matcha), Santos Restaurant",
  },
  {
    date: '2026-07-29',
    id: 'dsppo-clarissa-gmall-durian',
    title: 'DSPPO, Clarissa Cafe, Gmall, Sub Saharan, Durian',
    location: 'DSPPO, home, Clarissa Cafe, Gmall, Sub Saharan, durian',
  },
  {
    date: '2026-07-30',
    id: 'girlfriends-home-massage-pancit',
    title: "Girlfriend's Home, Massage, Pancit",
    location: "Girlfriend's home, massage, pancit",
  },
  {
    date: '2026-08-08',
    id: 'gaisano-buko-salad-sub-saharan',
    title: 'Gaisano Grocery, Buko Salad at Home, Sub Saharan',
    location: 'Gaisano Center grocery shopping, palengke, making buko salad at home, Sub Saharan dinner',
  },
  {
    date: '2026-08-10',
    id: 'girlfriends-home-lechon-mango',
    title: "Girlfriend's Home, Hatod Lechon, Mango Fruits",
    location: "Girlfriend's home, hatod lechon, mango fruits",
  },
  {
    date: '2026-08-12',
    id: 'mcdc-clarissa-guihing',
    title: 'MCDC, Clarissa Eatery, Guihing',
    location: 'MCDC, Clarissa Eatery, Guihing',
  },
  {
    date: '2026-08-16',
    id: 'guihing-chicks-samgyupsal',
    title: 'Guihing (RIR Chicks), Digos Samgyupsal with Sofe',
    location: 'Guihing (picking up RIR chicks), Digos unlimited samgyupsal dinner with Sofe',
  },
  {
    date: '2026-08-18',
    id: 'gmall-bamboo-onb-mercury',
    title: 'Gmall, Bamboo Charcoal N Fire, ONB, Mercury Drug',
    location: "Girlfriend's house, Gmall, Bamboo Charcoal N Fire, ONB Fruit Stand, car, Mercury Drug (big capybara)",
  },
  {
    date: '2026-08-26',
    id: 'girlfriends-home-santos-aug',
    title: "Girlfriend's Home, Santos Restaurant",
    location: "Girlfriend's home, Santos Restaurant, car",
  },
  {
    date: '2026-08-28',
    id: 'lantawan-sub-saharan-walking',
    title: 'Lantawan, Sub Saharan Takeout, Dinner & Walking',
    location: "Lantawan, Sub Saharan takeout, dinner at girlfriend's house, walking, durian",
  },
  {
    date: '2026-08-29',
    id: 'faith-bukohan-forest-lake',
    title: 'Faith Bukohan, Forest Lake',
    location: 'Faith Bukohan, Forest Lake',
  },
  {
    date: '2026-09-02',
    id: 'dawis-wharf-dinner',
    title: 'Dawis Wharf Dinner',
    location: "Dawis Wharf dinner, girlfriend's house",
  },
  {
    date: '2026-09-04',
    id: 'yoyo-mercury-citta',
    title: 'Yoyo, Mercury Drug, Sub Saharan, Citta Walking',
    location: 'Yoyo, Mercury Drug, Sub Saharan, fruit buying, Citta walking',
  },
  {
    date: '2026-09-07',
    id: 'jollibee-fruit-car',
    title: 'Jollibee, Fruit Buying, Car Romance',
    location: 'Jollibee, fruit buying, car romance',
  },
  { date: '2026-09-10', id: 'gmall-sep-10', title: 'Gmall', location: 'Gmall' },
  {
    date: '2026-09-16',
    id: 'mizuki-massage',
    title: 'Head and Body Massage at Mizuki',
    location: 'Head and body massage at Mizuki',
  },
  { date: '2026-09-17', id: 'facial', title: 'Facial', location: 'Facial' },
  {
    date: '2026-09-18',
    id: '9th-monthsary',
    title: '9th Monthsary',
    location: "Grand (outfit shopping), East Blu Beach decorations, Hiro's passing, 9th Monthsary",
  },
  {
    date: '2026-09-19',
    id: 'kristian-37th-birthday',
    title: "Kristian's 37th Birthday Beach Party",
    location: "Kristian's 37th Birthday Beach Party",
  },
  {
    date: '2026-09-27',
    id: 'palawan-mers-puregold-guihing',
    title: 'Palawan, Mers, Puregold, Hatod sa Guihing',
    location: 'Palawan, Mers, Puregold, hatod sa Guihing',
  },
  {
    date: '2026-09-30',
    id: 'forest-lake-bpi-dawis',
    title: 'Forest Lake, BPI, Dawis Dinner',
    location: 'Forest Lake, BPI, Dawis dinner',
  },
  {
    date: '2026-10-03',
    id: 'clarissa-fog-santos-song',
    title: 'Clarissa, Fog Adventure, Santos Dinner',
    location:
      'Clarissa, canvas material for repiping, Sikwatehan, flowers and vegetables, Altamers, Fog Adventure, Santos dinner with your requested song',
  },
  {
    date: '2026-10-04',
    id: 'mercury-dawis-sofe',
    title: 'Mercury Drug, Dawis Dinner with Sofe',
    location: 'Mercury Drug, Dawis dinner with Sofe',
  },
  {
    date: '2026-10-05',
    id: 'myens-home-lantawan-gmall',
    title: "Lunch at Myen's Home, Faith Bukohan, Lantawan, Gmall",
    location: "Lunch at Myen's home, Faith Bukohan, Lantawan, Gmall gift shopping, Sub Saharan",
  },
  {
    date: '2026-10-07',
    id: 'snacks-myen-hatod-auntie',
    title: "Snacks at Myen's Home, Hatod Auntie sa Bank",
    location: "Snacks at Myen's home, hatod auntie sa bank",
  },
  {
    date: '2026-10-09',
    id: 'dwd-loreto-mcdonalds',
    title: "DWD Errands, Clarissa, Gmall, Loreto's Resort",
    location: "DWD errands, Clarissa lunch, Gmall (charger and shirt), Loreto's Resort, Bukohan, McDonald's",
  },
  { date: '2026-10-14', id: 'santos-fruit-buying', title: 'Santos, Fruit Buying', location: 'Santos, fruit buying' },
  {
    date: '2026-10-16',
    id: 'davao-doc-malagos-sm',
    title: 'Davao Doc, Malagos Home Grown, SM',
    location: 'Davao Doc, Malagos Home Grown, SM, Sub Saharan',
  },
  {
    date: '2026-10-17',
    id: 'flowers-citta-better-days-dawis',
    title: 'Flowers, Citta Matanao, LV Woods, Better Days, Dawis',
    location: 'Flowers, Citta Matanao and LV Woods site visit, Better Days, car date at Dawis',
  },
  { date: '2026-10-19', id: 'chowking', title: 'Chowking', location: 'Chowking' },
  {
    date: '2026-10-21',
    id: 'rhoda-palabok-crocodile-grill',
    title: "Rhoda's Halo-Halo, Palabok, Crocodile Hill, Grill Master",
    location: "Rhoda's Halo-Halo, Palabok sa Animal, Crocodile Hill, Grill Master, car date",
  },
  { date: '2026-10-25', id: 'kleenest-grand', title: 'Kleenest, Grand', location: 'Kleenest, Grand' },
  { date: '2026-10-28', id: 'jmr-clarissa-gmall', title: 'JMR, Clarissa, Gmall', location: 'JMR, Clarissa, Gmall' },
  {
    date: '2026-10-30',
    id: 'overnight-grocery-apo-batchoyan',
    title: 'Overnight Grocery, D Black Nook, Apo Sikwatihan, Yes Batchoyan',
    location: 'Overnight grocery shopping, D Black Nook Kapatagan, flowers from Paradise, Apo Sikwatihan, Yes Batchoyan',
  },
  { date: '2026-11-02', id: 'forest-lake-dinner', title: 'Forest Lake Dinner', location: 'Forest Lake dinner' },
  { date: '2026-11-07', id: 'lv-woods-dawis', title: 'LV Woods Site Visit, Dawis', location: 'LV Woods site visit, Dawis' },
  {
    date: '2026-11-09',
    id: 'derfland-reservation',
    title: 'Derfland: House and Lot Reservation Contract Signing',
    location: 'Derfland: House and Lot Reservation Contract Signing',
  },
  { date: '2026-11-11', id: 'samgyupsal-car-date', title: 'Samgyupsal, Car Date', location: 'Samgyupsal, car date' },
  {
    date: '2026-11-18',
    id: 'house-pancit-liempo-ice-cream',
    title: 'House, Pancit Liempo, Ice Cream',
    location: 'House, pancit liempo, ice cream',
  },
  {
    date: '2026-11-24',
    id: 'davao-doc-croc-park-namba',
    title: 'Davao Doc, Eat-All-You-Can, SM, Crocodile Park, Namba',
    location: 'Davao Doc, eat-all-you-can, SM, Crocodile Park, Namba',
  },
  { date: '2026-11-26', id: 'better-days', title: 'Better Days', location: 'Better Days' },
  {
    date: '2026-11-27',
    id: 'gmall-bamboo-711-car',
    title: 'Gmall Gift Shopping, Bamboo Fire N Grill, Car Date',
    location: 'Gmall gift shopping, Bamboo Fire N Grill, 7-Eleven, car date',
  },
  {
    date: '2026-12-01',
    id: 'disenyo-chowking',
    title: 'Disenyo Printing, Chowking',
    location: 'Disenyo Printing, Chowking',
  },
  {
    date: '2026-12-02',
    id: 'dinner-lechon-baka',
    title: "Dinner at Girlfriend's House, Lechon Baka",
    location: "Dinner at girlfriend's house, lechon baka",
  },
  {
    date: '2026-12-04',
    id: 'derfland-christening-outfits',
    title: 'Derfland, Outfit Shopping for the Christening',
    location: 'Derfland, outfit shopping for the christening',
  },
  {
    date: '2026-12-06',
    id: 'camp-catitipan-christening',
    title: 'Camp Catitipan, Christening at Lasa Davao, SM Lanang',
    location: 'Camp Catitipan, christening at Lasa Davao, SM Lanang',
  },
  { date: '2026-12-09', id: 'sub-saharan-dawis-dec', title: 'Sub Saharan, Dawis', location: 'Sub Saharan, Dawis' },
  {
    date: '2026-12-12',
    id: 'sir-eric-sm-greenwich',
    title: 'Sir Eric, SM Shopping, Greenwich Toril',
    location: 'Sir Eric, SM shopping for Myen and her parents, keychain gift for you, Greenwich Toril dinner',
  },
  {
    date: '2026-12-17',
    id: 'mandarin-anniversary-surprise',
    title: 'Dinner at Mandarin & Anniversary Surprise',
    location: 'Dinner at mandarin and surprise anniversary present for MyEn Kristian',
  },
]);

function esc(s) {
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function stubBlock(stub, icon) {
  return `  {
    id: '${stub.id}',
    date: '${stub.date}',
    title: '${esc(stub.title)}',
    location: '${esc(stub.location)}',
    description:
      'Write the story of this day here—${esc(stub.location)}.',
    photos: [
      {
        src: '/images/memories/${stub.id}-1.jpg',
        alt: 'Photograph for ${esc(stub.title)}',
      },
    ],
    caption: 'Add your handwritten caption here...',
    handwrittenNote: '"A note for this day."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Add a keepsake note for this day.',
    },
    icon: '${icon}',
  }`;
}

const existing = `  {
    id: 'twin-mountain',
    date: '2025-12-18',
    title: 'Twin Mountain',
    location: 'Twin Mountain',
    description:
      'Our First Date, where we met for the first time and fell in love. We Took a hike down the falls, took picturesod each other and together. you bought me hot choco and oat cookeis apple and cinnamon.',
    photos: [
      {
        src: '/images/memories/twin-mountain-1.jpg',
        alt: 'Photograph for Twin Mountain memory',
        caption: 'Golden hour view',
      },
      {
        src: '/images/memories/twin-mountain-2.jpg',
        alt: 'Additional Polaroid for Twin Mountain',
        caption: 'A moment to keep',
      },
      {
        src: '/images/memories/twin-mountain-3.jpg',
        alt: 'Second additional Polaroid for Twin Mountain',
      },
    ],
    caption: 'The first date of a series of adventures.',
    handwrittenNote: '"Where our first chapter began."',
    marginNote: {
      label: 'Chapter Start',
      text: 'The day our first chapter began.',
    },
    icon: 'heart',
  },
  {
    id: 'hobbs-sikwatihan',
    date: '2025-12-29',
    title: 'Hobbs, Sikwatihan',
    location: 'Hobbs, Sikwatihan',
    description:
      'We met again days after you celebrated your birthday. there were a lot of people since it was still the holidays—warm mugs, unhurried conversation, and laughter you never want to forget.',
    photos: [
      {
        src: '/images/memories/hobbs-sikwatihan-1.jpg',
        alt: 'Photograph for Hobbs, Sikwatihan memory',
        caption: 'Warm drinks & long talks',
      },
      {
        src: '/images/memories/hobbs-sikwatihan-2.jpg',
        alt: 'Additional Polaroid for Hobbs, Sikwatihan',
        caption: 'Happiness',
      },
      {
        src: '/images/memories/hobbs-sikwatihan-3.jpg',
        alt: 'Additional Polaroid for Hobbs, Sikwatihan',
        caption: 'Keepsake',
      },
    ],
    caption: 'A day of warm drinks and long talks.',
    handwrittenNote: '"Warm sikwate and even warmer company."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Warm cups and quiet laughter together.',
    },
    icon: 'coffee',
  },
  {
    id: 'first-january-outing',
    date: '2026-01-13',
    title: 'First January Outing',
    location: 'First January outing',
    description:
      'Write the story of this day here—First January outing.',
    photos: [
      {
        src: '/images/memories/first-january-outing-1.jpg',
        alt: 'Photograph for First January Outing',
      },
    ],
    caption: 'Add your handwritten caption here...',
    handwrittenNote: '"A note for this day."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Add a keepsake note for this day.',
    },
    icon: 'heart',
  },
  {
    id: 'cafe-leonida',
    date: '2026-01-26',
    title: 'Cafe Leonida',
    location: 'Cafe',
    description:
      'I brought flowers, you brought cake. I said to You I love you and will you be my girlfriend? you froze. I repeated and you said yes.',
    photos: [
      {
        src: '/images/memories/cafe-leonida-1.jpg',
        alt: 'Photograph for Cafe Leonida memory',
        caption: 'Warm drinks & long talks',
      },
      {
        src: '/images/memories/cafe-leonida-2.jpg',
        alt: 'Additional Polaroid for Cafe Leonida',
        caption: 'Happiness',
      },
      {
        src: '/images/memories/cafe-leonida-3.jpg',
        alt: 'Additional Polaroid for Cafe Leonida',
        caption: 'Keepsake',
      },
    ],
    caption: 'The I Love You.',
    handwrittenNote: '"The Start of Our Love Story"',
    marginNote: {
      label: 'Keepsake Note',
      text: 'The Start of Our Love Story.',
    },
    icon: 'heart',
  },
  {
    id: 'sir-peds',
    date: '2026-01-31',
    title: 'Sir Peds Cafe',
    location: 'Kapatagan',
    description:
      'An unexpected laag. I was told ggo to out of the house. we made good of the time and spent time together.',
    photos: [
      {
        src: '/images/memories/sir-peds-1.jpg',
        alt: 'Photograph for Sir Peds Cafe memory',
        caption: 'Add a caption...',
        fit: 'contain',
        position: 'center',
      },
      {
        src: '/images/memories/sir-peds-2.jpg',
        alt: 'Additional photograph for Sir Peds Cafe',
        caption: 'Add a caption...',
      },
      {
        src: '/images/memories/sir-peds-3.jpg',
        alt: 'Additional photograph for Sir Peds Cafe',
        caption: 'Add a caption...',
      },
    ],
    caption: 'Unexpected laag, core memory gained.',
    handwrittenNote: '"Pizza, nature and you"',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Warm Pizza, calming nature and you',
    },
    icon: 'coffee',
  }`;

// stubs already includes first-january-outing at start — remove it from stubs since we inline it above for chronological order
const rest = stubs.filter((s) => s.id !== 'first-january-outing');

const generated = rest
  .map((stub, i) => stubBlock(stub, i % 2 === 0 ? 'heart' : 'coffee'))
  .join(',\n');

const out = `export interface MemoryPhoto {
  src?: string;
  alt: string;
  caption?: string;
  /** How the photo fills its frame in Memory Detail (hero uses this). */
  fit?: 'cover' | 'contain';
  position?: 'center' | 'top' | 'bottom';
}

export interface Memory {
  id: string;
  date: string;
  title: string;
  location: string;
  description: string;
  photos: MemoryPhoto[];
  caption?: string;
  handwrittenNote?: string;
  marginNote?: { label: string; text: string };
  icon?: 'heart' | 'coffee';
  isPlaceholder?: boolean;
}

/**
 * Timeline memories.
 * Kept as-is from your scrapbook: twin-mountain, hobbs-sikwatihan, cafe-leonida, sir-peds.
 * Skipped list duplicates: Dec 18 Twin Mountain, Dec 29 Hobbs, Jan 26 January date
 * (covered by Cafe Leonida), Jan 30 Café Leonida / Sir Peds / BI (covered by cafe-leonida + sir-peds).
 * Added Jan 13 First January Outing + Feb 18 through Dec 17.
 */
export const memories: Memory[] = [
${existing},
${generated},
];

export function getMemoryById(id: string): Memory | undefined {
  return memories.find((memory) => memory.id === id);
}

export function getAdjacentMemoryIds(id: string): { prev?: string; next?: string } {
  const index = memories.findIndex((memory) => memory.id === id);
  if (index < 0) return {};
  const prev = memories[(index - 1 + memories.length) % memories.length];
  const next = memories[(index + 1) % memories.length];
  return { prev: prev?.id, next: next?.id };
}
`;

fs.writeFileSync(new URL('../src/data/memories.ts', import.meta.url), out);
console.log('Wrote memories.ts with', 5 + rest.length, 'entries');
