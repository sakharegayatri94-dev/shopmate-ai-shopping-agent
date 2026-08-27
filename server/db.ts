import { Product, UserProfile, Order, CartItem, WishlistItem } from '../src/types';

// Mock Initial Product Database
export const initialProducts: Product[] = [
  // Laptops
  {
    id: 'prod-lap-01',
    name: 'Acer Swift Go 14 OLED (Intel Core i5 13th Gen)',
    brand: 'Acer',
    category: 'laptops',
    subcategory: 'Thin & Light Laptops',
    price: 58990,
    originalPrice: 79999,
    discountPercent: 26,
    rating: 4.6,
    reviewCount: 1420,
    imageUrl: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'High-performance ultraportable laptop equipped with 13th Gen Intel Core i5-13500H, 16GB LPDDR5 RAM, 512GB NVMe SSD, and a stunning 2.8K 90Hz OLED display. Perfect for coding, compilation, and multitasking.',
    specs: {
      processor: 'Intel Core i5-13500H (12 Cores, up to 4.7 GHz)',
      ram: '16GB LPDDR5 4800MHz',
      storage: '512GB PCIe Gen4 NVMe SSD',
      display: '14.0" 2.8K (2880x1800) OLED 90Hz 500nits 100% DCI-P3',
      battery: '65Wh (Up to 9.5 hours), 65W Type-C Fast Charging',
      weight: '1.25 kg',
      os: 'Windows 11 Home + MS Office 2021',
      warranty: '1 Year Onsite + 1 Year Accidental Damage',
      specialFeature: 'Backlit Keyboard, 1440p QHD Webcam, Dual Stereo Speakers with DTS Audio',
    },
    tags: ['coding', 'programming', 'student', 'cse', 'lightweight', 'oled', '16gb ram', 'under 60000'],
    badge: 'AI Recommended',
    pros: ['Vibrant 2.8K OLED display with 100% DCI-P3', 'Powerful 12-core H-series CPU for heavy compilation', 'Ultralight 1.25kg chassis easy for college bags', '16GB fast RAM handle Docker and IDEs smoothly'],
    cons: ['Average speaker bass response', 'RAM is soldered (non-upgradable)'],
    bestFor: 'Computer Science students, software developers, and creators seeking portability and crisp text rendering.',
    whoShouldAvoid: 'Hardcore 3D AAA gamers needing dedicated Nvidia RTX graphics.',
    valueForMoneyScore: 94,
    aiRecommendationScore: 96,
    lowestRecordedPrice: 56990,
    previousPrice: 62490,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 64990 },
      { month: 'Apr', price: 62990 },
      { month: 'May', price: 61490 },
      { month: 'Jun', price: 59990 },
      { month: 'Jul', price: 60490 },
      { month: 'Aug', price: 58990 },
    ],
    reviews: [
      {
        id: 'rev-01',
        userName: 'Aakash Verma',
        rating: 5,
        date: '2026-08-12',
        title: 'Best coding companion for CSE!',
        comment: 'I bought this for my 3rd year CSE projects. VS Code, Docker, and multiple Chrome tabs run without a stutter. The OLED display makes syntax highlighting look incredible.',
        verified: true,
        helpfulCount: 38,
      },
      {
        id: 'rev-02',
        userName: 'Priya Sundaram',
        rating: 4,
        date: '2026-07-28',
        title: 'Super fast, battery is decent',
        comment: 'Great build quality and very light. Gives about 7-8 hours on medium brightness with coding workload.',
        verified: true,
        helpfulCount: 14,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-lap-02',
    name: 'Lenovo IdeaPad Slim 3 15 (AMD Ryzen 7 5700U)',
    brand: 'Lenovo',
    category: 'laptops',
    subcategory: 'Everyday Computing',
    price: 47990,
    originalPrice: 68990,
    discountPercent: 30,
    rating: 4.4,
    reviewCount: 980,
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Reliable 15.6" workhorse equipped with 8-core AMD Ryzen 7 5700U processor, 16GB DDR4 RAM, 512GB SSD, and anti-glare FHD screen. Excellent budget pick for programming and office work.',
    specs: {
      processor: 'AMD Ryzen 7 5700U (8 Cores, 16 Threads, up to 4.3 GHz)',
      ram: '16GB DDR4 3200MHz',
      storage: '512GB M.2 PCIe SSD (Expandable up to 1TB)',
      display: '15.6" FHD (1920x1080) Anti-Glare IPS 300nits',
      battery: '45Wh (Up to 7 hours), Rapid Charge Boost (2hr in 15min)',
      weight: '1.63 kg',
      os: 'Windows 11 Home',
      warranty: '1 Year Premium Care',
      specialFeature: 'Privacy Shutter Camera, Full Numpad Keyboard, Dolby Audio',
    },
    tags: ['budget', 'coding', 'ryzen 7', '16gb ram', 'student', 'under 50000'],
    badge: 'Budget Pick',
    pros: ['8-core CPU handles multitasking effortlessly', 'Expandable storage and comfortable full keyboard', 'Strong thermal management under sustained load'],
    cons: ['Display colors are 45% NTSC (standard for budget)', 'Plastic build around keyboard deck'],
    bestFor: 'Students and budget developers wanting maximum CPU cores under ₹50k.',
    whoShouldAvoid: 'Color-critical graphic designers or video editors.',
    valueForMoneyScore: 92,
    aiRecommendationScore: 90,
    lowestRecordedPrice: 46490,
    previousPrice: 49990,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 52990 },
      { month: 'Apr', price: 51490 },
      { month: 'May', price: 49990 },
      { month: 'Jun', price: 48990 },
      { month: 'Jul', price: 47990 },
      { month: 'Aug', price: 47990 },
    ],
    reviews: [
      {
        id: 'rev-03',
        userName: 'Rohan Mehra',
        rating: 5,
        date: '2026-08-01',
        title: 'Unbeatable value for 8 cores!',
        comment: 'Compiles C++ and Python projects in seconds. 16GB RAM out of the box for under 50k is fantastic.',
        verified: true,
        helpfulCount: 22,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-lap-03',
    name: 'ASUS TUF Gaming F15 (Core i5 11th Gen + RTX 2050)',
    brand: 'ASUS',
    category: 'laptops',
    subcategory: 'Gaming Laptops',
    price: 52990,
    originalPrice: 77990,
    discountPercent: 32,
    rating: 4.5,
    reviewCount: 2310,
    imageUrl: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Rugged military-grade gaming and development laptop with NVIDIA GeForce RTX 2050 4GB GPU, 16GB RAM, 512GB SSD, and 144Hz high-refresh display. Great for game development, ML, and gaming.',
    specs: {
      processor: 'Intel Core i5-11400H (6 Cores, 12 Threads, up to 4.5 GHz)',
      ram: '16GB DDR4 3200MHz (Dual Channel, Upgradable to 32GB)',
      storage: '512GB PCIe 3.0 NVMe SSD + Additional M.2 Slot',
      display: '15.6" FHD 144Hz IPS-level Adaptive-Sync',
      battery: '48Wh (Up to 5 hours standard use)',
      weight: '2.30 kg',
      os: 'Windows 11 Home',
      warranty: '1 Year Manufacturer Warranty',
      specialFeature: 'RGB Backlit Keyboard, MIL-STD-810H Military Standard Toughness, Dual Fan Cooling',
    },
    tags: ['gaming', 'coding', 'gpu', 'machine learning', 'rtx', '144hz', 'under 60000'],
    badge: 'Popular',
    pros: ['Dedicated RTX 2050 GPU for AI/ML and 1080p gaming', '144Hz smooth display', 'Dual-fan cooling with dust cleaning channels', 'Both RAM and SSD are fully upgradable'],
    cons: ['Heavier at 2.3kg with bulky power brick', 'Shorter battery life under load (3-4 hrs)'],
    bestFor: 'College students who want to code, train entry-level ML models, and play games on weekends.',
    whoShouldAvoid: 'Commuters needing all-day battery life without charging.',
    valueForMoneyScore: 91,
    aiRecommendationScore: 92,
    lowestRecordedPrice: 51990,
    previousPrice: 54990,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 56990 },
      { month: 'Apr', price: 55490 },
      { month: 'May', price: 54990 },
      { month: 'Jun', price: 53990 },
      { month: 'Jul', price: 53490 },
      { month: 'Aug', price: 52990 },
    ],
    reviews: [
      {
        id: 'rev-04',
        userName: 'Vikram S.',
        rating: 5,
        date: '2026-07-15',
        title: 'Handles PyTorch & Valorant nicely',
        comment: 'Great budget machine. Upgraded to 32GB RAM easily. Compiles quickly and runs 1080p games at 100+ fps.',
        verified: true,
        helpfulCount: 41,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-lap-04',
    name: 'Apple MacBook Air M2 (8-Core CPU / 8GB / 256GB SSD)',
    brand: 'Apple',
    category: 'laptops',
    subcategory: 'Premium Ultraportables',
    price: 89900,
    originalPrice: 114900,
    discountPercent: 22,
    rating: 4.8,
    reviewCount: 3890,
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Redesigned razor-thin laptop featuring the groundbreaking Apple M2 silicon chip, Liquid Retina display, 1080p FaceTime HD camera, and unprecedented 18-hour battery longevity.',
    specs: {
      processor: 'Apple M2 chip (8-core CPU with 4 performance cores, 8-core GPU)',
      ram: '8GB Unified Memory',
      storage: '256GB High-Speed SSD',
      display: '13.6" Liquid Retina Display (2560x1664) with True Tone, 500 nits',
      battery: '52.6Wh (Up to 18 hours battery life), MagSafe 3 charging',
      weight: '1.24 kg',
      os: 'macOS Sonoma',
      warranty: '1 Year Apple Limited Warranty',
      specialFeature: 'MagSafe 3, Fanless Silent Design, Four-speaker sound system with Spatial Audio',
    },
    tags: ['premium', 'macbook', 'apple', 'battery king', 'lightweight', 'creator', 'coding'],
    badge: 'Best Rated',
    pros: ['Exceptional 16-18 hour real-world battery life', 'Whisper quiet completely fanless architecture', 'Premium aluminum unibody build and trackpad', 'Brilliant color-accurate Liquid Retina screen'],
    cons: ['Base 8GB RAM cannot be upgraded after purchase', 'Supports single external monitor natively'],
    bestFor: 'Professionals, iOS/Web developers, and students wanting unrivaled battery longevity and build quality.',
    whoShouldAvoid: 'Windows-exclusive software users or budget seekers.',
    valueForMoneyScore: 89,
    aiRecommendationScore: 97,
    lowestRecordedPrice: 86990,
    previousPrice: 94900,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 99900 },
      { month: 'Apr', price: 96900 },
      { month: 'May', price: 94900 },
      { month: 'Jun', price: 91900 },
      { month: 'Jul', price: 89900 },
      { month: 'Aug', price: 89900 },
    ],
    reviews: [
      {
        id: 'rev-05',
        userName: 'Tanvi Kapoor',
        rating: 5,
        date: '2026-08-19',
        title: 'Battery is mind-blowing',
        comment: 'I charge it once every 2 days. The trackpad and display are unmatched.',
        verified: true,
        helpfulCount: 52,
      }
    ],
    isDemo: true,
  },

  // Smartphones
  {
    id: 'prod-phone-01',
    name: 'OnePlus Nord CE4 5G (8GB RAM / 128GB)',
    brand: 'OnePlus',
    category: 'smartphones',
    subcategory: 'Mid-Range 5G',
    price: 24999,
    originalPrice: 27999,
    discountPercent: 11,
    rating: 4.5,
    reviewCount: 2840,
    imageUrl: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Dominant all-rounder smartphone featuring Snapdragon 7 Gen 3 processor, 100W SUPERVOOC blazingly fast charging, 5500mAh massive battery, and 50MP Sony LYT-600 OIS camera.',
    specs: {
      processor: 'Qualcomm Snapdragon 7 Gen 3 (4nm, Octa-Core up to 2.63 GHz)',
      ram: '8GB LPDDR4X (with up to 8GB Virtual RAM Expansion)',
      storage: '128GB UFS 3.1 (Expandable up to 1TB microSD)',
      display: '6.7" FHD+ AMOLED 120Hz HDR10+ Aqua Touch',
      battery: '5500 mAh with 100W SUPERVOOC Fast Charger in box (1-100% in 29 mins)',
      camera: 'Rear: 50MP Sony LYT-600 (OIS) + 8MP Ultra-wide; Front: 16MP',
      weight: '186 g',
      os: 'OxygenOS 14.0 based on Android 14 (2 OS Updates guaranteed)',
      warranty: '1 Year Phone + 6 Months Accessories',
      specialFeature: 'Dual Stereo Speakers, IR Blaster, IP54 Water and Dust Resistance',
    },
    tags: ['phone', 'under 25000', '5g', 'fast charging', 'amoled', 'battery king', 'best value'],
    badge: 'AI Recommended',
    pros: ['Lightning fast 100W charging with charger included', 'Huge 5500mAh battery easily lasts 1.5 - 2 days', 'Snappy Snapdragon 7 Gen 3 chip with zero lag', 'Crisp 50MP Sony camera with optical stabilization'],
    cons: ['Plastic back panel', 'No alert slider found on flagship OnePlus models'],
    bestFor: 'Users wanting the most balanced 5G phone under ₹25,000 with blazing charging and smooth UI.',
    whoShouldAvoid: 'Heavy gamers seeking 120fps ultra graphics settings (look for flagship chips).',
    valueForMoneyScore: 96,
    aiRecommendationScore: 98,
    lowestRecordedPrice: 23999,
    previousPrice: 25999,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 26999 },
      { month: 'Apr', price: 25999 },
      { month: 'May', price: 25499 },
      { month: 'Jun', price: 24999 },
      { month: 'Jul', price: 24999 },
      { month: 'Aug', price: 24999 },
    ],
    reviews: [
      {
        id: 'rev-06',
        userName: 'Karthik Raja',
        rating: 5,
        date: '2026-08-14',
        title: 'Best phone under 25k without doubt',
        comment: 'Charges from 10% to 100% in under half an hour. OxygenOS is clean and battery lasts nearly two full days.',
        verified: true,
        helpfulCount: 64,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-phone-02',
    name: 'Nothing Phone (2a) 5G (8GB / 128GB)',
    brand: 'Nothing',
    category: 'smartphones',
    subcategory: 'Design & Clean OS',
    price: 23999,
    originalPrice: 25999,
    discountPercent: 8,
    rating: 4.4,
    reviewCount: 1920,
    imageUrl: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Iconic transparent design with customizable Glyph light interface, MediaTek Dimensity 7200 Pro custom 4nm chip, 50MP + 50MP dual cameras, and bloatware-free Nothing OS.',
    specs: {
      processor: 'MediaTek Dimensity 7200 Pro 5G (4nm, up to 2.8 GHz)',
      ram: '8GB RAM (LPDDR4X)',
      storage: '128GB UFS 2.2',
      display: '6.7" Flexible AMOLED 120Hz (1300 nits peak, 1.07 Billion Colors)',
      battery: '5000 mAh with 45W Fast Charging',
      camera: 'Rear: Dual 50MP (Main OIS + 50MP Ultra-wide 114°); Front: 32MP',
      weight: '190 g',
      os: 'Nothing OS 2.5 on Android 14 (3 years Android updates)',
      warranty: '1 Year Brand Warranty',
      specialFeature: 'Glyph Interface with notification timers, symmetrically uniform slim bezels, IP54',
    },
    tags: ['phone', 'nothing', 'glyph', 'under 25000', 'clean os', 'design'],
    badge: 'Popular',
    pros: ['Cleanest Android software experience with zero bloatware', 'Unique transparent look with LED Glyph lighting', 'Dual 50MP cameras capture crisp daytime shots', '3 years of major OS updates'],
    cons: ['No charger included in the box', 'UFS 2.2 storage is slightly slower than UFS 3.1 competitors'],
    bestFor: 'Design lovers and clean software enthusiasts who hate ads and bloatware.',
    whoShouldAvoid: 'People who want bundled chargers and fastest app install speeds.',
    valueForMoneyScore: 91,
    aiRecommendationScore: 92,
    lowestRecordedPrice: 22999,
    previousPrice: 24999,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 25999 },
      { month: 'Apr', price: 24999 },
      { month: 'May', price: 24499 },
      { month: 'Jun', price: 23999 },
      { month: 'Jul', price: 23999 },
      { month: 'Aug', price: 23999 },
    ],
    reviews: [
      {
        id: 'rev-07',
        userName: 'Siddharth Rao',
        rating: 5,
        date: '2026-08-05',
        title: 'Nothing OS is pure bliss',
        comment: 'Feels like stock Android on steroids. The glyph interface is surprisingly helpful during meetings.',
        verified: true,
        helpfulCount: 29,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-phone-03',
    name: 'Redmi Note 13 Pro 5G (8GB / 128GB)',
    brand: 'Xiaomi',
    category: 'smartphones',
    subcategory: 'Camera Focused',
    price: 24999,
    originalPrice: 28999,
    discountPercent: 14,
    rating: 4.3,
    reviewCount: 3100,
    imageUrl: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Photography powerhouse featuring an ultra-clear 200MP Samsung ISOCELL HP3 camera with OIS, 1.5K 120Hz curved-edge AMOLED display, and 67W turbo charging.',
    specs: {
      processor: 'Snapdragon 7s Gen 2 (4nm, Octa-Core)',
      ram: '8GB LPDDR4X',
      storage: '128GB UFS 2.2',
      display: '6.67" 1.5K (2712x1220) AMOLED 120Hz Dolby Vision 1800nits',
      battery: '5100 mAh with 67W Turbo Charge (67W charger in box)',
      camera: 'Rear: 200MP (OIS) + 8MP Ultra-wide + 2MP Macro; Front: 16MP',
      weight: '187 g',
      os: 'MIUI 14 / Xiaomi HyperOS',
      warranty: '1 Year Warranty',
      specialFeature: 'In-display Fingerprint, Corning Gorilla Glass Victus, IP54',
    },
    tags: ['phone', 'camera', '200mp', 'under 25000', '1.5k display', 'amoled'],
    badge: 'Best Value',
    pros: ['Stunning 1.5K sharp display with Dolby Vision', 'Flagship grade 200MP sensor with 4x in-sensor lossless zoom', 'Gorilla Glass Victus screen protection'],
    cons: ['Some pre-installed apps out of box', 'Processor is moderate for sustained heavy gaming'],
    bestFor: 'Mobile photography lovers and movie streamers wanting the sharpest screen under 25k.',
    whoShouldAvoid: 'Users wanting pure stock Android without custom notifications.',
    valueForMoneyScore: 90,
    aiRecommendationScore: 89,
    lowestRecordedPrice: 23999,
    previousPrice: 25999,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 27999 },
      { month: 'Apr', price: 26999 },
      { month: 'May', price: 25999 },
      { month: 'Jun', price: 25499 },
      { month: 'Jul', price: 24999 },
      { month: 'Aug', price: 24999 },
    ],
    reviews: [
      {
        id: 'rev-08',
        userName: 'Neha Joshi',
        rating: 4,
        date: '2026-07-20',
        title: 'Pictures are shockingly crisp',
        comment: 'The 200MP mode captures unreal details. Screen resolution is sharper than 1080p panels.',
        verified: true,
        helpfulCount: 19,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-phone-04',
    name: 'Samsung Galaxy S24 5G (8GB / 256GB)',
    brand: 'Samsung',
    category: 'smartphones',
    subcategory: 'Flagship AI Phone',
    price: 67999,
    originalPrice: 79999,
    discountPercent: 15,
    rating: 4.8,
    reviewCount: 4500,
    imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Compact flagship smartphone packed with Galaxy AI features (Circle to Search, Live Translate), Armor Aluminum frame, Dynamic AMOLED 2X 120Hz LTPO display, and 7 years of OS updates.',
    specs: {
      processor: 'Exynos 2400 (4nm, Deca-Core) / Snapdragon 8 Gen 3',
      ram: '8GB LPDDR5X',
      storage: '256GB UFS 4.0',
      display: '6.2" FHD+ Dynamic AMOLED 2X 1-120Hz LTPO (2600 nits peak)',
      battery: '4000 mAh with 25W Wired + 15W Wireless Charging',
      camera: 'Rear: 50MP Dual Pixel OIS + 10MP 3x Telephoto OIS + 12MP Ultra-wide; Front: 12MP',
      weight: '167 g (Compact & Lightweight)',
      os: 'One UI 6.1 based on Android 14 (7 Years Guaranteed OS Updates)',
      warranty: '1 Year Brand Warranty',
      specialFeature: 'Galaxy AI, IP68 Water Resistance, Wireless PowerShare, Armor Aluminum',
    },
    tags: ['flagship', 'samsung', 'compact', 'galaxy ai', 'premium', '7 years updates'],
    badge: 'Best Rated',
    pros: ['Ultra-compact 167g size fits easily in one hand', 'Stunning 2600 nits display with 1-120Hz LTPO efficiency', 'Industry leading 7 years of Android OS updates', 'Versatile 3x optical telephoto camera'],
    cons: ['4000mAh battery requires daily evening top-up for heavy users', '25W charging is slower than competitors'],
    bestFor: 'Those who want a no-compromise compact flagship with long-term software support and AI tools.',
    whoShouldAvoid: 'Extreme power users needing 6000mAh monster batteries.',
    valueForMoneyScore: 92,
    aiRecommendationScore: 97,
    lowestRecordedPrice: 65999,
    previousPrice: 72999,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 79999 },
      { month: 'Apr', price: 75999 },
      { month: 'May', price: 72999 },
      { month: 'Jun', price: 69999 },
      { month: 'Jul', price: 68999 },
      { month: 'Aug', price: 67999 },
    ],
    reviews: [
      {
        id: 'rev-09',
        userName: 'Anand K.',
        rating: 5,
        date: '2026-08-16',
        title: 'The best compact phone ever',
        comment: 'Circle to search is so useful. The screen brightness under harsh sunlight is unmatched.',
        verified: true,
        helpfulCount: 77,
      }
    ],
    isDemo: true,
  },

  // Audio & Headphones
  {
    id: 'prod-aud-01',
    name: 'Sony WH-CH720N Wireless Over-Ear ANC Headphones',
    brand: 'Sony',
    category: 'audio',
    subcategory: 'Over-Ear Headphones',
    price: 4990,
    originalPrice: 9990,
    discountPercent: 50,
    rating: 4.6,
    reviewCount: 3420,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Lightweight noise-cancelling headphones powered by the Integrated Processor V1 (from Sony flagship 1000XM5 series). Delivers up to 50 hours of battery life and plush ergonomic earcups for long study sessions.',
    specs: {
      noiseCancellation: 'Dual Noise Sensor with Sony Integrated Processor V1 ANC',
      battery: 'Up to 50 hours (ANC Off) / 35 hours (ANC On), 3 min quick charge = 1 hr playtime',
      weight: '192 g (Ultralight ergonomic build)',
      connectivity: 'Bluetooth 5.2 with Multipoint connection (pair 2 devices simultaneously)',
      driverSize: '30 mm Dynamic Driver with DSEE sound engine',
      microphone: 'Beamforming mic with Precise Voice Pickup technology',
      warranty: '1 Year Comprehensive Sony India Warranty',
      specialFeature: 'Sony Headphones Connect App with 20-level Ambient Sound & Custom EQ',
    },
    tags: ['headphones', 'anc', 'under 5000', 'sony', 'studying', 'battery life', 'lightweight', 'best value'],
    badge: 'AI Recommended',
    pros: ['Flagship V1 chip ANC shuts out fan hum and library chatter', 'Featherlight 192g build with zero clamping fatigue', 'Massive 50 hours battery lasts over a week of study', 'Multipoint connection seamlessly switches between laptop and phone'],
    cons: ['Earcups do not fold inwards (only swivel flat)', 'No 3.5mm passive listening when battery is dead'],
    bestFor: 'Students and remote workers who study/work for 6+ hours daily and need silence under ₹5,000.',
    whoShouldAvoid: 'Sweaty gym workouts (has no formal IPX sweat resistance rating).',
    valueForMoneyScore: 98,
    aiRecommendationScore: 99,
    lowestRecordedPrice: 4790,
    previousPrice: 5490,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 6990 },
      { month: 'Apr', price: 5990 },
      { month: 'May', price: 5490 },
      { month: 'Jun', price: 5290 },
      { month: 'Jul', price: 4990 },
      { month: 'Aug', price: 4990 },
    ],
    reviews: [
      {
        id: 'rev-10',
        userName: 'Divya N.',
        rating: 5,
        date: '2026-08-11',
        title: 'Perfect study headphones for under 5k!',
        comment: 'I use these in my college hostel library. It cancels out ceiling fan hum, AC drone, and whispers completely. So light that I forget I am wearing them.',
        verified: true,
        helpfulCount: 88,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-aud-02',
    name: 'OnePlus Buds 3 TWS with 49dB ANC',
    brand: 'OnePlus',
    category: 'audio',
    subcategory: 'True Wireless Earbuds',
    price: 4999,
    originalPrice: 6499,
    discountPercent: 23,
    rating: 4.5,
    reviewCount: 2650,
    imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Dual-driver acoustic architecture (10.4mm woofer + 6mm tweeter) with Hi-Res LHDC 5.0 audio certification, 49dB active noise cancellation, and sliding volume touch controls.',
    specs: {
      noiseCancellation: '49dB Smart Adaptive Active Noise Cancellation with Transparency',
      battery: '44 hours total playback with case (10 min charge = 7 hours music)',
      weight: '4.8 g per earbud',
      connectivity: 'Bluetooth 5.3 with Google Fast Pair and Dual Connection',
      waterResistance: 'IP55 Water & Sweat Resistant (Earbuds)',
      specialFeature: 'Swipe touch controls for volume, BassWave 2.0 dynamic tuning, 3D Audio',
    },
    tags: ['earbuds', 'tws', 'anc', 'under 5000', 'bass', 'gym', 'oneplus'],
    badge: 'Best Value',
    pros: ['Rich dual-driver sound with separated highs and deep punchy bass', 'Top-tier 49dB ANC cuts deep traffic noise', 'Swipe on stem to adjust volume is super convenient', 'IP55 rating makes them sweatproof for running'],
    cons: ['LHDC high-res codec works best with OnePlus/Oppo phones', 'Case finish attracts minor scratches over time'],
    bestFor: 'Commuters, fitness enthusiasts, and music fans wanting premium dual-driver sound in pocketable form.',
    whoShouldAvoid: 'Those who prefer over-ear earcups over in-ear silicone tips.',
    valueForMoneyScore: 94,
    aiRecommendationScore: 94,
    lowestRecordedPrice: 4799,
    previousPrice: 5299,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 5499 },
      { month: 'Apr', price: 5299 },
      { month: 'May', price: 5199 },
      { month: 'Jun', price: 4999 },
      { month: 'Jul', price: 4999 },
      { month: 'Aug', price: 4999 },
    ],
    reviews: [
      {
        id: 'rev-11',
        userName: 'Gaurav Bhatia',
        rating: 5,
        date: '2026-08-03',
        title: 'Audiophile grade sound for 5000 rs',
        comment: 'The dual drivers make vocals sound crystal clear while bass has real rumble. ANC is top notch.',
        verified: true,
        helpfulCount: 35,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-aud-03',
    name: 'Sony WH-1000XM5 Wireless Industry-Leading ANC Headphones',
    brand: 'Sony',
    category: 'audio',
    subcategory: 'Flagship ANC Headphones',
    price: 26990,
    originalPrice: 34990,
    discountPercent: 23,
    rating: 4.8,
    reviewCount: 5200,
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'The world gold standard for active noise cancellation with 8 microphones, Auto NC Optimizer, LDAC High-Resolution audio, and crystal-clear AI noise-reduction call quality.',
    specs: {
      noiseCancellation: 'Dual Processor (QN1 + V1) with 8 ANC Mics and Auto NC Optimizer',
      battery: '30 hours with ANC (3 min charge = 3 hours playback)',
      weight: '250 g (Soft fit leatherette comfort)',
      connectivity: 'Bluetooth 5.2 with LDAC, AAC, SBC & Multipoint',
      driverSize: '30 mm Carbon Fiber composite dome',
      microphone: '4 Beamforming mics with AI DNN voice isolation algorithm',
      specialFeature: 'Speak-to-Chat, Quick Attention mode, Touch gesture controls',
      warranty: '1 Year Brand Warranty',
    },
    tags: ['premium', 'sony', 'xm5', 'anc king', 'travel', 'audiophile', 'flagship'],
    badge: 'Popular',
    pros: ['Undisputed king of active noise cancellation', 'Best-in-class microphone call quality in noisy cafes', 'Rich, immersive soundstage with LDAC lossless audio', 'Speak-to-chat automatically pauses music when you talk'],
    cons: ['Cannot fold into a compact ball like the older XM4', 'High premium price tag'],
    bestFor: 'Frequent flyers, executives, and audiophiles who want the absolute pinnacle of noise isolation.',
    whoShouldAvoid: 'Shoppers looking for budget options under ₹10,000.',
    valueForMoneyScore: 88,
    aiRecommendationScore: 98,
    lowestRecordedPrice: 24990,
    previousPrice: 28990,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 29990 },
      { month: 'Apr', price: 28990 },
      { month: 'May', price: 27990 },
      { month: 'Jun', price: 26990 },
      { month: 'Jul', price: 26990 },
      { month: 'Aug', price: 26990 },
    ],
    reviews: [
      {
        id: 'rev-12',
        userName: 'Arjun Das',
        rating: 5,
        date: '2026-08-21',
        title: 'Flight noise disappears instantly',
        comment: 'Flew from Delhi to London and felt zero engine fatigue. The noise cancellation is pure magic.',
        verified: true,
        helpfulCount: 94,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-aud-04',
    name: 'boAt Rockerz 450 Pro On-Ear Bluetooth Headphones',
    brand: 'boAt',
    category: 'audio',
    subcategory: 'Budget Wireless',
    price: 1699,
    originalPrice: 3990,
    discountPercent: 57,
    rating: 4.2,
    reviewCount: 8900,
    imageUrl: 'https://images.unsplash.com/photo-1577174881658-0f30ed549adc?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1577174881658-0f30ed549adc?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Pocket-friendly wireless headphones with 40mm drivers delivering signature thumping bass, 70 hours massive playback, and ASAP fast charging.',
    specs: {
      battery: '70 Hours Playback (10 min charge = 10 hours)',
      driverSize: '40 mm boAt Signature Sound Drivers',
      weight: '168 g',
      connectivity: 'Bluetooth v5.0 with AUX cable support',
      specialFeature: 'Dual EQ Modes (Bass & Normal), Foldable Earcups, Built-in Mic',
      warranty: '1 Year Replacement Warranty',
    },
    tags: ['budget', 'under 2000', 'gift', 'boat', 'bass', 'long battery'],
    badge: 'Budget Pick',
    pros: ['Insane 70-hour battery life on a single charge', 'Strong punchy bass for EDM and Bollywood hits', 'Folds flat for compact carrying in bags', 'Under ₹2,000 budget price'],
    cons: ['On-ear design can exert mild pressure on ears after 2 hours', 'Micro-USB or basic plastic buttons'],
    bestFor: 'Casual listeners, teens, and gift-givers seeking maximum battery life under ₹2,000.',
    whoShouldAvoid: 'Audiophiles seeking flat, neutral acoustic balance.',
    valueForMoneyScore: 92,
    aiRecommendationScore: 86,
    lowestRecordedPrice: 1499,
    previousPrice: 1899,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 1999 },
      { month: 'Apr', price: 1899 },
      { month: 'May', price: 1799 },
      { month: 'Jun', price: 1699 },
      { month: 'Jul', price: 1699 },
      { month: 'Aug', price: 1699 },
    ],
    reviews: [
      {
        id: 'rev-13',
        userName: 'Sameer Khan',
        rating: 4,
        date: '2026-07-29',
        title: 'Awesome gift under 2k',
        comment: 'Gifted this to my brother. Battery lasts almost two weeks without plugging in!',
        verified: true,
        helpfulCount: 47,
      }
    ],
    isDemo: true,
  },

  // Smartwatches & Wearables
  {
    id: 'prod-wear-01',
    name: 'CMF by Nothing Watch Pro 2 (1.32" AMOLED)',
    brand: 'CMF by Nothing',
    category: 'wearables',
    subcategory: 'Smartwatches',
    price: 4999,
    originalPrice: 5999,
    discountPercent: 17,
    rating: 4.4,
    reviewCount: 1680,
    imageUrl: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Interchangeable bezel smartwatch with 1.32" high-resolution AMOLED display, built-in multi-system GPS, AI noise-reduction Bluetooth calling, and 11-day battery endurance.',
    specs: {
      display: '1.32" AMOLED 60Hz (466x466) 620 nits with Auto-Brightness',
      battery: '11 Days typical usage / 41 Days power saving mode (305 mAh)',
      connectivity: 'Bluetooth 5.3 with AI Noise Reduction Bluetooth Calling',
      waterResistance: 'IP68 Dust and Water Resistance',
      sensors: 'Heart Rate, SpO2, Sleep, Stress, Multi-System Standalone GPS',
      weight: '48.1 g',
      specialFeature: 'Interchangeable Bezels, Gesture Controls, 120 Sports Modes with Smart Recognition',
      warranty: '1 Year Manufacturer Warranty',
    },
    tags: ['smartwatch', 'under 5000', 'gps', 'amoled', 'calling', 'cmf', 'fitness'],
    badge: 'AI Recommended',
    pros: ['Built-in GPS tracks outdoor runs without carrying your phone', 'Interchangeable outer bezels for customizable style', 'Crisp 60Hz AMOLED screen with auto-brightness', 'Smooth Nothing OS inspired aesthetic UI'],
    cons: ['No third-party app store like WearOS', 'Strap uses proprietary quick release'],
    bestFor: 'Fitness runners and gadget lovers wanting standalone GPS and calling under ₹5,000.',
    whoShouldAvoid: 'Those wanting full Android WearOS with Google Pay and keyboard replies.',
    valueForMoneyScore: 93,
    aiRecommendationScore: 94,
    lowestRecordedPrice: 4799,
    previousPrice: 5299,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 5499 },
      { month: 'Apr', price: 5299 },
      { month: 'May', price: 5199 },
      { month: 'Jun', price: 4999 },
      { month: 'Jul', price: 4999 },
      { month: 'Aug', price: 4999 },
    ],
    reviews: [
      {
        id: 'rev-14',
        userName: 'Manoj Pillai',
        rating: 5,
        date: '2026-08-09',
        title: 'Accurate GPS for morning jogs',
        comment: 'Tracks my 5km run route accurately without taking my heavy phone along. Calling clarity is great.',
        verified: true,
        helpfulCount: 31,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-wear-02',
    name: 'Noise ColorFit Pulse 3 (1.96" TFT Display)',
    brand: 'Noise',
    category: 'wearables',
    subcategory: 'Budget Fitness Watch',
    price: 1599,
    originalPrice: 4999,
    discountPercent: 68,
    rating: 4.2,
    reviewCount: 7800,
    imageUrl: 'https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Affordable smartwatch featuring large 1.96" display, Tru Sync Bluetooth calling, heart rate & SpO2 tracking, 100+ sports modes, and 7-day battery.',
    specs: {
      display: '1.96" TFT LCD (240x282) 550 nits',
      battery: '7 Days typical use / 2 Days with continuous Bluetooth calling',
      connectivity: 'Bluetooth 5.3 (Single-chip Tru Sync calling)',
      waterResistance: 'IP68 Water Resistance',
      sensors: 'Heart Rate, SpO2, Sleep Stage Tracking, Female Health',
      weight: '41 g',
      warranty: '1 Year Noise India Warranty',
    },
    tags: ['budget', 'under 2000', 'gift', 'smartwatch', 'calling', 'fitness'],
    badge: 'Budget Pick',
    pros: ['Very accessible sub-₹2,000 price point', 'Instant Bluetooth calling with dialpad and contacts', 'Large easy-to-read screen for elders and students', 'Decent step and sleep tracking accuracy'],
    cons: ['TFT display rather than deep black AMOLED', 'No onboard GPS (relies on phone GPS)'],
    bestFor: 'Budget shoppers, gifting friends/family, and anyone wanting a first smartwatch under ₹2,000.',
    whoShouldAvoid: 'Serious marathon runners needing independent GPS pacing.',
    valueForMoneyScore: 94,
    aiRecommendationScore: 88,
    lowestRecordedPrice: 1399,
    previousPrice: 1799,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 1999 },
      { month: 'Apr', price: 1899 },
      { month: 'May', price: 1699 },
      { month: 'Jun', price: 1599 },
      { month: 'Jul', price: 1599 },
      { month: 'Aug', price: 1599 },
    ],
    reviews: [
      {
        id: 'rev-15',
        userName: 'Kavita Sen',
        rating: 5,
        date: '2026-08-04',
        title: 'Ideal gift under 2k',
        comment: 'Bought this for my friend on her birthday. She loves the pink strap and calling feature.',
        verified: true,
        helpfulCount: 44,
      }
    ],
    isDemo: true,
  },

  // Lifestyle, Gifts & Accessories
  {
    id: 'prod-gift-01',
    name: 'MI Power Bank 3i 20000mAh (18W Fast Charging)',
    brand: 'Xiaomi',
    category: 'lifestyle-gifts',
    subcategory: 'Tech Essentials',
    price: 1999,
    originalPrice: 2499,
    discountPercent: 20,
    rating: 4.6,
    reviewCount: 9400,
    imageUrl: 'https://images.unsplash.com/photo-1609592426505-18865768007a?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1609592426505-18865768007a?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'High-capacity 20000mAh lithium polymer power bank with triple output ports, dual input ports (Type-C & Micro-USB), 18W fast charging, and advanced 12-layer circuit protection.',
    specs: {
      battery: '20,000 mAh High-density Lithium Polymer',
      connectivity: 'Dual USB-A output + 1 Type-C input/output',
      weight: '434 g',
      specialFeature: '18W Two-Way Fast Charge, Low Power Mode for Smart Bands/Earbuds, 12 Layer Chip Protection',
      warranty: '6 Months Brand Warranty',
    },
    tags: ['gift', 'under 2000', 'power bank', 'travel', 'college essentials', 'battery'],
    badge: 'AI Recommended',
    pros: ['Can charge an iPhone or Galaxy 4-5 times over', 'Charges 3 devices at the same time', 'Low power charging mode for delicate earbuds', 'Rugged scratch-resistant sandstone finish'],
    cons: ['Takes 6-7 hours to fully recharge the 20,000mAh bank', 'A bit heavy to hold in one pocket'],
    bestFor: 'College students, frequent travelers, and a super practical gift for friends under ₹2,000.',
    whoShouldAvoid: 'Those wanting an ultralight mini 5000mAh emergency pocket charger.',
    valueForMoneyScore: 97,
    aiRecommendationScore: 96,
    lowestRecordedPrice: 1899,
    previousPrice: 2199,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 2299 },
      { month: 'Apr', price: 2199 },
      { month: 'May', price: 2099 },
      { month: 'Jun', price: 1999 },
      { month: 'Jul', price: 1999 },
      { month: 'Aug', price: 1999 },
    ],
    reviews: [
      {
        id: 'rev-16',
        userName: 'Abhishek J.',
        rating: 5,
        date: '2026-08-18',
        title: 'Lifesaver during college exams and trips',
        comment: 'Charged my phone, iPad, and earbuds on a weekend trip. Very reliable.',
        verified: true,
        helpfulCount: 56,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-gift-02',
    name: 'Portronics SoundDrum 10W Portable Bluetooth Speaker',
    brand: 'Portronics',
    category: 'lifestyle-gifts',
    subcategory: 'Audio Gifts',
    price: 1499,
    originalPrice: 2999,
    discountPercent: 50,
    rating: 4.3,
    reviewCount: 4200,
    imageUrl: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Compact drum-shaped wireless speaker delivering 10W punchy audio with in-built FM radio, USB pen drive support, Type-C charging, and TWS pairing mode.',
    specs: {
      driverSize: '10W Powerful Acoustic Driver with Bass Radiator',
      battery: 'Up to 9 Hours Playtime (Type-C Fast Charging)',
      connectivity: 'Bluetooth 5.0, FM Radio, USB Flash Drive, 3.5mm AUX',
      waterResistance: 'IPX6 Water Resistant',
      weight: '330 g',
      warranty: '1 Year Replacement Warranty',
    },
    tags: ['gift', 'under 2000', 'speaker', 'music', 'portable', 'budget'],
    badge: 'Budget Pick',
    pros: ['Surprisingly loud 10W sound with deep bass for its compact size', 'TWS support allows pairing two speakers for true stereo', 'Built-in FM radio and USB drive slot', 'Durable fabric weave with IPX6 water resistance'],
    cons: ['Distorts slightly at maximum 100% volume', 'FM reception depends on indoor antenna positioning'],
    bestFor: 'Room listening, hostel hangouts, outdoor picnics, and a delightful gift under ₹1,500.',
    whoShouldAvoid: 'Large outdoor party hosts needing 100W massive sound.',
    valueForMoneyScore: 95,
    aiRecommendationScore: 92,
    lowestRecordedPrice: 1299,
    previousPrice: 1699,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 1899 },
      { month: 'Apr', price: 1699 },
      { month: 'May', price: 1599 },
      { month: 'Jun', price: 1499 },
      { month: 'Jul', price: 1499 },
      { month: 'Aug', price: 1499 },
    ],
    reviews: [
      {
        id: 'rev-17',
        userName: 'Sunita Nair',
        rating: 5,
        date: '2026-08-07',
        title: 'Perfect birthday gift for friend',
        comment: 'Cute drum design, fits in palm, and sound fills an entire bedroom easily.',
        verified: true,
        helpfulCount: 28,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-gift-03',
    name: 'Wipro 16A Smart Wi-Fi Plug with Energy Monitoring',
    brand: 'Wipro',
    category: 'home-tech',
    subcategory: 'Smart Home',
    price: 999,
    originalPrice: 2290,
    discountPercent: 56,
    rating: 4.4,
    reviewCount: 3120,
    imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Control heavy appliances (Geysers, ACs, Heaters, Microwaves) from anywhere using your smartphone or voice via Alexa and Google Assistant. Tracks live electricity consumption.',
    specs: {
      connectivity: '2.4 GHz Wi-Fi (No separate hub required)',
      specialFeature: '16A High-Power Rating, Real-time Power & Unit Consumption Meter, Schedule & Timer',
      warranty: '1 Year Wipro Warranty',
    },
    tags: ['home-tech', 'smart plug', 'under 1000', 'gift', 'alexa', 'energy saving'],
    badge: 'Best Value',
    pros: ['Under ₹1,000 smart automation for geysers and ACs', 'Tracks daily power usage to save on electricity bills', 'Works seamlessly with Google Assistant and Alexa', 'Easy 2-minute Wi-Fi pairing via Wipro Next app'],
    cons: ['Requires 2.4GHz Wi-Fi network (standard in all routers)', '16A large round pin configuration'],
    bestFor: 'Homeowners and tech enthusiasts wanting to automate water heaters and save electricity.',
    whoShouldAvoid: 'Small 6A appliances like phone chargers (use 10A model instead).',
    valueForMoneyScore: 96,
    aiRecommendationScore: 93,
    lowestRecordedPrice: 899,
    previousPrice: 1099,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 1299 },
      { month: 'Apr', price: 1199 },
      { month: 'May', price: 1099 },
      { month: 'Jun', price: 999 },
      { month: 'Jul', price: 999 },
      { month: 'Aug', price: 999 },
    ],
    reviews: [
      {
        id: 'rev-18',
        userName: 'Deepak Ghosh',
        rating: 5,
        date: '2026-07-22',
        title: 'Geyser turns on automatically at 6 AM',
        comment: 'Set a schedule to turn on my geyser for 20 mins every morning. Saves time and electricity.',
        verified: true,
        helpfulCount: 49,
      }
    ],
    isDemo: true,
  },

  // Footwear & Fashion
  {
    id: 'prod-foot-01',
    name: 'Nike Air Zoom Pegasus 40 Daily Running Shoes',
    brand: 'Nike',
    category: 'fashion-footwear',
    subcategory: 'Running & Training',
    price: 7495,
    originalPrice: 10495,
    discountPercent: 28,
    rating: 4.7,
    reviewCount: 3800,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'The iconic workhorse with wings. Features dual Nike Air Zoom units (forefoot and heel), responsive React foam midsole, and single-layer engineered mesh for ultimate daily comfort.',
    specs: {
      material: 'Engineered breathable mesh with midfoot band support',
      specialFeature: 'Dual Zoom Air units + Nike React Foam cushion, Waffle outsole for grip',
      weight: '288 g (Men UK 8)',
      warranty: 'Brand replacement for manufacturing defects',
    },
    tags: ['shoes', 'running', 'daily use', 'nike', 'comfort', 'footwear', 'gym'],
    badge: 'AI Recommended',
    pros: ['Plush React foam reduces knee impact during daily road runs', 'Dual Zoom Air units give lively energy return', 'Engineered mesh breathes well in warm Indian weather', 'Durable rubber outsole lasts 800+ kilometers'],
    cons: ['Fit is slightly snug on wide-footed runners', 'White midsole needs occasional cleaning'],
    bestFor: 'Daily runners, gym goers, walkers, and all-day standing professionals.',
    whoShouldAvoid: 'Trail runners needing deep mud lugs.',
    valueForMoneyScore: 92,
    aiRecommendationScore: 95,
    lowestRecordedPrice: 6995,
    previousPrice: 8495,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 9495 },
      { month: 'Apr', price: 8995 },
      { month: 'May', price: 8495 },
      { month: 'Jun', price: 7995 },
      { month: 'Jul', price: 7495 },
      { month: 'Aug', price: 7495 },
    ],
    reviews: [
      {
        id: 'rev-19',
        userName: 'Rajesh Nair',
        rating: 5,
        date: '2026-08-17',
        title: 'Best daily runner I have owned',
        comment: 'Done 300km so far. My knees feel fresh after 10k runs. Great cushioning.',
        verified: true,
        helpfulCount: 61,
      }
    ],
    isDemo: true,
  },
  {
    id: 'prod-foot-02',
    name: 'Puma Deviate Nitro 2 Daily Training Shoes',
    brand: 'Puma',
    category: 'fashion-footwear',
    subcategory: 'Performance Running',
    price: 6999,
    originalPrice: 13999,
    discountPercent: 50,
    rating: 4.6,
    reviewCount: 1450,
    imageUrl: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Max-cushion road running shoe with NITRO Elite nitrogen-infused foam, PWRPLATE composite carbon fork for propulsion, and industry-best PUMAGRIP rubber traction.',
    specs: {
      material: 'Breathable engineered mesh with PWRTAPE reinforcement',
      specialFeature: 'NITRO Elite superfoam + Carbon Composite PWRPLATE, PUMAGRIP all-weather sole',
      weight: '260 g',
      warranty: 'Standard manufacturer warranty',
    },
    tags: ['shoes', 'running', 'puma', 'carbon plate', 'daily use', 'best value', 'half price'],
    badge: 'Best Value',
    pros: ['50% discount makes a carbon-plated shoe accessible under 7k', 'NITRO foam delivers bouncy trampoline-like spring', 'PUMAGRIP rubber grips wet tarmac and roads flawlessly', 'Great heel collar padding and stability'],
    cons: ['Slightly stiff for very slow casual walking due to internal plate', 'Runs half-size small for some'],
    bestFor: 'Runners aiming for personal records in 5k, 10k, or half-marathons.',
    whoShouldAvoid: 'Casual walkers wanting super soft squishy slip-on shoes.',
    valueForMoneyScore: 96,
    aiRecommendationScore: 94,
    lowestRecordedPrice: 6499,
    previousPrice: 7999,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 8999 },
      { month: 'Apr', price: 7999 },
      { month: 'May', price: 7499 },
      { month: 'Jun', price: 6999 },
      { month: 'Jul', price: 6999 },
      { month: 'Aug', price: 6999 },
    ],
    reviews: [
      {
        id: 'rev-20',
        userName: 'Vikrant Deshmukh',
        rating: 5,
        date: '2026-08-08',
        title: 'Steal deal for carbon-plated shoes',
        comment: 'Shaved 2 minutes off my 10k timing. The bounce from the Nitro foam is real.',
        verified: true,
        helpfulCount: 39,
      }
    ],
    isDemo: true,
  },

  // Gaming
  {
    id: 'prod-game-01',
    name: 'Sony PlayStation 5 Slim Digital Edition (1TB SSD)',
    brand: 'Sony',
    category: 'gaming',
    subcategory: 'Gaming Consoles',
    price: 44990,
    originalPrice: 49990,
    discountPercent: 10,
    rating: 4.9,
    reviewCount: 6200,
    imageUrl: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Slimmer next-generation console with 1TB ultra-fast SSD, ray tracing graphics at up to 120fps in 4K, 3D Audio immersion, and DualSense haptic feedback wireless controller.',
    specs: {
      processor: 'AMD Zen 2 (8 Cores, 3.5 GHz) + RDNA 2 GPU (10.3 TFLOPS)',
      ram: '16GB GDDR6',
      storage: '1TB Ultra-High Speed Custom NVMe SSD (5.5 GB/s raw)',
      display: 'Supports 4K 120Hz TVs, 8K TVs, VRR (HDMI 2.1)',
      specialFeature: 'DualSense Haptic Feedback & Adaptive Triggers, Tempest 3D AudioTech',
      warranty: '1 Year Sony India Warranty',
    },
    tags: ['gaming', 'ps5', 'console', '4k 120fps', 'sony', 'premium'],
    badge: 'AI Recommended',
    pros: ['Ultra-fast SSD loads next-gen games in 2-3 seconds', 'DualSense haptics and adaptive triggers feel revolutionary', 'Exclusive blockbuster library (Spider-Man 2, God of War)', 'Slimmer redesign with full 1TB usable storage'],
    cons: ['Digital version cannot play physical disc games', 'Requires separate vertical stand purchase'],
    bestFor: 'Gamers wanting the definitive AAA gaming experience with cinematic exclusives.',
    whoShouldAvoid: 'Those who have large physical disc collections (choose Disc Edition).',
    valueForMoneyScore: 92,
    aiRecommendationScore: 97,
    lowestRecordedPrice: 42990,
    previousPrice: 46990,
    priceTrend: 'dropping',
    priceHistory: [
      { month: 'Mar', price: 49990 },
      { month: 'Apr', price: 47990 },
      { month: 'May', price: 46990 },
      { month: 'Jun', price: 45990 },
      { month: 'Jul', price: 44990 },
      { month: 'Aug', price: 44990 },
    ],
    reviews: [
      {
        id: 'rev-21',
        userName: 'Shashank G.',
        rating: 5,
        date: '2026-08-15',
        title: 'Graphics look unbelievable on 4K OLED',
        comment: 'Spider-Man 2 in performance mode with ray tracing runs like butter. Load times are non-existent.',
        verified: true,
        helpfulCount: 79,
      }
    ],
    isDemo: true,
  }
];

// Persistent In-Memory State store for Server
class ShopDatabase {
  private products: Product[] = [...initialProducts];
  private users: Map<string, UserProfile> = new Map();
  private userPasswords: Map<string, string> = new Map(); // Simple mock hash storage
  private carts: Map<string, CartItem[]> = new Map();
  private wishlists: Map<string, WishlistItem[]> = new Map();
  private orders: Map<string, Order[]> = new Map();
  private searchHistories: Map<string, string[]> = new Map();

  constructor() {
    // Seed default demo user
    const defaultUser: UserProfile = {
      id: 'usr-default',
      name: 'Gayatri Sakhare',
      email: 'sakharegayatri94@gmail.com',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      joinedDate: '2026-01-15',
      preferences: {
        targetCategory: 'laptops',
        budgetMin: 20000,
        budgetMax: 65000,
        preferredBrands: ['Acer', 'OnePlus', 'Sony', 'Lenovo'],
        mainPurpose: 'Coding & Daily Productivity',
        importantFeatures: ['16GB RAM', 'Active Noise Cancellation', 'OLED Display', 'Fast Charging'],
        qualityPreference: 'balanced-value',
        defaultAiMode: 'best-value',
      },
      savedSearches: ['coding laptop under 60k', 'noise cancelling headphones under 5000', 'phone under 25k'],
      recentlyViewedIds: ['prod-lap-01', 'prod-aud-01', 'prod-phone-01'],
    };

    this.users.set(defaultUser.id, defaultUser);
    this.userPasswords.set('sakharegayatri94@gmail.com', 'password123');

    // Seed default wishlist
    this.wishlists.set(defaultUser.id, [
      { productId: 'prod-lap-01', addedAt: '2026-08-20' },
      { productId: 'prod-aud-01', addedAt: '2026-08-22' },
    ]);

    // Seed default cart
    this.carts.set(defaultUser.id, [
      {
        product: initialProducts[0],
        quantity: 1,
      }
    ]);

    // Seed default order
    this.orders.set(defaultUser.id, [
      {
        id: 'ord-88392',
        date: '2026-08-10',
        items: [
          {
            productId: 'prod-gift-01',
            productName: 'MI Power Bank 3i 20000mAh (18W Fast Charging)',
            price: 1999,
            quantity: 1,
            imageUrl: initialProducts.find(p => p.id === 'prod-gift-01')?.imageUrl || '',
          }
        ],
        subtotal: 1999,
        discount: 0,
        shipping: 0,
        total: 1999,
        status: 'Delivered',
        deliveryAddress: '204, Silicon Greens, Bengaluru, Karnataka - 560100',
        paymentMethod: 'UPI / NetBanking',
      }
    ]);
  }

  // Products
  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: string): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  getProductsByIds(ids: string[]): Product[] {
    return this.products.filter((p) => ids.includes(p.id));
  }

  addReview(productId: string, review: Omit<Product['reviews'][0], 'id' | 'date'>) {
    const product = this.getProductById(productId);
    if (product) {
      const newReview = {
        ...review,
        id: `rev-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
      };
      product.reviews.unshift(newReview);
      product.reviewCount += 1;
      const avg = product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length;
      product.rating = Number(avg.toFixed(1));
      return newReview;
    }
    return null;
  }

  // Users & Auth
  getUser(userId: string): UserProfile | undefined {
    return this.users.get(userId);
  }

  getUserByEmail(email: string): UserProfile | undefined {
    for (const u of this.users.values()) {
      if (u.email.toLowerCase() === email.toLowerCase()) {
        return u;
      }
    }
    return undefined;
  }

  registerUser(name: string, email: string, passwordHash: string): UserProfile {
    const existing = this.getUserByEmail(email);
    if (existing) {
      throw new Error('User with this email already exists');
    }
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name,
      email,
      joinedDate: new Date().toISOString().split('T')[0],
      preferences: {
        preferredBrands: [],
        importantFeatures: [],
        qualityPreference: 'balanced-value',
        defaultAiMode: 'best-value',
      },
      savedSearches: [],
      recentlyViewedIds: [],
    };
    this.users.set(newUser.id, newUser);
    this.userPasswords.set(email.toLowerCase(), passwordHash);
    return newUser;
  }

  verifyUser(email: string, passwordHash: string): UserProfile | null {
    const stored = this.userPasswords.get(email.toLowerCase());
    if (stored && stored === passwordHash) {
      return this.getUserByEmail(email) || null;
    }
    return null;
  }

  updateUserPreferences(userId: string, prefs: Partial<UserProfile['preferences']>): UserProfile | null {
    const user = this.users.get(userId);
    if (user) {
      user.preferences = { ...user.preferences, ...prefs };
      return user;
    }
    return null;
  }

  recordViewedProduct(userId: string, productId: string) {
    const user = this.users.get(userId);
    if (user) {
      user.recentlyViewedIds = [productId, ...user.recentlyViewedIds.filter(id => id !== productId)].slice(0, 10);
    }
  }

  recordSearchQuery(userId: string, query: string) {
    const user = this.users.get(userId);
    if (user && query.trim()) {
      user.savedSearches = [query.trim(), ...user.savedSearches.filter(q => q.toLowerCase() !== query.toLowerCase())].slice(0, 10);
    }
  }

  // Cart
  getCart(userId: string): CartItem[] {
    return this.carts.get(userId) || [];
  }

  addToCart(userId: string, productId: string, quantity = 1): CartItem[] {
    const product = this.getProductById(productId);
    if (!product) return this.getCart(userId);

    const cart = this.getCart(userId);
    const existingIndex = cart.findIndex((item) => item.product.id === productId);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({ product, quantity });
    }
    this.carts.set(userId, cart);
    return cart;
  }

  updateCartQuantity(userId: string, productId: string, quantity: number): CartItem[] {
    let cart = this.getCart(userId);
    if (quantity <= 0) {
      cart = cart.filter((item) => item.product.id !== productId);
    } else {
      const item = cart.find((i) => i.product.id === productId);
      if (item) item.quantity = quantity;
    }
    this.carts.set(userId, cart);
    return cart;
  }

  removeFromCart(userId: string, productId: string): CartItem[] {
    const cart = this.getCart(userId).filter((item) => item.product.id !== productId);
    this.carts.set(userId, cart);
    return cart;
  }

  clearCart(userId: string): CartItem[] {
    this.carts.set(userId, []);
    return [];
  }

  // Wishlist
  getWishlist(userId: string): WishlistItem[] {
    const list = this.wishlists.get(userId) || [];
    return list.map((item) => ({
      ...item,
      product: this.getProductById(item.productId),
    }));
  }

  addToWishlist(userId: string, productId: string): WishlistItem[] {
    const list = this.wishlists.get(userId) || [];
    if (!list.some((item) => item.productId === productId)) {
      list.push({ productId, addedAt: new Date().toISOString().split('T')[0] });
      this.wishlists.set(userId, list);
    }
    return this.getWishlist(userId);
  }

  removeFromWishlist(userId: string, productId: string): WishlistItem[] {
    const list = (this.wishlists.get(userId) || []).filter((item) => item.productId !== productId);
    this.wishlists.set(userId, list);
    return this.getWishlist(userId);
  }

  // Orders
  getOrders(userId: string): Order[] {
    return this.orders.get(userId) || [];
  }

  createOrder(userId: string, orderData: Omit<Order, 'id' | 'date' | 'status'>): Order {
    const userOrders = this.orders.get(userId) || [];
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Processing',
    };
    userOrders.unshift(newOrder);
    this.orders.set(userId, userOrders);
    this.clearCart(userId);
    return newOrder;
  }
}

export const db = new ShopDatabase();
