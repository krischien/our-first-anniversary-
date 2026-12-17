import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const memoriesPath = path.join(__dirname, '../src/data/memories.ts');

/** Keep personal copy for these ids. */
const PRESERVE = new Set(['twin-mountain', 'hobbs-sikwatihan', 'cafe-leonida', 'sir-peds']);

/** Hand-tuned copy keyed by id, synthesized from the outing list. */
const COPY = {
  'first-january-outing': {
    caption: 'Our first January adventure together.',
    note: '"January felt brand new with you."',
    keepsake: 'The year opened with another reason to choose each other.',
    story:
      'Our first outing of January—simple plans, shared roads, and the quiet excitement of starting a new stretch of days side by side.',
  },
  'benrose-pink': {
    caption: 'Pink skies and soft hours at Benrose.',
    note: '"Benrose, painted in pink."',
    keepsake: 'A gentle February stop that still feels warm to remember.',
    story:
      'February 18 took us to Benrose—an easy, pink-tinted kind of day where the place matched the mood: soft, unhurried, and fully ours.',
  },
  'feb-28-outing': {
    caption: 'Massage, sikwati, Leonida, and Tipsy Butter.',
    note: '"Yellow day, full heart."',
    keepsake: 'From quiet care to warm cups and café corners—one long February string of us.',
    story:
      'February 28 was a full circuit: a massage to slow down, Cely’s Sikwati for something warm, Café Leonida again, and Tipsy Butter to close the day. Care, comfort, and company in one yellow-tinted memory.',
  },
  'car-date-mar-4': {
    caption: 'Just us, the car, and nowhere urgent.',
    note: '"March roads, quiet romance."',
    keepsake: 'Some dates don’t need a destination—only a passenger seat and you.',
    story:
      'March 4 was a car date: windows down on the day, conversation filling the miles, and the kind of closeness that doesn’t ask for a grand plan.',
  },
  'jollibee-mar-9': {
    caption: 'Jollibee runs still count as dates.',
    note: '"Chickenjoy and your laugh."',
    keepsake: 'Ordinary food, extraordinary company.',
    story:
      'March 9 brought us to Jollibee—familiar trays, shared fries, and the reminder that even the simplest meal feels special when we’re across the table.',
  },
  'gmall-mamertos': {
    caption: 'Gmall walks and Mamertos stops.',
    note: '"Errands that felt like dates."',
    keepsake: 'We turned a mall day into another chapter of together.',
    story:
      'March 20 was Gmall and Mamertos—browsing, stopping, wandering. Not flashy, just the comfort of doing ordinary places with the person who makes them memorable.',
  },
  'beach-house-crocodile-hill': {
    caption: 'Beach House Padada and Crocodile Hill views.',
    note: '"Salt air and hillside light."',
    keepsake: 'Two places, one afternoon that still feels wide open.',
    story:
      'March 22 carried us to Beach House Padada and up toward Crocodile Hill—horizon, breeze, and the kind of scenery that makes you pause and look at each other as much as the view.',
  },
  'car-date-mango': {
    caption: 'Car date, mango-sweet March.',
    note: '"Mango season, and us."',
    keepsake: 'Sweet fruit, slow drive, familiar laughter.',
    story:
      'March 27 was another car date—this one flavored with mango season. Sticky fingers, shared snacks, and miles that somehow always feel shorter with you.',
  },
  'jollibee-car-palabok': {
    caption: 'Jollibee, palabok, and the long way home.',
    note: '"Comfort food, comfort person."',
    keepsake: 'April started the way we like it: full plates and a full car of stories.',
    story:
      'April 7 mixed Jollibee, a car ride, and palabok—comfort food in chapters, ending the way our best days do: together, unhurried, and satisfied.',
  },
  'dawis-palabok': {
    caption: 'Dawis air and another bowl of palabok.',
    note: '"Dawis always tastes like us."',
    keepsake: 'Seaside edges and noodles—simple April happiness.',
    story:
      'April 10 found us in Dawis with palabok again. The place already felt familiar; the company made it feel like home for a while.',
  },
  'post-demo-gmall-car': {
    caption: 'Post-demo calm: Gmall and the car.',
    note: '"After the rush, just us."',
    keepsake: 'We traded a busy day for mall lights and a quiet drive.',
    story:
      'April 17 came after a demo—energy spent, then restored at Gmall and in the car. The best cooldown: walking beside you and letting the day soften.',
  },
  'hobbs-sikwatihan-apo-grand': {
    caption: 'Back to Hobbs, Apo sikwate, and Grand.',
    note: '"Warm cups, familiar corners."',
    keepsake: 'April brought us back to places that already knew our story.',
    story:
      'April 18 looped through Hobbs, Sikwatihan sa Apo, and Grand—warm drinks, familiar tables, and the sweet deja vu of returning somewhere that already holds us.',
  },
  'grand-buko-american-korean': {
    caption: 'Buko, American Backyard, and Korean Mart finds.',
    note: '"April taste-test for two."',
    keepsake: 'A day of little stops that added up to a lot of joy.',
    story:
      'April 29 was a feast of places: Grand Buko, American Backyard, and the Korean Mart. We collected flavors the way we collect memories—side by side, curious, and happily full.',
  },
  'grand-amigos-green-coffee': {
    caption: 'Grand, Amigos Place, Green Coffee.',
    note: '"May mornings with you."',
    keepsake: 'Everyday stops that somehow felt like celebration.',
    story:
      'May 5 took us through Grand, Amigos Place, and Green Coffee—light errands turned into a soft May date, one café and corner at a time.',
  },
  'may-9-outing': {
    caption: 'Flowers, houses, hills, and Chowking.',
    note: '"A whole May atlas in one day."',
    keepsake: 'From flower shop to Crocodile Hill—we filled the map with us.',
    story:
      'May 9 was a long, full route: Gmall, Grand, a flower shop, Guihing House, Padada House, Crocodile Hill, Chowking, and the car between it all. A day that refused to be small.',
  },
  'post-5th-sikwatihan-berries-amigos': {
    caption: 'Post-5th: sikwate, berries, Amigos.',
    note: '"Sweet after the milestone."',
    keepsake: 'We celebrated by choosing warmth, fruit, and familiar tables.',
    story:
      'May 22 came after the 5th—Sikwatihan for something warm, Berries Farm for something sweet, and Amigos Place to linger. A gentle victory lap for us.',
  },
  'kleenest-home-opi': {
    caption: 'Kleenest, home, and OPI.',
    note: '"Errands that felt intimate."',
    keepsake: 'Even practical days become soft when we share them.',
    story:
      'May 24 moved between Kleenest, home, and OPI—ordinary stops made tender by the simple fact of going through them together.',
  },
  'sub-saharan-car-may-28': {
    caption: 'Sub Saharan dinner, then the car.',
    note: '"Good food, better company."',
    keepsake: 'May evenings taste better when they end with a drive.',
    story:
      'May 28 was Sub Saharan and the car afterward—plates cleared, conversation still going, the road home feeling like part of the date.',
  },
  'boyfriends-house-crocodile-beach': {
    caption: 'Your house, Crocodile Hill, Beach House.',
    note: '"Home, hills, and sea light."',
    keepsake: 'We threaded home and horizon into one May day.',
    story:
      'May 29 started at boyfriend’s house, then stretched toward Crocodile Hill and Beach House—domestic warmth meeting open air, with the car stitching the places together.',
  },
  'padada-sub-saharan': {
    caption: 'Padada roads and Sub Saharan plates.',
    note: '"Closing May the tasty way."',
    keepsake: 'Another Padada chapter, another shared table.',
    story:
      'May 31 brought Padada and Sub Saharan again—places becoming rituals, rituals becoming our language of care.',
  },
  'ecopark-sub-saharan': {
    caption: 'Ecopark green, Sub Saharan after.',
    note: '"Trees first, then dinner."',
    keepsake: 'June opened with fresh air and a familiar feast.',
    story:
      'June 5 was Ecopark first—green paths and slower breathing—then Sub Saharan to fill the evening. Nature and nourishment, both better shared.',
  },
  'kuyas-home-forest-lake': {
    caption: 'Kuya’s home and Forest Lake quiet.',
    note: '"Family doors and lake light."',
    keepsake: 'We were welcomed, then wandered somewhere calm together.',
    story:
      'June 14 took us to Kuya’s home and later to Forest Lake—warm hospitality followed by open water and the ease of being somewhere peaceful with you.',
  },
  'palabok-dawis-dunkin': {
    caption: 'Palabok, Dawis Pantalan, Dunkin’, car.',
    note: '"Noodles, pier wind, donuts."',
    keepsake: 'A June tasting menu of our favorite small joys.',
    story:
      'June 18 stacked Palabok sa Animal, Dawis Pantalan, Dunkin’ Donuts, and car time—savory, salty air, sweet finish, and the ride that always feels like an epilogue.',
  },
  'dawis-buko-barneys': {
    caption: 'Dawis buko and Barney’s after.',
    note: '"Coconut sweet, then more sweet."',
    keepsake: 'Dawis never fails to feel like a tiny vacation.',
    story:
      'June 23 returned us to Dawis Pantalan with buko, then Barney’s, then the car. Cool drinks, easy talk, and the soft stubborn joy of repeating a good place.',
  },
  'benrose-jun-30': {
    caption: 'Benrose again as June closed.',
    note: '"Back to Benrose with you."',
    keepsake: 'Some places are worth returning to—especially with the same hand to hold.',
    story:
      'June 30 brought us back to Benrose. Same name on the map, new layer of memory—proof that our story likes sequels.',
  },
  'dawis-kayoo-dunkin': {
    caption: 'Dawis, Kayoo, Dunkin’, and the drive.',
    note: '"July tastes like weekends."',
    keepsake: 'We celebrated ordinary magic with food and miles.',
    story:
      'July 3 was Dawis, Kayoo, Dunkin’ Donuts, and the car again—our familiar rhythm of place-hopping, laughing, and letting the day unfold without hurry.',
  },
  'mers-gmall-jollibee': {
    caption: 'Mers, Gmall shopping, Jollibee reward.',
    note: '"Bags in hand, smiles wider."',
    keepsake: 'Errands and shopping turned into a full July date.',
    story:
      'July 10 moved through Mers, Gmall shopping, and Jollibee after—practical lists completed, then rewarded with a shared tray and tired happy feet.',
  },
  '7th-monthsary': {
    caption: 'Seven months: Port Food, Lantawan, Sub Saharan.',
    note: '"Seven months of choosing us."',
    keepsake: 'A monthsary measured in places, plates, and promises kept.',
    story:
      'July 18 marked seven months together—Gmall Port Food Cafe, Lantawan, and Sub Saharan Food House. We celebrated not with perfection, but with presence: food, views, and the quiet pride of still becoming.',
  },
  'girlfriends-house-matcha-santos': {
    caption: 'Matcha at your house, dinner at Santos.',
    note: '"Green cups, golden evening."',
    keepsake: 'Home sweetness first, then a proper table for two.',
    story:
      'July 22 started with matcha at girlfriend’s house and ended at Santos Restaurant—soft domestic hours blooming into a dinner that felt like a date night done right.',
  },
  'dsppo-clarissa-gmall-durian': {
    caption: 'DSPPO, Clarissa, Gmall, durian detours.',
    note: '"Long day, loved day."',
    keepsake: 'From home stops to durian—we made the whole route ours.',
    story:
      'July 29 wound through DSPPO, home, Clarissa Cafe, Gmall, Sub Saharan, and durian. A busy map with one constant: doing it all with you.',
  },
  'girlfriends-home-massage-pancit': {
    caption: 'Home, massage, and pancit comfort.',
    note: '"Cared for, then fed."',
    keepsake: 'July closed with gentleness—rest, touch, and noodles.',
    story:
      'July 30 stayed close: girlfriend’s home, a massage, pancit after. The kind of day that doesn’t need spectacle—only care passed back and forth.',
  },
  'gaisano-buko-salad-sub-saharan': {
    caption: 'Grocery run, buko salad at home, Sub Saharan dinner.',
    note: '"We made something together."',
    keepsake: 'Market bags became a shared kitchen memory.',
    story:
      'August 8 was Gaisano Center grocery shopping, the palengke, making buko salad at home, and Sub Saharan for dinner. We didn’t just go out—we built the day with our own hands.',
  },
  'girlfriends-home-lechon-mango': {
    caption: 'Hatod lechon, mango fruits, your home.',
    note: '"Feast days feel like love languages."',
    keepsake: 'Delivering joy, tasting summer, staying close.',
    story:
      'August 10 centered on girlfriend’s home—hatod lechon, mango fruits, and the warmth of showing up for people and for each other.',
  },
  'mcdc-clarissa-guihing': {
    caption: 'MCDC, Clarissa Eatery, Guihing roads.',
    note: '"August errands, August affection."',
    keepsake: 'We kept moving, and somehow stayed soft.',
    story:
      'August 12 linked MCDC, Clarissa Eatery, and Guihing—another day of places that look ordinary on a list and luminous in memory because we shared them.',
  },
  'guihing-chicks-samgyupsal': {
    caption: 'RIR chicks in Guihing, samgyupsal with Sofe.',
    note: '"Farm stop, feast after."',
    keepsake: 'Responsibility first, then a table loud with friendship.',
    story:
      'August 16 meant Guihing to pick up RIR chicks, then Digos for unlimited samgyupsal dinner with Sofe. Care for living things, then celebration with good company and grilled plenty.',
  },
  'gmall-bamboo-onb-mercury': {
    caption: 'Gmall, Bamboo fire, fruit stand, big capybara.',
    note: '"A scavenger hunt of joy."',
    keepsake: 'We collected stops like souvenirs—and one memorable Mercury Drug find.',
    story:
      'August 18 wandered from girlfriend’s house to Gmall, Bamboo Charcoal N Fire, ONB Fruit Stand, the car, and Mercury Drug—with a big capybara moment for laughs. A day of textures: shopping, smoke, fruit, and silliness.',
  },
  'girlfriends-home-santos-aug': {
    caption: 'Your home again, Santos again.',
    note: '"Familiar paths, fresh gratitude."',
    keepsake: 'Repeating favorite places is its own kind of romance.',
    story:
      'August 26 returned us to girlfriend’s home, Santos Restaurant, and the car. The sequel to earlier comfort—proof that our favorites still have room for new nights.',
  },
  'lantawan-sub-saharan-walking': {
    caption: 'Lantawan, takeout, dinner, walking, durian.',
    note: '"Views, then walking side by side."',
    keepsake: 'We ended the day on our feet, still choosing each other.',
    story:
      'August 28 held Lantawan, Sub Saharan takeout, dinner at girlfriend’s house, walking, and durian. Sightseeing, feeding, strolling—love as a full-body itinerary.',
  },
  'faith-bukohan-forest-lake': {
    caption: 'Faith Bukohan and Forest Lake calm.',
    note: '"Sweet stops, still water."',
    keepsake: 'August closed with sugar and serenity.',
    story:
      'August 29 paired Faith Bukohan with Forest Lake—something sweet for the tongue, something quiet for the spirit, both better with you nearby.',
  },
  'dawis-wharf-dinner': {
    caption: 'Dawis Wharf dinner, then your house.',
    note: '"Wharf lights and homecoming."',
    keepsake: 'September opened by the water and ended in warmth.',
    story:
      'September 2 was dinner at Dawis Wharf, then girlfriend’s house after. Sea-edge evening, then the softer landing of being welcomed home.',
  },
  'yoyo-mercury-citta': {
    caption: 'Yoyo, Mercury, fruit buying, Citta walking.',
    note: '"Little stops, long affection."',
    keepsake: 'We filled September with errands that felt like courtship.',
    story:
      'September 4 moved through Yoyo, Mercury Drug, Sub Saharan, fruit buying, and Citta walking—an afternoon of small missions that somehow added up to closeness.',
  },
  'jollibee-fruit-car': {
    caption: 'Jollibee, fruit, and car romance.',
    note: '"Fast food, slow hearts."',
    keepsake: 'The car turned into our favorite private world again.',
    story:
      'September 7 mixed Jollibee, fruit buying, and car romance—cravings satisfied, then the quieter hunger for nearness answered on the road.',
  },
  'gmall-sep-10': {
    caption: 'Another Gmall day with you.',
    note: '"Mall lights, your hand."',
    keepsake: 'Sometimes the date is simply staying beside each other in the crowd.',
    story:
      'September 10 was Gmall—browsing, pausing, people-watching, and the steady comfort of navigating a busy place as a pair.',
  },
  'mizuki-massage': {
    caption: 'Head and body massage at Mizuki.',
    note: '"Rest is also romance."',
    keepsake: 'We chose care for our bodies the way we choose care for our bond.',
    story:
      'September 16 was for rest: head and body massage at Mizuki. No rush, no performance—just permission to soften, together.',
  },
  'facial': {
    caption: 'A facial day, glowing quietly.',
    note: '"Soft skin, softer smiles."',
    keepsake: 'Self-care shared is still a love story.',
    story:
      'September 17 was a facial day—gentle, pampering, unhurried. A reminder that tending to ourselves can be part of tending to us.',
  },
  '9th-monthsary': {
    caption: 'Nine months: Grand, East Blu, heavy hearts too.',
    note: '"Joy and grief in the same week of love."',
    keepsake: 'We marked nine months while carrying both celebration and loss.',
    story:
      'September 18 held outfit shopping at Grand, East Blu Beach decorations, Hiro’s passing, and our 9th monthsary. A day that asked us to hold beauty and sorrow at once—and we held them together.',
  },
  'kristian-37th-birthday': {
    caption: 'Kristian’s 37th birthday beach party.',
    note: '"Sand, songs, and your people."',
    keepsake: 'We celebrated a life surrounded by water and warmth.',
    story:
      'September 19 was Kristian’s 37th Birthday Beach Party—tide, gathering, laughter, and the gift of showing up fully for a day that mattered.',
  },
  'palawan-mers-puregold-guihing': {
    caption: 'Palawan, Mers, Puregold, hatod to Guihing.',
    note: '"A day of carrying and caring."',
    keepsake: 'We moved through errands like a team that already knows its rhythm.',
    story:
      'September 27 linked Palawan, Mers, Puregold, and hatod sa Guihing—logistics turned loving by the simple act of doing them side by side.',
  },
  'forest-lake-bpi-dawis': {
    caption: 'Forest Lake, BPI, Dawis dinner.',
    note: '"Calm water, then dinner light."',
    keepsake: 'September ended balanced: practical stops and a Dawis reward.',
    story:
      'September 30 visited Forest Lake, BPI, and Dawis for dinner—quiet scenery, a necessary stop, then the familiar comfort of eating near the water together.',
  },
  'clarissa-fog-santos-song': {
    caption: 'Fog Adventure, flowers, and your song at Santos.',
    note: '"You asked for a song; I still hear it."',
    keepsake: 'October opened with mist, errands, and a dinner soundtrack meant for us.',
    story:
      'October 3 wound through Clarissa, canvas for repiping, Sikwatehan, flowers and vegetables, Altamers, Fog Adventure, and Santos dinner with your requested song. Work and wonder braided into one long day—and music for the part that mattered most.',
  },
  'mercury-dawis-sofe': {
    caption: 'Mercury Drug, then Dawis with Sofe.',
    note: '"Friends at the table make nights brighter."',
    keepsake: 'We shared Dawis again—this time with Sofe’s company.',
    story:
      'October 4 was Mercury Drug and Dawis dinner with Sofe. Familiar places expanding to include friendship, still anchored by us.',
  },
  'myens-home-lantawan-gmall': {
    caption: 'Lunch at Myen’s, then gifts and views.',
    note: '"Family table, then shopping for love."',
    keepsake: 'We fed ourselves, then hunted for gifts with full hearts.',
    story:
      'October 5 started with lunch at Myen’s home, then Faith Bukohan, Lantawan, Gmall gift shopping, and Sub Saharan. Hospitality first; generosity and good food after.',
  },
  'snacks-myen-hatod-auntie': {
    caption: 'Snacks at Myen’s, hatod for auntie.',
    note: '"Showing up is our love language."',
    keepsake: 'Small help, shared snacks, big tenderness.',
    story:
      'October 7 meant snacks at Myen’s home and helping hatod auntie to the bank. A day about family care—ordinary on paper, precious in practice.',
  },
  'dwd-loreto-mcdonalds': {
    caption: 'Errands, Clarissa lunch, Loreto’s, McDonald’s.',
    note: '"From to-do list to shoreline."',
    keepsake: 'We earned the soft ending after a useful day.',
    story:
      'October 9 covered DWD errands, Clarissa lunch, Gmall for a charger and shirt, Loreto’s Resort, Bukohan, and McDonald’s. Responsibility and reward in one itinerary.',
  },
  'santos-fruit-buying': {
    caption: 'Santos dinner and fruit for the road.',
    note: '"Sweet courses, sweeter company."',
    keepsake: 'October kept teaching us to savor the small stops.',
    story:
      'October 14 was Santos and fruit buying—another dinner that felt like a date, another bag of fruit that felt like provision and play at once.',
  },
  'davao-doc-malagos-sm': {
    caption: 'Davao Doc, Malagos, SM, Sub Saharan.',
    note: '"Care first, then a city full of us."',
    keepsake: 'We tended what needed tending, then let the day bloom.',
    story:
      'October 16 moved from Davao Doc to Malagos Home Grown, SM, and Sub Saharan—health, countryside flavor, city lights, and dinner as the soft landing.',
  },
  'flowers-citta-better-days-dawis': {
    caption: 'Flowers, site visits, Better Days, Dawis car date.',
    note: '"Dreams in daylight, romance by dusk."',
    keepsake: 'We looked at future ground, then chose a Dawis night for the present.',
    story:
      'October 17 held flowers, Citta Matanao and LV Woods site visits, Better Days, and a car date at Dawis. Planning ahead without forgetting to enjoy right now.',
  },
  chowking: {
    caption: 'Chowking cravings, answered together.',
    note: '"Hot soup, warm glances."',
    keepsake: 'Even a quick meal can feel like a ritual.',
    story:
      'October 19 was Chowking—simple, satisfying, and somehow still a date because we sat down to it as partners, not just hungry people.',
  },
  'rhoda-palabok-crocodile-grill': {
    caption: 'Halo-halo, palabok, Crocodile Hill, Grill Master.',
    note: '"Sweet, savory, scenic, grilled."',
    keepsake: 'A perfect October sampler of our favorite pleasures.',
    story:
      'October 21 was Rhoda’s Halo-Halo, Palabok sa Animal, Crocodile Hill, Grill Master, and a car date—dessert, noodles, views, smoke, and the ride home still talking.',
  },
  'kleenest-grand': {
    caption: 'Kleenest and Grand, again with ease.',
    note: '"Practical love looks like this."',
    keepsake: 'We keep finding romance in the middle of errands.',
    story:
      'October 25 paired Kleenest and Grand—another reminder that our story isn’t only landmarks and feasts; it’s also the ordinary Tuesday kind of together.',
  },
  'jmr-clarissa-gmall': {
    caption: 'JMR, Clarissa, Gmall circuit.',
    note: '"Three stops, one steady us."',
    keepsake: 'October’s map kept expanding, and so did our patience for the journey.',
    story:
      'October 28 linked JMR, Clarissa, and Gmall—moving through the day with the quiet teamwork we’ve practiced all year.',
  },
  'overnight-grocery-apo-batchoyan': {
    caption: 'Overnight groceries, flowers, Apo sikwate, batchoy.',
    note: '"Night run, morning warmth."',
    keepsake: 'We stretched one outing across midnight and made it ours.',
    story:
      'October 30–31 held overnight grocery shopping, D Black Nook Kapatagan, flowers from Paradise, Apo Sikwatihan, and Yes Batchoyan. A night that refused to end until we’d gathered food, blooms, warmth, and broth.',
  },
  'forest-lake-dinner': {
    caption: 'Forest Lake dinner under November air.',
    note: '"Quiet water, loud gratitude."',
    keepsake: 'We began the month with stillness and a shared meal.',
    story:
      'November 2 was Forest Lake dinner—calm surroundings, good food, and the kind of evening that resets the heart without needing noise.',
  },
  'lv-woods-dawis': {
    caption: 'LV Woods site visit, then Dawis.',
    note: '"Future plans, present joy."',
    keepsake: 'We looked at land and still made time for the water.',
    story:
      'November 7 returned us to the LV Woods site visit, then Dawis after—building dreams with our feet on the ground, then rewarding the work with a familiar Dawis pause.',
  },
  'derfland-reservation': {
    caption: 'Derfland: we signed for a house and lot.',
    note: '"Our names on a future door."',
    keepsake: 'November 9 made hope official—reservation ink and held hands.',
    story:
      'November 9 was Derfland: House and Lot Reservation Contract Signing. Not just paperwork—proof that we’re choosing a shared horizon and putting it into writing.',
  },
  'samgyupsal-car-date': {
    caption: 'Samgyupsal feast, then car-date quiet.',
    note: '"Grill smoke, then soft silence."',
    keepsake: 'We filled up on food and still wanted more of each other.',
    story:
      'November 11 was samgyupsal and a car date after—sizzling tables giving way to the softer privacy of the road and the two of us.',
  },
  'house-pancit-liempo-ice-cream': {
    caption: 'House day: pancit, liempo, ice cream.',
    note: '"Home-cooked affection."',
    keepsake: 'Some of the best dates never leave the kitchen and couch.',
    story:
      'November 18 stayed close to home with pancit, liempo, and ice cream—comfort food in sequence, love in the leftovers and the second scoops.',
  },
  'davao-doc-croc-park-namba': {
    caption: 'Davao Doc, eat-all-you-can, SM, Croc Park, Namba.',
    note: '"A city day with every chapter."',
    keepsake: 'We packed care, appetite, shopping, and wonder into one November route.',
    story:
      'November 24 ran from Davao Doc to eat-all-you-can, SM, Crocodile Park, and Namba—practical care first, then abundance, then play, then whatever Namba added to the ending.',
  },
  'better-days': {
    caption: 'Better Days—literally and together.',
    note: '"Named like a promise."',
    keepsake: 'We showed up for a place that sounds like hope—and meant it.',
    story:
      'November 26 was Better Days. Sometimes the outing is simple enough that the name alone feels like a blessing we get to walk into side by side.',
  },
  'gmall-bamboo-711-car': {
    caption: 'Gift shopping, Bamboo Fire N Grill, 7-Eleven, car.',
    note: '"Presents, smoke, snacks, us."',
    keepsake: 'November closed with generosity and a late little feast.',
    story:
      'November 27 held Gmall gift shopping, Bamboo Fire N Grill, 7-Eleven, and a car date—looking for gifts, eating well, grabbing snacks, and saving the quiet for the drive.',
  },
  'disenyo-chowking': {
    caption: 'Disenyo Printing and Chowking fuel.',
    note: '"Making things, then eating."',
    keepsake: 'December began with errands that still felt like partnership.',
    story:
      'December 1 was Disenyo Printing and Chowking—creating or collecting something printed, then warming up with a familiar meal before the month’s bigger moments.',
  },
  'dinner-lechon-baka': {
    caption: 'Dinner at your house with lechon baka.',
    note: '"A feast that felt like welcome."',
    keepsake: 'We celebrated ordinary December nights like occasions.',
    story:
      'December 2 was dinner at girlfriend’s house with lechon baka—full plates, full laughter, and the kind of home gathering that makes the season feel already arrived.',
  },
  'derfland-christening-outfits': {
    caption: 'Derfland again, outfits for the christening.',
    note: '"Preparing for sacred joy."',
    keepsake: 'We shopped for a celebration that wasn’t only ours—and still shared it as ours.',
    story:
      'December 4 returned to Derfland and outfit shopping for the christening. Looking ahead to a family milestone while tending our own growing plans.',
  },
  'camp-catitipan-christening': {
    caption: 'Camp Catitipan, christening at Lasa, SM Lanang.',
    note: '"Faith, family, and a long beautiful day."',
    keepsake: 'We dressed up for blessing and stayed present for every hour of it.',
    story:
      'December 6 held Camp Catitipan, the christening at Lasa Davao, and SM Lanang after—ceremony, family, and the soft exhaustion of a day spent showing up with love.',
  },
  'sub-saharan-dawis-dec': {
    caption: 'Sub Saharan and Dawis in December light.',
    note: '"Our classics, end-of-year edition."',
    keepsake: 'We keep returning to the places that already know our names.',
    story:
      'December 9 paired Sub Saharan and Dawis again—year-end versions of favorite stops, tasting like memory and continuity at once.',
  },
  'sir-eric-sm-greenwich': {
    caption: 'Sir Eric, SM gifts, keychain, Greenwich Toril.',
    note: '"A keychain for you, dinner for us."',
    keepsake: 'We shopped for family and still found a tiny gift that said: I see you.',
    story:
      'December 12 included Sir Eric, SM shopping for Myen and her parents, a keychain gift for you, and Greenwich Toril dinner. Care expanding outward and circling back to us at the table.',
  },
  'mandarin-anniversary-surprise': {
    caption: 'Mandarin dinner and an anniversary surprise.',
    note: '"For MyEn Kristian—with all my heart."',
    keepsake: 'On the eve of forever’s next page, we celebrated how far love has brought us.',
    story:
      'December 17: dinner at Mandarin and a surprise anniversary present for MyEn Kristian. A night set aside for gratitude, delight, and the promise that this little book of memories is only the beginning.',
  },
};

function esc(str) {
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

const mod = await import(pathToFileURL(memoriesPath).href);
const memories = mod.memories;

const blocks = memories.map((memory, index) => {
  const preserved = PRESERVE.has(memory.id);
  const copy = COPY[memory.id];

  const description = preserved
    ? memory.description
    : copy?.story ??
      `A day for ${memory.location}—another outing written into our year, remembered for the places we went and the way we went together.`;
  const caption = preserved
    ? memory.caption
    : copy?.caption ?? `Remembering ${memory.title}.`;
  const handwrittenNote = preserved
    ? memory.handwrittenNote
    : copy?.note ?? `"${memory.title}."`;
  const marginText = preserved
    ? memory.marginNote?.text
    : copy?.keepsake ?? `A keepsake from ${memory.title}.`;
  const marginLabel = memory.marginNote?.label ?? (index === 0 ? 'Chapter Start' : 'Keepsake Note');

  const photos = memory.photos
    .map((photo) => {
      const lines = [
        `        src: '${photo.src}',`,
        `        alt: '${esc(photo.alt)}',`,
      ];
      if (photo.caption) lines.push(`        caption: '${esc(photo.caption)}',`);
      if (photo.fit) lines.push(`        fit: '${photo.fit}',`);
      if (photo.position) lines.push(`        position: '${photo.position}',`);
      return `      {\n${lines.join('\n')}\n      }`;
    })
    .join(',\n');

  return `  {
    id: '${memory.id}',
    date: '${memory.date}',
    title: '${esc(memory.title)}',
    location: '${esc(memory.location)}',
    description:
      '${esc(description)}',
    photos: [
${photos}
    ],
    caption: '${esc(caption ?? '')}',
    handwrittenNote: '${esc(handwrittenNote ?? '')}',
    marginNote: {
      label: '${esc(marginLabel)}',
      text: '${esc(marginText ?? '')}',
    },
    icon: '${memory.icon ?? 'heart'}',
  }`;
});

const missingCopy = memories.filter((m) => !PRESERVE.has(m.id) && !COPY[m.id]).map((m) => m.id);
if (missingCopy.length) {
  console.warn('Missing hand-tuned copy for:', missingCopy.join(', '));
}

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
 * Timeline memories with scrapbook copy synthesized from outing details.
 * Personal stories preserved for: twin-mountain, hobbs-sikwatihan, cafe-leonida, sir-peds.
 */
export const memories: Memory[] = [
${blocks.join(',\n')}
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

fs.writeFileSync(memoriesPath, out);
console.log('Updated copy for', memories.length, 'memories;', PRESERVE.size, 'preserved personal entries');
