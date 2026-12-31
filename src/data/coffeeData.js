import espressoImg from '../assets/images/espresso.jpg'
import americanoImg from '../assets/images/americano.jpg'
import cappuccinoImg from '../assets/images/cappuccino.jpg'
import caffeLatteImg from '../assets/images/caffe-latte.jpg'
import flatWhiteImg from '../assets/images/flat-white.jpg'
import mochaImg from '../assets/images/mocha.jpg'
import macchiatoImg from '../assets/images/macchiato.jpg'
import caramelLatteImg from '../assets/images/caramel-latte.jpg'
import icedCoffeeImg from '../assets/images/iced-coffee.jpg'
import coldBrewImg from '../assets/images/cold-brew.jpg'
import turkishCoffeeImg from '../assets/images/turkish-coffee.jpg'
import hotChocolateImg from '../assets/images/hot-chocolate.jpg'

/**
 * Editable Business Configuration
 * Update these details with your live IKRA SHOP location, contact info, social links,
 * and backend form endpoint before deploying to production.
 */
export const businessInfo = {
  brandName: 'IKRA SHOP',
  tagline: 'Every Cup Tells a Story.',
  address: 'Warta-nabada',
  phone: '+25261 3496099',
  email: 'iqramaxamedcali72@gmail.com',
  hoursSummary: 'Mon–Fri: 7:00 AM – 8:00 PM · Sat–Sun: 8:00 AM – 9:00 PM',
  openingHours: [
    { days: 'Monday – Friday', hours: '7:00 AM – 8:00 PM' },
    { days: 'Saturday', hours: '8:00 AM – 9:00 PM' },
    { days: 'Sunday', hours: '8:00 AM – 7:00 PM' },
  ],
  // Set your real social profile URLs here (leave empty string '' if not active yet)
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    twitter: 'https://x.com',
  },
  // Replace with your live Google Maps embed URL for your storefront
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-74.009%2C40.708%2C-73.996%2C40.716&layer=mapnik',
  // Set a backend / Formspree / Resend endpoint URL to enable live contact form delivery
  contactFormEndpoint: '',
}

export const coffeeCategories = [
  'All Coffee',
  'Hot Coffee',
  'Cold Coffee',
  'Specialty Drinks',
]

/**
 * Editable Coffee Menu (Sample USD prices — easily updatable by the business)
 */
export const coffeeMenu = [
  {
    id: 'espresso',
    name: 'Espresso',
    category: 'Hot Coffee',
    price: 3.5,
    description:
      'A rich, concentrated double shot extracted from our signature medium-dark Arabica roast, crowned with velvety tiger-striped crema.',
    notes: 'Dark Cocoa · Toasted Hazelnut',
    image: espressoImg,
    featured: true,
    popular: true,
    badge: 'Signature',
  },
  {
    id: 'americano',
    name: 'Americano',
    category: 'Hot Coffee',
    price: 3.9,
    description:
      'Double-shot espresso gently lengthened with filtered hot water for a crisp, aromatic, and remarkably smooth cup.',
    notes: 'Roasted Almond · Clean Finish',
    image: americanoImg,
    featured: false,
    popular: false,
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'Hot Coffee',
    price: 4.75,
    description:
      'Equal parts bold espresso, steamed milk, and lush velvety microfoam finished with delicate latte art and a whisper of cocoa.',
    notes: 'Velvety Foam · Balanced Sweetness',
    image: cappuccinoImg,
    featured: true,
    popular: true,
    badge: 'Bestseller',
  },
  {
    id: 'caffe-latte',
    name: 'Caffè Latte',
    category: 'Hot Coffee',
    price: 5.0,
    description:
      'Silky steamed milk poured gracefully over a smooth double espresso, creating a comforting, creamy everyday classic.',
    notes: 'Creamy Milk · Caramel Undertones',
    image: caffeLatteImg,
    featured: false,
    popular: true,
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    category: 'Hot Coffee',
    price: 4.85,
    description:
      'Double ristretto paired with glossy, finely textured microfoam in a compact cup for an espresso-forward, satin finish.',
    notes: 'Bold Espresso · Satin Texture',
    image: flatWhiteImg,
    featured: true,
    popular: false,
    badge: 'Barista Pick',
  },
  {
    id: 'mocha',
    name: 'Mocha',
    category: 'Specialty Drinks',
    price: 5.4,
    description:
      'Single-origin dark chocolate ganache melted into freshly pulled espresso and topped with steamed milk and cocoa dust.',
    notes: '70% Dark Chocolate · Espresso',
    image: mochaImg,
    featured: false,
    popular: true,
  },
  {
    id: 'macchiato',
    name: 'Macchiato',
    category: 'Hot Coffee',
    price: 3.95,
    description:
      'Bold espresso artfully marked with a delicate dollop of sweet steamed microfoam to soften its vibrant roast character.',
    notes: 'Intense · Light Foam',
    image: macchiatoImg,
    featured: false,
    popular: false,
  },
  {
    id: 'caramel-latte',
    name: 'Caramel Latte',
    category: 'Specialty Drinks',
    price: 5.65,
    description:
      'Velvety espresso latte infused with house-made golden caramel sauce and finished with an amber caramel drizzle.',
    notes: 'Salted Caramel · Creamy Roast',
    image: caramelLatteImg,
    featured: true,
    popular: true,
    badge: 'Popular',
  },
  {
    id: 'iced-coffee',
    name: 'Iced Coffee',
    category: 'Cold Coffee',
    price: 4.6,
    description:
      'Chilled specialty coffee poured over crystal-clear ice with optional ribbons of fresh cream for crisp, refreshing clarity.',
    notes: 'Crisp · Bright & Refreshing',
    image: icedCoffeeImg,
    featured: false,
    popular: false,
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    category: 'Cold Coffee',
    price: 5.25,
    description:
      'Coarsely ground specialty beans slow-steeped for 18 hours in cold filtered water, served over a single crystal ice block.',
    notes: 'Low Acidity · Chocolatey Smooth',
    image: coldBrewImg,
    featured: false,
    popular: true,
    badge: '18-Hr Steep',
  },
  {
    id: 'turkish-coffee',
    name: 'Turkish Coffee',
    category: 'Specialty Drinks',
    price: 4.9,
    description:
      'Ultra-finely ground beans slowly brewed in a traditional hammered copper cezve for a fragrant, full-bodied heritage cup.',
    notes: 'Rich Foam · Heritage Craft',
    image: turkishCoffeeImg,
    featured: false,
    popular: false,
    badge: 'Heritage',
  },
  {
    id: 'hot-chocolate',
    name: 'Hot Chocolate',
    category: 'Specialty Drinks',
    price: 4.75,
    description:
      'Decadent melted Belgian dark chocolate whisked with velvety steamed milk and crowned with fine dark chocolate curls.',
    notes: 'Belgian Cocoa · Caffeine-Free',
    image: hotChocolateImg,
    featured: false,
    popular: false,
  },
]

export const additionalServices = [
  {
    id: 'takeaway',
    title: 'Coffee Takeaway',
    description:
      'Precision-crafted specialty coffee prepared promptly in eco-conscious insulated cups so your morning ritual travels effortlessly.',
    tag: 'Daily Service',
  },
  {
    id: 'catering',
    title: 'Coffee Catering',
    description:
      'Bring the full IKRA SHOP espresso bar and expert baristas to corporate summits, weddings, gallery openings, and private events.',
    tag: 'Events & Corporate',
  },
  {
    id: 'special-orders',
    title: 'Special Coffee Orders',
    description:
      'Custom roast profiles, bespoke beverage menus, curated gift boxes, and pre-ordered coffee carafes tailored to your occasion.',
    tag: 'Bespoke Craft',
  },
  {
    id: 'delivery',
    title: 'Coffee Delivery',
    description:
      'Freshly brewed beverages and whole-bean bags delivered with care to your home, studio, or office while preserving peak aroma.',
    tag: 'Local Delivery',
  },
  {
    id: 'group-experiences',
    title: 'Group Coffee Experiences',
    description:
      'Guided cupping sessions, pour-over workshops, and private tasting flights hosted by our head baristas for teams and enthusiasts.',
    tag: 'Tastings & Workshops',
  },
]

export const whyChooseItems = [
  {
    title: 'Premium Coffee Beans',
    description:
      'Ethically sourced, high-elevation specialty Arabica beans roasted in small batches to highlight each origin’s natural sweetness and complexity.',
  },
  {
    title: 'Expert Baristas',
    description:
      'Trained in precision extraction, milk texturing, and sensory calibration so every espresso and pour-over meets international café standards.',
  },
  {
    title: 'Freshly Prepared',
    description:
      'Ground to order moments before brewing—never batched or rushed—capturing vibrant aromatics and rich crema in every single cup.',
  },
  {
    title: 'Comfortable Atmosphere',
    description:
      'Warm walnut interiors, soft natural light, and serene acoustics designed for focused work, unhurried conversations, and quiet mornings.',
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Nadia Al-Mansoor',
    role: 'Creative Director',
    quote:
      'The Flat White at IKRA SHOP is extraordinary—velvety microfoam, balanced espresso notes, and an atmosphere that makes you want to linger all morning.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Daniel Lindqvist',
    role: 'Specialty Coffee Enthusiast',
    quote:
      'You can immediately taste the care in their roasting and water chemistry. Their 18-hour Cold Brew and Turkish Coffee are both genuinely best-in-class.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sofia Benitez',
    role: 'Event Planner',
    quote:
      'We booked IKRA SHOP for a 120-guest design conference. Their mobile espresso bar and warm baristas became the highlight of the entire event.',
    rating: 5,
  },
]

/**
 * Editable Placeholder Statistics for the About Page
 * Replace these sample values with your verified business metrics.
 */
export const aboutStats = [
  {
    label: 'Coffee Varieties',
    value: '12+',
    note: 'Editable placeholder',
  },
  {
    label: 'Happy Customers',
    value: '5,000+',
    note: 'Editable placeholder',
  },
  {
    label: 'Quality Ingredients',
    value: '100%',
    note: 'Editable placeholder',
  },
  {
    label: 'Customer Satisfaction',
    value: '99%',
    note: 'Editable placeholder',
  },
]
