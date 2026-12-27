import { loco } from './royal358.js'
import { art, hoku, poke } from './beachArc.js'
import { mahina, alle, whalers, subway } from './kaiolu.js'
import { outlet, pantry, siam, bac, corner72, outletEntry, pantryEntry } from './lew408.js'
import { coffeeShop, villageShop, lewersShop } from './arcadeShops.js'
import { nail, sole, ice, inkShop, mac, studioStairs, grillStairs } from './kuhio2229.js'
import { aloh, tapas } from './cooper.js'
import { butcher, aloha } from './marineSurf.js'
import { ramp, lobby, desk } from './lauulaDrive.js'
import { marketWalk, garage, passageDepth } from './seaside325.js'
import { bario, noodle } from './stix.js'
import { han } from './han.js'
import { ihop, rivals, maliaStairs } from './malia.js'
import { gyu } from './gyu.js'
import { wave, kahuna, meet, hale, ohiaStairs } from './kuhioBars.js'
import { mosa } from './lauulaIce.js'
import { desi, leo } from './seasideFood.js'
import { italy, harumi } from './royalDining.js'
import { noa, collective, noaDepth, galleryDepth } from './royal345.js'
import { sam, skewer } from './royal353.js'
import { honolua, courtRoute } from './banyanCourt.js'
import { aroma, cafeRoute } from './beachcomber.js'
import { earls, approach } from './earls.js'
import { ohana } from './ohana.js'
import { eggs, arnold } from './saratoga.js'
import { inn, bills, gallery, gem } from './walk280.js'
import { rock, tommy } from './beachWalkNorth.js'
import { islandBurger } from './bigIsland.js'
import { ross, golf } from './seaside333.js'
import { topped, cuckoo } from './royalLane.js'
import { ululani } from './ululani.js'
import { burger, pina } from './foodHall.js'
import { brunch, grind } from './kuhioBreakfast.js'
import { uplift, nene } from './kaiulani209.js'
import { greek, wash } from './paradise.js'
import { suzies } from './kaiulani151.js'
import { ocean, oceanSite } from './blueOcean.js'
import { sunGrill } from './sunGrill.js'
import { lunchSites, monarch, grove } from './plateLunch.js'
import { beachGrill, grillWidth, grillDepth } from './kuhioGrill.js'
import { isDeck, deckWidth, deckDepth } from './hyattPlan.js'
import { beach, marriott, outrigger } from './cookies.js'
import { entries } from './laylow.js'
// Approximate customer areas in metres, limited to the sales floor. Addresses
// identify the frontage, not a survey of partitions or staff-only areas.
const bays = {
  [loco]: ['dress', 8.65, 0x8c233a, 0xaa7042, 'pair'],
  [poke]: ['juice', 10.46, 0x97bdb7, 0xd4cbbb, 'pair'],
  [hoku]: ['jewel', 10.21, 0x172745, 0x8c8987, 'pair'],
  [art]: ['gift', 11.4, 0x342f2e, 0xe7d6ba, 'pair'],
  [mahina]: ['dining', 33.4, 0x265c57, 0xb29981, 'pair'],
  [alle]: ['market', 10.7, 0x465633, 0x928b80, 'pair'],
  [whalers]: ['market', 8.6, 0x718851, 0xcbaf92, 'pair'],
  [subway]: ['dining', 9.6, 0x338849, 0xe7cfad, 'pair'],
  [outlet]: ['gift', 8.54, 0x396245, 0xc7b396, 'pair'],
  [pantry]: ['market', 7.23, 0x233f72, 0xe6dcca, 'pair'],
  [corner72]: ['market', 14.47, 0x13376d, 0xc9bca6, 'pair'],
  [siam]: ['dining', 8.64, 0x815336, 0x947356, 'pair'],
  [bac]: ['bar', 7.91, 0x5b3045, 0x684535, 'pair'],
  [coffeeShop]: ['coffee', 9.02, 0x075b63, 0xb6a38a, 'pair'],
  [villageShop]: ['market', 8.82, 0x7a553e, 0xe6daca, 'pair'],
  [lewersShop]: ['grill', 10.12, 0x7f4635, 0x7b5d4e, 'pair'],
  [nail]: ['salon', 7.94, 0xb14484, 0xbdb5a4, 'pair'],
  [sole]: ['shoe', 9, 0x879432, 0xc5ad8c, 'pair'],
  [inkShop]: ['salon', 13, 0x293743, 0x848283, 'pair'],
  [mac]: ['grill', 25.6, 0x952420, 0xac8265, 'pair'],
  [butcher]: ['bar', 9.24, 0x61321f, 0x584840, 'back'],
  [aloha]: ['dining', 13.44, 0x392c23, 0x504c47, 'back'],
  [noa]: ['gift', noaDepth, 0x264f41, 0xd8c7a9, 'pair'],
  [collective]: ['gift', galleryDepth, 0x385633, 0xd1bfa9, 'pair'],
  [honolua]: ['surf', 31, 0x245061, 0xccc3ae, 'pair'],
  [aroma]: ['coffee', 37, 0x205749, 0xcac3b6, 'pair'],
  [earls]: ['grill', 21.87, 0x975d39, 0x99816c, 'pair'],
  [ohana]: ['salon', 7.16, 0x205347, 0x9a603e, 'pair'],
  [eggs]: ['gift', 8.03, 0x19615b, 0x965b3b, 'back'],
  [arnold]: ['bar', 11.88, 0xc68a50, 0x67362b, 'back'],
  [inn]: ['service', 13.61, 0x8298aa, 0xac8964, 'back'],
  [bills]: ['coffee', 13.61, 0xb3c479, 0xe6dec5, 'back'],
  [gallery]: ['gift', 17.83, 0x343239, 0xf8f6f0, 'pair'],
  [gem]: ['watch', 15.46, 0xbc9b66, 0xc6c2b8, 'pair'],
  [rock]: ['surf', 15.526, 0xb5783b, 0x837468, 'pair'],
  [tommy]: ['surf', 16.46, 0x704731, 0xbb8e67, 'pair'],
  [italy]: ['dining', 10.63, 0x843129, 0x655851, 'back'],
  [harumi]: ['sushi', 9.51, 0x715232, 0x6a5040, 'back'],
  [islandBurger]: ['grill', 9.48, 0x483128, 0x978d80, 'back'],
  [ross]: ['dress',27.78,0x195d98,0xc7c3b9,'pair'],
  [golf]: ['gift',12.07,0x983735,0xc8b99f,'pair'],
  [cuckoo]: ['bar', 17.04, 0xa26347, 0xaf755e, 'pair'],
  [topped]: ['grill', 17.04, 0xa26347, 0xaf755e, 'pair'],
  "P.F. Chang's": ['dining', 12.88, 0x752322, 0x8a6252, 'left'],
  'ABC Stores 78': ['market', 12.21, 0x8a5934, 0xe3d4b2, 'pair'],
  Dior: ['bag', 12.41, 0x777078, 0xc89566, 'pair'],
  'Bottega Veneta': ['bag', 12.94, 0x6e5b48, 0xdcc3ad, 'left'],
  Carludovica: ['hat', 8.43, 0x533020, 0x875137, 'pair'],
  'Lemuria Crystal Shop': ['jewel', 8.36, 0xa48568, 0xad9986, 'right'],
  'Pull-In': ['surf', 8.98, 0x22201e, 0xaea499, 'pair'],
  Taormina: ['dining', 10.65, 0x88431d, 0x856651, 'back'],
  'Yard House': ['bar', 13.24, 0x37241e, 0x604536, 'right'],
  Starbucks: ['coffee', 9.16, 0x006f50, 0xcccbc3, 'back'],
  Target: ['market', 9.16, 0xba0e1a, 0xcccbc3, 'back'],
  [grind]: ['coffee', 5.26, 0x453630, 0xd6d1c1, 'back'],
  [brunch]: ['dining', 8.29, 0x42362e, 0xd2c2a4, 'right'],
  [uplift]: ['gift', 5.92, 0x284443, 0x867563, 'right'],
  [suzies]: ['gift', 11.06, 0xa9233e, 0xd2bcab, 'pair'],
  [ocean]: ['grill', oceanSite.depth, 0x173884, 0x827465, 'back'],
  [sam]: ['grill', 10.4, 0xae2a25, 0x906545, 'back'],
  [skewer]: ['grill', 6.65, 0x266663, 0xbda992, 'back'],
  [sunGrill]: ['grill', 7, 0xce4927, 0x63733e, 'back'],
  [monarch]: ['grill', lunchSites[monarch].depth, 0x902536, 0x514b45, 'back'],
  [grove]: ['grill', lunchSites[grove].depth, 0x8a3222, 0x5e5047, 'left'],
  'Alo Cafe': ['coffee', 5.93, 0x368a85, 0x734f37, 'back'],
  'Hoku Wireless': ['gift', 6.88, 0xb62635, 0x8b8580, 'right'],
  "Smokey's": ['gift', 7.53, 0x155d43, 0xdfcba5, 'left'],
  'Starbucks Royal Hawaiian': ['coffee', 7.83, 0x155143, 0x685448, 'left'],
  'Starbucks A102': ['coffee', 9.44, 0x155143, 0x393637, 'back'],
  'Starbucks Marriott Lobby': ['coffee', 5.66, 0x155143, 0xa78d70, 'back'],
  'Dean & Deluca': ['market', 9.45, 0x272423, 0xad9480, 'left'],
  'ABC Stores 17': ['market', 13.45, 0x684427, 0xd7caba, 'left'],
  'ABC Stores 35': ['market', 17.2, 0x173b79, 0xe1d6c1, 'pair'],
  'ABC Stores 52': ['market', 18.9, 0x192e50, 0xe1d6c1, 'right'],
  [beachGrill]: ['grill', grillDepth, 0xb2231f, 0xdcd7cf, 'pair'],
  alo: ['dress', 32, 0x242425, 0xe3ddcf, 'pair'],
  'Kai Aloha Supply': ['surf', 27.4, 0x283b58, 0x704a32, 'pair'],
  'Florence Marine X': ['surf', 16.94, 0x232728, 0xac9883, 'right'],
  'Hawaii Swim Collective': ['dress', 7.91, 0x568090, 0xd2a676, 'left'],
  [beach]: ['sweet', 8.6, 0x346348, 0xc59365, 'pair'],
  [marriott]: ['sweet', 7.26, 0x305c4d, 0x956844, 'right'],
  [outrigger]: ['sweet', 7.95, 0x346348, 0xb6885d, 'back'],
  'Musubi Cafe Iyasume Monarch': ['cafe', 10.778, 0x8d4327, 0x8e5842, 'back'],
  'Holoholo Café & Market': ['market', 14.97, 0x317479, 0xbda27e, 'pair'],
  Mikawon: ['grill', 12.879, 0x843021, 0x997255, 'right'],
  'Musubi & Bento IYASUME': ['cafe', 5.876, 0x853b29, 0x9c7045, 'back'],
  'Musubi Cafe Iyasume': ['cafe', 7.453, 0xa13722, 0xae7952, 'left'],
  Jamba: ['juice', 6.814, 0x66852a, 0xd6c4ab, 'back'],
  'Slice of Waikiki': ['grill', 6.95, 0x295978, 0xbab5a8, 'back'],
  'Slice of Waikiki Pizza': ['grill', 5.28, 0x343135, 0x917961, 'back'],
  'Il Gelato Hawaii': ['cafe', 5.83, 0xea748b, 0xbb8261, 'back'],
  'Il Gelato': ['cafe', 7.82, 0xa56066, 0xd8d4c2, 'left'],
  'Waffle and Berry': ['cafe', 14.24, 0x8d5124, 0xc68c58, 'back'],
  'Seoul Tofu House': ['dining', 17.84, 0x90232b, 0xb5a797, 'right'],
  "Luigi's Pizza": ['grill', 10.46, 0xa03b28, 0xaa8c6f, 'back'],
  'Secret Spot': ['bar', 8.32, 0x214066, 0x805741, 'back'],
  'Dukes Lane Market & Eatery': ['market', 13.98, 0x2d2924, 0xb0936f, 'pair'],
  '123 Body & Feet Relaxation': ['salon', 12.36, 0x755439, 0xbb8660, 'back'],
  'La Pure Spa & Cafe': ['salon', 11.78, 0x755439, 0xd7c295, 'back'],
  'Asana Spa': ['salon', 12.4, 0x755439, 0xc8ac95, 'back'],
  'Shirley Foot & Body Massage': ['salon', 10.8, 0x755439, 0x99714f, 'back'],
  'Waikiki Wind Foot Massage': ['salon', 8.78, 0x755439, 0xa19a93, 'back'],
  'Mānoa Chocolate': ['market', 8.6, 0x875326, 0x504f4d, 'back'],
  'Island Slippery': ['shoe', 8.3, 0x993325, 0xd8c9b4, 'back'],
  Kahala: ['surf', 9.58, 0x15394e, 0xbd9469, 'back'],
  ROXY: ['surf', 9.37, 0x191b22, 0x888888, 'back'],
  'Sand People': ['gift', 7.82, 0x897659, 0x896347, 'back'],
  'SoHa Living': ['gift', 10.6, 0x467676, 0x736461, 'back'],
  'Reyn Spooner': ['surf', 9.67, 0x253954, 0xb0693c, 'back'],
  Noanoa: ['dress', 8.76, 0x633826, 0xb9a989, 'back'],
  'Sunshine Swimwear': ['surf', 8.52, 0x986f43, 0xa58168, 'back'],
  '123 Waikiki Mart': ['surf', 8.85, 0xa42133, 0x846358, 'back'],
  '123 Store': ['dress', 9.89, 0x164954, 0xbcac96, 'back'],
  'The Capital Grille': ['dining', 25.72, 0x812220, 0x553325, 'left'],
  'The Cheesecake Factory': ['dining', 9.33, 0x8e3424, 0xd78d5d, 'front'],
  'Momosan Waikiki': ['sushi', 10.48, 0xc43632, 0x464949, 'left'],
  'Furusato Sushi': ['sushi', 8.9, 0x312627, 0x484546, 'right'],
  'Queensbreak Restaurant': ['dining', 10.23, 0x337a89, 0x926040, 'back'],
  'Appetito Craft Pizza & Wine Bar': ['bar', 8.98, 0xc55e31, 0x954423, 'back'],
  'Hammerhead Ice Cream Co.': ['gelato', 8.68, 0x1964b7, 0xecd9bd, 'right'],
  'TR Fire Grill': ['dining', 8.61, 0x633025, 0x6f4936, 'right'],
  ShoreFyre: ['dining', 11.18, 0xc1663b, 0x4a4843, 'left'],
  'Maguro Spot': ['grill', 7.11, 0x28495e, 0x948e81, 'front'],
  'Double Fat Ice Cream': ['gelato', 7.47, 0x307479, 0x948771, 'front'],
  'La Cucaracha Waikiki': ['dining', 10.96, 0xab4232, 0x87563c, 'back'],
  [wash]: ['laundry', 7.5, 0x22598c, 0xc5bfad, 'pair'],
  [greek]: ['dining', 7.5, 0xf0c434, 0xc4c2bc, 'right'],
  Shingen: ['sushi', 8.4, 0x8c4626, 0x826445, 'pair'],
  'Tempura Kiki': ['sushi', 9.75, 0xb88846, 0x898279, 'back'],
  'Izakaya 855-ALOHA': ['sushi', 8.4, 0x4a3023, 0x96683c, 'island'],
  'Heavenly Island Lifestyle': ['dining', 8.2, 0x4a3023, 0x54483c, 'right'],
  'Aloha Hot Dog & Banh Mi': ['grill', 8.85, 0x9a2820, 0xc0a486, 'front'],
  'Ribs & Broth': ['dining', 8, 0x4a3023, 0x75726d, 'back'],
  'Camado Ramen Tavern': ['sushi', 9.5, 0x284244, 0x524942, 'pair'],
  'natuRe waikiki': ['dining', 9.2, 0x252328, 0x796354, 'left'],
  'Cafe Nene': ['coffee', 5.34, 0x84341f, 0xb6a995, 'front'],
  'Halekulani Bakery': ['sweet', 8.74, 0x45382e, 0xc3976a, 'right'],
  Banán: ['gelato', 4.16, 0x4b342b, 0xbfa794, 'front'],
  'HI PARADISE': ['bag', 7.3, 0x236e65, 0xe5c8ab, 'right'],
  'Häagen-Dazs': ['gelato', 8.4, 0x822035, 0x87492c, 'right'],
  'AKELA JEWELRY': ['jewel', 7.8, 0xb2915c, 0xe8dcc6, 'pair'],
  'Angels by the Sea': ['dress', 8.4, 0x55a79f, 0xae8464, 'right'],
  'Kawaii Kawaii': ['card', 7.2, 0xeb92a8, 0xf0dfce, 'pair'],
  'O’NEILL': ['surf', 8.8, 0x312e2b, 0x85492e, 'left'],
  'JUST FUN SOCKS': ['sock', 8.8, 0xb1281d, 0xb38b62, 'island'],
  'CHAPEL HATS': ['hat', 8.4, 0x302622, 0xbfa888, 'round'],
  crocs: ['shoe', 9.4, 0x73922b, 0xb0aaa3, 'pair'],
  'Hawaii’s Gold & Gems': ['jewel', 11.46, 0x791931, 0xd6b894, 'left'],
  'Kai Fresh': ['juice', 4.5, 0x246463, 0x84563f, 'back'],
  'Hawaiian Casuals': ['corner', 23.55, 0x284e44, 0xd6c4ab, 'pair'],
  ROLEX: ['watch', 9.6, 0x114b33, 0xe6d6b8, 'pair'],
  BALENCIAGA: ['bag', 13.8, 0x323232, 0xb2b0ad, 'left'],
  'KONA Coffee Purveyors': ['coffee', 10.5, 0x584739, 0x988274, 'left'],
  'SATO SEAFOOD': ['grill', 6.34, 0x206982, 0xbfafa1, 'back'],
  'KONO’S NORTHSHORE': ['grill', 5.14, 0x242121, 0x8a765c, 'left'],
  'Donut King': ['sweet', 5.62, 0xce4674, 0xbeaa94, 'back'],
  // Colliers lists 696 ft² indoors, excluding the outdoor seating.
  'Surf N Turf Tacos': ['grill', (696 * 0.3048 ** 2) / 10.11, 0x42352a, 0x977560, 'back'],
  EbiNomi: ['grill', 5.8, 0x214349, 0xb8a491, 'back'],
  'Honolulu Coffee': ['coffee', 8.6, 0x47614c, 0xe2cfa9, 'right'],
  'Honolulu Cookie Company': ['sweet', 7.7, 0x346348, 0xc59365, 'pair'],
  'H&M': ['dress', 18.6, 0xba2b28, 0xe4dfd6, 'pair'],
  SEIKO: ['watch', 11.18, 0x171f2a, 0xd9c9ab, 'right'],
  TUDOR: ['watch', 8.4, 0x891923, 0x8a7362, 'left'],
  FENDI: ['bag', 13.62, 0xb79a66, 0xeee0cb, 'island'],
  MONCLER: ['dress', 12.9, 0x2c2b2b, 0xa89081, 'pair'],
  KITH: ['shoe', 10.7, 0x505050, 0xfffaf0, 'island'],
  'Rip Curl': ['surf', 9, 0x2b4e59, 0xac875e, 'right'],
  'ABC STORES': ['market', 10.7, 0x244d7b, 0xe5dfcd, 'pair'],
  "Hy's Steakhouse": ['steak', 20.76, 0x56251d, 0x774033, 'right'],
  'Nalu Health Bar': ['juice', 10.53, 0xdca52c, 0x947759, 'back'],
  'Breakout Waikiki': ['service', 9.74, 0x343343, 0x776456, 'right'],
  'Coco Mango': ['dress', 10.75, 0xbb8365, 0xd5b292, 'pair'],
  Umi: ['dining', 11.7, 0x47515b, 0xac8e71, 'pair'],
  'Starbucks Reserve': ['coffee', 10.4, 0x413326, 0x7f573e, 'right'],
  'Hawaiian Aroma Caffe': ['coffee', 8.6, 0x473328, 0x978478, 'back'],
  'Crazy Shirts': ['surf', 9.84, 0x804423, 0x99816b, 'pair'],
  'Nori Bar': ['sushi', 17.25, 0x313431, 0x978672, 'left'],
  'Bikini Burger': ['grill', 6.8, 0xc2557c, 0xa38661, 'back'],
  Baikohken: ['sushi', 7.6, 0x735037, 0xc09b72, 'left'],
  'bb.q Chicken': ['dining', 8.4, 0x405e3d, 0xb39461, 'right'],
  'Tanaka of Tokyo': ['sushi', 10.5, 0x882724, 0x75432d, 'pair'],
  'Kaiwa teppan & sushi': ['sushi', 10.5, 0x39312a, 0x735443, 'left'],
  'Piko Kitchen + Bar': ['bar', 11.5, 0x704626, 0x999283, 'left'],
  [kahuna]: ['bar', 15.68, 0x713847, 0x865541, 'left'],
  [meet]: ['bar', 15.68, 0x723749, 0x815131, 'left'],
  [ihop]: ['dining', 15.36, 0xb76539, 0x735945, 'pair'],
  [rivals]: ['bar', 16.93, 0x804131, 0x423334, 'left'],
  [ramp]: ['service', 25, 0x465144, 0x4b4946, 'pair'],
  [lobby]: ['service', 7.61, 0x443b36, 0xcabb9a, 'pair'],
  [desk]: ['service', 7.18, 0x247782, 0xac8467, 'pair'],
  [marketWalk]: ['service', passageDepth, 0x186049, 0x8f8376, 'pair'],
  [garage]: ['service', passageDepth, 0x186049, 0x8f8376, 'pair'],
  [bario]: ['dining', 18.6, 0x917046, 0x77574b, 'pair'],
  [noodle]: ['dining', 18.6, 0x917046, 0x77574b, 'pair'],
  [han]: ['dining', 18.12, 0x917046, 0x77574b, 'pair'],
  [gyu]: ['dining', 9.67, 0x912b1b, 0x5c514c, 'left'],
  [wave]: ['bar', 14.64, 0x553529, 0x73584a, 'pair'],
  [hale]: ['studio', 5.934, 0x634437, 0x786558, 'pair'],
  "Kelley O'Neil's": ['bar', 10.4, 0x59322c, 0x544338, 'right'],
  'Acai Republic': ['juice', 7.9, 0xde983b, 0xdccdc0, 'back'],
  'Kamakura Surf + Dine': ['dining', 11.25, 0x7e9b98, 0xc0ad8b, 'pair'],
  'Spada Bar & Restaurant': ['bar', 10.2, 0x945737, 0xa1876c, 'left'],
  'Kings & Queens': ['dress', 22.6, 0x353630, 0xd1b99d, 'pair'],
  'Hala Tree Cafe': ['coffee', 7.1, 0xc4a379, 0xb7b6af, 'left'],
  Hapas: ['grill', 7, 0x753a2f, 0xaf9674, 'back'],
  'Green Lady Cocktail Room': ['bar', 7.9, 0x4a3c22, 0x684b39, 'right'],
  Basalt: ['bar', 11.2, 0x484642, 0xa59686, 'right'],
  'In Between': ['bar', 8.8, 0x843342, 0x422826, 'left'],
  'Kuhio Gift Outlet': ['dress', 8.1, 0xb17a41, 0xbeb39c, 'right'],
  'Tori Richard': ['dress', 9.6, 0x8b7759, 0xcbbb9c, 'left'],
  'Nā Hōkū': ['jewel', 8.3, 0x133f52, 0xcfb794, 'pair'],
  QUIKSILVER: ['surf', 10.9, 0x212325, 0xad8966, 'right'],
  [aloh]: ['coffee', 8.16, 0x744f43, 0x766c62, 'back'],
  [tapas]: ['bar', 7.61, 0x602327, 0x423938, 'back'],
  Zigu: ['sushi', 21.78, 0x312321, 0x90573b, 'left'],
  [ululani]: ['dining', 8.34, 0xb53b7a, 0x978477, 'back'],
  [mosa]: ['gelato', 8.543, 0xce4964, 0xd0bda9, 'pair'],
  [desi]: ['dining', 23.14, 0x774828, 0x988874, 'pair'],
  [leo]: ['dining', 23.14, 0x774828, 0x988874, 'pair'],
  [burger]: ['dining', 18.91, 0x99602f, 0x95745a, 'pair'],
  [pina]: ['dining', 18.91, 0x99602f, 0x95745a, 'pair'],
  'Ginza Bairin': ['dining', 12.48, 0x752e82, 0x665347, 'left'],
  'Lahaina Shave Ice': ['gelato', 5.98, 0x49bcca, 0xcccbc0, 'back'],
  Arancino: ['dining', 12.89, 0x8b3426, 0xb89364, 'pair'],
  SWIM: ['bar', deckDepth, 0x16849b, 0xe1d6c0, 'pair'],
  SHOR: ['dining', deckDepth, 0xb3875a, 0xe1d6c0, 'pair'],
  'Kirin Restaurant': ['dining', 11.2, 0x822622, 0xb46936, 'back'],
  'Kuhio Beach Grill': ['dining', 11, 0x89614a, 0xb59274, 'pair'],
  'Kai Poke': ['grill', 7.6, 0x409aa7, 0xb19769, 'left'],
  'Kai Coffee': ['coffee', 8.2, 0x403731, 0xba885a, 'right'],
  'Honolulu Tavern': ['bar', 8, 0x433224, 0x5f4842, 'right'],
  Hideout: ['bar', 11.8, 0x3c615b, 0xa98058, 'left'],
  'Tim Ho Wan': ['dining', 10.8, 0x374733, 0xc0a582, 'pair'],
  'Sushi Sho': ['sushi', 10.8, 0xb59768, 0x8f7257, 'right'],
  "Nana's Green Tea": ['juice', 6.9, 0x584932, 0xd5c5ae, 'back'],
  'MAUI BREWING CO.': ['bar', 12, 0x312f2d, 0x926d54, 'left'],
}
const classes = [
  [
    /hotel|townhouse|holiday surf|Romer House|^Ilima$|Atrium Shops|^International Marketplace$|Marketplace$/i,
    'lobby',
  ],
  [/Kamakura Surf|hard rock|Hawaiian Asian Cafe/i, 'dining'],
  [/SATO SEAFOOD|Brunch Spot|KONO’S|Musubi|Bar-B-Que|Surf N Turf|Ride and Grind/i, 'grill'],
  [/henry.s place/i, 'gelato'],
  [/smokey|Suzies|kings & queens/i, 'gift'],
  [/Affordable Tours|Activity Hut|breakout/i, 'service'],
  [/Holoholo/i, 'market'],
  [/jewel|gold|crystal|nā hōkū/i, 'jewel'],
  [/slipper|sole|sneaker/i, 'shoe'],
  [/dior|bottega|camilla|carludovica/i, 'bag'],
  [
    /alo$|noanoa|sand people|ross|shirts|Tori Richard|island uplift|blue ginger|reyn spooner|pull-in|kahala$|boutique|honolua|island style/i,
    'dress',
  ],
  [/surf(?!rider)|roxy|quiksilver|swim|big kahuna/i, 'surf'],
  [/miffy|hapas/i, 'toy'],
  [/ukulele/i, 'music'],
  [/ice cream|gelato|shave ice|banán/i, 'gelato'],
  [/cookie|chocolat|bakery|donut/i, 'sweet'],
  [/coffee|starbucks|bean about|waffle|cafe|café|caffe|toast|henry’s|aroma/i, 'coffee'],
  [/juice|acai|jamba|tea |boba/i, 'juice'],
  [/laundry/i, 'laundry'],
  [/massage|spa\b|nails|tattoo|piercing/i, 'salon'],
  [/abc\b|mart\b|stores?\b|market|gnc|whalers|pantry|outlet|dean & deluca|target/i, 'market'],
  [/souvenir|soha|vapes|wireless|collective|gift|koa tree|fun in the sun|golf|loco/i, 'gift'],
  [
    /sushi|tofu|udon|ramen|bairin|izakaya|tempura|shingen|zigu|teppan|baiko|bario|gyu-kaku|tanaka|tonkatsu|momosan|arancino|Ginza|soba|skewer/i,
    'sushi',
  ],
  [
    /pub|tavern|hideout|bar\b|brewing|coconuts|cocktail|o.neil|bacchus|lounge|rivals|in between|tap(as|room)/i,
    'bar',
  ],
  [
    /burrito|subway|hot dog|taco|burger|pizza|poke|bbq|musubi|slice|mcdonald|spot|kitchen|toppe|sandwich|chicken|deli|earl/i,
    'grill',
  ],
  [
    /restaurant|bistro|shor$|grill|house|grille|steak|eggs|basalt|noodle|dine|curry|ribs|bento|seafood|hawaiian asian|tim ho|mikawon|chang|brunch|bills|nori|taormina|siam|denny|little italy|greek|ihop|taverna|heavenly|hideout|shorefyre|cucaracha|qui[o]ra|cantina|heavenly|mahina|nature|kirin|brunch/i,
    'dining',
  ],
  [
    /hotel|resort|apartment|[0-9]{3} |tower|royal|island colony|lilia|suites|ala wai|center|plaza|waikiki park|halekulani|palms|garden inn|galleria|surf|voco|villa|beachcomber/i,
    'lobby',
  ],
]
const tiles = ['dress', 'jewel', 'gift', 'dining', 'surf', 'market', 'lobby', 'bar']
export function fit(title, tile, w, seed = 0) {
  let [type, depth, accent, floor, layout] = bays[title] || []
  const id = Math.abs(Math.round(seed + [...title].reduce((k, l) => k + l.codePointAt(0), 0)))
  type ??= classes.find(([pattern]) => pattern.test(title))?.[1] ?? tiles[tile] ?? 'lobby'
  const dark = ['steak', 'bar', 'sushi', 'dining'].includes(type)
  const pale = ['corner', 'salon', 'jewel', 'market', 'laundry', 'watch', 'shoe', 'toy'].includes(type)
  depth ??= Math.min(12, Math.max(5.6, 3.7 + w * 0.48 + (id % 13) * 0.17))
  accent ??= (
    dark
      ? [0x344337, 0x842c20, 0x284244, 0x4a3023, 0x252328]
      : [0x2f6561, 0x876047, 0x326188, 0x7a3732, 0x473b37, 0xaf7444]
  )[id % (dark ? 5 : 6)]
  floor ??= pale ? 0xdecfb9 : dark ? 0x794632 : [0xbd956b, 0xae8261, 0xccae8b, 0xc6b69e][id % 4]
  layout ??= ['left', 'right', 'pair', 'back'][id % 4]
  // Hy's published plan spans 409 by 346 drawing units and the door
  // axis is 335 units from the west end. The metric scale is estimated.
  const width = title === mahina ? 36.6 : title === alle ? 8.2 : title === pantry ? 4.856 : title === corner72 ? 10.35 : title === inkShop ? 6.4 : title === ice ? 10.62 :
    title === bario || title === noodle ? 36 :
    title === rivals ? 6.68 :
    title === meet || title === kahuna ? 9.36 :
    title === aroma || title === honolua ? 12.6 :
    title === earls ? 10 :
    title === ross ? 26.36 : title === golf ? 7.18 :
    title === 'Nalu Health Bar' ? 8.31 :
    title === 'Coco Mango' ? 6.68 :
    title === 'Breakout Waikiki' ? 8.226 :
    title === desi || title === leo ? 10.92 :
    title === burger || title === pina ? 25.28 :
    title === 'Ginza Bairin' ? 11.32 :
    title === 'Lahaina Shave Ice' ? 5.62 :
    title === 'Arancino' ? 8.64 :
    title === 'Crazy Shirts' ? 8.544 :
    title === 'ABC Stores 78' ? 9.486 :
    title === "P.F. Chang's" ? 14.72 :
    title === 'Dior' ? 18.46 :
    title === 'Bottega Veneta' ? 7.28 :
    title === 'Carludovica' ? 3.458 :
    title === 'Lemuria Crystal Shop' ? 4.436 :
    title === 'Pull-In' ? 6.21 :
    title === 'Taormina' ? 10.56 :
    title === 'Yard House' ? 13.58 :
    title === 'Starbucks' ? 10.24 :
    title === 'Target' ? 8.38 :
    title === grind ? 4.29 :
    title === brunch ? 6.03 :
    title === nene ? 5.22 :
    title === greek || title === wash ? 4.32 :
    title === suzies ? 19.2 :
    Object.hasOwn(lunchSites, title) ? lunchSites[title].width :
    title === beachGrill ? grillWidth :
    title === 'Seoul Tofu House'
      ? 7.52
      : title === "Luigi's Pizza"
        ? 5.949
        : title === 'Hawaii’s Gold & Gems'
          ? 7.438
          : title === 'The Capital Grille'
            ? 39.1
            : type === 'corner'
              ? 41
              : type === 'steak'
                ? 24.54
                : title === 'crocs'
                  ? 9.68
                  : title === 'JUST FUN SOCKS'
                    ? 5.1
                    : title === 'KITH'
                      ? 12.6
                      : title === 'SEIKO'
                        ? Math.max(w, 6.48)
                        : w
  const entry = title === mahina ? 6.6 : title === ice ? 1.176 :
    title === bario || title === noodle ? -11 :
    title === gyu ? -0.57 : title === ross ? -2.5565 : title === 'Ginza Bairin' ? -2.73 : title === 'The Capital Grille' ? -14.455 : type === 'steak' ? 7.83 : title === 'crocs' ? 0.87 : 0
  return {
    type,
    depth,
    accent,
    floor,
    layout,
    id,
    dark,
    pale,
    deck: isDeck(title),
    width: title === 'Kings & Queens' ? 18.8 : title === 'alo' ? 11.64 : isDeck(title) ? deckWidth : title === 'Kai Aloha Supply' ? 13.14 : title === 'Mikawon' ? 9.59 : width,
    entry: title === 'alo' ? 1.71 : isDeck(title) ? -5.64 : title === 'Kai Aloha Supply' ? 3.77 : title === 'Mikawon' ? 1.051 : entry,
    stairs: title === outlet ? outletEntry : title === pantry ? pantryEntry : title === inkShop ? studioStairs : title === mac ? grillStairs : maliaStairs[title] ?? (title === meet || title === kahuna ? ohiaStairs : title === honolua ? courtRoute : title === aroma ? cafeRoute : title === earls ? approach : entries[title]),
    split: title === 'H&M' || title === 'FENDI' || title === 'BALENCIAGA' || title === 'MONCLER',
    featured: Object.hasOwn(bays, title),
  }
}
