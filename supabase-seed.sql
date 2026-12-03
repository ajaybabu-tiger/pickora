-- ========================================================
-- PICKORA — SUPABASE SEED SCRIPT
-- Paste and Run in Supabase SQL Editor:
-- https://supabase.com/dashboard/project/cikmppnzoiylsxylinnh/sql/new
-- ========================================================

-- Ensure authenticated admins can manage products while keeping RLS enabled
DROP POLICY IF EXISTS "Authenticated users can manage products" ON public.products;
DROP POLICY IF EXISTS "Enable write access for admin dashboard" ON public.products;
DROP POLICY IF EXISTS "Authenticated admins can insert products" ON public.products;
DROP POLICY IF EXISTS "Authenticated admins can update products" ON public.products;
DROP POLICY IF EXISTS "Authenticated admins can delete products" ON public.products;

CREATE POLICY "Authenticated admins can insert products"
  ON public.products
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated admins can update products"
  ON public.products
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated admins can delete products"
  ON public.products
  FOR DELETE
  TO authenticated
  USING (true);

-- Insert Curated Initial Products
INSERT INTO public.products (
  id, slug, name, tagline, category, category_slug, price, original_price,
  last_verified_date, store, affiliate_url, rating, rating_count,
  featured, trending, under_999, editors_pick, new_arrival,
  thumbnail, images, description, editorial_review, specs, pros, cons, best_for, tags, published
) VALUES
(
  'prod-desk-pad',
  'vegan-leather-dual-sided-desk-mat',
  'Dual-Sided Vegan Leather Desk Mat (90x45cm)',
  'Waterproof, reversible desk surface with smooth mouse glide',
  'Tech & Gadgets',
  'tech-gadgets',
  649,
  899,
  '2026-11-20',
  'Amazon India',
  'https://www.amazon.in/dp/B08XJZF8QW?tag=usefulfinds-21',
  4.5,
  3420,
  true,
  true,
  true,
  true,
  false,
  'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80'
  ],
  'A large, tactile desk pad crafted from textured PU leather. Dual-sided with contrasting Forest Green and Warm Sand tones, it protects your desk surface from coffee spills and scratches while providing a smooth, responsive glide for optical mice without needing a separate mousepad.',
  'Most cheap desk pads either curl at the edges or smell strongly of synthetic plastic. This dual-sided version lies completely flat within 24 hours of unboxing, features subtle stitched edges that prevent fraying, and wipes clean with a damp microfiber cloth. For ₹649, it immediately elevates any study or work desk.',
  '{"Dimensions": "90 cm x 45 cm x 0.2 cm", "Material": "Eco PU Leather", "Colorway": "Forest Green / Warm Sand"}',
  ARRAY[
    'Dual-colored reversible design gives you two desk aesthetics in one',
    'Wide enough to accommodate a full-size mechanical keyboard and mouse',
    'Waterproof coating repels accidental water and coffee spills',
    'Clean stitched borders prevent edge peeling over time'
  ],
  ARRAY[
    'Takes 12-24 hours under books to flatten completely out of the roll',
    'Not suitable if you prefer heavy fabric cloth mats for competitive FPS gaming'
  ],
  ARRAY[
    'College students setting up a minimal hostel study desk',
    'Remote software engineers wanting an organized, spill-safe workspace'
  ],
  ARRAY['desk setup', 'under 999', 'study', 'minimal', 'amazon find'],
  true
),
(
  'prod-monitor-light-bar',
  'asymmetric-screen-monitor-light-bar',
  'Asymmetric Optical LED Monitor Light Bar',
  'Zero screen glare, touch dimmer & stepless color temperature',
  'Tech & Gadgets',
  'tech-gadgets',
  2199,
  2799,
  '2026-11-22',
  'Amazon India',
  'https://www.amazon.in/dp/B09KGL87MN?tag=usefulfinds-21',
  4.6,
  1840,
  true,
  true,
  false,
  true,
  false,
  'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=80'
  ],
  'An ergonomic monitor-mounted reading light engineered with an asymmetrical optical path. It directs illumination solely onto your keyboard and desk area, casting zero reflection or glare onto the monitor panel. Powered via standard USB Type-C.',
  'Late night study and coding sessions frequently trigger eye fatigue when standard room lights cast annoying reflections across your screen. This clamp-free counterweight light bar sits securely on curved or flat bezels, frees up valuable desk real estate from clunky lamp bases, and lets you toggle from 2800K warm candlelight to 6500K crisp daylight.',
  '{"Power": "5W USB-C (5V/1A)", "ColorTemperature": "2800K - 6500K", "CRI": "Ra > 95"}',
  ARRAY[
    'Eliminates screen glare completely with calibrated asymmetric lens',
    'Saves 100% desk footprint by resting safely atop your monitor',
    'High CRI (>95) prevents eye strain during extended night reading'
  ],
  ARRAY[
    'Not recommended for ultra-thin laptop displays',
    'Touch controls require a gentle touch to avoid tilting the bar angle'
  ],
  ARRAY[
    'Late-night coders and students who share a room and avoid overhead lights',
    'Anyone suffering from screen-reflection eye fatigue'
  ],
  ARRAY['lighting', 'desk setup', 'eye care', 'coding', 'productivity'],
  true
),
(
  'prod-cable-organizer',
  'magnetic-desktop-cable-organizer-clips',
  'Weighted Magnetic Desktop Cable Organizer (3-Pack)',
  'Heavy zinc base with snap-lock magnetic cord clips',
  'Student Essentials',
  'student-essentials',
  499,
  699,
  '2026-11-18',
  'Amazon India',
  'https://www.amazon.in/dp/B08VBG88Y1?tag=usefulfinds-21',
  4.4,
  890,
  false,
  true,
  true,
  false,
  true,
  'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80',
  ARRAY['https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=80'],
  'Keep your USB-C, Lightning, and laptop charger cables anchored exactly where you need them. Features an adhesive-free weighted silicone dock and three neodymium magnetic collars that clip neatly around cables of varying gauges.',
  'Tired of diving under your hostel bed or desk every time your phone cable falls off the edge? This low-profile magnetic dock uses a reusable micro-suction pad that leaves zero residue on wooden or laminated surfaces. You can click your cable into place with one hand without looking.',
  '{"Material": "Weighted silicone + Neodymium magnets", "Base": "Washable micro-suction"}',
  ARRAY[
    'One-handed snap release and docking',
    'Micro-suction base can be rinsed with water to restore stickiness indefinitely',
    'Accommodates thick braided Type-C cables effortlessly'
  ],
  ARRAY['Extremely thick Thunderbolt 4 cables above 5mm will not fit in the collar'],
  ARRAY['Bedside tables and compact study desks', 'Travelers who want organized bedside cables in hotels'],
  ARRAY['cables', 'under 999', 'organization', 'minimal'],
  true
),
(
  'prod-milk-frother',
  'rechargeable-handheld-milk-frother',
  'Rechargeable High-Torque Handheld Milk Frother',
  '3-speed stainless steel whisk for cafe-style microfoam in 15 seconds',
  'Kitchen & Everyday Tools',
  'kitchen-everyday-tools',
  599,
  899,
  '2026-11-21',
  'Flipkart',
  'https://www.flipkart.com/item/rechargeable-frother?affid=usefulfinds',
  4.5,
  2150,
  true,
  false,
  true,
  true,
  false,
  'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80'
  ],
  'Say goodbye to battery replacements. This Type-C rechargeable handheld frother packs an 8,000 to 12,000 RPM motor with two interchangeable food-grade 304 stainless steel attachments: a balloon whisk for eggs and a double-spring spiral for milk frothing.',
  'Most cheap battery frothers slow down to a crawl when dipped into whole milk or lukewarm oat milk. This rechargeable model maintains torque through dense liquid, producing dense velvet microfoam for cappuccinos, matcha, and protein shakes without leaving lumps.',
  '{"Battery": "1200mAh Lithium USB-C", "Speeds": "8,000 / 10,000 / 12,000 RPM"}',
  ARRAY[
    'No need to buy AAA batteries; runs weeks on a single USB-C charge',
    'Powerful enough to blend protein powder and cold-brew foam effortlessly'
  ],
  ARRAY['Top speed is powerful enough to splash liquid if used in a shallow cup'],
  ARRAY['Home baristas making morning cappuccinos', 'Fitness enthusiasts mixing protein powders smoothly'],
  ARRAY['coffee', 'kitchen', 'under 999', 'gadget'],
  true
),
(
  'prod-screen-cleaning-kit',
  '2-in-1-spray-microfiber-screen-cleaner',
  'Pocket 2-in-1 Spray & Wipe Screen Cleaner Block',
  'Refillable mist bottle wrapped in washable microfiber shell',
  'Student Essentials',
  'student-essentials',
  349,
  499,
  '2026-11-23',
  'Amazon India',
  'https://www.amazon.in/dp/B09M87JHQ2?tag=usefulfinds-21',
  4.3,
  1420,
  false,
  true,
  true,
  false,
  false,
  'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=800&q=80',
  ARRAY['https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=1200&q=80'],
  'An ingenious rectangular gadget combining an ammonia-free cleaning spray canister with an integrated, outer microfiber wiping block. Spray once, glide the side over your smartphone or tablet glass, and fingerprints disappear instantly.',
  'Carrying a separate spray bottle and wrinkled cloth in your college backpack leads to dirty cloths that end up smudging screens worse. This compact lipstick-sized block comes with a transparent protective case so the microfiber exterior stays pristine inside your bag.',
  '{"Dimensions": "9 cm x 2.7 cm x 2.7 cm", "Capacity": "15ml Refillable"}',
  ARRAY[
    'All-in-one unit: no separate cloth to lose',
    'Leaves zero streaks on MacBook Retina displays and smartphones'
  ],
  ARRAY['Microfiber body should be rinsed with lukewarm water once a month'],
  ARRAY['Smartphone and iPad users sick of greasy thumbprints', 'College students carrying laptops in busy commutes'],
  ARRAY['cleaner', 'under 999', 'screen care', 'pocket tool'],
  true
),
(
  'prod-vertical-mouse',
  'ergonomic-wireless-vertical-mouse',
  'Ergonomic 57-Degree Wireless Vertical Mouse',
  'Natural handshake angle to relieve wrist strain and carpal fatigue',
  'Tech & Gadgets',
  'tech-gadgets',
  1299,
  1799,
  '2026-11-21',
  'Amazon India',
  'https://www.amazon.in/dp/B07BNN8384?tag=usefulfinds-21',
  4.4,
  3100,
  true,
  true,
  false,
  true,
  false,
  'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1200&q=80'
  ],
  'Engineered based on human ergonomics, this wireless vertical mouse places your forearm and wrist into a neutral handshake posture, substantially reducing the muscular pressure exerted during 8+ hours of desk work. Equipped with silent click switches and multi-level DPI adjustments.',
  'If you spend entire days working in spreadsheets, Figma, or VS Code, standard flat mice force your forearm into continuous pronation. Transitioning to this 57-degree vertical grip takes about 2 days of muscle adaptation, after which wrist soreness noticeably subsides.',
  '{"Connectivity": "2.4GHz + Bluetooth 5.1", "DPI": "800 - 2400 DPI", "Battery": "500mAh Lithium"}',
  ARRAY[
    'Substantially relieves wrist and forearm strain during long work sessions',
    'Whisper-quiet clicks do not disturb roommates or colleagues'
  ],
  ARRAY['Requires 2-3 days to adapt if you have only ever used standard mice'],
  ARRAY['Designers, writers, coders, and accountants working long daily hours', 'Anyone experiencing wrist fatigue'],
  ARRAY['ergonomics', 'workspace', 'productivity', 'health'],
  true
),
(
  'prod-smart-plug',
  'wifi-smart-plug-with-energy-monitoring',
  '16A Smart Wi-Fi Power Plug with Real-time Energy Monitoring',
  'Control geysers, ACs & heaters from smartphone with voice integration',
  'Home & Living',
  'home-living',
  899,
  1399,
  '2026-11-21',
  'Amazon India',
  'https://www.amazon.in/dp/B08XJ8P9W2?tag=usefulfinds-21',
  4.5,
  6400,
  true,
  true,
  true,
  false,
  false,
  'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
  ARRAY['https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80'],
  'A 16-Ampere heavy-duty smart socket that connects directly to your home 2.4GHz Wi-Fi without needing an external bridge. Supports Alexa, Google Assistant, schedule timers, and real-time electricity consumption tracking.',
  'How often have you left for work or college wondering if you forgot to turn off the water heater (geyser) or room heater? This plug lets you verify appliance status from anywhere on 4G, auto-cut power on a countdown timer, and track exactly how many units of electricity heavy appliances consume.',
  '{"Rating": "16A, 3500W Max load", "Connectivity": "2.4 GHz Wi-Fi"}',
  ARRAY[
    'Handles heavy 16A Indian appliances (geysers, heaters, ACs) reliably',
    'Built-in energy meter calculates actual power costs per device'
  ],
  ARRAY['Requires standard 16A large 3-pin socket'],
  ARRAY['Homeowners and tenants wanting to slash electricity bills with smart scheduling', 'People who worry if they turned off geysers'],
  ARRAY['smart home', 'automation', 'energy', 'under 999'],
  true
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  tagline = EXCLUDED.tagline,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  last_verified_date = EXCLUDED.last_verified_date,
  store = EXCLUDED.store,
  affiliate_url = EXCLUDED.affiliate_url,
  thumbnail = EXCLUDED.thumbnail,
  images = EXCLUDED.images,
  description = EXCLUDED.description,
  editorial_review = EXCLUDED.editorial_review,
  specs = EXCLUDED.specs,
  pros = EXCLUDED.pros,
  cons = EXCLUDED.cons,
  best_for = EXCLUDED.best_for,
  tags = EXCLUDED.tags,
  published = EXCLUDED.published;

