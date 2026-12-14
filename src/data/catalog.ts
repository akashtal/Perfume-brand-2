import heroOrnateStillLife from '../assets/images/hero_ornate_stilllife_1797196743056.jpg';
import bottleSillageAmbre from '../assets/images/bottle_sillage_ambre_1797196650301.jpg';
import bottleRoseSanglante from '../assets/images/bottle_rose_sanglante_1797196650002.jpg';
import bottleEncensNocturne from '../assets/images/bottle_encens_nocturne_1797196652178.jpg';
import bottleFiguierSeve from '../assets/images/bottle_figuier_seve_1797196653052.jpg';
import bottleOudAssam from '../assets/images/bottle_oud_assam_1797196654353.jpg';
import bottleVetiverPluie from '../assets/images/bottle_vetiver_pluie_1797196686364.jpg';
import bottleAmbreVermillon from '../assets/images/bottle_ambre_vermillon_1797196686497.jpg';
import bottleRajanigandhaCrue from '../assets/images/bottle_rajanigandha_crue_1797196686879.jpg';
import bottleCuirArchive from '../assets/images/bottle_cuir_archive_1797196688011.jpg';
import bottleCedreCendre from '../assets/images/bottle_cedre_cendre_1797196690066.jpg';
import storyWearingPerfume from '../assets/images/story_wearing_perfume_1797197113504.jpg';
import storyApplyingWrist from '../assets/images/story_applying_wrist_1797197115621.jpg';
import storyMakingPerfume from '../assets/images/story_making_perfume_1797197117803.jpg';
import storyPerfumeForest from '../assets/images/story_perfume_forest_1797197118882.jpg';
import storyPerfumeFlowers from '../assets/images/story_perfume_flowers_1797197118243.jpg';
import storyManApplying from '../assets/images/story_man_applying_1797197118682.jpg';
import storyMonsoonRain from '../assets/images/story_monsoon_rain_1797197332903.jpg';
import storyWaxSealing from '../assets/images/story_wax_sealing_1797197333813.jpg';
import storyNightTuberose from '../assets/images/story_night_tuberose_1797197334644.jpg';
import storyEveningSillage from '../assets/images/story_evening_sillage_1797197333682.jpg';

export interface BottleSizeOption {
  ml: 30 | 50 | 100;
  price: number;
  sku: string;
}

export interface BottleVisualSpec {
  image: string;
  liquidColor: string;
  glassTint: string;
  labelTint: string;
  labelInk: string;
  labelAccent: string;
  scaleFactor: number;
  cssFilter: string;
}

export interface Fragrance {
  id: string;
  index: number;
  roman: string;
  name: string;
  italicWord: string;
  subtitle: string;
  family: string;
  concentration: string;
  year: string;
  origin: string;
  longevity: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  storyHeading: string;
  storyLines: string[];
  marqueePhrase: string;
  tunnelWords: string[];
  perfumerNote: string;
  sizes: BottleSizeOption[];
  visual: BottleVisualSpec;
}

export interface AtelierPhotoPlate {
  id: string;
  roman: string;
  title: string;
  location: string;
  caption: string;
  image: string;
  fallbackTone: string;
}

export const HERO_STILL_LIFE_IMAGE = heroOrnateStillLife;

const BOTTLE_IMAGES = {
  sillageAmbre: bottleSillageAmbre,
  roseSanglante: bottleRoseSanglante,
  encensNocturne: bottleEncensNocturne,
  figuierSeve: bottleFiguierSeve,
  oudAssam: bottleOudAssam,
  vetiverPluie: bottleVetiverPluie,
  ambreVermillon: bottleAmbreVermillon,
  rajanigandhaCrue: bottleRajanigandhaCrue,
  cuirArchive: bottleCuirArchive,
  cedreCendre: bottleCedreCendre,
};

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const INQUIRY_TOPICS = [
  'Fragrance Consultation',
  'Lachit Nagar Boutique Visit',
  'Wedding & Festive Gifting',
  'Order & Pan-India Delivery',
  'Stockists & Press',
] as const;

export const BRAND_COPY = {
  name: 'DU JARDIN',
  houseType: 'Botanical Perfumery House',
  city: 'Guwahati · Assam',
  founded: 'Atelier Est. 2019',
  email: 'concierge@dujardin.in',
  supportEmail: 'care@dujardin.in',
  phoneLandline: '+91 361 246 8190',
  phoneMobile: '+91 98640 72415',
  conciergeLead: 'Meera Goswami · Head of Concierge',
  addressLine1: 'DU JARDIN Parfumerie, Ground Floor',
  addressLine2: 'House No. 18, Bylane 2, Lachit Nagar, GS Road',
  addressLine3: 'Guwahati, Assam 781007, India',
  hours: 'Mon – Sat · 10:30 AM – 8:30 PM IST · Sun · 12:00 PM – 7:00 PM IST',
  sealText:
    'DU JARDIN · BOTANICAL PARFUMERIE · LACHIT NAGAR · GUWAHATI · EXTRAIT DE PARFUM · ',
  intro: {
    eyebrow: 'DU JARDIN · Lachit Nagar, Guwahati',
    headlinePrefix: 'Press the mist to',
    headlineItalic: 'enter',
    instruction: 'Hold anywhere or press Space to spray',
    skipLabel: 'Skip Intro',
  },
  hero: {
    eyebrow: 'Collection Permanente · I — X',
    headlineLine1: 'Sculpted in',
    headlineItalic: 'shadow',
    headlineLine2: 'distilled in light',
    lede: 'Ten numbered extraits de parfum macerated in small batches at our Lachit Nagar, Guwahati atelier—poured into heavy crystal glass and priced thoughtfully from ₹500 to ₹1,000.',
    primaryAction: 'Explore Collection',
    stillLifeCaption: 'N° I — Sillage d’Ambre · Sunlit Travertine Study',
  },
  carousel: {
    eyebrow: 'Ten Numbered Flacons · ₹500 – ₹1,000',
    headingPrefix: 'The Diagonal',
    headingItalic: 'Archive',
    hint: 'Drag, scroll, or use arrow keys · Click any flacon to open its story',
  },
  atelierArc: {
    eyebrow: 'Savoir-Faire · Assam & India',
    headingPrefix: 'Harvest, crystal, and',
    headingItalic: 'maceration',
    subcopy:
      'From misty Assam forests and dawn rose harvests to copper-still blending and the quiet ritual of wearing each extrait. Drag the arc to browse.',
  },
  footer: {
    eyebrow: 'Lachit Nagar Flagship & Pan-India Concierge',
    headlinePrefix: 'Visit or write to',
    headlineItalic: 'DU JARDIN',
    orbLabel: 'Copy Email',
    copiedLabel: 'Copied',
    subnote:
      'Complimentary pan-India shipping on orders above ₹900 · Same-day courier across Guwahati.',
  },
};

export const FRAGRANCES: Fragrance[] = [
  {
    id: 'dujardin-01',
    index: 0,
    roman: 'I',
    name: 'Sillage d’Ambre',
    italicWord: 'd’Ambre',
    subtitle: 'Sun-warmed travertine, Assam bergamot, and toasted clove bud',
    family: 'Mineral Citrus Amber',
    concentration: 'Extrait de Parfum · 28%',
    year: '2025',
    origin: 'Guwahati & Calabria',
    longevity: '10–12 Hours',
    topNotes: ['Green Bergamot', 'Bitter Neroli', 'Crushed Coriander'],
    heartNotes: ['Madagascar Clove', 'Orris Butter', 'White Fig Leaf'],
    baseNotes: ['Warm Limestone Accord', 'Siam Benzoin', 'Atlas Cedarwood'],
    storyHeading: 'Morning light across lime-washed stone.',
    storyLines: [
      'Composed at dawn in a sunlit Lachit Nagar room after monsoon rain.',
      'Crisp citrus rind meets the quiet warmth of toasted clove and resinous amber.',
      'An understated golden trail that wears effortlessly through humid afternoons.',
    ],
    marqueePhrase:
      'GREEN BERGAMOT · TOASTED CLOVE · ORRIS BUTTER · GOLDEN AMBER ·',
    tunnelWords: [
      'BERGAMOT',
      'TRAVERTINE',
      'CLOVE BUD',
      'ORRIS',
      'FIG LEAF',
      'BENZOIN',
      'CEDAR',
      'AMBER',
    ],
    perfumerNote: 'Macerated six weeks in stoneware before cold linen filtration.',
    sizes: [
      { ml: 30, price: 540, sku: 'DJ-01-30' },
      { ml: 50, price: 740, sku: 'DJ-01-50' },
      { ml: 100, price: 940, sku: 'DJ-01-100' },
    ],
    visual: {
      image: BOTTLE_IMAGES.sillageAmbre,
      liquidColor: '#C89242',
      glassTint: '#FBF5E8',
      labelTint: '#EFE6D5',
      labelInk: '#1A1512',
      labelAccent: '#5A1620',
      scaleFactor: 1.0,
      cssFilter: 'none',
    },
  },
  {
    id: 'dujardin-02',
    index: 1,
    roman: 'II',
    name: 'Rose Sanglante',
    italicWord: 'Sanglante',
    subtitle: 'Kannauj damask petals, crimson hibiscus, and Tellicherry pepper',
    family: 'Chypre Floral',
    concentration: 'Extrait de Parfum · 30%',
    year: '2025',
    origin: 'Kannauj & Malabar',
    longevity: '12+ Hours',
    topNotes: ['Tellicherry Pepper', 'Blood Orange Peel', 'Pomegranate Skin'],
    heartNotes: ['Kannauj Damask Rose', 'Red Hibiscus', 'Geranium Leaf'],
    baseNotes: ['Oakmoss Absolute', 'Dark Patchouli', 'Smoked Labdanum'],
    storyHeading: 'Velvet petals bruised against cold copper.',
    storyLines: [
      'Picked before sunrise in Kannauj while cool dew holds the crimson corolla.',
      'Distilled over gentle flame with sharp Malabar black pepper and earthy moss.',
      'A rich oxblood rose stripped of sugar, tailored for twilight evenings.',
    ],
    marqueePhrase:
      'KANNAUJ ROSE · TELLICHERRY PEPPER · CRIMSON HIBISCUS · OAKMOSS ·',
    tunnelWords: [
      'DAMASK',
      'OXBLOOD',
      'PEPPER',
      'OAKMOSS',
      'KANNAUJ',
      'LABDANUM',
      'PATCHOULI',
      'VELVET',
    ],
    perfumerNote: 'Blended with traditional copper-still hydro-distilled rose otto.',
    sizes: [
      { ml: 30, price: 560, sku: 'DJ-02-30' },
      { ml: 50, price: 760, sku: 'DJ-02-50' },
      { ml: 100, price: 960, sku: 'DJ-02-100' },
    ],
    visual: {
      image: BOTTLE_IMAGES.roseSanglante,
      liquidColor: '#7A1C24',
      glassTint: '#FCF1EE',
      labelTint: '#F0E6D6',
      labelInk: '#1D1414',
      labelAccent: '#C42B2B',
      scaleFactor: 1.0,
      cssFilter: 'none',
    },
  },
  {
    id: 'dujardin-03',
    index: 2,
    roman: 'III',
    name: 'Encens Nocturne',
    italicWord: 'Nocturne',
    subtitle: 'Sacred frankincense tears, black cardamom, and smoked cedar',
    family: 'Resinous Wood',
    concentration: 'Extrait de Parfum · 28%',
    year: '2025',
    origin: 'Sikkim & Oman',
    longevity: '12 Hours',
    topNotes: ['Hojari Frankincense', 'Sikkim Black Cardamom', 'Juniper Berry'],
    heartNotes: ['Somali Myrrh', 'Cade Smoke', 'Clove Stem'],
    baseNotes: ['Silver Birch', 'Haitian Vetiver', 'Warm Amber Resin'],
    storyHeading: 'Thin ribbons of incense rising into dusk.',
    storyLines: [
      'Pale resin tears crushed beside smoky Himalayan black cardamom pods.',
      'A dry architectural calm balanced between cool spice and glowing wood.',
      'Worn like crisp woven silk on a cool Brahmaputra winter evening.',
    ],
    marqueePhrase:
      'HOJARI FRANKINCENSE · BLACK CARDAMOM · SOMALI MYRRH · SMOKED CEDAR ·',
    tunnelWords: [
      'HOJARI',
      'INCENSE',
      'MYRRH',
      'CARDAMOM',
      'BIRCH',
      'VETIVER',
      'SMOKE',
      'RESIN',
    ],
    perfumerNote: 'Aged in amber apothecary glass for eight weeks before bottling.',
    sizes: [
      { ml: 30, price: 550, sku: 'DJ-03-30' },
      { ml: 50, price: 750, sku: 'DJ-03-50' },
      { ml: 100, price: 950, sku: 'DJ-03-100' },
    ],
    visual: {
      image: BOTTLE_IMAGES.encensNocturne,
      liquidColor: '#9A6C3A',
      glassTint: '#F5EFE2',
      labelTint: '#ECE2CF',
      labelInk: '#171311',
      labelAccent: '#8C6A2E',
      scaleFactor: 1.0,
      cssFilter: 'none',
    },
  },
  {
    id: 'dujardin-04',
    index: 3,
    roman: 'IV',
    name: 'Figuier & Sève',
    italicWord: 'Sève',
    subtitle: 'Crushed green fig leaf, Assam white tea, and sunlit orchard sap',
    family: 'Botanical Green',
    concentration: 'Extrait de Parfum · 25%',
    year: '2026',
    origin: 'Upper Assam & Nilgiris',
    longevity: '8–10 Hours',
    topNotes: ['Crushed Fig Leaf', 'Assam White Tea', 'Green Mandarin'],
    heartNotes: ['Wild Black Fig', 'Vetiver Grass', 'Crushed Mint'],
    baseNotes: ['Fig Wood Bark', 'Tonka Bean', 'Clean Skin Musk'],
    storyHeading: 'Cool orchard shade beneath heavy green leaves.',
    storyLines: [
      'Crisp milky sap snaps from a torn branch right before the afternoon heat.',
      'Delicate silver-tip white tea softens the green bite into sunlit serenity.',
      'Breezy, luminous, and unmistakably alive on warm skin.',
    ],
    marqueePhrase:
      'CRUSHED FIG LEAF · ASSAM WHITE TEA · GREEN MANDARIN · FIG WOOD ·',
    tunnelWords: [
      'FIG LEAF',
      'WHITE TEA',
      'ORCHARD',
      'MANDARIN',
      'GREEN SAP',
      'TONKA',
      'BREEZE',
      'SUMMER',
    ],
    perfumerNote: 'Infused with first-flush white tea buds harvested in Upper Assam.',
    sizes: [
      { ml: 30, price: 500, sku: 'DJ-04-30' },
      { ml: 50, price: 690, sku: 'DJ-04-50' },
      { ml: 100, price: 880, sku: 'DJ-04-100' },
    ],
    visual: {
      image: BOTTLE_IMAGES.figuierSeve,
      liquidColor: '#2E7D4F',
      glassTint: '#F7F8EE',
      labelTint: '#EFE7D6',
      labelInk: '#1A1812',
      labelAccent: '#5A1620',
      scaleFactor: 1.0,
      cssFilter: 'none',
    },
  },
  {
    id: 'dujardin-05',
    index: 4,
    roman: 'V',
    name: 'Oud d’Assam',
    italicWord: 'd’Assam',
    subtitle: 'Aged Hojai agarwood, roasted cacao husk, and dark Madagascar clove',
    family: 'Imperial Wood',
    concentration: 'Extrait de Parfum · 34%',
    year: '2026',
    origin: 'Hojai & Jorhat, Assam',
    longevity: '14–16 Hours',
    topNotes: ['Madagascar Clove', 'Kashmiri Saffron', 'Star Anise'],
    heartNotes: ['Aged Assam Agarwood', 'Damask Rose Oil', 'Cacao Husk'],
    baseNotes: ['Mysore Sandalwood', 'Black Amber', 'Roasted Tonka'],
    storyHeading: 'Our proudest Assam reserve — midnight poured in gold.',
    storyLines: [
      'Crafted around sustainably sourced agarwood oil from the forests of Hojai.',
      'Bitter cacao husk and saffron thread frame the wood without heavy sweetness.',
      'Numbered by hand at our Lachit Nagar bench and capped in antique gold.',
    ],
    marqueePhrase:
      'HOJAI AGARWOOD · KASHMIRI SAFFRON · MYSORE SANDALWOOD · CACAO HUSK ·',
    tunnelWords: [
      'ASSAM OUD',
      'HOJAI',
      'SAFFRON',
      'SANDALWOOD',
      'CLOVE',
      'CACAO',
      'MIDNIGHT',
      'RESERVE',
    ],
    perfumerNote: 'Signature flagship reserve of DU JARDIN Guwahati.',
    sizes: [
      { ml: 30, price: 600, sku: 'DJ-05-30' },
      { ml: 50, price: 820, sku: 'DJ-05-50' },
      { ml: 100, price: 1000, sku: 'DJ-05-100' },
    ],
    visual: {
      image: BOTTLE_IMAGES.oudAssam,
      liquidColor: '#5B2814',
      glassTint: '#F8EFE4',
      labelTint: '#EFE3CE',
      labelInk: '#16110F',
      labelAccent: '#C29B52',
      scaleFactor: 1.0,
      cssFilter: 'none',
    },
  },
  {
    id: 'dujardin-06',
    index: 5,
    roman: 'VI',
    name: 'Vétiver de Pluie',
    italicWord: 'Pluie',
    subtitle: 'Monsoon khus roots, pink pomelo pith, and warm brass nutmeg',
    family: 'Earthy Citrus Wood',
    concentration: 'Extrait de Parfum · 27%',
    year: '2025',
    origin: 'North India & Java',
    longevity: '10–12 Hours',
    topNotes: ['Assam Pomelo Zest', 'Lime Leaf', 'Angelica Seed'],
    heartNotes: ['Monsoon Khus Root', 'Nutmeg Mace', 'Clary Sage'],
    baseNotes: ['Smoked Vetiver', 'Himalayan Cedar', 'Ambrette Seed'],
    storyHeading: 'Wet earth rising after the first June downpour.',
    storyLines: [
      'Cool emerald khus roots lifted by crisp pink pomelo peel and green sage.',
      'A restorative, grounding scent built for warm Indian mornings.',
      'Clean, architectural, and luminous from sunrise until dusk.',
    ],
    marqueePhrase:
      'MONSOON KHUS · PINK POMELO · HIMALAYAN CEDAR · AMBRETTE SEED ·',
    tunnelWords: [
      'KHUS ROOT',
      'MONSOON',
      'POMELO',
      'ANGELICA',
      'CEDAR',
      'VETIVER',
      'EARTH',
      'RAIN',
    ],
    perfumerNote: 'Uses single-origin North Indian ruh khus aged twelve months.',
    sizes: [
      { ml: 30, price: 520, sku: 'DJ-06-30' },
      { ml: 50, price: 720, sku: 'DJ-06-50' },
      { ml: 100, price: 900, sku: 'DJ-06-100' },
    ],
    visual: {
      image: BOTTLE_IMAGES.vetiverPluie,
      liquidColor: '#2D6961',
      glassTint: '#FBF7E8',
      labelTint: '#F1E9D8',
      labelInk: '#181412',
      labelAccent: '#A67C2E',
      scaleFactor: 1.0,
      cssFilter: 'none',
    },
  },
  {
    id: 'dujardin-07',
    index: 6,
    roman: 'VII',
    name: 'Ambre Vermillon',
    italicWord: 'Vermillon',
    subtitle: 'Molten labdanum resin, Ceylon cinnamon bark, and smoked vanilla',
    family: 'Spiced Amber',
    concentration: 'Extrait de Parfum · 32%',
    year: '2025',
    origin: 'Kerala & Andalusia',
    longevity: '14+ Hours',
    topNotes: ['Cinnamon Bark', 'Red Peppercorn', 'Davana Herb'],
    heartNotes: ['Labdanum Resin', 'Peru Balsam', 'Dried Plum'],
    baseNotes: ['Smoked Vanilla Pod', 'Tolu Resin', 'Sandalwood'],
    storyHeading: 'Cinnabar lacquer glowing beside candle flame.',
    storyLines: [
      'Thick amber resins melted gently with Kerala spice and unsweetened vanilla.',
      'Anchored by dry sandalwood dust and tart plum skin so it never feels cloying.',
      'Our deepest festive signature, radiating quiet warmth.',
    ],
    marqueePhrase:
      'LABDANUM RESIN · CINNAMON BARK · SMOKED VANILLA · MYSORE SANDALWOOD ·',
    tunnelWords: [
      'VERMILLON',
      'LABDANUM',
      'CINNAMON',
      'VANILLA',
      'BALSAM',
      'PLUM',
      'RESIN',
      'EMBER',
    ],
    perfumerNote: 'High natural resin load crafted for evening wear and celebrations.',
    sizes: [
      { ml: 30, price: 580, sku: 'DJ-07-30' },
      { ml: 50, price: 790, sku: 'DJ-07-50' },
      { ml: 100, price: 980, sku: 'DJ-07-100' },
    ],
    visual: {
      image: BOTTLE_IMAGES.ambreVermillon,
      liquidColor: '#B83C18',
      glassTint: '#FBECE8',
      labelTint: '#F0E4D4',
      labelInk: '#181210',
      labelAccent: '#C42B2B',
      scaleFactor: 1.0,
      cssFilter: 'none',
    },
  },
  {
    id: 'dujardin-08',
    index: 7,
    roman: 'VIII',
    name: 'Rajanigandha Crue',
    italicWord: 'Crue',
    subtitle: 'Night-blooming Indian tuberose, green stem, and raw white beeswax',
    family: 'Narcotic Floral',
    concentration: 'Extrait de Parfum · 29%',
    year: '2026',
    origin: 'Coimbatore & Bengal',
    longevity: '12 Hours',
    topNotes: ['Green Tuberose Stem', 'Crushed Basil', 'Bergamot Dew'],
    heartNotes: ['Night Rajanigandha', 'Madurai Jasmine Sambac', 'Orange Blossom'],
    baseNotes: ['Unbleached Beeswax', 'Soft Sandalwood', 'White Musk'],
    storyHeading: 'Cut night-blooming stems laid across chilled marble.',
    storyLines: [
      'Before the white petals turn creamy, the freshly snapped green stem breathes cool dew.',
      'Pairs Tamil Nadu rajanigandha absolute with Madurai jasmine picked at dusk.',
      'Luminous white petals tethered to warm honeyed beeswax.',
    ],
    marqueePhrase:
      'NIGHT RAJANIGANDHA · MADURAI JASMINE · GREEN STEM · WHITE BEESWAX ·',
    tunnelWords: [
      'TUBEROSE',
      'JASMINE',
      'MARBLE',
      'SAMBAC',
      'BEESWAX',
      'PETAL',
      'TWILIGHT',
      'DEW',
    ],
    perfumerNote: 'Harvested after sunset when Indian tuberose blossoms open fully.',
    sizes: [
      { ml: 30, price: 530, sku: 'DJ-08-30' },
      { ml: 50, price: 730, sku: 'DJ-08-50' },
      { ml: 100, price: 920, sku: 'DJ-08-100' },
    ],
    visual: {
      image: BOTTLE_IMAGES.rajanigandhaCrue,
      liquidColor: '#DFC58B',
      glassTint: '#FCF9F0',
      labelTint: '#F2EBD9',
      labelInk: '#1A1613',
      labelAccent: '#5A1620',
      scaleFactor: 1.0,
      cssFilter: 'none',
    },
  },
  {
    id: 'dujardin-09',
    index: 8,
    roman: 'IX',
    name: 'Cuir d’Archive',
    italicWord: 'Archive',
    subtitle: 'Supple suede, Kashmiri saffron thread, and antique folio paper',
    family: 'Leather Spice',
    concentration: 'Extrait de Parfum · 31%',
    year: '2025',
    origin: 'Pampore & Kanpur',
    longevity: '14 Hours',
    topNotes: ['Pampore Saffron', 'Thyme Blossom', 'Bitter Almond'],
    heartNotes: ['Burnished Suede', 'Orris Root', 'Osmanthus Blossom'],
    baseNotes: ['Smoked Guaiac Wood', 'Cistus Resin', 'Amber Wood'],
    storyHeading: 'Bound formula ledgers and burnished saddle leather.',
    storyLines: [
      'Inspired by hand-stitched botanical ledgers kept in our Guwahati studio.',
      'Golden saffron threads melt into apricot-toned osmanthus and soft suede.',
      'Intimate, dry, and deeply patinated over hours on skin.',
    ],
    marqueePhrase:
      'PAMPORE SAFFRON · BURNISHED SUEDE · ORRIS ROOT · GUAIAC WOOD ·',
    tunnelWords: [
      'SAFFRON',
      'SUEDE',
      'LEDGER',
      'OSMANTHUS',
      'GUAIAC',
      'CISTUS',
      'PATINA',
      'ARCHIVE',
    ],
    perfumerNote: 'Rested with toasted cedar staves for velvety drydown depth.',
    sizes: [
      { ml: 30, price: 570, sku: 'DJ-09-30' },
      { ml: 50, price: 780, sku: 'DJ-09-50' },
      { ml: 100, price: 970, sku: 'DJ-09-100' },
    ],
    visual: {
      image: BOTTLE_IMAGES.cuirArchive,
      liquidColor: '#9C4A1A',
      glassTint: '#FAF0E6',
      labelTint: '#EFE4D0',
      labelInk: '#181210',
      labelAccent: '#5A1620',
      scaleFactor: 1.0,
      cssFilter: 'none',
    },
  },
  {
    id: 'dujardin-10',
    index: 9,
    roman: 'X',
    name: 'Cèdre de Cendre',
    italicWord: 'Cendre',
    subtitle: 'Himalayan deodar cedar, hearth ash, and cool violet leaf',
    family: 'Smoky Wood',
    concentration: 'Extrait de Parfum · 28%',
    year: '2026',
    origin: 'Himachal & Assam',
    longevity: '11–13 Hours',
    topNotes: ['Violet Leaf', 'Smoked Assam Black Tea', 'Cypress Needle'],
    heartNotes: ['Himalayan Deodar Cedar', 'Papyrus Reed', 'Nutmeg'],
    baseNotes: ['Hearth Ash Accord', 'Clean Musk', 'Dark Vetiver'],
    storyHeading: 'Cedar shavings swept beside a cooling stone hearth.',
    storyLines: [
      'A stark architectural composition of dry deodar wood, violet leaf, and silver ash.',
      'Stripped of ornament so every grain of Himalayan cedar speaks clearly.',
      'Effortless stillness bottled in heavy faceted crystal.',
    ],
    marqueePhrase:
      'DEODAR CEDAR · SMOKED BLACK TEA · VIOLET LEAF · PAPYRUS REED ·',
    tunnelWords: [
      'DEODAR',
      'ASH',
      'BLACK TEA',
      'VIOLET',
      'PAPYRUS',
      'CYPRESS',
      'HEARTH',
      'GRAIN',
    ],
    perfumerNote: 'Filtered once through raw cotton muslin to preserve wood richness.',
    sizes: [
      { ml: 30, price: 550, sku: 'DJ-10-30' },
      { ml: 50, price: 750, sku: 'DJ-10-50' },
      { ml: 100, price: 950, sku: 'DJ-10-100' },
    ],
    visual: {
      image: BOTTLE_IMAGES.cedreCendre,
      liquidColor: '#69647A',
      glassTint: '#F3EFEA',
      labelTint: '#ECE4D5',
      labelInk: '#181412',
      labelAccent: '#5A1620',
      scaleFactor: 1.0,
      cssFilter: 'none',
    },
  },
];

export const ATELIER_PLATES: AtelierPhotoPlate[] = [
  {
    id: 'plate-01',
    roman: '01',
    title: 'Golden Hour Sillage',
    location: 'Wearing N° I · Sillage d’Ambre',
    caption:
      'A fine mist of sunlit bergamot and toasted clove settling gently on warm skin as late-afternoon shadows drift across plaster.',
    image: storyWearingPerfume,
    fallbackTone: 'linear-gradient(145deg, #8B6334 0%, #2E2118 100%)',
  },
  {
    id: 'plate-02',
    roman: '02',
    title: 'The Pulse-Point Ritual',
    location: 'Applying N° II · Rose Sanglante',
    caption:
      'Two unhurried spritzes across the inner wrist allow the high-concentration extrait to bloom slowly with body warmth.',
    image: storyApplyingWrist,
    fallbackTone: 'linear-gradient(145deg, #5A1620 0%, #2C1215 100%)',
  },
  {
    id: 'plate-03',
    roman: '03',
    title: 'Copper Stills & Hand Blending',
    location: 'Lachit Nagar Atelier · Guwahati',
    caption:
      'Small-batch botanical oils measured drop by drop beside hammered copper alembics, raw Kashmiri saffron, and handwritten formula ledgers.',
    image: storyMakingPerfume,
    fallbackTone: 'linear-gradient(145deg, #744424 0%, #261812 100%)',
  },
  {
    id: 'plate-04',
    roman: '04',
    title: 'Deep Assam Forest Floor',
    location: 'Upper Assam · N° IV Figuier & Sève',
    caption:
      'Born from monsoon moss, crushed fig leaves, and silver-tip white tea—photographed where our green botanicals grow wild.',
    image: storyPerfumeForest,
    fallbackTone: 'linear-gradient(145deg, #27583C 0%, #142B1E 100%)',
  },
  {
    id: 'plate-05',
    roman: '05',
    title: 'Damask Rose & Night Jasmine',
    location: 'Kannauj & Madurai Harvest',
    caption:
      'Dew-kissed crimson damask petals and fragrant white jasmine picked at sunrise to infuse every crimson flacon.',
    image: storyPerfumeFlowers,
    fallbackTone: 'linear-gradient(145deg, #7A1C24 0%, #2B0D12 100%)',
  },
  {
    id: 'plate-06',
    roman: '06',
    title: 'Dusk Courtyard Reserve',
    location: 'Wearing N° V · Oud d’Assam',
    caption:
      'Aged Hojai agarwood and roasted cacao misted onto crisp linen before an evening gathering—rich, dry, and enduring.',
    image: storyManApplying,
    fallbackTone: 'linear-gradient(145deg, #6B4729 0%, #24170F 100%)',
  },
  {
    id: 'plate-07',
    roman: '07',
    title: 'First June Monsoon',
    location: 'Brahmaputra Valley · N° VI Vétiver de Pluie',
    caption:
      'Cool emerald khus roots and wet river slate captured in fine monsoon rain, bottling the stillness after a downpour.',
    image: storyMonsoonRain,
    fallbackTone: 'linear-gradient(145deg, #245750 0%, #102421 100%)',
  },
  {
    id: 'plate-08',
    roman: '08',
    title: 'Wax Seal & Gold Cord',
    location: 'Finishing Table · Guwahati',
    caption:
      'Every numbered flacon is hand-corded in braided antique gold and stamped with our embossed DU JARDIN wax medallion.',
    image: storyWaxSealing,
    fallbackTone: 'linear-gradient(145deg, #8F5B2A 0%, #2F1D10 100%)',
  },
  {
    id: 'plate-09',
    roman: '09',
    title: 'Candlelit Night Tuberose',
    location: 'Bengal & Tamil Nadu · N° VIII Rajanigandha',
    caption:
      'Freshly cut white rajanigandha blossoms laid on cool marble beside raw Indian silk and glowing beeswax candlelight.',
    image: storyNightTuberose,
    fallbackTone: 'linear-gradient(145deg, #BFA67A 0%, #3E3325 100%)',
  },
  {
    id: 'plate-10',
    roman: '10',
    title: 'Lantern-Lit Evening Trail',
    location: 'Wearing N° VII · Ambre Vermillon',
    caption:
      'Warm molten labdanum, cinnamon bark, and smoked vanilla drifting softly across burgundy silk at twilight.',
    image: storyEveningSillage,
    fallbackTone: 'linear-gradient(145deg, #7C1E1B 0%, #2A0B0B 100%)',
  },
];
