import { BlogPost } from './types';
import { BLOG_POSTS_2027 } from './blogs2027';
import { BLOG_POSTS_DAY_TRIPS_2027 } from './blogsDayTrips2027';
import { BLOG_POSTS_FIRST_TIMERS_2027 } from './blogsFirstTimers2027';
import { BLOG_POSTS_EVENTS_2027 } from './blogsEvents2027';
import { BLOG_POSTS_GUIDES_2027 } from './blogsGuides2027';

const BASE_POSTS: BlogPost[] = [
  {
    slug: 'best-places-to-visit-rajasthan',
    title: 'Best Places to Visit in Rajasthan: Forts, Lakes, and Desert Caravans',
    category: 'Rajasthan',
    excerpt: 'An in-depth guide to choosing between Jaipur, Jodhpur, Udaipur, and Jaisalmer. Discover which cities match your personal travel rhythm, interests, and timeframe.',
    publishDate: 'October 08, 2026',
    readTime: '7 min read',
    author: 'Nivasa Travel Team',
    authorRole: 'Rajasthan Regional Curator',
    tags: ['Rajasthan', 'Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer'],
    image: '/images/jodhpur_blue_city.jpg',
    keyTakeaways: [
      'Jaipur is best for architectural grandeur, shopping, and grand hilltop fortresses.',
      'Udaipur is unmatched for romance, lake cruises, and serene palace views.',
      'Jodhpur offers raw Rajput martial heritage and the mesmerizing blue-hued alleys.',
      'Jaisalmer delivers magical golden sandstone havelis and Thar desert camel safaris.'
    ],
    content: `
### The Land of Kings: Where Should You Begin?
Rajasthan is India’s largest state by area, spanning dramatic geographical shifts from the lush Aravalli hills in the south to the undulating golden sands of the Thar Desert in the west. When planning a Rajasthan tour, the most frequent dilemma travellers face is deciding which cities to prioritize.

### 1. Jaipur — The Regal Starting Point
As the capital of Rajasthan, Jaipur is accessible and brimming with iconic monuments. Amer Fort commands the heights, while the honeycomb windows of Hawa Mahal and the astronomical precision of Jantar Mantar captivate visitors. Jaipur is also India’s undisputed capital for handloom block printing, blue pottery, and handcrafted silver jewelry.

### 2. Udaipur — The Venice of the East
If Jaipur represents majestic military scale, Udaipur represents poetic romance. Centered around Lake Pichola, the white marble City Palace appears to float on the waters. A sunset boat ride to Jag Mandir island with the Aravalli hills silhouetted in the twilight is one of India’s most cherished travel memories.

### 3. Jodhpur — The Impregnable Sun City
Rising above the Thar plains like a medieval titan, Mehrangarh Fort in Jodhpur is arguably the most impeccably preserved fort in India. Wander down from the fort through the narrow lanes of the Navchokiya quarter, where every home is painted with cooling copper sulphate blue lime wash.

### 4. Jaisalmer — The Living Golden Desert
Located 280 km west of Jodhpur, Jaisalmer’s Sonar Qila (Golden Fort) is one of the world’s very few living forts, where one-fourth of the old city’s population still lives inside ancient ramparts. Venturing out to the Sam Sand Dunes for an evening camel safari under a canopy of desert stars is an adventure in itself.

### Suggested 7 to 10 Day Combinations
- **7 Days Classic**: Jaipur (2N) → Jodhpur (2N) → Udaipur (3N)
- **10 Days Royal Circuit**: Jaipur (2N) → Bikaner (1N) → Jaisalmer (2N) → Jodhpur (2N) → Udaipur (3N)
- **Family / Wildlife**: Jaipur (2N) → Ranthambore (2N) → Agra (1N)
    `
  },
  {
    slug: 'taj-mahal-sunrise-tour-guide',
    title: 'Taj Mahal Sunrise Tour: Essential Information & Practical Tips',
    category: 'Agra & Taj',
    excerpt: 'How to experience the Taj Mahal in its most breathtaking morning glow. Gate entry timings, ticket booking secrets, photography spots, and luggage rules.',
    publishDate: 'September 28, 2026',
    readTime: '5 min read',
    author: 'Nivasa Travel Team',
    authorRole: 'Agra Operations Lead',
    tags: ['Taj Mahal', 'Agra', 'Sunrise', 'Travel Tips'],
    image: '/images/taj_mahal_sunrise.jpg',
    keyTakeaways: [
      'The Taj Mahal East and West gates open 30 minutes before sunrise.',
      'Cameras and smartphones are permitted, but tripods, drones, external battery packs, and large backpacks are prohibited.',
      'Friday closure is strictly observed for visitors throughout the year.',
      'Private car transfer from Delhi via Yamuna Expressway takes approximately 3.5 hours.'
    ],
    content: `
### Why the Sunrise Visit is Magical
Mughal Emperor Shah Jahan commissioned the Taj Mahal in 1631 as a mausoleum for his beloved wife Mumtaz Mahal. Built entirely of high-grade translucent Makrana marble, the monument absorbs the changing color of the sky. At dawn, the cool pre-dawn greys transform into soft blush pink, pale apricot, and finally brilliant luminous white as the sun crests the Yamuna River.

### Practical Timings from Delhi
If you are taking a **Same Day Sunrise Tour from Delhi**, departure between 02:30 AM and 03:00 AM is essential. The roughly 230-kilometre Yamuna Expressway route is smooth and traffic-free in the early hours. You will arrive at Agra gates by 06:00 AM to 06:30 AM, precisely when security frisking begins.

### Security and Prohibited Items
Security at the Taj Mahal is managed by the Central Industrial Security Force (CISF). To avoid delays at the frisking booth:
- **Allowed**: Mobile phones, digital cameras (standard lenses), small lady handbags, wallets, and sealed mineral water bottles.
- **Prohibited**: Drone cameras, camera tripods, selfie sticks, tobacco/lighters, food items, chewing gum, playing cards, power banks, and large rucksacks.

### Top Photographic Perspectives
1. **The Classic Charbagh Reflection**: Capture the marble dome reflected in the central lotus pool before crowds gather.
2. **The Western Mosque Archway**: Frame the white marble facade through the dark red sandstone Mughal arch of the mosque on the western side of the Taj complex for dramatic contrast.
3. **Mehtab Bagh Across the River**: In the late afternoon or evening, cross the Yamuna to the Moonlight Garden for a panoramic silhouette view without crowds.
    `
  }
];

// Newest first
export const BLOG_POSTS: BlogPost[] = [
  ...BLOG_POSTS_GUIDES_2027,
  ...BLOG_POSTS_EVENTS_2027,
  ...BLOG_POSTS_FIRST_TIMERS_2027,
  ...BLOG_POSTS_DAY_TRIPS_2027,
  ...BLOG_POSTS_2027,
  ...BASE_POSTS
];

/** Travel guides shown on each tour page (tour slug -> blog slugs), so tours and guides link both ways. */
const GUIDES_FOR_PACKAGE: Record<string, string[]> = {
  'same-day-agra-tour-from-delhi': ['same-day-agra-tour-from-delhi-2027', 'taj-mahal-sunrise-tour-guide', 'best-day-trips-from-delhi-2027'],
  'agra-overnight-sunrise-taj-mahal-tour': ['same-day-agra-tour-from-delhi-2027', 'taj-mahal-sunrise-tour-guide', 'mathura-vrindavan-day-trip-2027'],
  'jaipur-same-day-tour-from-delhi': ['jaipur-day-trip-from-delhi-2027', 'best-day-trips-from-delhi-2027', 'best-places-to-visit-rajasthan'],
  'old-new-delhi-private-city-tour': ['one-day-delhi-itinerary-2027', 'best-day-trips-from-delhi-2027', 'golden-triangle-tour-2027-guide'],
  'mathura-vrindavan-same-day-tour': ['mathura-vrindavan-day-trip-2027', 'best-day-trips-from-delhi-2027', 'same-day-agra-tour-from-delhi-2027'],
  'golden-triangle-tour': ['golden-triangle-tour-package-2027', 'golden-triangle-tour-2027-guide', 'how-to-choose-a-golden-triangle-tour-operator', 'is-it-safe-to-hire-a-driver-in-india'],
  'golden-triangle-tour-with-udaipur': ['golden-triangle-tour-package-2027', 'india-tour-packages-first-time-2027', 'golden-triangle-tour-2027-guide'],
  'golden-triangle-tour-with-varanasi': ['golden-triangle-tour-package-2027', 'india-tour-packages-first-time-2027', 'how-to-plan-a-trip-to-india-2027'],
  'jaipur-tour-packages': ['jaipur-day-trip-from-delhi-2027', 'rajasthan-trip-plan-2027', 'best-places-to-visit-rajasthan'],
  'royal-rajasthan-heritage-tour': ['india-tour-packages-first-time-2027', 'best-places-to-visit-rajasthan', 'rajasthan-trip-plan-2027'],
  'jaisalmer-tour-packages': ['best-places-to-visit-rajasthan', 'rajasthan-trip-plan-2027'],
  'ranthambore-tour-packages': ['rajasthan-trip-plan-2027', 'best-places-to-visit-rajasthan', 'golden-triangle-tour-2027-guide']
};

export function getGuidesForPackage(packageSlug: string): BlogPost[] {
  return (GUIDES_FOR_PACKAGE[packageSlug] || [])
    .map(slug => BLOG_POSTS.find(b => b.slug === slug))
    .filter((b): b is BlogPost => Boolean(b));
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(b => b.slug === slug);
}

/** Tours whose pages list this guide (the reverse of GUIDES_FOR_PACKAGE), so each guide can point back to a bookable tour. */
export function getPackageSlugsForGuide(blogSlug: string): string[] {
  return Object.entries(GUIDES_FOR_PACKAGE)
    .filter(([, guides]) => guides.includes(blogSlug))
    .map(([pkg]) => pkg);
}

/** Related guides ranked by shared tags, then same category; never the post itself. */
export function getRelatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const tags = new Set(post.tags.map(t => t.toLowerCase()));
  return BLOG_POSTS.filter(b => b.slug !== post.slug)
    .map(b => ({
      b,
      score: b.tags.filter(t => tags.has(t.toLowerCase())).length * 2 + (b.category === post.category ? 3 : 0)
    }))
    .sort((x, y) => y.score - x.score)
    .slice(0, count)
    .map(x => x.b);
}
