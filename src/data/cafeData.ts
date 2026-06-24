export interface CafeImage {
  id: number;
  src: string;
  alt: string;
  category: 'food' | 'coffee' | 'ambience';
  title: string;
}

export const CAFE_IMAGES: CafeImage[] = [
  { id: 1, src: '/images/unnamed.webp', alt: 'The Viral Cafe Special Brew', category: 'coffee', title: 'Signature Espresso Brew' },
  { id: 2, src: '/images/unnamed (1).webp', alt: 'The Viral Cafe Ambience', category: 'ambience', title: 'Cozy Seating Area' },
  { id: 3, src: '/images/unnamed (2).webp', alt: 'The Viral Cafe Premium Beverage', category: 'coffee', title: 'Iced Caramel Macchiato' },
  { id: 4, src: '/images/unnamed (3).webp', alt: 'The Viral Cafe Interior', category: 'ambience', title: 'Lively Cafe Atmosphere' },
  { id: 5, src: '/images/unnamed (4).webp', alt: 'The Viral Cafe Gourmet Pasta', category: 'food', title: 'Creamy Pesto Pasta' },
  { id: 6, src: '/images/unnamed (5).webp', alt: 'The Viral Cafe Gourmet Burger', category: 'food', title: 'The Ultimate Crispy Burger' },
  { id: 7, src: '/images/unnamed (6).webp', alt: 'The Viral Cafe Aesthetic Setup', category: 'ambience', title: 'Insta-Worthy Decor' },
  { id: 8, src: '/images/unnamed (7).webp', alt: 'The Viral Cafe Platter', category: 'food', title: 'Chef Special Platter' },
  { id: 9, src: '/images/unnamed (8).webp', alt: 'The Viral Cafe Latte Art', category: 'coffee', title: 'Classic Caffè Latte' },
  { id: 10, src: '/images/unnamed (9).webp', alt: 'The Viral Cafe Cozy Vibe', category: 'ambience', title: 'Warm Coffee Lounge' },
  { id: 11, src: '/images/unnamed (10).webp', alt: 'The Viral Cafe Shakes', category: 'coffee', title: 'Decadent Chocolate Shake' },
  { id: 12, src: '/images/unnamed (11).webp', alt: 'The Viral Cafe Dessert', category: 'food', title: 'Loaded Chocolate Waffle' },
];

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  rating: number;
  category: 'coffee' | 'food' | 'dessert';
  image: string;
  tag?: 'Best Seller' | 'Popular' | 'Chef Special' | 'New';
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: 'Classic Caffè Latte',
    description: 'Freshly pulled double shot of espresso topped with silky, textured steamed milk and delicate latte art.',
    price: '₹180',
    rating: 4.8,
    category: 'coffee',
    image: '/images/unnamed (8).webp',
    tag: 'Best Seller'
  },
  {
    id: 2,
    name: 'Iced Caramel Macchiato',
    description: 'Chilled espresso poured over creamy milk, flavored with sweet vanilla syrup and drizzled with buttery caramel sauce.',
    price: '₹220',
    rating: 4.9,
    category: 'coffee',
    image: '/images/unnamed (2).webp',
    tag: 'Popular'
  },
  {
    id: 3,
    name: 'Signature Cold Brew',
    description: 'Slow-steeped coffee beans for 18 hours, presenting a naturally sweet, smooth, and low-acid cold coffee experience.',
    price: '₹190',
    rating: 4.7,
    category: 'coffee',
    image: '/images/unnamed.webp',
    tag: 'Chef Special'
  },
  {
    id: 4,
    name: 'Ultimate Crispy Burger',
    description: 'Crispy fried vegetable patty, house-secret spicy mayo, fresh lettuce, tomatoes, and melting cheese in toasted brioche buns.',
    price: '₹240',
    rating: 4.9,
    category: 'food',
    image: '/images/unnamed (5).webp',
    tag: 'Best Seller'
  },
  {
    id: 5,
    name: 'Creamy Pesto Pasta',
    description: 'Penne pasta tossed in rich basil pesto sauce, fresh cream, roasted garlic, parmesan cheese, and toasted pine nuts.',
    price: '₹290',
    rating: 4.8,
    category: 'food',
    image: '/images/unnamed (4).webp',
    tag: 'New'
  },
  {
    id: 6,
    name: 'Loaded Chocolate Waffle',
    description: 'Freshly baked golden waffle loaded with premium Belgian dark chocolate drizzle, white chocolate chips, and a scoop of vanilla ice cream.',
    price: '₹210',
    rating: 4.9,
    category: 'dessert',
    image: '/images/unnamed (11).webp',
    tag: 'Popular'
  },
  {
    id: 7,
    name: 'Chef Special Platter',
    description: 'A curated selection of our finest finger foods including crispy fries, loaded nachos, garlic bread, and specialty dips.',
    price: '₹340',
    rating: 4.8,
    category: 'food',
    image: '/images/unnamed (7).webp',
    tag: 'Chef Special'
  },
  {
    id: 8,
    name: 'Decadent Chocolate Shake',
    description: 'Creamy double chocolate ice cream blended with premium cocoa powder, milk, and chocolate chunks, topped with whipped cream.',
    price: '₹200',
    rating: 4.7,
    category: 'coffee',
    image: '/images/unnamed (10).webp'
  }
];

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string;
  source: 'Google' | 'Instagram';
}

export const REVIEWS: Testimonial[] = [
  {
    id: 1,
    name: 'Rahul Patel',
    rating: 5,
    comment: 'The vibe here is incredible! Best coffee spot in Ahmedabad. Their espresso is perfectly balanced, and the aesthetics are perfect for my Instagram feed.',
    date: '1 week ago',
    source: 'Google'
  },
  {
    id: 2,
    name: 'Aanya Shah',
    rating: 5,
    comment: 'Absolutely love their Loaded Waffles and Creamy Pesto Pasta! The hygiene and service are outstanding. Extremely cozy sitting areas.',
    date: '2 weeks ago',
    source: 'Google'
  },
  {
    id: 3,
    name: 'Devang Joshi',
    rating: 4,
    comment: 'Great spot to sit and work or hang out with friends. The staff is polite, and the service is super fast. Highly recommend their Iced Macchiato.',
    date: '3 weeks ago',
    source: 'Google'
  },
  {
    id: 4,
    name: 'Nisha Mehta',
    rating: 5,
    comment: 'Everything we ordered was delicious. They maintain great food quality. The environment makes you feel you are in a premium national cafe franchise!',
    date: '1 month ago',
    source: 'Google'
  }
];

export interface StatItem {
  id: number;
  value: string;
  label: string;
  description: string;
}

export const STATS_ITEMS: StatItem[] = [
  { id: 1, value: '4.7 ★', label: 'Google Rating', description: 'From 37+ verified local reviews' },
  { id: 2, value: '1,100+', label: 'Instagram Followers', description: 'Active & engaged local community' },
  { id: 3, value: '25,000+', label: 'Happy Customers', description: 'Served with love in Ahmedabad' },
  { id: 4, value: '100%', label: 'Fresh & Hygienic', description: 'Prepared daily with premium quality' }
];

export interface InstagramPost {
  id: number;
  src: string;
  likes: string;
  comments: string;
  caption: string;
  link: string;
}

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 1,
    src: '/images/unnamed (8).webp',
    likes: '142',
    comments: '18',
    caption: 'Start your morning with our artfully crafted Caffè Latte. ☕✨ #theviralcafe #latteart #ahmedabadcafes',
    link: 'https://instagram.com'
  },
  {
    id: 2,
    src: '/images/unnamed (5).webp',
    likes: '210',
    comments: '29',
    caption: 'Craving something crispy? Try the Ultimate Crispy Burger - toasted buns, melty cheese, and our secret sauce. 🍔🔥 #burgerlove #foodporn',
    link: 'https://instagram.com'
  },
  {
    id: 3,
    src: '/images/unnamed (6).webp',
    likes: '185',
    comments: '24',
    caption: 'Aesthetic corners and good vibes. Have you visited our cozy lounge yet? 📸🤎 #instaworthy #cafeinterior #ahmedabaddiaries',
    link: 'https://instagram.com'
  },
  {
    id: 4,
    src: '/images/unnamed (11).webp',
    likes: '256',
    comments: '42',
    caption: 'Sweet cravings call for Belgium Chocolate Waffles. Waffles loaded with goodness. 🧇🍫 #dessertgoals #sweettooth',
    link: 'https://instagram.com'
  },
  {
    id: 5,
    src: '/images/unnamed (2).webp',
    likes: '198',
    comments: '15',
    caption: 'Beat the heat with our Caramel Macchiato on ice. Perfect blend of sweet caramel & bold espresso. 🧊☕ #icedcoffee #macchiato',
    link: 'https://instagram.com'
  },
  {
    id: 6,
    src: '/images/unnamed (7).webp',
    likes: '223',
    comments: '31',
    caption: 'Perfect platter for your squad! Finger food that keeps the conversations flowing. 🍟🍕 #squadgoals #platterspecial #foodies',
    link: 'https://instagram.com'
  }
];
