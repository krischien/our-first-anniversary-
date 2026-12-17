export interface MemoryPhoto {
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
 * Timeline memories with scrapbook copy synthesized from outing details.
 * Personal stories preserved for: twin-mountain, hobbs-sikwatihan, cafe-leonida, sir-peds.
 */
export const memories: Memory[] = [
  {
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
      }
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
      }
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
      'Our first outing of January—simple plans, shared roads, and the quiet excitement of starting a new stretch of days side by side.',
    photos: [
      {
        src: '/images/memories/first-january-outing-1.jpg',
        alt: 'Photograph for First January Outing',
      }
    ],
    caption: 'Our first January adventure together.',
    handwrittenNote: '"January felt brand new with you."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'The year opened with another reason to choose each other.',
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
      }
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
      }
    ],
    caption: 'Unexpected laag, core memory gained.',
    handwrittenNote: '"Pizza, nature and you"',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Warm Pizza, calming nature and you',
    },
    icon: 'coffee',
  },
  {
    id: 'benrose-pink',
    date: '2026-02-18',
    title: 'Benrose',
    location: 'Benrose',
    description:
      'February 18 took us to Benrose—an easy, pink-tinted kind of day where the place matched the mood: soft, unhurried, and fully ours.',
    photos: [
      {
        src: '/images/memories/benrose-pink-1.jpg',
        alt: 'Photograph for Benrose',
      }
    ],
    caption: 'Pink skies and soft hours at Benrose.',
    handwrittenNote: '"Benrose, painted in pink."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'A gentle February stop that still feels warm to remember.',
    },
    icon: 'heart',
  },
  {
    id: 'feb-28-outing',
    date: '2026-02-28',
    title: 'Massage, Cely\'s Sikwati, Café Leonida, Tipsy Butter',
    location: 'Massage, Cely\'s Sikwati, Café Leonida, Tipsy Butter',
    description:
      'February 28 was a full circuit: a massage to slow down, Cely’s Sikwati for something warm, Café Leonida again, and Tipsy Butter to close the day. Care, comfort, and company in one yellow-tinted memory.',
    photos: [
      {
        src: '/images/memories/feb-28-outing-1.jpg',
        alt: 'Photograph for Massage, Cely\'s Sikwati, Café Leonida, Tipsy Butter',
      }
    ],
    caption: 'Massage, sikwati, Leonida, and Tipsy Butter.',
    handwrittenNote: '"Yellow day, full heart."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'From quiet care to warm cups and café corners—one long February string of us.',
    },
    icon: 'coffee',
  },
  {
    id: 'car-date-mar-4',
    date: '2026-03-04',
    title: 'Car Date',
    location: 'Car date',
    description:
      'March 4 was a car date: windows down on the day, conversation filling the miles, and the kind of closeness that doesn’t ask for a grand plan.',
    photos: [
      {
        src: '/images/memories/car-date-mar-4-1.jpg',
        alt: 'Photograph for Car Date',
      }
    ],
    caption: 'Just us, the car, and nowhere urgent.',
    handwrittenNote: '"March roads, quiet romance."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Some dates don’t need a destination—only a passenger seat and you.',
    },
    icon: 'heart',
  },
  {
    id: 'jollibee-mar-9',
    date: '2026-03-09',
    title: 'Jollibee',
    location: 'Jollibee',
    description:
      'March 9 brought us to Jollibee—familiar trays, shared fries, and the reminder that even the simplest meal feels special when we’re across the table.',
    photos: [
      {
        src: '/images/memories/jollibee-mar-9-1.jpg',
        alt: 'Photograph for Jollibee',
      }
    ],
    caption: 'Jollibee runs still count as dates.',
    handwrittenNote: '"Chickenjoy and your laugh."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Ordinary food, extraordinary company.',
    },
    icon: 'coffee',
  },
  {
    id: 'gmall-mamertos',
    date: '2026-03-20',
    title: 'Gmall, Mamertos',
    location: 'Gmall, Mamertos',
    description:
      'March 20 was Gmall and Mamertos—browsing, stopping, wandering. Not flashy, just the comfort of doing ordinary places with the person who makes them memorable.',
    photos: [
      {
        src: '/images/memories/gmall-mamertos-1.jpg',
        alt: 'Photograph for Gmall, Mamertos',
      }
    ],
    caption: 'Gmall walks and Mamertos stops.',
    handwrittenNote: '"Errands that felt like dates."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We turned a mall day into another chapter of together.',
    },
    icon: 'heart',
  },
  {
    id: 'beach-house-crocodile-hill',
    date: '2026-03-22',
    title: 'Beach House Padada, Crocodile Hill',
    location: 'Beach House Padada, Crocodile Hill',
    description:
      'March 22 carried us to Beach House Padada and up toward Crocodile Hill—horizon, breeze, and the kind of scenery that makes you pause and look at each other as much as the view.',
    photos: [
      {
        src: '/images/memories/beach-house-crocodile-hill-1.jpg',
        alt: 'Photograph for Beach House Padada, Crocodile Hill',
      }
    ],
    caption: 'Beach House Padada and Crocodile Hill views.',
    handwrittenNote: '"Salt air and hillside light."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Two places, one afternoon that still feels wide open.',
    },
    icon: 'coffee',
  },
  {
    id: 'car-date-mango',
    date: '2026-03-27',
    title: 'Car Date (Mango)',
    location: 'Car date (mango)',
    description:
      'March 27 was another car date—this one flavored with mango season. Sticky fingers, shared snacks, and miles that somehow always feel shorter with you.',
    photos: [
      {
        src: '/images/memories/car-date-mango-1.jpg',
        alt: 'Photograph for Car Date (Mango)',
      }
    ],
    caption: 'Car date, mango-sweet March.',
    handwrittenNote: '"Mango season, and us."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Sweet fruit, slow drive, familiar laughter.',
    },
    icon: 'heart',
  },
  {
    id: 'jollibee-car-palabok',
    date: '2026-04-07',
    title: 'Jollibee, Car, Palabok',
    location: 'Jollibee, car, palabok',
    description:
      'April 7 mixed Jollibee, a car ride, and palabok—comfort food in chapters, ending the way our best days do: together, unhurried, and satisfied.',
    photos: [
      {
        src: '/images/memories/jollibee-car-palabok-1.jpg',
        alt: 'Photograph for Jollibee, Car, Palabok',
      }
    ],
    caption: 'Jollibee, palabok, and the long way home.',
    handwrittenNote: '"Comfort food, comfort person."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'April started the way we like it: full plates and a full car of stories.',
    },
    icon: 'coffee',
  },
  {
    id: 'dawis-palabok',
    date: '2026-04-10',
    title: 'Dawis, Palabok',
    location: 'Dawis, palabok',
    description:
      'April 10 found us in Dawis with palabok again. The place already felt familiar; the company made it feel like home for a while.',
    photos: [
      {
        src: '/images/memories/dawis-palabok-1.jpg',
        alt: 'Photograph for Dawis, Palabok',
      }
    ],
    caption: 'Dawis air and another bowl of palabok.',
    handwrittenNote: '"Dawis always tastes like us."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Seaside edges and noodles—simple April happiness.',
    },
    icon: 'heart',
  },
  {
    id: 'post-demo-gmall-car',
    date: '2026-04-17',
    title: 'Post-demo, Gmall, Car',
    location: 'Post-demo, Gmall, car',
    description:
      'April 17 came after a demo—energy spent, then restored at Gmall and in the car. The best cooldown: walking beside you and letting the day soften.',
    photos: [
      {
        src: '/images/memories/post-demo-gmall-car-1.jpg',
        alt: 'Photograph for Post-demo, Gmall, Car',
      }
    ],
    caption: 'Post-demo calm: Gmall and the car.',
    handwrittenNote: '"After the rush, just us."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We traded a busy day for mall lights and a quiet drive.',
    },
    icon: 'coffee',
  },
  {
    id: 'hobbs-sikwatihan-apo-grand',
    date: '2026-04-18',
    title: 'Hobbs, Sikwatihan sa Apo, Grand',
    location: 'Hobbs, Sikwatihan sa Apo, Grand',
    description:
      'April 18 looped through Hobbs, Sikwatihan sa Apo, and Grand—warm drinks, familiar tables, and the sweet deja vu of returning somewhere that already holds us.',
    photos: [
      {
        src: '/images/memories/hobbs-sikwatihan-apo-grand-1.jpg',
        alt: 'Photograph for Hobbs, Sikwatihan sa Apo, Grand',
      }
    ],
    caption: 'Back to Hobbs, Apo sikwate, and Grand.',
    handwrittenNote: '"Warm cups, familiar corners."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'April brought us back to places that already knew our story.',
    },
    icon: 'heart',
  },
  {
    id: 'grand-buko-american-korean',
    date: '2026-04-29',
    title: 'Grand Buko, American Backyard, Korean Mart',
    location: 'Grand Buko, American Backyard, Korean Mart',
    description:
      'April 29 was a feast of places: Grand Buko, American Backyard, and the Korean Mart. We collected flavors the way we collect memories—side by side, curious, and happily full.',
    photos: [
      {
        src: '/images/memories/grand-buko-american-korean-1.jpg',
        alt: 'Photograph for Grand Buko, American Backyard, Korean Mart',
      }
    ],
    caption: 'Buko, American Backyard, and Korean Mart finds.',
    handwrittenNote: '"April taste-test for two."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'A day of little stops that added up to a lot of joy.',
    },
    icon: 'coffee',
  },
  {
    id: 'grand-amigos-green-coffee',
    date: '2026-05-05',
    title: 'Grand, Amigos Place, Green Coffee',
    location: 'Grand, Amigos Place, Green Coffee',
    description:
      'May 5 took us through Grand, Amigos Place, and Green Coffee—light errands turned into a soft May date, one café and corner at a time.',
    photos: [
      {
        src: '/images/memories/grand-amigos-green-coffee-1.jpg',
        alt: 'Photograph for Grand, Amigos Place, Green Coffee',
      }
    ],
    caption: 'Grand, Amigos Place, Green Coffee.',
    handwrittenNote: '"May mornings with you."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Everyday stops that somehow felt like celebration.',
    },
    icon: 'heart',
  },
  {
    id: 'may-9-outing',
    date: '2026-05-09',
    title: 'Gmall, Grand, Flower Shop, Guihing & Padada, Crocodile Hill, Chowking',
    location: 'Gmall, Grand, flower shop, Guihing House, Padada House, Crocodile Hill, Chowking, car',
    description:
      'May 9 was a long, full route: Gmall, Grand, a flower shop, Guihing House, Padada House, Crocodile Hill, Chowking, and the car between it all. A day that refused to be small.',
    photos: [
      {
        src: '/images/memories/may-9-outing-1.jpg',
        alt: 'Photograph for Gmall, Grand, Flower Shop, Guihing & Padada, Crocodile Hill, Chowking',
      }
    ],
    caption: 'Flowers, houses, hills, and Chowking.',
    handwrittenNote: '"A whole May atlas in one day."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'From flower shop to Crocodile Hill—we filled the map with us.',
    },
    icon: 'coffee',
  },
  {
    id: 'post-5th-sikwatihan-berries-amigos',
    date: '2026-05-22',
    title: 'Post 5th, Sikwatihan, Berries Farm, Amigos Place',
    location: 'Post 5th, Sikwatihan, Berries Farm, Amigos Place',
    description:
      'May 22 came after the 5th—Sikwatihan for something warm, Berries Farm for something sweet, and Amigos Place to linger. A gentle victory lap for us.',
    photos: [
      {
        src: '/images/memories/post-5th-sikwatihan-berries-amigos-1.jpg',
        alt: 'Photograph for Post 5th, Sikwatihan, Berries Farm, Amigos Place',
      }
    ],
    caption: 'Post-5th: sikwate, berries, Amigos.',
    handwrittenNote: '"Sweet after the milestone."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We celebrated by choosing warmth, fruit, and familiar tables.',
    },
    icon: 'heart',
  },
  {
    id: 'kleenest-home-opi',
    date: '2026-05-24',
    title: 'Kleenest, Home, OPI',
    location: 'Kleenest, my home, OPI',
    description:
      'May 24 moved between Kleenest, home, and OPI—ordinary stops made tender by the simple fact of going through them together.',
    photos: [
      {
        src: '/images/memories/kleenest-home-opi-1.jpg',
        alt: 'Photograph for Kleenest, Home, OPI',
      }
    ],
    caption: 'Kleenest, home, and OPI.',
    handwrittenNote: '"Errands that felt intimate."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Even practical days become soft when we share them.',
    },
    icon: 'coffee',
  },
  {
    id: 'sub-saharan-car-may-28',
    date: '2026-05-28',
    title: 'Sub Saharan, Car',
    location: 'Sub Saharan, car',
    description:
      'May 28 was Sub Saharan and the car afterward—plates cleared, conversation still going, the road home feeling like part of the date.',
    photos: [
      {
        src: '/images/memories/sub-saharan-car-may-28-1.jpg',
        alt: 'Photograph for Sub Saharan, Car',
      }
    ],
    caption: 'Sub Saharan dinner, then the car.',
    handwrittenNote: '"Good food, better company."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'May evenings taste better when they end with a drive.',
    },
    icon: 'heart',
  },
  {
    id: 'boyfriends-house-crocodile-beach',
    date: '2026-05-29',
    title: 'Boyfriend\'s House, Crocodile Hill, Beach House',
    location: 'Boyfriend\'s house, Crocodile Hill, Beach House, car',
    description:
      'May 29 started at boyfriend’s house, then stretched toward Crocodile Hill and Beach House—domestic warmth meeting open air, with the car stitching the places together.',
    photos: [
      {
        src: '/images/memories/boyfriends-house-crocodile-beach-1.jpg',
        alt: 'Photograph for Boyfriend\'s House, Crocodile Hill, Beach House',
      }
    ],
    caption: 'Your house, Crocodile Hill, Beach House.',
    handwrittenNote: '"Home, hills, and sea light."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We threaded home and horizon into one May day.',
    },
    icon: 'coffee',
  },
  {
    id: 'padada-sub-saharan',
    date: '2026-05-31',
    title: 'Padada, Sub Saharan',
    location: 'Padada, Sub Saharan',
    description:
      'May 31 brought Padada and Sub Saharan again—places becoming rituals, rituals becoming our language of care.',
    photos: [
      {
        src: '/images/memories/padada-sub-saharan-1.jpg',
        alt: 'Photograph for Padada, Sub Saharan',
      }
    ],
    caption: 'Padada roads and Sub Saharan plates.',
    handwrittenNote: '"Closing May the tasty way."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Another Padada chapter, another shared table.',
    },
    icon: 'heart',
  },
  {
    id: 'ecopark-sub-saharan',
    date: '2026-06-05',
    title: 'Ecopark, Sub Saharan',
    location: 'Ecopark, Sub Saharan',
    description:
      'June 5 was Ecopark first—green paths and slower breathing—then Sub Saharan to fill the evening. Nature and nourishment, both better shared.',
    photos: [
      {
        src: '/images/memories/ecopark-sub-saharan-1.jpg',
        alt: 'Photograph for Ecopark, Sub Saharan',
      }
    ],
    caption: 'Ecopark green, Sub Saharan after.',
    handwrittenNote: '"Trees first, then dinner."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'June opened with fresh air and a familiar feast.',
    },
    icon: 'coffee',
  },
  {
    id: 'kuyas-home-forest-lake',
    date: '2026-06-14',
    title: 'Kuya\'s Home, Forest Lake',
    location: 'Kuya\'s home, Forest Lake',
    description:
      'June 14 took us to Kuya’s home and later to Forest Lake—warm hospitality followed by open water and the ease of being somewhere peaceful with you.',
    photos: [
      {
        src: '/images/memories/kuyas-home-forest-lake-1.jpg',
        alt: 'Photograph for Kuya\'s Home, Forest Lake',
      }
    ],
    caption: 'Kuya’s home and Forest Lake quiet.',
    handwrittenNote: '"Family doors and lake light."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We were welcomed, then wandered somewhere calm together.',
    },
    icon: 'heart',
  },
  {
    id: 'palabok-dawis-dunkin',
    date: '2026-06-18',
    title: 'Palabok sa Animal, Dawis Pantalan, Dunkin\' Donuts',
    location: 'Palabok sa Animal, Dawis Pantalan, Dunkin\' Donuts, car',
    description:
      'June 18 stacked Palabok sa Animal, Dawis Pantalan, Dunkin’ Donuts, and car time—savory, salty air, sweet finish, and the ride that always feels like an epilogue.',
    photos: [
      {
        src: '/images/memories/palabok-dawis-dunkin-1.jpg',
        alt: 'Photograph for Palabok sa Animal, Dawis Pantalan, Dunkin\' Donuts',
      }
    ],
    caption: 'Palabok, Dawis Pantalan, Dunkin’, car.',
    handwrittenNote: '"Noodles, pier wind, donuts."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'A June tasting menu of our favorite small joys.',
    },
    icon: 'coffee',
  },
  {
    id: 'dawis-buko-barneys',
    date: '2026-06-23',
    title: 'Dawis Pantalan with Buko, Barney\'s',
    location: 'Dawis Pantalan with buko, Barney\'s, car',
    description:
      'June 23 returned us to Dawis Pantalan with buko, then Barney’s, then the car. Cool drinks, easy talk, and the soft stubborn joy of repeating a good place.',
    photos: [
      {
        src: '/images/memories/dawis-buko-barneys-1.jpg',
        alt: 'Photograph for Dawis Pantalan with Buko, Barney\'s',
      }
    ],
    caption: 'Dawis buko and Barney’s after.',
    handwrittenNote: '"Coconut sweet, then more sweet."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Dawis never fails to feel like a tiny vacation.',
    },
    icon: 'heart',
  },
  {
    id: 'benrose-jun-30',
    date: '2026-06-30',
    title: 'Benrose',
    location: 'Benrose',
    description:
      'June 30 brought us back to Benrose. Same name on the map, new layer of memory—proof that our story likes sequels.',
    photos: [
      {
        src: '/images/memories/benrose-jun-30-1.jpg',
        alt: 'Photograph for Benrose',
      }
    ],
    caption: 'Benrose again as June closed.',
    handwrittenNote: '"Back to Benrose with you."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Some places are worth returning to—especially with the same hand to hold.',
    },
    icon: 'coffee',
  },
  {
    id: 'dawis-kayoo-dunkin',
    date: '2026-07-03',
    title: 'Dawis, Kayoo, Dunkin\' Donuts',
    location: 'Dawis, Kayoo, Dunkin\' Donuts, car',
    description:
      'July 3 was Dawis, Kayoo, Dunkin’ Donuts, and the car again—our familiar rhythm of place-hopping, laughing, and letting the day unfold without hurry.',
    photos: [
      {
        src: '/images/memories/dawis-kayoo-dunkin-1.jpg',
        alt: 'Photograph for Dawis, Kayoo, Dunkin\' Donuts',
      }
    ],
    caption: 'Dawis, Kayoo, Dunkin’, and the drive.',
    handwrittenNote: '"July tastes like weekends."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We celebrated ordinary magic with food and miles.',
    },
    icon: 'heart',
  },
  {
    id: 'mers-gmall-jollibee',
    date: '2026-07-10',
    title: 'Mers, Gmall Shopping, Jollibee',
    location: 'Mers, Gmall shopping, Jollibee',
    description:
      'July 10 moved through Mers, Gmall shopping, and Jollibee after—practical lists completed, then rewarded with a shared tray and tired happy feet.',
    photos: [
      {
        src: '/images/memories/mers-gmall-jollibee-1.jpg',
        alt: 'Photograph for Mers, Gmall Shopping, Jollibee',
      }
    ],
    caption: 'Mers, Gmall shopping, Jollibee reward.',
    handwrittenNote: '"Bags in hand, smiles wider."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Errands and shopping turned into a full July date.',
    },
    icon: 'coffee',
  },
  {
    id: '7th-monthsary',
    date: '2026-07-18',
    title: '7th Monthsary',
    location: 'Gmall Port Food Cafe, Lantawan, Sub Saharan Food House',
    description:
      'July 18 marked seven months together—Gmall Port Food Cafe, Lantawan, and Sub Saharan Food House. We celebrated not with perfection, but with presence: food, views, and the quiet pride of still becoming.',
    photos: [
      {
        src: '/images/memories/7th-monthsary-1.jpg',
        alt: 'Photograph for 7th Monthsary',
      }
    ],
    caption: 'Seven months: Port Food, Lantawan, Sub Saharan.',
    handwrittenNote: '"Seven months of choosing us."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'A monthsary measured in places, plates, and promises kept.',
    },
    icon: 'heart',
  },
  {
    id: 'girlfriends-house-matcha-santos',
    date: '2026-07-22',
    title: 'Girlfriend\'s House (Matcha), Santos Restaurant',
    location: 'Girlfriend\'s house (matcha), Santos Restaurant',
    description:
      'July 22 started with matcha at girlfriend’s house and ended at Santos Restaurant—soft domestic hours blooming into a dinner that felt like a date night done right.',
    photos: [
      {
        src: '/images/memories/girlfriends-house-matcha-santos-1.jpg',
        alt: 'Photograph for Girlfriend\'s House (Matcha), Santos Restaurant',
      }
    ],
    caption: 'Matcha at your house, dinner at Santos.',
    handwrittenNote: '"Green cups, golden evening."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Home sweetness first, then a proper table for two.',
    },
    icon: 'coffee',
  },
  {
    id: 'dsppo-clarissa-gmall-durian',
    date: '2026-07-29',
    title: 'DSPPO, Clarissa Cafe, Gmall, Sub Saharan, Durian',
    location: 'DSPPO, home, Clarissa Cafe, Gmall, Sub Saharan, durian',
    description:
      'July 29 wound through DSPPO, home, Clarissa Cafe, Gmall, Sub Saharan, and durian. A busy map with one constant: doing it all with you.',
    photos: [
      {
        src: '/images/memories/dsppo-clarissa-gmall-durian-1.jpg',
        alt: 'Photograph for DSPPO, Clarissa Cafe, Gmall, Sub Saharan, Durian',
      }
    ],
    caption: 'DSPPO, Clarissa, Gmall, durian detours.',
    handwrittenNote: '"Long day, loved day."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'From home stops to durian—we made the whole route ours.',
    },
    icon: 'heart',
  },
  {
    id: 'girlfriends-home-massage-pancit',
    date: '2026-07-30',
    title: 'Girlfriend\'s Home, Massage, Pancit',
    location: 'Girlfriend\'s home, massage, pancit',
    description:
      'July 30 stayed close: girlfriend’s home, a massage, pancit after. The kind of day that doesn’t need spectacle—only care passed back and forth.',
    photos: [
      {
        src: '/images/memories/girlfriends-home-massage-pancit-1.jpg',
        alt: 'Photograph for Girlfriend\'s Home, Massage, Pancit',
      }
    ],
    caption: 'Home, massage, and pancit comfort.',
    handwrittenNote: '"Cared for, then fed."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'July closed with gentleness—rest, touch, and noodles.',
    },
    icon: 'coffee',
  },
  {
    id: 'gaisano-buko-salad-sub-saharan',
    date: '2026-08-08',
    title: 'Gaisano Grocery, Buko Salad at Home, Sub Saharan',
    location: 'Gaisano Center grocery shopping, palengke, making buko salad at home, Sub Saharan dinner',
    description:
      'August 8 was Gaisano Center grocery shopping, the palengke, making buko salad at home, and Sub Saharan for dinner. We didn’t just go out—we built the day with our own hands.',
    photos: [
      {
        src: '/images/memories/gaisano-buko-salad-sub-saharan-1.jpg',
        alt: 'Photograph for Gaisano Grocery, Buko Salad at Home, Sub Saharan',
      }
    ],
    caption: 'Grocery run, buko salad at home, Sub Saharan dinner.',
    handwrittenNote: '"We made something together."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Market bags became a shared kitchen memory.',
    },
    icon: 'heart',
  },
  {
    id: 'girlfriends-home-lechon-mango',
    date: '2026-08-10',
    title: 'Girlfriend\'s Home, Hatod Lechon, Mango Fruits',
    location: 'Girlfriend\'s home, hatod lechon, mango fruits',
    description:
      'August 10 centered on girlfriend’s home—hatod lechon, mango fruits, and the warmth of showing up for people and for each other.',
    photos: [
      {
        src: '/images/memories/girlfriends-home-lechon-mango-1.jpg',
        alt: 'Photograph for Girlfriend\'s Home, Hatod Lechon, Mango Fruits',
      }
    ],
    caption: 'Hatod lechon, mango fruits, your home.',
    handwrittenNote: '"Feast days feel like love languages."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Delivering joy, tasting summer, staying close.',
    },
    icon: 'coffee',
  },
  {
    id: 'mcdc-clarissa-guihing',
    date: '2026-08-12',
    title: 'MCDC, Clarissa Eatery, Guihing',
    location: 'MCDC, Clarissa Eatery, Guihing',
    description:
      'August 12 linked MCDC, Clarissa Eatery, and Guihing—another day of places that look ordinary on a list and luminous in memory because we shared them.',
    photos: [
      {
        src: '/images/memories/mcdc-clarissa-guihing-1.jpg',
        alt: 'Photograph for MCDC, Clarissa Eatery, Guihing',
      }
    ],
    caption: 'MCDC, Clarissa Eatery, Guihing roads.',
    handwrittenNote: '"August errands, August affection."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We kept moving, and somehow stayed soft.',
    },
    icon: 'heart',
  },
  {
    id: 'guihing-chicks-samgyupsal',
    date: '2026-08-16',
    title: 'Guihing (RIR Chicks), Digos Samgyupsal with Sofe',
    location: 'Guihing (picking up RIR chicks), Digos unlimited samgyupsal dinner with Sofe',
    description:
      'August 16 meant Guihing to pick up RIR chicks, then Digos for unlimited samgyupsal dinner with Sofe. Care for living things, then celebration with good company and grilled plenty.',
    photos: [
      {
        src: '/images/memories/guihing-chicks-samgyupsal-1.jpg',
        alt: 'Photograph for Guihing (RIR Chicks), Digos Samgyupsal with Sofe',
      }
    ],
    caption: 'RIR chicks in Guihing, samgyupsal with Sofe.',
    handwrittenNote: '"Farm stop, feast after."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Responsibility first, then a table loud with friendship.',
    },
    icon: 'coffee',
  },
  {
    id: 'gmall-bamboo-onb-mercury',
    date: '2026-08-18',
    title: 'Gmall, Bamboo Charcoal N Fire, ONB, Mercury Drug',
    location: 'Girlfriend\'s house, Gmall, Bamboo Charcoal N Fire, ONB Fruit Stand, car, Mercury Drug (big capybara)',
    description:
      'August 18 wandered from girlfriend’s house to Gmall, Bamboo Charcoal N Fire, ONB Fruit Stand, the car, and Mercury Drug—with a big capybara moment for laughs. A day of textures: shopping, smoke, fruit, and silliness.',
    photos: [
      {
        src: '/images/memories/gmall-bamboo-onb-mercury-1.jpg',
        alt: 'Photograph for Gmall, Bamboo Charcoal N Fire, ONB, Mercury Drug',
      }
    ],
    caption: 'Gmall, Bamboo fire, fruit stand, big capybara.',
    handwrittenNote: '"A scavenger hunt of joy."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We collected stops like souvenirs—and one memorable Mercury Drug find.',
    },
    icon: 'heart',
  },
  {
    id: 'girlfriends-home-santos-aug',
    date: '2026-08-26',
    title: 'Girlfriend\'s Home, Santos Restaurant',
    location: 'Girlfriend\'s home, Santos Restaurant, car',
    description:
      'August 26 returned us to girlfriend’s home, Santos Restaurant, and the car. The sequel to earlier comfort—proof that our favorites still have room for new nights.',
    photos: [
      {
        src: '/images/memories/girlfriends-home-santos-aug-1.jpg',
        alt: 'Photograph for Girlfriend\'s Home, Santos Restaurant',
      }
    ],
    caption: 'Your home again, Santos again.',
    handwrittenNote: '"Familiar paths, fresh gratitude."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Repeating favorite places is its own kind of romance.',
    },
    icon: 'coffee',
  },
  {
    id: 'lantawan-sub-saharan-walking',
    date: '2026-08-28',
    title: 'Lantawan, Sub Saharan Takeout, Dinner & Walking',
    location: 'Lantawan, Sub Saharan takeout, dinner at girlfriend\'s house, walking, durian',
    description:
      'August 28 held Lantawan, Sub Saharan takeout, dinner at girlfriend’s house, walking, and durian. Sightseeing, feeding, strolling—love as a full-body itinerary.',
    photos: [
      {
        src: '/images/memories/lantawan-sub-saharan-walking-1.jpg',
        alt: 'Photograph for Lantawan, Sub Saharan Takeout, Dinner & Walking',
      }
    ],
    caption: 'Lantawan, takeout, dinner, walking, durian.',
    handwrittenNote: '"Views, then walking side by side."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We ended the day on our feet, still choosing each other.',
    },
    icon: 'heart',
  },
  {
    id: 'faith-bukohan-forest-lake',
    date: '2026-08-29',
    title: 'Faith Bukohan, Forest Lake',
    location: 'Faith Bukohan, Forest Lake',
    description:
      'August 29 paired Faith Bukohan with Forest Lake—something sweet for the tongue, something quiet for the spirit, both better with you nearby.',
    photos: [
      {
        src: '/images/memories/faith-bukohan-forest-lake-1.jpg',
        alt: 'Photograph for Faith Bukohan, Forest Lake',
      }
    ],
    caption: 'Faith Bukohan and Forest Lake calm.',
    handwrittenNote: '"Sweet stops, still water."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'August closed with sugar and serenity.',
    },
    icon: 'coffee',
  },
  {
    id: 'dawis-wharf-dinner',
    date: '2026-09-02',
    title: 'Dawis Wharf Dinner',
    location: 'Dawis Wharf dinner, girlfriend\'s house',
    description:
      'September 2 was dinner at Dawis Wharf, then girlfriend’s house after. Sea-edge evening, then the softer landing of being welcomed home.',
    photos: [
      {
        src: '/images/memories/dawis-wharf-dinner-1.jpg',
        alt: 'Photograph for Dawis Wharf Dinner',
      }
    ],
    caption: 'Dawis Wharf dinner, then your house.',
    handwrittenNote: '"Wharf lights and homecoming."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'September opened by the water and ended in warmth.',
    },
    icon: 'heart',
  },
  {
    id: 'yoyo-mercury-citta',
    date: '2026-09-04',
    title: 'Yoyo, Mercury Drug, Sub Saharan, Citta Walking',
    location: 'Yoyo, Mercury Drug, Sub Saharan, fruit buying, Citta walking',
    description:
      'September 4 moved through Yoyo, Mercury Drug, Sub Saharan, fruit buying, and Citta walking—an afternoon of small missions that somehow added up to closeness.',
    photos: [
      {
        src: '/images/memories/yoyo-mercury-citta-1.jpg',
        alt: 'Photograph for Yoyo, Mercury Drug, Sub Saharan, Citta Walking',
      }
    ],
    caption: 'Yoyo, Mercury, fruit buying, Citta walking.',
    handwrittenNote: '"Little stops, long affection."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We filled September with errands that felt like courtship.',
    },
    icon: 'coffee',
  },
  {
    id: 'jollibee-fruit-car',
    date: '2026-09-07',
    title: 'Jollibee, Fruit Buying, Car Romance',
    location: 'Jollibee, fruit buying, car romance',
    description:
      'September 7 mixed Jollibee, fruit buying, and car romance—cravings satisfied, then the quieter hunger for nearness answered on the road.',
    photos: [
      {
        src: '/images/memories/jollibee-fruit-car-1.jpg',
        alt: 'Photograph for Jollibee, Fruit Buying, Car Romance',
      }
    ],
    caption: 'Jollibee, fruit, and car romance.',
    handwrittenNote: '"Fast food, slow hearts."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'The car turned into our favorite private world again.',
    },
    icon: 'heart',
  },
  {
    id: 'gmall-sep-10',
    date: '2026-09-10',
    title: 'Gmall',
    location: 'Gmall',
    description:
      'September 10 was Gmall—browsing, pausing, people-watching, and the steady comfort of navigating a busy place as a pair.',
    photos: [
      {
        src: '/images/memories/gmall-sep-10-1.jpg',
        alt: 'Photograph for Gmall',
      }
    ],
    caption: 'Another Gmall day with you.',
    handwrittenNote: '"Mall lights, your hand."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Sometimes the date is simply staying beside each other in the crowd.',
    },
    icon: 'coffee',
  },
  {
    id: 'mizuki-massage',
    date: '2026-09-16',
    title: 'Head and Body Massage at Mizuki',
    location: 'Head and body massage at Mizuki',
    description:
      'September 16 was for rest: head and body massage at Mizuki. No rush, no performance—just permission to soften, together.',
    photos: [
      {
        src: '/images/memories/mizuki-massage-1.jpg',
        alt: 'Photograph for Head and Body Massage at Mizuki',
      }
    ],
    caption: 'Head and body massage at Mizuki.',
    handwrittenNote: '"Rest is also romance."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We chose care for our bodies the way we choose care for our bond.',
    },
    icon: 'heart',
  },
  {
    id: 'facial',
    date: '2026-09-17',
    title: 'Facial',
    location: 'Facial',
    description:
      'September 17 was a facial day—gentle, pampering, unhurried. A reminder that tending to ourselves can be part of tending to us.',
    photos: [
      {
        src: '/images/memories/facial-1.jpg',
        alt: 'Photograph for Facial',
      }
    ],
    caption: 'A facial day, glowing quietly.',
    handwrittenNote: '"Soft skin, softer smiles."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Self-care shared is still a love story.',
    },
    icon: 'coffee',
  },
  {
    id: '9th-monthsary',
    date: '2026-09-18',
    title: '9th Monthsary',
    location: 'Grand (outfit shopping), East Blu Beach decorations, Hiro\'s passing, 9th Monthsary',
    description:
      'September 18 held outfit shopping at Grand, East Blu Beach decorations, Hiro’s passing, and our 9th monthsary. A day that asked us to hold beauty and sorrow at once—and we held them together.',
    photos: [
      {
        src: '/images/memories/9th-monthsary-1.jpg',
        alt: 'Photograph for 9th Monthsary',
      }
    ],
    caption: 'Nine months: Grand, East Blu, heavy hearts too.',
    handwrittenNote: '"Joy and grief in the same week of love."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We marked nine months while carrying both celebration and loss.',
    },
    icon: 'heart',
  },
  {
    id: 'kristian-37th-birthday',
    date: '2026-09-19',
    title: 'Kristian\'s 37th Birthday Beach Party',
    location: 'Kristian\'s 37th Birthday Beach Party',
    description:
      'September 19 was Kristian’s 37th Birthday Beach Party—tide, gathering, laughter, and the gift of showing up fully for a day that mattered.',
    photos: [
      {
        src: '/images/memories/kristian-37th-birthday-1.jpg',
        alt: 'Photograph for Kristian\'s 37th Birthday Beach Party',
      }
    ],
    caption: 'Kristian’s 37th birthday beach party.',
    handwrittenNote: '"Sand, songs, and your people."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We celebrated a life surrounded by water and warmth.',
    },
    icon: 'coffee',
  },
  {
    id: 'palawan-mers-puregold-guihing',
    date: '2026-09-27',
    title: 'Palawan, Mers, Puregold, Hatod sa Guihing',
    location: 'Palawan, Mers, Puregold, hatod sa Guihing',
    description:
      'September 27 linked Palawan, Mers, Puregold, and hatod sa Guihing—logistics turned loving by the simple act of doing them side by side.',
    photos: [
      {
        src: '/images/memories/palawan-mers-puregold-guihing-1.jpg',
        alt: 'Photograph for Palawan, Mers, Puregold, Hatod sa Guihing',
      }
    ],
    caption: 'Palawan, Mers, Puregold, hatod to Guihing.',
    handwrittenNote: '"A day of carrying and caring."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We moved through errands like a team that already knows its rhythm.',
    },
    icon: 'heart',
  },
  {
    id: 'forest-lake-bpi-dawis',
    date: '2026-09-30',
    title: 'Forest Lake, BPI, Dawis Dinner',
    location: 'Forest Lake, BPI, Dawis dinner',
    description:
      'September 30 visited Forest Lake, BPI, and Dawis for dinner—quiet scenery, a necessary stop, then the familiar comfort of eating near the water together.',
    photos: [
      {
        src: '/images/memories/forest-lake-bpi-dawis-1.jpg',
        alt: 'Photograph for Forest Lake, BPI, Dawis Dinner',
      }
    ],
    caption: 'Forest Lake, BPI, Dawis dinner.',
    handwrittenNote: '"Calm water, then dinner light."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'September ended balanced: practical stops and a Dawis reward.',
    },
    icon: 'coffee',
  },
  {
    id: 'clarissa-fog-santos-song',
    date: '2026-10-03',
    title: 'Clarissa, Fog Adventure, Santos Dinner',
    location: 'Clarissa, canvas material for repiping, Sikwatehan, flowers and vegetables, Altamers, Fog Adventure, Santos dinner with your requested song',
    description:
      'October 3 wound through Clarissa, canvas for repiping, Sikwatehan, flowers and vegetables, Altamers, Fog Adventure, and Santos dinner with your requested song. Work and wonder braided into one long day—and music for the part that mattered most.',
    photos: [
      {
        src: '/images/memories/clarissa-fog-santos-song-1.jpg',
        alt: 'Photograph for Clarissa, Fog Adventure, Santos Dinner',
      }
    ],
    caption: 'Fog Adventure, flowers, and your song at Santos.',
    handwrittenNote: '"You asked for a song; I still hear it."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'October opened with mist, errands, and a dinner soundtrack meant for us.',
    },
    icon: 'heart',
  },
  {
    id: 'mercury-dawis-sofe',
    date: '2026-10-04',
    title: 'Mercury Drug, Dawis Dinner with Sofe',
    location: 'Mercury Drug, Dawis dinner with Sofe',
    description:
      'October 4 was Mercury Drug and Dawis dinner with Sofe. Familiar places expanding to include friendship, still anchored by us.',
    photos: [
      {
        src: '/images/memories/mercury-dawis-sofe-1.jpg',
        alt: 'Photograph for Mercury Drug, Dawis Dinner with Sofe',
      }
    ],
    caption: 'Mercury Drug, then Dawis with Sofe.',
    handwrittenNote: '"Friends at the table make nights brighter."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We shared Dawis again—this time with Sofe’s company.',
    },
    icon: 'coffee',
  },
  {
    id: 'myens-home-lantawan-gmall',
    date: '2026-10-05',
    title: 'Lunch at Myen\'s Home, Faith Bukohan, Lantawan, Gmall',
    location: 'Lunch at Myen\'s home, Faith Bukohan, Lantawan, Gmall gift shopping, Sub Saharan',
    description:
      'October 5 started with lunch at Myen’s home, then Faith Bukohan, Lantawan, Gmall gift shopping, and Sub Saharan. Hospitality first; generosity and good food after.',
    photos: [
      {
        src: '/images/memories/myens-home-lantawan-gmall-1.jpg',
        alt: 'Photograph for Lunch at Myen\'s Home, Faith Bukohan, Lantawan, Gmall',
      }
    ],
    caption: 'Lunch at Myen’s, then gifts and views.',
    handwrittenNote: '"Family table, then shopping for love."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We fed ourselves, then hunted for gifts with full hearts.',
    },
    icon: 'heart',
  },
  {
    id: 'snacks-myen-hatod-auntie',
    date: '2026-10-07',
    title: 'Snacks at Myen\'s Home, Hatod Auntie sa Bank',
    location: 'Snacks at Myen\'s home, hatod auntie sa bank',
    description:
      'October 7 meant snacks at Myen’s home and helping hatod auntie to the bank. A day about family care—ordinary on paper, precious in practice.',
    photos: [
      {
        src: '/images/memories/snacks-myen-hatod-auntie-1.jpg',
        alt: 'Photograph for Snacks at Myen\'s Home, Hatod Auntie sa Bank',
      }
    ],
    caption: 'Snacks at Myen’s, hatod for auntie.',
    handwrittenNote: '"Showing up is our love language."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Small help, shared snacks, big tenderness.',
    },
    icon: 'coffee',
  },
  {
    id: 'dwd-loreto-mcdonalds',
    date: '2026-10-09',
    title: 'DWD Errands, Clarissa, Gmall, Loreto\'s Resort',
    location: 'DWD errands, Clarissa lunch, Gmall (charger and shirt), Loreto\'s Resort, Bukohan, McDonald\'s',
    description:
      'October 9 covered DWD errands, Clarissa lunch, Gmall for a charger and shirt, Loreto’s Resort, Bukohan, and McDonald’s. Responsibility and reward in one itinerary.',
    photos: [
      {
        src: '/images/memories/dwd-loreto-mcdonalds-1.jpg',
        alt: 'Photograph for DWD Errands, Clarissa, Gmall, Loreto\'s Resort',
      }
    ],
    caption: 'Errands, Clarissa lunch, Loreto’s, McDonald’s.',
    handwrittenNote: '"From to-do list to shoreline."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We earned the soft ending after a useful day.',
    },
    icon: 'heart',
  },
  {
    id: 'santos-fruit-buying',
    date: '2026-10-14',
    title: 'Santos, Fruit Buying',
    location: 'Santos, fruit buying',
    description:
      'October 14 was Santos and fruit buying—another dinner that felt like a date, another bag of fruit that felt like provision and play at once.',
    photos: [
      {
        src: '/images/memories/santos-fruit-buying-1.jpg',
        alt: 'Photograph for Santos, Fruit Buying',
      }
    ],
    caption: 'Santos dinner and fruit for the road.',
    handwrittenNote: '"Sweet courses, sweeter company."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'October kept teaching us to savor the small stops.',
    },
    icon: 'coffee',
  },
  {
    id: 'davao-doc-malagos-sm',
    date: '2026-10-16',
    title: 'Davao Doc, Malagos Home Grown, SM',
    location: 'Davao Doc, Malagos Home Grown, SM, Sub Saharan',
    description:
      'October 16 moved from Davao Doc to Malagos Home Grown, SM, and Sub Saharan—health, countryside flavor, city lights, and dinner as the soft landing.',
    photos: [
      {
        src: '/images/memories/davao-doc-malagos-sm-1.jpg',
        alt: 'Photograph for Davao Doc, Malagos Home Grown, SM',
      }
    ],
    caption: 'Davao Doc, Malagos, SM, Sub Saharan.',
    handwrittenNote: '"Care first, then a city full of us."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We tended what needed tending, then let the day bloom.',
    },
    icon: 'heart',
  },
  {
    id: 'flowers-citta-better-days-dawis',
    date: '2026-10-17',
    title: 'Flowers, Citta Matanao, LV Woods, Better Days, Dawis',
    location: 'Flowers, Citta Matanao and LV Woods site visit, Better Days, car date at Dawis',
    description:
      'October 17 held flowers, Citta Matanao and LV Woods site visits, Better Days, and a car date at Dawis. Planning ahead without forgetting to enjoy right now.',
    photos: [
      {
        src: '/images/memories/flowers-citta-better-days-dawis-1.jpg',
        alt: 'Photograph for Flowers, Citta Matanao, LV Woods, Better Days, Dawis',
      }
    ],
    caption: 'Flowers, site visits, Better Days, Dawis car date.',
    handwrittenNote: '"Dreams in daylight, romance by dusk."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We looked at future ground, then chose a Dawis night for the present.',
    },
    icon: 'coffee',
  },
  {
    id: 'chowking',
    date: '2026-10-19',
    title: 'Chowking',
    location: 'Chowking',
    description:
      'October 19 was Chowking—simple, satisfying, and somehow still a date because we sat down to it as partners, not just hungry people.',
    photos: [
      {
        src: '/images/memories/chowking-1.jpg',
        alt: 'Photograph for Chowking',
      }
    ],
    caption: 'Chowking cravings, answered together.',
    handwrittenNote: '"Hot soup, warm glances."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Even a quick meal can feel like a ritual.',
    },
    icon: 'heart',
  },
  {
    id: 'rhoda-palabok-crocodile-grill',
    date: '2026-10-21',
    title: 'Rhoda\'s Halo-Halo, Palabok, Crocodile Hill, Grill Master',
    location: 'Rhoda\'s Halo-Halo, Palabok sa Animal, Crocodile Hill, Grill Master, car date',
    description:
      'October 21 was Rhoda’s Halo-Halo, Palabok sa Animal, Crocodile Hill, Grill Master, and a car date—dessert, noodles, views, smoke, and the ride home still talking.',
    photos: [
      {
        src: '/images/memories/rhoda-palabok-crocodile-grill-1.jpg',
        alt: 'Photograph for Rhoda\'s Halo-Halo, Palabok, Crocodile Hill, Grill Master',
      }
    ],
    caption: 'Halo-halo, palabok, Crocodile Hill, Grill Master.',
    handwrittenNote: '"Sweet, savory, scenic, grilled."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'A perfect October sampler of our favorite pleasures.',
    },
    icon: 'coffee',
  },
  {
    id: 'kleenest-grand',
    date: '2026-10-25',
    title: 'Kleenest, Grand',
    location: 'Kleenest, Grand',
    description:
      'October 25 paired Kleenest and Grand—another reminder that our story isn’t only landmarks and feasts; it’s also the ordinary Tuesday kind of together.',
    photos: [
      {
        src: '/images/memories/kleenest-grand-1.jpg',
        alt: 'Photograph for Kleenest, Grand',
      }
    ],
    caption: 'Kleenest and Grand, again with ease.',
    handwrittenNote: '"Practical love looks like this."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We keep finding romance in the middle of errands.',
    },
    icon: 'heart',
  },
  {
    id: 'jmr-clarissa-gmall',
    date: '2026-10-28',
    title: 'JMR, Clarissa, Gmall',
    location: 'JMR, Clarissa, Gmall',
    description:
      'October 28 linked JMR, Clarissa, and Gmall—moving through the day with the quiet teamwork we’ve practiced all year.',
    photos: [
      {
        src: '/images/memories/jmr-clarissa-gmall-1.jpg',
        alt: 'Photograph for JMR, Clarissa, Gmall',
      }
    ],
    caption: 'JMR, Clarissa, Gmall circuit.',
    handwrittenNote: '"Three stops, one steady us."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'October’s map kept expanding, and so did our patience for the journey.',
    },
    icon: 'coffee',
  },
  {
    id: 'overnight-grocery-apo-batchoyan',
    date: '2026-10-30',
    title: 'Overnight Grocery, D Black Nook, Apo Sikwatihan, Yes Batchoyan',
    location: 'Overnight grocery shopping, D Black Nook Kapatagan, flowers from Paradise, Apo Sikwatihan, Yes Batchoyan',
    description:
      'October 30–31 held overnight grocery shopping, D Black Nook Kapatagan, flowers from Paradise, Apo Sikwatihan, and Yes Batchoyan. A night that refused to end until we’d gathered food, blooms, warmth, and broth.',
    photos: [
      {
        src: '/images/memories/overnight-grocery-apo-batchoyan-1.jpg',
        alt: 'Photograph for Overnight Grocery, D Black Nook, Apo Sikwatihan, Yes Batchoyan',
      }
    ],
    caption: 'Overnight groceries, flowers, Apo sikwate, batchoy.',
    handwrittenNote: '"Night run, morning warmth."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We stretched one outing across midnight and made it ours.',
    },
    icon: 'heart',
  },
  {
    id: 'forest-lake-dinner',
    date: '2026-11-02',
    title: 'Forest Lake Dinner',
    location: 'Forest Lake dinner',
    description:
      'November 2 was Forest Lake dinner—calm surroundings, good food, and the kind of evening that resets the heart without needing noise.',
    photos: [
      {
        src: '/images/memories/forest-lake-dinner-1.jpg',
        alt: 'Photograph for Forest Lake Dinner',
      }
    ],
    caption: 'Forest Lake dinner under November air.',
    handwrittenNote: '"Quiet water, loud gratitude."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We began the month with stillness and a shared meal.',
    },
    icon: 'coffee',
  },
  {
    id: 'lv-woods-dawis',
    date: '2026-11-07',
    title: 'LV Woods Site Visit, Dawis',
    location: 'LV Woods site visit, Dawis',
    description:
      'November 7 returned us to the LV Woods site visit, then Dawis after—building dreams with our feet on the ground, then rewarding the work with a familiar Dawis pause.',
    photos: [
      {
        src: '/images/memories/lv-woods-dawis-1.jpg',
        alt: 'Photograph for LV Woods Site Visit, Dawis',
      }
    ],
    caption: 'LV Woods site visit, then Dawis.',
    handwrittenNote: '"Future plans, present joy."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We looked at land and still made time for the water.',
    },
    icon: 'heart',
  },
  {
    id: 'derfland-reservation',
    date: '2026-11-09',
    title: 'Derfland: House and Lot Reservation Contract Signing',
    location: 'Derfland: House and Lot Reservation Contract Signing',
    description:
      'November 9 was Derfland: House and Lot Reservation Contract Signing. Not just paperwork—proof that we’re choosing a shared horizon and putting it into writing.',
    photos: [
      {
        src: '/images/memories/derfland-reservation-1.jpg',
        alt: 'Photograph for Derfland: House and Lot Reservation Contract Signing',
      }
    ],
    caption: 'Derfland: we signed for a house and lot.',
    handwrittenNote: '"Our names on a future door."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'November 9 made hope official—reservation ink and held hands.',
    },
    icon: 'coffee',
  },
  {
    id: 'samgyupsal-car-date',
    date: '2026-11-11',
    title: 'Samgyupsal, Car Date',
    location: 'Samgyupsal, car date',
    description:
      'November 11 was samgyupsal and a car date after—sizzling tables giving way to the softer privacy of the road and the two of us.',
    photos: [
      {
        src: '/images/memories/samgyupsal-car-date-1.jpg',
        alt: 'Photograph for Samgyupsal, Car Date',
      }
    ],
    caption: 'Samgyupsal feast, then car-date quiet.',
    handwrittenNote: '"Grill smoke, then soft silence."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We filled up on food and still wanted more of each other.',
    },
    icon: 'heart',
  },
  {
    id: 'house-pancit-liempo-ice-cream',
    date: '2026-11-18',
    title: 'House, Pancit Liempo, Ice Cream',
    location: 'House, pancit liempo, ice cream',
    description:
      'November 18 stayed close to home with pancit, liempo, and ice cream—comfort food in sequence, love in the leftovers and the second scoops.',
    photos: [
      {
        src: '/images/memories/house-pancit-liempo-ice-cream-1.jpg',
        alt: 'Photograph for House, Pancit Liempo, Ice Cream',
      }
    ],
    caption: 'House day: pancit, liempo, ice cream.',
    handwrittenNote: '"Home-cooked affection."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'Some of the best dates never leave the kitchen and couch.',
    },
    icon: 'coffee',
  },
  {
    id: 'davao-doc-croc-park-namba',
    date: '2026-11-24',
    title: 'Davao Doc, Eat-All-You-Can, SM, Crocodile Park, Namba',
    location: 'Davao Doc, eat-all-you-can, SM, Crocodile Park, Namba',
    description:
      'November 24 ran from Davao Doc to eat-all-you-can, SM, Crocodile Park, and Namba—practical care first, then abundance, then play, then whatever Namba added to the ending.',
    photos: [
      {
        src: '/images/memories/davao-doc-croc-park-namba-1.jpg',
        alt: 'Photograph for Davao Doc, Eat-All-You-Can, SM, Crocodile Park, Namba',
      }
    ],
    caption: 'Davao Doc, eat-all-you-can, SM, Croc Park, Namba.',
    handwrittenNote: '"A city day with every chapter."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We packed care, appetite, shopping, and wonder into one November route.',
    },
    icon: 'heart',
  },
  {
    id: 'better-days',
    date: '2026-11-26',
    title: 'Better Days',
    location: 'Better Days',
    description:
      'November 26 was Better Days. Sometimes the outing is simple enough that the name alone feels like a blessing we get to walk into side by side.',
    photos: [
      {
        src: '/images/memories/better-days-1.jpg',
        alt: 'Photograph for Better Days',
      }
    ],
    caption: 'Better Days—literally and together.',
    handwrittenNote: '"Named like a promise."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We showed up for a place that sounds like hope—and meant it.',
    },
    icon: 'coffee',
  },
  {
    id: 'gmall-bamboo-711-car',
    date: '2026-11-27',
    title: 'Gmall Gift Shopping, Bamboo Fire N Grill, Car Date',
    location: 'Gmall gift shopping, Bamboo Fire N Grill, 7-Eleven, car date',
    description:
      'November 27 held Gmall gift shopping, Bamboo Fire N Grill, 7-Eleven, and a car date—looking for gifts, eating well, grabbing snacks, and saving the quiet for the drive.',
    photos: [
      {
        src: '/images/memories/gmall-bamboo-711-car-1.jpg',
        alt: 'Photograph for Gmall Gift Shopping, Bamboo Fire N Grill, Car Date',
      }
    ],
    caption: 'Gift shopping, Bamboo Fire N Grill, 7-Eleven, car.',
    handwrittenNote: '"Presents, smoke, snacks, us."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'November closed with generosity and a late little feast.',
    },
    icon: 'heart',
  },
  {
    id: 'disenyo-chowking',
    date: '2026-12-01',
    title: 'Disenyo Printing, Chowking',
    location: 'Disenyo Printing, Chowking',
    description:
      'December 1 was Disenyo Printing and Chowking—creating or collecting something printed, then warming up with a familiar meal before the month’s bigger moments.',
    photos: [
      {
        src: '/images/memories/disenyo-chowking-1.jpg',
        alt: 'Photograph for Disenyo Printing, Chowking',
      }
    ],
    caption: 'Disenyo Printing and Chowking fuel.',
    handwrittenNote: '"Making things, then eating."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'December began with errands that still felt like partnership.',
    },
    icon: 'coffee',
  },
  {
    id: 'dinner-lechon-baka',
    date: '2026-12-02',
    title: 'Dinner at Girlfriend\'s House, Lechon Baka',
    location: 'Dinner at girlfriend\'s house, lechon baka',
    description:
      'December 2 was dinner at girlfriend’s house with lechon baka—full plates, full laughter, and the kind of home gathering that makes the season feel already arrived.',
    photos: [
      {
        src: '/images/memories/dinner-lechon-baka-1.jpg',
        alt: 'Photograph for Dinner at Girlfriend\'s House, Lechon Baka',
      }
    ],
    caption: 'Dinner at your house with lechon baka.',
    handwrittenNote: '"A feast that felt like welcome."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We celebrated ordinary December nights like occasions.',
    },
    icon: 'heart',
  },
  {
    id: 'derfland-christening-outfits',
    date: '2026-12-04',
    title: 'Derfland, Outfit Shopping for the Christening',
    location: 'Derfland, outfit shopping for the christening',
    description:
      'December 4 returned to Derfland and outfit shopping for the christening. Looking ahead to a family milestone while tending our own growing plans.',
    photos: [
      {
        src: '/images/memories/derfland-christening-outfits-1.jpg',
        alt: 'Photograph for Derfland, Outfit Shopping for the Christening',
      }
    ],
    caption: 'Derfland again, outfits for the christening.',
    handwrittenNote: '"Preparing for sacred joy."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We shopped for a celebration that wasn’t only ours—and still shared it as ours.',
    },
    icon: 'coffee',
  },
  {
    id: 'camp-catitipan-christening',
    date: '2026-12-06',
    title: 'Camp Catitipan, Christening at Lasa Davao, SM Lanang',
    location: 'Camp Catitipan, christening at Lasa Davao, SM Lanang',
    description:
      'December 6 held Camp Catitipan, the christening at Lasa Davao, and SM Lanang after—ceremony, family, and the soft exhaustion of a day spent showing up with love.',
    photos: [
      {
        src: '/images/memories/camp-catitipan-christening-1.jpg',
        alt: 'Photograph for Camp Catitipan, Christening at Lasa Davao, SM Lanang',
      }
    ],
    caption: 'Camp Catitipan, christening at Lasa, SM Lanang.',
    handwrittenNote: '"Faith, family, and a long beautiful day."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We dressed up for blessing and stayed present for every hour of it.',
    },
    icon: 'heart',
  },
  {
    id: 'sub-saharan-dawis-dec',
    date: '2026-12-09',
    title: 'Sub Saharan, Dawis',
    location: 'Sub Saharan, Dawis',
    description:
      'December 9 paired Sub Saharan and Dawis again—year-end versions of favorite stops, tasting like memory and continuity at once.',
    photos: [
      {
        src: '/images/memories/sub-saharan-dawis-dec-1.jpg',
        alt: 'Photograph for Sub Saharan, Dawis',
      }
    ],
    caption: 'Sub Saharan and Dawis in December light.',
    handwrittenNote: '"Our classics, end-of-year edition."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We keep returning to the places that already know our names.',
    },
    icon: 'coffee',
  },
  {
    id: 'sir-eric-sm-greenwich',
    date: '2026-12-12',
    title: 'Sir Eric, SM Shopping, Greenwich Toril',
    location: 'Sir Eric, SM shopping for Myen and her parents, keychain gift for you, Greenwich Toril dinner',
    description:
      'December 12 included Sir Eric, SM shopping for Myen and her parents, a keychain gift for you, and Greenwich Toril dinner. Care expanding outward and circling back to us at the table.',
    photos: [
      {
        src: '/images/memories/sir-eric-sm-greenwich-1.jpg',
        alt: 'Photograph for Sir Eric, SM Shopping, Greenwich Toril',
      }
    ],
    caption: 'Sir Eric, SM gifts, keychain, Greenwich Toril.',
    handwrittenNote: '"A keychain for you, dinner for us."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'We shopped for family and still found a tiny gift that said: I see you.',
    },
    icon: 'heart',
  },
  {
    id: 'mandarin-anniversary-surprise',
    date: '2026-12-17',
    title: 'Dinner at Mandarin & Anniversary Surprise',
    location: 'Dinner at mandarin and surprise anniversary present for MyEn Kristian',
    description:
      'December 17: dinner at Mandarin and a surprise anniversary present for MyEn Kristian. A night set aside for gratitude, delight, and the promise that this little book of memories is only the beginning.',
    photos: [
      {
        src: '/images/memories/mandarin-anniversary-surprise-1.jpg',
        alt: 'Photograph for Dinner at Mandarin & Anniversary Surprise',
      }
    ],
    caption: 'Mandarin dinner and an anniversary surprise.',
    handwrittenNote: '"For MyEn Kristian—with all my heart."',
    marginNote: {
      label: 'Keepsake Note',
      text: 'On the eve of forever’s next page, we celebrated how far love has brought us.',
    },
    icon: 'coffee',
  }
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
