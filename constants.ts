import { BusinessInfo, DietaryType, MenuItem, Review } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Refections Cafe, Chandigarh",
  address: "First Floor, SCO No. 473 - 474, beside 24 Seven, 35C, Sector 35, Chandigarh, 160022",
  shortAddress: "Sector 35, Chandigarh",
  phone: "+919518408629",
  displayPhone: "095184 08629",
  plusCode: "PQC5+59 Chandigarh",
  rating: 4.5,
  reviewCount: 1005,
  email: "contact@refectionscafe.in",
  coords: {
    lat: 30.7333, // Approx for Sector 35
    lng: 76.7794
  }
};

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  { id: '1', name: 'Loaded Nachos', description: 'Crispy tortilla chips topped with melted cheese, jalapenos, salsa, and sour cream.', price: 345, category: 'Starters', dietary: [DietaryType.VEG], popular: true },
  { id: '2', name: 'Tacos', description: 'Soft shell tacos with fresh salsa, beans, and your choice of filling.', price: 295, category: 'Starters', dietary: [DietaryType.VEG], popular: true },
  { id: '3', name: 'Sauteed Vegetables', description: 'Seasonal vegetables tossed in garlic butter and herbs.', price: 245, category: 'Starters', dietary: [DietaryType.VEGAN, DietaryType.GLUTEN_FREE], popular: false },
  
  // Burgers
  { id: '4', name: 'Veg Burger', description: 'House-made vegetable patty, lettuce, tomato, cheese, and signature sauce.', price: 225, category: 'Burgers', dietary: [DietaryType.VEG], popular: true },
  { id: '5', name: 'Classic Chicken Burger', description: 'Grilled chicken breast with caramelized onions and bbq sauce.', price: 295, category: 'Burgers', dietary: [DietaryType.NON_VEG], popular: false },

  // Pasta
  { id: '6', name: 'Mix Sauce Pasta', description: 'Penne tossed in a perfect blend of creamy bechamel and tangy arabiatta sauce.', price: 375, category: 'Pasta', dietary: [DietaryType.VEG], popular: true },
  { id: '7', name: 'Spaghetti Aglio e Olio', description: 'Traditional olive oil, garlic, chili flakes, and parmesan.', price: 345, category: 'Pasta', dietary: [DietaryType.VEG], popular: false },

  // Mains
  { id: '8', name: 'Thai Red Curry', description: 'Authentic spicy coconut curry served with jasmine rice.', price: 425, category: 'Asian Curries', dietary: [DietaryType.VEGAN, DietaryType.GLUTEN_FREE], popular: true },
  { id: '9', name: 'Steak Cottage Cheese', description: 'Grilled paneer steak served with mashed potatoes and grilled veggies.', price: 395, category: 'Mains', dietary: [DietaryType.VEG, DietaryType.GLUTEN_FREE], popular: true },

  // Beverages
  { id: '10', name: 'Cappuccino', description: 'Espresso with steamed milk foam.', price: 145, category: 'Beverages', dietary: [DietaryType.VEG], popular: false },
  { id: '11', name: 'Hazelnut Frappe', description: 'Cold blended coffee with hazelnut syrup.', price: 195, category: 'Beverages', dietary: [DietaryType.VEG], popular: false },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Malini Basu',
    text: 'Quality Food, outstanding ambience and service, best price, authentic taste. Highly recommend their mix sauce pasta.',
    rating: 5,
    date: '2 months ago',
    source: 'Google'
  },
  {
    id: 'r2',
    author: 'Anil Kumar',
    text: 'We ordered loaded nachos, veg burger, and Thai Red curry. Everything was delicious. A cozy neighborhood cafe.',
    rating: 5,
    date: '3 months ago',
    source: 'Google'
  },
  {
    id: 'r3',
    author: 'Neha Attri',
    text: 'Steak cottage cheese is so filling! The ambience is warm and the staff is very polite. LGBTQ+ friendly space.',
    rating: 4,
    date: '11 weeks ago',
    source: 'Google'
  }
];

export const CATEGORIES = [
  'All',
  'Starters',
  'Mains',
  'Burgers',
  'Pasta',
  'Asian Curries',
  'Beverages'
];

export const IMAGES = {
  hero: "https://picsum.photos/seed/cafehero1/1920/1080",
  about: "https://picsum.photos/seed/cafeinterior/800/600",
  food1: "https://picsum.photos/seed/nachos/600/600",
  food2: "https://picsum.photos/seed/burger/600/600",
  food3: "https://picsum.photos/seed/pasta/600/600",
  food4: "https://picsum.photos/seed/curry/600/600",
  ambience1: "https://picsum.photos/seed/ambience1/800/600",
  ambience2: "https://picsum.photos/seed/ambience2/800/600",
  ambience3: "https://picsum.photos/seed/ambience3/800/600",
};