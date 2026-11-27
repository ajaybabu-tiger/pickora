import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// Read .env.local
const envContent = fs.readFileSync(path.resolve('.env.local'), 'utf-8');
const lines = envContent.split('\n');
let supabaseUrl = '';
let supabaseAnonKey = '';

for (const line of lines) {
  const trimmed = line.trim();
  if (trimmed.startsWith('NEXT_PUBLIC_SUPABASE_URL=')) {
    supabaseUrl = trimmed.split('=')[1].trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
  }
  if (trimmed.startsWith('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=') || trimmed.startsWith('NEXT_PUBLIC_SUPABASE_ANON_KEY=')) {
    supabaseAnonKey = trimmed.split('=').slice(1).join('=').trim();
  }
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const SEED_PRODUCTS = [
  {
    id: 'prod-desk-pad',
    slug: 'vegan-leather-dual-sided-desk-mat',
    name: 'Dual-Sided Vegan Leather Desk Mat (90x45cm)',
    tagline: 'Waterproof, reversible desk surface with smooth mouse glide',
    category: 'Tech & Gadgets',
    category_slug: 'tech-gadgets',
    price: 649,
    original_price: 899,
    last_verified_date: '2026-11-20',
    store: 'Amazon India',
    affiliate_url: 'https://www.amazon.in/dp/B08XJZF8QW?tag=usefulfinds-21',
    rating: 4.5,
    rating_count: 3420,
    featured: true,
    trending: true,
    under_999: true,
    editors_pick: true,
    new_arrival: false,
    thumbnail: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A large, tactile desk pad crafted from textured PU leather. Dual-sided with contrasting Forest Green and Warm Sand tones, it protects your desk surface from coffee spills and scratches while providing a smooth, responsive glide for optical mice without needing a separate mousepad.',
    editorial_review: 'Most cheap desk pads either curl at the edges or smell strongly of synthetic plastic. This dual-sided version lies completely flat within 24 hours of unboxing, features subtle stitched edges that prevent fraying, and wipes clean with a damp microfiber cloth. For ₹649, it immediately elevates any study or work desk.',
    specs: {
      Dimensions: '90 cm x 45 cm x 0.2 cm',
      Material: 'Eco-friendly PU Vegan Leather',
      Surface: 'Spill-resistant & anti-slip textured',
      Colorway: 'Forest Green / Warm Sand (Dual Sided)'
    },
    pros: [
      'Dual-colored reversible design gives you two desk aesthetics in one',
      'Wide enough to accommodate a full-size mechanical keyboard and mouse',
      'Waterproof coating repels accidental water and coffee spills',
      'Clean stitched borders prevent edge peeling over time'
    ],
    cons: [
      'Takes 12-24 hours under books to flatten completely out of the roll',
      'Not suitable if you prefer heavy fabric cloth mats for competitive FPS gaming'
    ],
    best_for: [
      'College students setting up a minimal hostel study desk',
      'Remote software engineers wanting an organized, spill-safe workspace'
    ],
    tags: ['desk setup', 'under 999', 'study', 'minimal', 'amazon find'],
    published: true
  },
  {
    id: 'prod-monitor-light-bar',
    slug: 'asymmetric-screen-monitor-light-bar',
    name: 'Asymmetric Optical LED Monitor Light Bar',
    tagline: 'Zero screen glare, touch dimmer & stepless color temperature',
    category: 'Tech & Gadgets',
    category_slug: 'tech-gadgets',
    price: 2199,
    original_price: 2799,
    last_verified_date: '2026-11-22',
    store: 'Amazon India',
    affiliate_url: 'https://www.amazon.in/dp/B09KGL87MN?tag=usefulfinds-21',
    rating: 4.6,
    rating_count: 1840,
    featured: true,
    trending: true,
    under_999: false,
    editors_pick: true,
    new_arrival: false,
    thumbnail: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'An ergonomic monitor-mounted reading light engineered with an asymmetrical optical path. It directs illumination solely onto your keyboard and desk area, casting zero reflection or glare onto the monitor panel. Powered via standard USB Type-C.',
    editorial_review: 'Late night study and coding sessions frequently trigger eye fatigue when standard room lights cast annoying reflections across your screen. This clamp-free counterweight light bar sits securely on curved or flat bezels, frees up valuable desk real estate from clunky lamp bases, and lets you toggle from 2800K warm candlelight to 6500K crisp daylight.',
    specs: {
      Power: '5W USB-C Powered (5V/1A)',
      ColorTemperature: '2800K - 6500K Stepless',
      CRI: 'Ra > 95 for true color reproduction'
    },
    pros: [
      'Eliminates screen glare completely with calibrated asymmetric lens',
      'Saves 100% desk footprint by resting safely atop your monitor',
      'High CRI (>95) prevents eye strain during extended night reading'
    ],
    cons: [
      'Not recommended for ultra-thin laptop displays (meant for external monitors)',
      'Touch controls require a gentle touch to avoid tilting the bar angle'
    ],
    best_for: [
      'Late-night coders and students who share a room and avoid overhead lights',
      'Anyone suffering from screen-reflection eye fatigue'
    ],
    tags: ['lighting', 'desk setup', 'eye care', 'coding', 'productivity'],
    published: true
  },
  {
    id: 'prod-cable-organizer',
    slug: 'magnetic-desktop-cable-organizer-clips',
    name: 'Weighted Magnetic Desktop Cable Organizer (3-Pack)',
    tagline: 'Heavy zinc base with snap-lock magnetic cord clips',
    category: 'Student Essentials',
    category_slug: 'student-essentials',
    price: 499,
    original_price: 699,
    last_verified_date: '2026-11-18',
    store: 'Amazon India',
    affiliate_url: 'https://www.amazon.in/dp/B08VBG88Y1?tag=usefulfinds-21',
    rating: 4.4,
    rating_count: 890,
    featured: false,
    trending: true,
    under_999: true,
    editors_pick: false,
    new_arrival: true,
    thumbnail: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=80'],
    description: 'Keep your USB-C, Lightning, and laptop charger cables anchored exactly where you need them. Features an adhesive-free weighted silicone dock and three neodymium magnetic collars that clip neatly around cables of varying gauges.',
    editorial_review: 'Tired of diving under your hostel bed or desk every time your phone cable falls off the edge? This low-profile magnetic dock uses a reusable micro-suction pad that leaves zero residue on wooden or laminated surfaces. You can click your cable into place with one hand without looking.',
    specs: {
      Material: 'Weighted silicone + Neodymium magnets',
      Compatibility: 'Cables up to 4.2mm diameter'
    },
    pros: [
      'One-handed snap release and docking',
      'Micro-suction base can be rinsed with water to restore stickiness indefinitely',
      'Accommodates thick braided Type-C cables effortlessly'
    ],
    cons: [
      'Extremely thick Thunderbolt 4 cables (above 5mm) will not fit in the collar'
    ],
    best_for: ['Bedside tables and compact study desks', 'Travelers who want organized bedside cables in hotels'],
    tags: ['cables', 'under 999', 'organization', 'minimal'],
    published: true
  },
  {
    id: 'prod-milk-frother',
    slug: 'rechargeable-handheld-milk-frother',
    name: 'Rechargeable High-Torque Handheld Milk Frother',
    tagline: '3-speed stainless steel whisk for cafe-style microfoam in 15 seconds',
    category: 'Kitchen & Everyday Tools',
    category_slug: 'kitchen-everyday-tools',
    price: 599,
    original_price: 899,
    last_verified_date: '2026-11-21',
    store: 'Flipkart',
    affiliate_url: 'https://www.flipkart.com/item/rechargeable-frother?affid=usefulfinds',
    rating: 4.5,
    rating_count: 2150,
    featured: true,
    trending: false,
    under_999: true,
    editors_pick: true,
    new_arrival: false,
    thumbnail: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=80'],
    description: 'Say goodbye to battery replacements. This Type-C rechargeable handheld frother packs an 8,000 to 12,000 RPM motor with two interchangeable food-grade 304 stainless steel attachments: a balloon whisk for eggs and a double-spring spiral for milk frothing.',
    editorial_review: 'Most cheap battery frothers slow down to a crawl when dipped into whole milk or lukewarm oat milk. This rechargeable model maintains torque through dense liquid, producing dense velvet microfoam for cappuccinos, matcha, and protein shakes without leaving lumps.',
    specs: {
      Battery: '1200mAh Built-in Lithium (USB-C Rechargeable)',
      Speeds: '3 Speeds: 8,000 / 10,000 / 12,000 RPM'
    },
    pros: [
      'No need to buy AAA batteries; runs weeks on a single USB-C charge',
      'Powerful enough to blend protein powder and cold-brew foam effortlessly'
    ],
    cons: [
      'Top speed is powerful enough to splash liquid if used in a shallow cup'
    ],
    best_for: ['Home baristas making morning cappuccinos', 'Fitness enthusiasts mixing protein powders'],
    tags: ['coffee', 'kitchen', 'under 999', 'gadget'],
    published: true
  },
  {
    id: 'prod-screen-cleaning-kit',
    slug: '2-in-1-spray-microfiber-screen-cleaner',
    name: 'Pocket 2-in-1 Spray & Wipe Screen Cleaner Block',
    tagline: 'Refillable mist bottle wrapped in washable microfiber shell',
    category: 'Student Essentials',
    category_slug: 'student-essentials',
    price: 349,
    original_price: 499,
    last_verified_date: '2026-11-23',
    store: 'Amazon India',
    affiliate_url: 'https://www.amazon.in/dp/B09M87JHQ2?tag=usefulfinds-21',
    rating: 4.3,
    rating_count: 1420,
    featured: false,
    trending: true,
    under_999: true,
    editors_pick: false,
    new_arrival: false,
    thumbnail: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=1200&q=80'],
    description: 'An ingenious rectangular gadget combining an ammonia-free cleaning spray canister with an integrated, outer microfiber wiping block. Spray once, glide the side over your smartphone or tablet glass, and fingerprints disappear instantly.',
    editorial_review: 'Carrying a separate spray bottle and wrinkled cloth in your college backpack leads to dirty cloths that end up smudging screens worse. This compact lipstick-sized block comes with a transparent protective case so the microfiber exterior stays pristine inside your bag.',
    specs: {
      Dimensions: '9 cm x 2.7 cm x 2.7 cm',
      LiquidCapacity: '15ml Refillable'
    },
    pros: [
      'All-in-one unit: no separate cloth to lose',
      'Leaves zero streaks on MacBook Retina displays and smartphones'
    ],
    cons: ['Microfiber body should be rinsed with water once a month'],
    best_for: ['Smartphone and iPad users', 'College students carrying laptops in busy commutes'],
    tags: ['cleaner', 'under 999', 'screen care', 'pocket tool'],
    published: true
  },
  {
    id: 'prod-vertical-mouse',
    slug: 'ergonomic-wireless-vertical-mouse',
    name: 'Ergonomic 57-Degree Wireless Vertical Mouse',
    tagline: 'Natural handshake angle to relieve wrist strain and carpal fatigue',
    category: 'Tech & Gadgets',
    category_slug: 'tech-gadgets',
    price: 1299,
    original_price: 1799,
    last_verified_date: '2026-11-21',
    store: 'Amazon India',
    affiliate_url: 'https://www.amazon.in/dp/B07BNN8384?tag=usefulfinds-21',
    rating: 4.4,
    rating_count: 3100,
    featured: true,
    trending: true,
    under_999: false,
    editors_pick: true,
    new_arrival: false,
    thumbnail: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=80'],
    description: 'Engineered based on human ergonomics, this wireless vertical mouse places your forearm and wrist into a neutral handshake posture, substantially reducing the muscular pressure exerted during 8+ hours of desk work. Equipped with silent click switches and multi-level DPI adjustments.',
    editorial_review: 'If you spend entire days working in spreadsheets, Figma, or VS Code, standard flat mice force your forearm into continuous pronation. Transitioning to this 57-degree vertical grip takes about 2 days of muscle adaptation, after which wrist soreness noticeably subsides.',
    specs: {
      Connectivity: '2.4GHz USB Dongle + Bluetooth 5.1 Dual Mode',
      DPILevels: '800 / 1200 / 1600 / 2400 DPI',
      Battery: 'Rechargeable 500mAh Lithium'
    },
    pros: [
      'Substantially relieves wrist and forearm strain during long work sessions',
      'Whisper-quiet clicks do not disturb roommates or colleagues'
    ],
    cons: ['Requires 2-3 days to adapt if you have only ever used standard mice'],
    best_for: ['Designers, coders, writers working long daily hours', 'Anyone experiencing wrist fatigue'],
    tags: ['ergonomics', 'workspace', 'productivity', 'health'],
    published: true
  },
  {
    id: 'prod-smart-plug',
    slug: 'wifi-smart-plug-with-energy-monitoring',
    name: '16A Smart Wi-Fi Power Plug with Real-time Energy Monitoring',
    tagline: 'Control geysers, ACs & heaters from smartphone with voice integration',
    category: 'Home & Living',
    category_slug: 'home-living',
    price: 899,
    original_price: 1399,
    last_verified_date: '2026-11-21',
    store: 'Amazon India',
    affiliate_url: 'https://www.amazon.in/dp/B08XJ8P9W2?tag=usefulfinds-21',
    rating: 4.5,
    rating_count: 6400,
    featured: true,
    trending: true,
    under_999: true,
    editors_pick: false,
    new_arrival: false,
    thumbnail: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80'],
    description: 'A 16-Ampere heavy-duty smart socket that connects directly to your home 2.4GHz Wi-Fi without needing an external bridge. Supports Alexa, Google Assistant, schedule timers, and real-time electricity consumption tracking.',
    editorial_review: 'How often have you left for work or college wondering if you forgot to turn off the water heater (geyser) or room heater? This plug lets you verify appliance status from anywhere on 4G, auto-cut power on a countdown timer, and track electricity consumption.',
    specs: {
      Rating: '16A, 3500W Max load',
      Connectivity: '2.4 GHz Wi-Fi'
    },
    pros: ['Handles heavy 16A Indian appliances reliably', 'Built-in energy meter calculates actual power costs'],
    cons: ['Requires 16A large socket'],
    best_for: ['Smart scheduling of geysers and heaters', 'Slashing electricity bills'],
    tags: ['smart home', 'automation', 'energy', 'under 999'],
    published: true
  }
];

async function seed() {
  console.log(`Seeding ${SEED_PRODUCTS.length} products to Supabase...`);
  const { data, error } = await supabase.from('products').upsert(SEED_PRODUCTS);
  if (error) {
    console.error('Seeding error:', error.message);
  } else {
    console.log('Seeding completed successfully!');
  }
}

seed();

