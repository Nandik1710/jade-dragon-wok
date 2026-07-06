import heroImage from '../assets/images/hero-spread.png';
import soupImage from '../assets/images/soup.png';
import startersImage from '../assets/images/starters.png';
import noodlesImage from '../assets/images/noodles.png';
import friedRiceImage from '../assets/images/fried-rice.png';
import mainCourseImage from '../assets/images/main-course.png';
import dessertImage from '../assets/images/dessert.png';

export const restaurant = {
  name: 'Jade Dragon Wok',
  tagline: 'Authentic Asian Flavours, Crafted Fresh.',
  rating: 4.8,
  deliveryTime: '25-35 min',
  openNow: true,
  heroImage,
  gstRate: 0.05,
  prepTime: '24-32 min'
};

export const categories = [
  'Soup',
  'Starters',
  'Asian Noodles',
  'Fried Rice',
  'Main Course',
  'Dessert'
];

const descriptions = {
  soup: 'Slow-simmered broth, bright aromatics, and a clean wok-house finish.',
  starter: 'Crisp, tossed, and plated hot with signature Jade Dragon sauces.',
  noodles: 'Springy noodles flash-tossed over high heat with fresh vegetables.',
  rice: 'Fragrant rice wok-fried with balanced seasoning and scallion lift.',
  main: 'Saucy wok classics finished with peppers, onions, and sesame.',
  dessert: 'A warm sweet finish with crunch, cream, and toasted sesame.'
};

export const menuItems = [
  {
    id: 'soup-hot-sour',
    name: 'Dragon Hot & Sour Soup',
    description: descriptions.soup,
    price: 149,
    category: 'Soup',
    veg: true,
    recommended: true,
    spicy: true,
    image: soupImage,
    rating: 4.9,
    popular: true
  },
  {
    id: 'soup-sweet-corn-chicken',
    name: 'Sweet Corn Chicken Soup',
    description: 'Silky chicken broth with sweet corn, egg ribbons, and white pepper.',
    price: 169,
    category: 'Soup',
    veg: false,
    recommended: false,
    spicy: false,
    image: soupImage,
    rating: 4.6,
    popular: false
  },
  {
    id: 'soup-manchow',
    name: 'Crispy Noodle Manchow',
    description: 'Peppery vegetable broth served with crunchy fried noodles.',
    price: 159,
    category: 'Soup',
    veg: true,
    recommended: false,
    spicy: true,
    image: soupImage,
    rating: 4.7,
    popular: true
  },
  {
    id: 'starter-spring-roll',
    name: 'Golden Veg Spring Rolls',
    description: descriptions.starter,
    price: 229,
    category: 'Starters',
    veg: true,
    recommended: true,
    spicy: false,
    image: startersImage,
    rating: 4.8,
    popular: true
  },
  {
    id: 'starter-dumplings',
    name: 'Pan-Seared Chicken Dumplings',
    description: 'Juicy chicken dumplings seared crisp with chili garlic dip.',
    price: 289,
    category: 'Starters',
    veg: false,
    recommended: true,
    spicy: false,
    image: startersImage,
    rating: 4.9,
    popular: true
  },
  {
    id: 'starter-chilli-paneer',
    name: 'Sichuan Chilli Paneer',
    description: 'Cottage cheese tossed with peppers, onions, garlic, and dry red chili.',
    price: 269,
    category: 'Starters',
    veg: true,
    recommended: false,
    spicy: true,
    image: startersImage,
    rating: 4.7,
    popular: false
  },
  {
    id: 'noodles-hakka',
    name: 'Classic Veg Hakka Noodles',
    description: descriptions.noodles,
    price: 249,
    category: 'Asian Noodles',
    veg: true,
    recommended: true,
    spicy: false,
    image: noodlesImage,
    rating: 4.8,
    popular: true
  },
  {
    id: 'noodles-schezwan-chicken',
    name: 'Schezwan Chicken Noodles',
    description: 'Smoky noodles with chicken strips and house Schezwan paste.',
    price: 329,
    category: 'Asian Noodles',
    veg: false,
    recommended: true,
    spicy: true,
    image: noodlesImage,
    rating: 4.9,
    popular: true
  },
  {
    id: 'noodles-chilli-garlic',
    name: 'Chilli Garlic Burnt Noodles',
    description: 'Bold garlic, wok-charred greens, chili oil, and toasted sesame.',
    price: 279,
    category: 'Asian Noodles',
    veg: true,
    recommended: false,
    spicy: true,
    image: noodlesImage,
    rating: 4.6,
    popular: false
  },
  {
    id: 'rice-jade-veg',
    name: 'Jade Veg Fried Rice',
    description: descriptions.rice,
    price: 239,
    category: 'Fried Rice',
    veg: true,
    recommended: false,
    spicy: false,
    image: friedRiceImage,
    rating: 4.6,
    popular: false
  },
  {
    id: 'rice-egg-schezwan',
    name: 'Schezwan Egg Fried Rice',
    description: 'Aromatic rice with egg, scallions, carrots, beans, and chili heat.',
    price: 279,
    category: 'Fried Rice',
    veg: false,
    recommended: true,
    spicy: true,
    image: friedRiceImage,
    rating: 4.7,
    popular: true
  },
  {
    id: 'rice-burnt-garlic-prawn',
    name: 'Burnt Garlic Prawn Rice',
    description: 'Garlic-forward fried rice with prawns, spring onion, and sesame.',
    price: 399,
    category: 'Fried Rice',
    veg: false,
    recommended: true,
    spicy: false,
    image: friedRiceImage,
    rating: 4.8,
    popular: true
  },
  {
    id: 'main-veg-manchurian',
    name: 'Veg Manchurian Gravy',
    description: descriptions.main,
    price: 299,
    category: 'Main Course',
    veg: true,
    recommended: true,
    spicy: false,
    image: mainCourseImage,
    rating: 4.7,
    popular: true
  },
  {
    id: 'main-kung-pao-chicken',
    name: 'Kung Pao Chicken',
    description: 'Chicken tossed with peanuts, peppers, celery, and a glossy chili glaze.',
    price: 379,
    category: 'Main Course',
    veg: false,
    recommended: true,
    spicy: true,
    image: mainCourseImage,
    rating: 4.9,
    popular: true
  },
  {
    id: 'main-thai-basil-tofu',
    name: 'Thai Basil Tofu Wok',
    description: 'Crisp tofu, basil, peppers, and soy-chili sauce with fragrant heat.',
    price: 329,
    category: 'Main Course',
    veg: true,
    recommended: false,
    spicy: true,
    image: mainCourseImage,
    rating: 4.6,
    popular: false
  },
  {
    id: 'dessert-honey-noodles',
    name: 'Honey Sesame Noodles',
    description: descriptions.dessert,
    price: 219,
    category: 'Dessert',
    veg: true,
    recommended: true,
    spicy: false,
    image: dessertImage,
    rating: 4.8,
    popular: true
  },
  {
    id: 'dessert-darsaan',
    name: 'Darsaan with Vanilla Cream',
    description: 'Crispy honey noodles paired with cold vanilla cream and sesame.',
    price: 239,
    category: 'Dessert',
    veg: true,
    recommended: false,
    spicy: false,
    image: dessertImage,
    rating: 4.7,
    popular: false
  },
  {
    id: 'dessert-mango-sago',
    name: 'Mango Coconut Sago',
    description: 'Chilled mango, coconut cream, tapioca pearls, and lime zest.',
    price: 249,
    category: 'Dessert',
    veg: true,
    recommended: true,
    spicy: false,
    image: dessertImage,
    rating: 4.9,
    popular: true
  }
];
