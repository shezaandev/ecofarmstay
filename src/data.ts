import { Amenity, Activity, Testimonial, PricingPlan, GalleryItem } from './types';

export const AMENITIES_DATA: Amenity[] = [
  {
    id: 'pool',
    title: 'Glow-lit Private Swimming Pool',
    description: '16×35 ft of crystal-blue water, glowing underwater at night — the kind of pool that makes you cancel your evening plans.',
    icon: '🏊‍♂️',
    isDark: true,
    image: '/images/amenity-pool.jpg'
  },
  {
    id: 'bedrooms',
    title: '3 BHK Fully Air-Conditioned Stay',
    description: "Three spacious master bedrooms with attached washrooms and air conditioning. Sleep like you've earned it.",
    icon: '🏡',
    image: '/images/amenity-bedroom.jpg'
  },
  {
    id: 'bbq',
    title: 'Outdoor BBQ & Pavilion Dining',
    description: 'An open charcoal grill and an evening bonfire. Kebabs, drinks, and conversation that goes on longer than it should.',
    icon: '🍢',
    image: '/images/amenity-bbq.jpg'
  },
  {
    id: 'snooker',
    title: 'Professional Snooker Table',
    description: 'A full-size pool table set under an open roof with the garden behind it. The most satisfying way to kill an afternoon.',
    icon: '🎱',
    image: '/images/amenity-snooker.jpg'
  },
  {
    id: 'sound',
    title: 'Party Sound & Karaoke',
    description: 'A party-grade speaker setup with mic. Because some nights deserve a soundtrack.',
    icon: '🎤',
    image: '/images/amenity-karaoke.jpg'
  },
  {
    id: 'garden',
    title: '3-Acre Organic Mango Orchards & Lawns',
    description: 'A traditional tiled gazebo with a hanging swing, surrounded by flowering plants and fruit trees. For slow mornings and golden hour.',
    icon: '🌳',
    isDark: true,
    image: '/images/amenity-garden.jpg'
  },
  {
    id: 'camping',
    title: 'Cosmic Sky Camping & Tents',
    description: "Four cozy tents for those who'd rather fall asleep to crickets than an AC hum.",
    icon: '⛺',
    image: '/images/amenity-camping.jpg'
  },
  {
    id: 'kitchen',
    title: 'Fully Appointed Kitchen',
    description: 'Fully stocked with gas stove, fridge, utensils — everything for a proper home-cooked meal. Or order in. No judgment.',
    icon: '🍳',
    image: '/images/amenity-kitchen.jpg'
  },
  {
    id: 'smart-tv',
    title: 'Smart TV Entertainment',
    description: '40" Smart TV with streaming apps. For when the group votes for a movie night over another round of snooker.',
    icon: '📺',
    image: '/images/amenity-tv.jpg'
  }
];

export const ACTIVITIES_DATA: Activity[] = [
  {
    id: 'pool-time',
    name: 'Pool Time & Solace',
    tagline: 'Lounge in the deep blue or sip cool drinks on the pool deck.',
    icon: '🏊‍♂️',
    image: '/images/activity-pool.jpg'
  },
  {
    id: 'bonfire',
    name: 'Bonfire Nights',
    tagline: 'Gather around the warm hearth under Sahyadri starscapes.',
    icon: '🔥',
    image: '/images/activity-bonfire.jpg'
  },
  {
    id: 'snooker-play',
    name: 'Snooker Tournaments',
    tagline: 'Engage in lively games in our airy open-sided pool pavilion.',
    icon: '🎱',
    image: '/images/activity-snooker.jpg'
  },
  {
    id: 'badminton',
    name: 'Badminton Matches',
    tagline: 'Rally on our expansive grassy fields surrounded by mango trees.',
    icon: '🏸',
    image: '/images/activity-badminton.jpg'
  },
  {
    id: 'cricket',
    name: 'Box Cricket & Play',
    tagline: 'Ample open space for high-energy family cricket tournaments.',
    icon: '🏏',
    image: '/images/activity-cricket.jpg'
  },
  {
    id: 'karaoke',
    name: 'Voice & Karaoke',
    tagline: 'Perform with premium wireless microphones to your favorite hits.',
    icon: '🎵',
    image: '/images/activity-karaoke.jpg'
  },
  {
    id: 'walks',
    name: 'Mango Orchard Walks',
    tagline: 'Pick fresh elements of nature, read, and listen to the birds.',
    icon: '🍃',
    image: '/images/activity-orchard.jpg'
  },
  {
    id: 'bbq-evenings',
    name: 'BBQ Socials',
    tagline: 'Juicy tandoor-style grills smoked fresh under the evening stars.',
    icon: '🥩',
    image: '/images/activity-bbq.jpg'
  },
  {
    id: 'rain-dance',
    name: 'Summer Rain Dance',
    tagline: 'Cool sprinkler showers setting a joyous backdrop for celebrations.',
    icon: '🌧️',
    image: '/images/activity-raindance.jpg'
  },
  {
    id: 'camping-nights',
    name: 'Star Camping',
    tagline: 'Cozy, secure tents spread out on deep green velvet lawns.',
    icon: '⛺',
    image: '/images/activity-camping.jpg'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'weekday',
    dayType: 'WEEKDAY RETREAT',
    title: 'Monday – Thursday',
    price: '₹1,500',
    priceLabel: 'per person / night',
    description: 'Serene solitude in the Sahyadri foothills. Bring your group — the more the merrier, and the better the value.',
    features: [
      'Exclusive access to the 3 BHK AC Villa',
      'Private Swimming Pool (Glow-lit at night)',
      'Clean & sanitized 3-acre private property',
      'Tournament-grade Snooker table access',
      'Sleek Bluetooth speaker & Karaoke setup',
      'BBQ pavilion & bonfire firepit',
      'Minimum 10 guests recommended for best value',
      'Fully equipped self-use kitchen'
    ]
  },
  {
    id: 'weekend',
    dayType: 'WEEKEND GATEWAY',
    title: 'Friday – Sunday & Holidays',
    price: '₹2,000',
    priceLabel: 'per person / night',
    description: 'Gather your family, group of friends, or team. Fully loaded estate service — priced per head so everyone shares the experience.',
    features: [
      'Entire estate exclusively yours',
      '3 BHK AC Villa + Outdoor Camping Tents',
      'Private Swimming Pool (Glow-lit at night)',
      'Full indoor + outdoor sound & Karaoke set',
      'Tournament-grade Snooker & lawn games',
      'Mango orchard walks & outdoor swing platforms',
      'Complimentary estate lighting & bonfire setup',
      'Minimum 10 guests recommended for best value',
      'Dedicated on-site caretaker assistance'
    ],
    isPopular: true
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Glow Lit Private Pool',
    category: 'Outdoors',
    size: 'tall',
    image: '/images/gallery-pool.jpg'
  },
  {
    id: 'gal-2',
    title: 'Lush Organic Mango Grasslands',
    category: 'Nature',
    size: 'medium',
    image: '/images/gallery-mango-lawn.jpg'
  },
  {
    id: 'gal-3',
    title: 'Plush Air-Conditioned Suite',
    category: 'Bedrooms',
    size: 'short',
    image: '/images/gallery-bedroom.jpg'
  },
  {
    id: 'gal-4',
    title: 'Luxury Pavilion Lounge Sitting',
    category: 'Outdoors',
    size: 'medium',
    image: '/images/gallery-pavilion.jpg'
  },
  {
    id: 'gal-5',
    title: 'Bespoke Wooden Swing Platform',
    category: 'Nature',
    size: 'tall',
    image: '/images/gallery-swing.jpg'
  },
  {
    id: 'gal-6',
    title: 'Night BBQ Pavilion Setup',
    category: 'Dining',
    size: 'short',
    image: '/images/gallery-bbq-night.jpg'
  },
  {
    id: 'gal-7',
    title: 'Tournament Pool Arena',
    category: 'Activities',
    size: 'medium',
    image: '/images/gallery-pool-table.jpg'
  },
  {
    id: 'gal-8',
    title: 'Warm Bonfire Gatherings',
    category: 'Outdoors',
    size: 'tall',
    image: '/images/gallery-bonfire.jpg'
  },
  {
    id: 'gal-9',
    title: '3 BHK Living & Peacock Clock Lounge',
    category: 'Bedrooms',
    size: 'short',
    image: '/images/gallery-village-suite.jpg'
  },
  {
    id: 'gal-10',
    title: 'Cozy Star Landscape Tents',
    category: 'Activities',
    size: 'tall',
    image: '/images/gallery-camping-lawn.jpg'
  },
  {
    id: 'gal-11',
    title: 'Lawn Badminton Ground',
    category: 'Activities',
    size: 'medium',
    image: '/images/gallery-badminton.jpg'
  },
  {
    id: 'gal-12',
    title: 'Fresh Orchard Mango Harvests',
    category: 'Nature',
    size: 'short',
    image: '/images/gallery-mango-harvest.jpg'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't-1',
    quote: "Drove 90 minutes from Mumbai and felt like we entered another world entirely. The pool at midnight, the bonfire, that silence — one of the best weekends we've had in years.",
    author: 'Rahul M.',
    location: 'Mumbai'
  },
  {
    id: 't-2',
    quote: 'We held our corporate getaway here with 20 team members. Playing snooker, pool-side beers under the mango trees, and the excellent grill setup made it perfect. Fully recommended!',
    author: 'Anjali S.',
    location: 'Pune'
  },
  {
    id: 't-3',
    quote: 'Absolutely magical stay. The privacy you get here is unparalleled. No noise, just 3 acres of gorgeous lush green lawns, birds chirping, and a stunning glowing pool.',
    author: 'Vikram K.',
    location: 'Mumbai'
  }
];
