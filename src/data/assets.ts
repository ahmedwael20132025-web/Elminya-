// Verified real documentary photographs hosted on Wikimedia Commons (CC / Public Domain),
// paired with local bundled fallback visuals so no frame is ever broken offline.

export const REAL_WIKIMEDIA_PHOTOS = {
  minyaCorniche:
    'https://commons.wikimedia.org/wiki/Special:FilePath/MinyaCorniche.jpg?width=1400',
  beniHasan:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Beni_Hasan_(I).jpg?width=1400',
  beniHasanWrestling:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Beni_Hassan_tomb_15_wrestling_detail.jpg?width=1200',
  amarnaTemple:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Small_aten_temple.jpg?width=1400',
  amarnaStela:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Amarna_boundary_stele_A.jpg?width=1200',
  tunaPetosiris:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Tomb_of_Petosiris.JPG?width=1400',
  ashmuneinBasilica:
    'https://commons.wikimedia.org/wiki/Special:FilePath/AshmuneinBasilica.jpg?width=1400',
  speosArtemidos:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Speos_Artemidos_01.JPG?width=1400',
  deirBersha:
    'https://commons.wikimedia.org/wiki/Special:FilePath/DeirBershaAnbaBishoi.jpg?width=1400',
  fraserTombs:
    'https://commons.wikimedia.org/wiki/Special:FilePath/FraserNekaAnkh1Inside.jpg?width=1200',
  bahnasaOsireion:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Osireion_Oxyrhynchus.jpg?width=1400',
  zawyetPyramid:
    'https://commons.wikimedia.org/wiki/Special:FilePath/ZaiyatMaiyitinPyramid.jpg?width=1400',
  mallawiMuseum:
    'https://commons.wikimedia.org/wiki/Special:FilePath/MallawiMuseum.jpg?width=1400',
  akhenatenMuseum:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Akhenaten_museum_in_Minya_-_Egypt.jpg?width=1400',
  deirAdraChurch:
    'https://commons.wikimedia.org/wiki/Special:FilePath/DeirAdraChurch.jpg?width=1400',
  deirAbuHinnis:
    'https://commons.wikimedia.org/wiki/Special:FilePath/DeirAbuHinnisChurch.jpg?width=1400',
  sheikhIbada:
    'https://commons.wikimedia.org/wiki/Special:FilePath/SheikhAbadaTempleRamses3.jpg?width=1400',
  tahaMenasColumn:
    'https://commons.wikimedia.org/wiki/Special:FilePath/TahaMenasColumn.jpg?width=1400',
} as const;

export const HERITAGE_ASSETS = {
  heroCliffs: '/src/assets/images/hero_minya_sunset_1798052828055.jpg',
  nileCorniche: '/src/assets/images/minya_nile_corniche_1798140061489.jpg',
  welcomePortal: '/src/assets/images/minya_welcome_portal_1798140060191.jpg',
  galleryHall: '/src/assets/images/minya_story_gallery_hall_1798140060335.jpg',
  amarnaPlain: '/src/assets/images/era_pharaonic_amarna_1798052828862.jpg',
  grecoRomanTemple: '/src/assets/images/era_grecoroman_tuna_1798052828151.jpg',
  copticMonastery: '/src/assets/images/era_coptic_monastery_1798052828281.jpg',
  islamicBahnasa: '/src/assets/images/era_islamic_bahnasa_1798052827531.jpg',
  museumNile: '/src/assets/images/site_museum_gallery_1798052828094.jpg',
} as const;

// Maps any known real Wikimedia photo URL to a guaranteed local fallback asset
export const REAL_PHOTO_FALLBACK_MAP: Record<string, string> = {
  [REAL_WIKIMEDIA_PHOTOS.minyaCorniche]: HERITAGE_ASSETS.nileCorniche,
  [REAL_WIKIMEDIA_PHOTOS.beniHasan]: HERITAGE_ASSETS.heroCliffs,
  [REAL_WIKIMEDIA_PHOTOS.beniHasanWrestling]: HERITAGE_ASSETS.heroCliffs,
  [REAL_WIKIMEDIA_PHOTOS.amarnaTemple]: HERITAGE_ASSETS.amarnaPlain,
  [REAL_WIKIMEDIA_PHOTOS.amarnaStela]: HERITAGE_ASSETS.amarnaPlain,
  [REAL_WIKIMEDIA_PHOTOS.tunaPetosiris]: HERITAGE_ASSETS.grecoRomanTemple,
  [REAL_WIKIMEDIA_PHOTOS.ashmuneinBasilica]: HERITAGE_ASSETS.grecoRomanTemple,
  [REAL_WIKIMEDIA_PHOTOS.speosArtemidos]: HERITAGE_ASSETS.amarnaPlain,
  [REAL_WIKIMEDIA_PHOTOS.deirBersha]: HERITAGE_ASSETS.copticMonastery,
  [REAL_WIKIMEDIA_PHOTOS.fraserTombs]: HERITAGE_ASSETS.heroCliffs,
  [REAL_WIKIMEDIA_PHOTOS.bahnasaOsireion]: HERITAGE_ASSETS.islamicBahnasa,
  [REAL_WIKIMEDIA_PHOTOS.zawyetPyramid]: HERITAGE_ASSETS.islamicBahnasa,
  [REAL_WIKIMEDIA_PHOTOS.mallawiMuseum]: HERITAGE_ASSETS.museumNile,
  [REAL_WIKIMEDIA_PHOTOS.akhenatenMuseum]: HERITAGE_ASSETS.museumNile,
  [REAL_WIKIMEDIA_PHOTOS.deirAdraChurch]: HERITAGE_ASSETS.copticMonastery,
  [REAL_WIKIMEDIA_PHOTOS.deirAbuHinnis]: HERITAGE_ASSETS.copticMonastery,
  [REAL_WIKIMEDIA_PHOTOS.sheikhIbada]: HERITAGE_ASSETS.grecoRomanTemple,
  [REAL_WIKIMEDIA_PHOTOS.tahaMenasColumn]: HERITAGE_ASSETS.grecoRomanTemple,
};
