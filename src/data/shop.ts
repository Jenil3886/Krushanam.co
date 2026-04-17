export type ProductCategory = 'saree' | 'fusion' | 'accessory' | 'archive';

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  collectionLabel: string;
  category: ProductCategory;
  fabric: string;
  color: string;
  price: number;
  image: string;
  description: string;
  badge?: string;
  sizes?: string[];
};

export type Order = {
  id: string;
  productId: string;
  status: string;
  eta: string;
  note: string;
};

export type Profile = {
  name: string;
  email: string;
  phone: string;
  address: string;
  memberSince: string;
  palette: string[];
  styleNarrative: string;
  measurements: Record<string, string>;
};

export const products: Product[] = [
  {
    id: 'crimson-heirloom',
    name: 'The Crimson Heirloom',
    subtitle: 'Handwoven Banarasi',
    collectionLabel: 'Limited Archive Collection',
    category: 'saree',
    fabric: 'Mulberry Silk',
    color: 'Crimson',
    price: 185000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBj7sncV6mO7jXFOMaXeF8O4_lBUYZ-JPxPhXXQh26kO_AUD7H5eMckTGLZlbUEo7Yy84oHMW-X7wZaPcKtUfDjSNNXXfzAIl9DIogy454SJmW6U_n9vVt8NJC4AeCtGNuztxNBrvqBHQiMoH_qSHA69SUkDzVKOkjiQEP3csDAC2a9fhxJ1j9JkN60bGPPx2HwfAFcVxgAXdIg8LZRQC73xL4EVe500XoRjes4XildlTDvUUJ-KJULlPRf02hcCMZRXZFEHDJslGKQ',
    description: 'A ceremonial Banarasi silk drape with heritage zari motifs and a dramatic archival fall.',
    badge: 'New Arrival',
    sizes: ['Standard 5.5m', 'Custom 6.0m'],
  },
  {
    id: 'forest-emerald-drape',
    name: 'Forest Emerald Drape',
    subtitle: 'Kanchipuram Silk',
    collectionLabel: 'Everyday Luxe',
    category: 'saree',
    fabric: 'Kanchipuram Silk',
    color: 'Emerald',
    price: 89000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMExJK1RmkBtzMhsfI4FvvNlUg-UMbP6aTX499b7R1jQUXbAKI2WtnPhFjxcqSGYDSUQbvbE7WBW6ybO5E66AeRs743Yn0LMq-xkdBYU76FJufIGRaAhcYso8f-mGutkSg1xg5h1FJ2J5jd6vsfymGntL1a-660d4Zhi1ic8lHIitN0ymw365MHZzaJSbi17xHk9qrDCjeKRL88IARnxFfKc9DcaHolv6ISXORo3CJSnv89adsuUgq-6EwDv1hfhhTcELls4LpaOU8',
    description: 'A jewel-toned silk saree designed for gallery evenings and intimate festive dinners.',
    sizes: ['Standard 5.5m', 'Custom 6.0m'],
  },
  {
    id: 'champagne-gold-leaf',
    name: 'Champagne Gold Leaf',
    subtitle: 'Zari Organza',
    collectionLabel: 'Evening Edit',
    category: 'saree',
    fabric: 'Organza',
    color: 'Gold',
    price: 64500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4Abe9CDxTnA4va9ZhbBCRLUdAOfPxKtrTixuo-TudvlyRt0c0mYZ6AMziZN-Wex1YTrH3NIREZCzLv8MEdNjuqHZ7VI1eGBFg3nZBUnz-DhuLAqGJJ8XHXKAZW2-jzz8tsMLwCjnCL1OZj-hE-G0HKnb4ZMZKW7APZ_KNEGtM2xjtLkZQVwXL8OgDcfjmxoXP2L3DfHJrC9JaS76oHJ0w1VNZKbnDDB9FvMj236IFYsqnePtRTpoSdc6-yaevBd5QNNKQzvMoLS1h',
    description: 'Light organza with a soft metallic sheen and a restrained heirloom border.',
    sizes: ['Standard 5.5m', 'Custom 6.0m'],
  },
  {
    id: 'nocturnal-blue-silk',
    name: 'Nocturnal Blue Silk',
    subtitle: 'Chanderi Heritage',
    collectionLabel: 'Private Archive',
    category: 'saree',
    fabric: 'Fine Chanderi',
    color: 'Blue',
    price: 112000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD23NAQOMA02ZRvjdd3o80HnMEzn4l5H7o9HVV64YmK1-azuqhww00mKhXojQmJ5z8YjEsWGtNqgkfkeI9AxaaMfcii2gMRn_NLPOIclDgoN0jDbHL1Shwy70tJBG67G9FAcEQ0473_rcWaLjS8Xpw9wqakZ3qVWoBthqLuUyFgsORwzYooZtMx4XIUJBphjYh5vUpZyax_4-sqXsbOcW971LudNwmKZIpx7uJii2r7hkySiW6ODFZ0dUdmElGkHUX-NSvx1RKhzhCT',
    description: 'A dark-toned Chanderi with discreet shimmer built for understated formal dressing.',
    sizes: ['Standard 5.5m', 'Custom 6.0m'],
  },
  {
    id: 'ivory-pearl-loom',
    name: 'Ivory Pearl Loom',
    subtitle: 'Tussar Silk',
    collectionLabel: 'Summer Ceremony',
    category: 'saree',
    fabric: 'Tussar Silk',
    color: 'Cream',
    price: 48000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBe-awgthsBNsHckp95hiGHzE_X3vj1bMm9uR6Q6-Z01phkEV5AQRGqof-js28OxqHfY6OK9hRK9kmUW3gqh8dU7QtDVTq0LkDjisLKgX-VdpojCc4iseHCwU-AkJ9JMBhx1L6O-naqEdA1GLewc3T45NnGyKsgNEPsmKOqt9qTu-UcDi622KIJV20j78S1J9h6TXYaVfE923PkvQ3QzUz6ygMnfbGVn-PmV5DJF_7nyo_o5X-ikwHfSjyZFWXoxCFyuAe-CnOOeNYC',
    description: 'An airy tussar silk drape for daytime rituals, receptions, and modern bridal trousseaux.',
    sizes: ['Standard 5.5m', 'Custom 6.0m'],
  },
  {
    id: 'petal-rose-embroidery',
    name: 'Petal Rose Embroidery',
    subtitle: 'Summer Organza',
    collectionLabel: 'Resort Edit',
    category: 'saree',
    fabric: 'Organza',
    color: 'Rose',
    price: 55900,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBo12tChxrwHeMlsB9Rm22rSs_6LN5G_sxSAQnaV8pAoeDVivpmRb6X54U4dNlADvOdWR24hB023-2LROmB2FgEc6hyXKokEoFbsq9kh1JkEE356KqtLKe1fK2qawHEsjjsDAZVwKrHnpZa5IX9xmBjmhmEiI3b6kSOoRQysi7aiPjpzWBQ5dpTNi_2AhMTkuYuvBLZOBRJSWKTAF00GreQZp8TcCZjBd-ay0xI2dL49WzVGLucxCn2KLN6FL0PbkGaqnKguLOccmaX',
    description: 'A pastel organza with delicate tonal embroidery and a fluid celebratory silhouette.',
    sizes: ['Standard 5.5m', 'Custom 6.0m'],
  },
  {
    id: 'architectural-banarasi-corset',
    name: 'Architectural Banarasi Corset',
    subtitle: 'Charcoal & Antique Gold',
    collectionLabel: 'Fusion Atelier 24',
    category: 'fusion',
    fabric: 'Raw Silk',
    color: 'Charcoal',
    price: 32500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3cQnvUJi31Pd1BJjwFfNJd4PqDlzPlRyhWnDO4xRIt5qIU4t18v64_ipEIYfV-M9YC5x1TJIe6kARHZqBTgmiy1LJqAI7AqOFmupuAEkZzOrEqUyfxUqpGkN0BfHl26RheRTUPY3vUb0bzUphrhakSbcjvM0pmI9FAg7K5eU-oKW-FWAD03cerEdekOsjm8-R5slNzLKw3VNEZBT7dz_PLmN0tMifke4Fj7F_7hHPoKo-l2rvjI0VQKmbFYY4J9OqRdoYhCzF2Xku',
    description: 'A structured corset that translates handloom craft into a sharp modern silhouette.',
    badge: 'New Archive',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'origami-drape-skirt',
    name: 'The Origami Drape Skirt',
    subtitle: 'Deep Crimson Silk',
    collectionLabel: 'Fusion Atelier 24',
    category: 'fusion',
    fabric: 'Silk',
    color: 'Crimson',
    price: 18900,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKvI2z_Mk-rpmPjKcBqYsCzpTnyZigMJj2BIcfzQFQJvLlbV4EYtx-z5B-RKh4qvGMXBK7jdKLfaSeboslGZE4Xb084mS8Lnrvo1-h1CPHuQDucUUPUNk9Ds_dmus61f1BeaeWaw4g67G46zY_91xLhdS5JjDir96XVJ6MbVQvXrst1biRNMPMoNMSvDcXyM-rIJW3FEIG5x5oQWlWPHhINIBlUVrdZnAhMvbRBzAb-V2ip9Rlp4s-FchOOHhsOUP3hrJJLtWtkvy-',
    description: 'A draped skirt with fluid volume and evening-ready movement.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'pearl-encrusted-vest',
    name: 'Pearl-Encrusted Vest',
    subtitle: 'Ivory Raw Silk',
    collectionLabel: 'Fusion Atelier 24',
    category: 'fusion',
    fabric: 'Raw Silk',
    color: 'Ivory',
    price: 24000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGscEusuez_XPmfgpcJER3jEICCM3zMjmRGCk3z4YR7CfxCTzV2jyo7IVZQcEZGrBGHsHulFm5yeou8WYmeSX_kvQ27mBj6N4sQ9UWjcuZKlMICvnjFISIgysXpo_lZL51iWedPNGUZwm2xJfkjiiJu4ZNogFdIOMKf_hQgjVK1oKbwZMPqYNwiKuscU1ueGbVmOGggIcjduu6h3IHSsuWiHKPzRN4683OHbXQbi18PzlGVcRG3MuHktqu-sRjNvF8mfPaxOy8AtXx',
    description: 'A tailored vest with pearl accents and a minimalist couture line.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'structured-silk-culottes',
    name: 'Structured Silk Culottes',
    subtitle: 'Onyx & Silver',
    collectionLabel: 'Fusion Atelier 24',
    category: 'fusion',
    fabric: 'Silk',
    color: 'Onyx',
    price: 14500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf3yERMxU-BJcwmwC2sWUtDkz1hgyNusF0hh8_lGpCYF7y_4JhoMoA4W2yp0pEX9e8MeFty-HJeTSUUUQTOAj1T9zJErs8qEFYr8LxzX59A5DxNxtvU0sjQLqJh46b8Ag0ee_4vKZ9c02bVS425sF4uflr2wzv_kdi_ApjHBVrFndvX6ZdAO6HTorf0EMCQCOVb-17HgGnw1WTVLQTtpx-FlLUg-8OW4_VvZrUROtZrnDF8GVfoGZugVSSnevCMgsMWTZfgGNQQ1ay',
    description: 'Wide-leg silk culottes for modern festive dressing with sharp structure.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'zardosi-cape-gown',
    name: 'Zardosi Cape Gown',
    subtitle: 'Champagne Gold',
    collectionLabel: 'Fusion Atelier 24',
    category: 'fusion',
    fabric: 'Silk',
    color: 'Gold',
    price: 48000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByvqeyVHSjQAxY1BdhOq-yG18Cy5tojQ9jz5SZTjL53p9Q-q-ZeL_IDHMRVBcQM_XqbdYCYjmGI7lEGGFTYVmFjIEwkyAUUKyQ4duDnYsgFhAnusXej3sFHsGD9QEE0MsO9ubWD5yLcaiB2jmmQB0Sy4npPZdw1bfSYAV6p_F4Ci79Qq05zD2kCdYIYtzBWLma8L2h_OFufbEUU0UljW2qma8s9aQwYEQN8IcXJaX27Fqu6bAB0kqXgbexqSdalaCi2WmgTsyCDXrZ',
    description: 'A cape gown with metallic craft detail and high-occasion presence.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
];

export const featuredWishlistIds = [
  'crimson-heirloom',
  'ivory-pearl-loom',
  'pearl-encrusted-vest',
  'zardosi-cape-gown',
];

export const defaultOrders: Order[] = [
  {
    id: 'HA-9921',
    productId: 'crimson-heirloom',
    status: 'In Loom',
    eta: 'Expected Delivery: Oct 24',
    note: 'Hand-woven Banarasi masterpiece with floral buta work.',
  },
  {
    id: 'HA-8760',
    productId: 'forest-emerald-drape',
    status: 'Shipped',
    eta: 'Arriving via DHL Express',
    note: 'Custom-tailored lehenga with semi-precious beadwork.',
  },
];

export const defaultProfile: Profile = {
  name: 'Ananya Deshmukh',
  email: 'ananya.d@atelier.com',
  phone: '+91 98200 44556',
  address: 'Flat 402, Samudra Mahal, Worli Seaface, Mumbai, Maharashtra 400018',
  memberSince: '2021',
  palette: ['#35060a', '#071c0f', '#ebe8e2'],
  styleNarrative: 'Modern Minimalist with traditional textures. Prefers light silks and understated embroidery.',
  measurements: {
    Bust: '34.5 in',
    Waist: '28.0 in',
    Hip: '38.0 in',
    Shoulder: '14.5 in',
    'Arm Hole': '16.0 in',
    'Sleeve Length': '22.0 in',
  },
};
