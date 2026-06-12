/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, BeerItem } from './types';

export const BAKERY_IMAGE = '/src/assets/images/artisan_sourdough_bread_1781257002640.jpg';
export const BEER_IMAGE = '/src/assets/images/lark_hill_brewery_beer_1781257018211.jpg';
export const COFFEE_IMAGE = '/src/assets/images/speciality_coffee_pastry_1781257031886.jpg';
export const HERO_IMAGE = '/src/assets/images/old_fire_station_hero_1781256984407.jpg';

// High-Fidelity Coffee Eco Redesign mockups from the screenshot
export const HERO_BARISTA = '/src/assets/images/hero_barista_1781258607792.jpg';
export const ESPRESSO_MASTERPIECE = '/src/assets/images/espresso_masterpiece_1781258623341.jpg';
export const ICED_FAVOURITES = '/src/assets/images/iced_favourites_1781258635591.jpg';
export const ORGANIC_BEANS = '/src/assets/images/organic_beans_1781258647152.jpg';
export const PROMO_DOUBLE_ICED = '/src/assets/images/promo_double_iced_1781258661637.jpg';
export const PROMO_WHIPPED_COCOA = '/src/assets/images/promo_whipped_cocoa_1781258679154.jpg';
export const CROISSANT_COFFEE = '/src/assets/images/croissant_coffee_1781258692014.jpg';
export const COFFEE_BEANS_BG = '/src/assets/images/coffee_beans_bg_1781258706110.jpg';

export const MENU_ITEMS: MenuItem[] = [
  // —— BAKERY ——
  {
    id: 'b1',
    name: 'Artisan Country Sourdough Loaf',
    description: 'Our signature slow-fermented, stoneground wheat country loaf, baked daily on stone hearths. Perfectly crunchy crust and open, Custardy crumb.',
    price: 4.20,
    category: 'bakery',
    tags: ['Best Seller', 'Signature', 'Vegan'],
    stock: 12,
    maxStock: 25,
    isVegan: true,
    isVegetarian: true
  },
  {
    id: 'b2',
    name: 'Five-Grain & Seed Sourdough',
    description: 'Wholesome rye and wheat blend encrusted and packed with toasted sunflower, pumpkin, brown linseed, golden linseed, and sesame seeds.',
    price: 4.60,
    category: 'bakery',
    tags: ['Wheat-Free Option', 'Vegan'],
    stock: 8,
    maxStock: 15,
    isVegan: true,
    isVegetarian: true
  },
  {
    id: 'b3',
    name: 'Rosemary & Sea Salt Focaccia',
    description: 'Pillowy and olive-oil rich, topped with hand-picked rosemary from our campus garden and flaky Maldon sea salt.',
    price: 4.00,
    category: 'bakery',
    tags: ['Fresh Herbs', 'Vegan'],
    stock: 6,
    maxStock: 12,
    isVegan: true,
    isVegetarian: true
  },
  {
    id: 'b4',
    name: 'Signature Cardamom Bun',
    description: 'Swedish-style twisted bun with rich cardamom, light whole-wheat flour, and a crystal sugar glaze. Perfect with espresso.',
    price: 3.20,
    category: 'bakery',
    tags: ['Baker’s Choice', 'Vegetarian'],
    stock: 15,
    maxStock: 30,
    isVegetarian: true
  },
  {
    id: 'b5',
    name: 'Twice-Baked Almond Croissant',
    description: 'Classic flaky pastry filled with house-made frangipane almond cream, topped with sliced toasted almonds and powdered sugar.',
    price: 3.40,
    category: 'bakery',
    tags: ['Rich', 'Vegetarian'],
    stock: 10,
    maxStock: 20,
    isVegetarian: true
  },
  {
    id: 'b6',
    name: 'Sourdough Cinnamon Swirl',
    description: 'Slow-proved layered flaky croissant dough rolled in Vietnamese cinnamon sugar and topped with cream cheese glaze.',
    price: 3.00,
    category: 'bakery',
    tags: ['Sweet', 'Vegetarian'],
    stock: 14,
    maxStock: 22,
    isVegetarian: true
  },

  // —— BREAKFAST ——
  {
    id: 'bf1',
    name: 'Smoked Eggs on Sourdough Toast',
    description: 'Two softly scrambled organic free-range eggs on thickly sliced, buttered Country sourdough, finished with micro herbs and black pepper.',
    price: 6.50,
    category: 'breakfast',
    tags: ['Classic', 'Vegetarian'],
    stock: 50,
    maxStock: 50,
    isVegetarian: true
  },
  {
    id: 'bf2',
    name: 'Sourdough Starter Hotcakes',
    description: 'Fluffy buttermilk hotcakes utilising our wild sourdough starter discard, topped with house berry compote, lavender honey, and salted whipped butter.',
    price: 7.55,
    category: 'breakfast',
    tags: ['Low Waste', 'Vegetarian'],
    stock: 25,
    maxStock: 25,
    isVegetarian: true
  },
  {
    id: 'bf3',
    name: 'Fire House Veggie Hash',
    description: 'Roast potatoes, salted kale, caramelized leeks, mushrooms, roasted tomatoes on grilled sourdough topped with a soft poached egg.',
    price: 9.50,
    category: 'breakfast',
    tags: ['Hearty', 'Vegetarian'],
    stock: 20,
    maxStock: 20,
    isVegetarian: true
  },

  // —— LUNCH ——
  {
    id: 'l1',
    name: 'Lancashire Bomb Grilled Cheese',
    description: 'A decadent combination of local fiery Lancashire Bomb cheese and mature English cheddar, caramelized onion jam, pressed in country sourdough crust.',
    price: 7.80,
    category: 'lunch',
    tags: ['Local Sourced', 'Cozy', 'Vegetarian'],
    stock: 30,
    maxStock: 30,
    isVegetarian: true
  },
  {
    id: 'l2',
    name: 'Cold-Smoked Trout Sourdough Tartine',
    description: 'Thick toasted grain sourdough topped with dill-infused cream cheese, sustainably caught cold-smoked trout, pickled cucumber, and capers.',
    price: 8.90,
    category: 'lunch',
    tags: ['Fresh', 'Seafood'],
    stock: 15,
    maxStock: 15
  },
  {
    id: 'l3',
    name: 'Heritage Tomato & Garden Basil Flatbread',
    description: 'Warm, hand-stretched sourdough flatbread spread with heirloom tomato passata, pulled mozzarella, fresh rocket, and cold-pressed extra virgin olive oil.',
    price: 8.20,
    category: 'lunch',
    tags: ['Vegetarian'],
    stock: 24,
    maxStock: 24,
    isVegetarian: true
  },

  // —— COFFEE ——
  {
    id: 'c1',
    name: 'Flat White (Speciality Roast)',
    description: 'Double ristretto of our signature organic roast coffee from Salford micro-roaster, blended with silky steamed milk.',
    price: 3.20,
    category: 'coffee',
    tags: ['Local Roaster', 'Classic'],
    stock: 100,
    maxStock: 100,
    isVegetarian: true,
    isVegan: false // default, but oat/soy alternatives available
  },
  {
    id: 'c2',
    name: 'Rotating Origin Batch Brew',
    description: 'Light-roasted single origin filter coffee, carefully brewed in batches. Clean, fruit-forward notes that change weekly.',
    price: 2.80,
    category: 'coffee',
    tags: ['Filter Coffee', 'Fruit-Forward'],
    stock: 100,
    maxStock: 100,
    isVegan: true,
    isVegetarian: true
  },
  {
    id: 'c3',
    name: 'Wild Ferment Rose Kombucha',
    description: 'Our in-house brewed live botanical kombucha, naturally sparkling, flavored with organic rose petals and local beetroot.',
    price: 3.50,
    category: 'coffee',
    tags: ['In-House Ferment', 'Probiotics', 'Vegan'],
    stock: 30,
    maxStock: 30,
    isVegan: true,
    isVegetarian: true
  }
];

export const BEER_ITEMS: BeerItem[] = [
  {
    id: 'tap1',
    name: 'Lark Hill Bitter',
    style: 'Traditional Copper Bitter',
    abv: 4.2,
    ibu: 32,
    description: 'A beautifully balanced heritage English bitter. Subtle malty caramel notes coupled with the classical earthy tea-like bitterness of East Kent Goldings hops. Brewed on-site. Very drinkable.',
    tapNum: 1,
    pricePint: 4.60,
    priceHalf: 2.45,
    status: 'House Classic'
  },
  {
    id: 'tap2',
    name: 'Station House Hazy',
    style: 'Double Dry-Hopped New England IPA',
    abv: 6.2,
    ibu: 20,
    description: 'A cloudy, juicy hop bomb exploded with pure Citra and Mosaic dry hops. Intense notes of ripe mango, passionfruit, and candied orange peel with an extremely soft mouthfeel.',
    tapNum: 2,
    pricePint: 5.80,
    priceHalf: 3.00,
    status: 'Freshly Tapped'
  },
  {
    id: 'tap3',
    name: 'Fire Drill Salted Plum Gose',
    style: 'Historical German Sour Porter',
    abv: 3.8,
    ibu: 10,
    description: 'A light, puckeringly tart wheat beer brewed with Himalayan pink salt, crushed coriander seed, and sweet local purple plums. Exquisite refreshing acidity, ideal for summer evenings.',
    tapNum: 3,
    pricePint: 5.20,
    priceHalf: 2.75,
    status: 'Running Low'
  },
  {
    id: 'tap4',
    name: 'Rescued Crust Pale Ale',
    style: 'Upcycled Sourdough Session Pale',
    abv: 4.5,
    ibu: 25,
    description: 'Our pride and joy. Brewed sustainably as part of our closed-loop waste manifesto. We replace 1/3 of the brewing malt with toasted day-old artisan sourdough crusts. Crisp, clean, with a unique savory toasted toast undertone and bright piney Amarillo hops.',
    tapNum: 4,
    pricePint: 4.80,
    priceHalf: 2.55,
    status: 'House Classic',
    organic: true
  },
  {
    id: 'tap5',
    name: 'Irwell Red Cask',
    style: 'Ruby Rye Ale',
    abv: 5.0,
    ibu: 28,
    description: 'Named after Salford’s historical river, this red ale features rye in the grain bill providing a pleasant peppery spiciness, bolstered by roasted barley and vibrant Cascade hops.',
    tapNum: 5,
    pricePint: 5.00,
    priceHalf: 2.65,
    status: 'Freshly Tapped'
  }
];

// Open Hours details based on specifications:
// Tue-Wed: 8am - 4pm
// Thu: 8am - 8pm
// Fri: 8am - 9pm
// Sat: 9am - 4pm
// Sun-Mon: Closed
export const OPEN_HOURS = {
  Tue: { open: 8, close: 16 },
  Wed: { open: 8, close: 16 },
  Thu: { open: 8, close: 20 },
  Fri: { open: 8, close: 21 },
  Sat: { open: 9, close: 16 },
  Sun: null, // Closed
  Mon: null  // Closed
};
