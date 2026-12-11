import { TOUR_PACKAGES, getPackageBySlug, isInCategory } from '../data/packages';
import { DESTINATIONS, getDestinationBySlug } from '../data/destinations';
import { ALL_OFFERS, getOfferBySlug } from '../data/offers';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blogs';
import { ALL_FAQS } from '../data/faqs';
import { LANDING_PAGES, getLandingPageBySlug } from '../data/landingPages';
import { alternatesFor, type SiteLang } from './hreflang';
import {
  SITE_NAME,
  SITE_URL,
  SITE_PHONE,
  SITE_EMAIL,
  DEFAULT_OG_IMAGE,
  LOGO_PATH,
  BUSINESS,
  hasAddress,
  absUrl
} from './siteConfig';

export interface RouteMeta {
  path: string; // the URL this meta belongs to
  title: string;
  description: string;
  canonicalPath: string; // may differ from path for alias URLs
  ogImage: string; // absolute
  ogType: 'website' | 'article';
  noindex: boolean;
  jsonLd: Record<string, unknown>[];
  h1: string; // used for the <noscript> fallback only
  inSitemap: boolean;
  lastmod?: string; // YYYY-MM-DD; when absent, postbuild uses the git date of sourceFiles
  sourceFiles?: string[]; // repo files whose last commit date is this page's lastmod
  preloadImage?: string; // likely LCP image, preloaded with high priority
  lang: SiteLang; // page language (sets <html lang>, og:locale)
  alternates: { hreflang: string; path: string }[]; // hreflang links, [] when none
}

/* ---------- helpers ---------- */

export const normalizePath = (p: string): string => {
  let out = (p || '/').split('?')[0].split('#')[0];
  if (!out.startsWith('/')) out = '/' + out;
  if (out.length > 1) out = out.replace(/\/+$/, '');
  return out;
};

const clip = (text: string, max: number): string => {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  // Prefer ending on a whole sentence, so search snippets don't stop mid-sentence with "…"
  const head = clean.slice(0, max);
  const sentenceEnd = Math.max(head.lastIndexOf('. '), head.lastIndexOf('! '), head.lastIndexOf('? '));
  if (sentenceEnd >= max * 0.55) return head.slice(0, sentenceEnd + 1);
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[,.;:\-–—\s]+$/, '') + '…';
};

/** "5 Days / 4 Nights" -> "P5D", "1 Day" -> "P1D"; undefined when the duration has no day count. */
const isoDuration = (duration: string): string | undefined => {
  const m = duration.match(/(\d+)\s*Days?/i);
  return m ? `P${m[1]}D` : undefined;
};

/** "<base> | Nivasa India Journey" when it fits in ~60 chars, then "<base> | Nivasa", otherwise the base alone. */
const buildTitle = (base: string): string => {
  const withBrand = `${base} | ${SITE_NAME}`;
  if (withBrand.length <= 62) return withBrand;
  const withShortBrand = `${base} | Nivasa`;
  return withShortBrand.length <= 62 ? withShortBrand : clip(base, 62);
};

const parseDate = (human: string): string | undefined => {
  const d = new Date(`${human} 12:00:00 UTC`);
  if (isNaN(d.getTime())) return undefined;
  return d.toISOString().slice(0, 10);
};

/** Full ISO 8601 with India's UTC offset, as Google recommends for article dates. */
const isoIst = (day: string): string => `${day}T09:00:00+05:30`;

const uniq = <T,>(arr: T[]): T[] => Array.from(new Set(arr));

/** "₹24,999", "INR 24999", "$299" → schema.org Offer fields; "Quote on Request" → undefined. */
const parsePrice = (raw?: string): { price: string; priceCurrency: string } | undefined => {
  if (!raw) return undefined;
  const num = raw.replace(/,/g, '').match(/\d+(\.\d+)?/);
  if (!num) return undefined;
  if (/₹|INR|Rs\.?/i.test(raw)) return { price: num[0], priceCurrency: 'INR' };
  if (/\$|USD/i.test(raw)) return { price: num[0], priceCurrency: 'USD' };
  return undefined;
};

const AGENCY_ID = `${SITE_URL}/#agency`;

/** The business itself. Built from BUSINESS in siteConfig.ts; empty fields are left out. */
export const agencyLd = (): Record<string, unknown> => {
  const a = BUSINESS.address;
  const ld: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    '@id': AGENCY_ID,
    name: SITE_NAME,
    alternateName: 'Nivasa India Journey Tours',
    description:
      'Nivasa India Journey is an India tour and travel agency specializing in Rajasthan heritage tours, Golden Triangle itineraries, Agra Taj Mahal sunrise excursions and bespoke North India private chauffeur journeys.',
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: absUrl(LOGO_PATH), width: 600, height: 324 },
    image: absUrl(DEFAULT_OG_IMAGE),
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      ...(a.streetAddress && { streetAddress: a.streetAddress }),
      ...(a.addressLocality && { addressLocality: a.addressLocality }),
      ...(a.addressRegion && { addressRegion: a.addressRegion }),
      ...(a.postalCode && { postalCode: a.postalCode }),
      addressCountry: a.addressCountry
    },
    knowsLanguage: ['en', 'hi'],
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'State', name: 'Rajasthan' },
      { '@type': 'City', name: 'Delhi' },
      { '@type': 'City', name: 'Agra' },
      { '@type': 'City', name: 'Jaipur' },
      { '@type': 'City', name: 'Udaipur' }
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: BUSINESS.openingHours.days,
      opens: BUSINESS.openingHours.opens,
      closes: BUSINESS.openingHours.closes
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_PHONE,
      email: SITE_EMAIL,
      contactType: 'customer service',
      availableLanguage: ['English', 'Hindi']
    }
  };
  if (BUSINESS.legalName) ld.legalName = BUSINESS.legalName;
  if (BUSINESS.foundingYear) ld.foundingDate = BUSINESS.foundingYear;
  if (hasAddress() && BUSINESS.geo.latitude && BUSINESS.geo.longitude) {
    ld.geo = { '@type': 'GeoCoordinates', latitude: BUSINESS.geo.latitude, longitude: BUSINESS.geo.longitude };
  }
  if (BUSINESS.googleMapsUrl) ld.hasMap = BUSINESS.googleMapsUrl;
  if (BUSINESS.sameAs.length) ld.sameAs = BUSINESS.sameAs;
  if (BUSINESS.credentials.gstin) ld.taxID = BUSINESS.credentials.gstin;
  if (BUSINESS.credentials.memberships.length) {
    ld.memberOf = BUSINESS.credentials.memberships.map(name => ({ '@type': 'Organization', name }));
  }
  return ld;
};

const crumbsLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: absUrl(it.path)
  }))
});

const faqLd = (faqs: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer }
  }))
});

const providerRef = { '@type': 'TravelAgency', '@id': AGENCY_ID, name: SITE_NAME };

const make = (partial: Partial<RouteMeta> & Pick<RouteMeta, 'path' | 'title' | 'description' | 'h1'>): RouteMeta => ({
  canonicalPath: partial.path,
  ogImage: absUrl(DEFAULT_OG_IMAGE),
  ogType: 'website',
  noindex: false,
  inSitemap: true,
  lang: 'en',
  ...partial,
  alternates: partial.noindex ? [] : alternatesFor(partial.canonicalPath ?? partial.path),
  // The business node goes on every page so each page's references to #agency resolve
  jsonLd: [agencyLd(), ...(partial.jsonLd ?? [])]
});

/* ---------- listing / static page definitions ---------- */

interface ListingDef {
  path: string;
  category?: string;
  title: string;
  description: string;
  h1: string;
  crumb: string;
}

const LISTINGS: ListingDef[] = [
  {
    path: '/tour-packages',
    title: 'India Tour Packages: Private Chauffeur Tours',
    description:
      'Browse private chauffeur-driven India tour packages: Rajasthan, Golden Triangle, Taj Mahal sunrise, Delhi and same-day tours with verified hotels and guides.',
    h1: 'All India Tour Packages & Itineraries',
    crumb: 'Tour Packages'
  },
  {
    path: '/rajasthan-tours',
    category: 'rajasthan',
    title: 'Rajasthan Tour Packages: Forts, Palaces & Deserts',
    description:
      'Private Rajasthan tour packages covering Jaipur, Jodhpur, Udaipur, Jaisalmer and Ranthambore with AC cars, verified heritage havelis and licensed guides.',
    h1: 'Rajasthan Tour Packages & Royal Forts',
    crumb: 'Rajasthan Tours'
  },
  {
    path: '/golden-triangle-tour',
    category: 'golden-triangle',
    title: 'Golden Triangle Tour of India: Delhi, Agra & Jaipur Packages',
    description:
      'Private Golden Triangle India tour packages: Delhi, Agra and Jaipur with Taj Mahal sunrise, plus Ranthambore, Udaipur or Varanasi extensions. Chauffeur-driven.',
    h1: 'Golden Triangle Tours (Delhi · Agra · Jaipur)',
    crumb: 'Golden Triangle Tours'
  },
  {
    path: '/agra-tour-packages',
    category: 'agra-taj',
    title: 'Agra & Taj Mahal Tour Packages | Sunrise Tours',
    description:
      'Private Taj Mahal sunrise tours, Agra Fort and Mehtab Bagh visits, plus same-day Agra car tours from Delhi via the Yamuna Expressway with licensed guides.',
    h1: 'Agra & Taj Mahal Tour Packages',
    crumb: 'Agra & Taj Mahal Tours'
  },
  {
    path: '/delhi-tour-packages',
    category: 'delhi',
    title: 'Delhi Sightseeing Tours: Old & New Delhi Heritage',
    description:
      'Private Delhi sightseeing tours covering Chandni Chowk, Jama Masjid, Humayun’s Tomb, Qutub Minar and India Gate with verified local drivers and guides.',
    h1: 'Delhi Sightseeing & Heritage Tours',
    crumb: 'Delhi Tours'
  },
  {
    path: '/same-day-tours',
    category: 'same-day',
    title: 'Same Day Tours from Delhi: Agra, Jaipur, Mathura',
    description:
      'One-day private car tours from Delhi: same-day Agra Taj Mahal, Jaipur express sightseeing and Mathura-Vrindavan spiritual trips with a dedicated chauffeur.',
    h1: 'Same Day Express Tours from Delhi',
    crumb: 'Same Day Tours'
  }
];

const itemListLd = (name: string, items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name,
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absUrl(it.path),
      name: it.name
    }))
  }
});

/** Offer for TouristTrip, only when a real public price is set in the data (never invented). */
const offerLd = (rawPrice: string | undefined, canonicalPath: string): Record<string, unknown> => {
  const p = parsePrice(rawPrice);
  if (!p) return {};
  return {
    offers: {
      '@type': 'Offer',
      url: absUrl(canonicalPath),
      price: p.price,
      priceCurrency: p.priceCurrency,
      availability: 'https://schema.org/InStock',
      seller: { '@id': AGENCY_ID }
    }
  };
};

/* ---------- redirects ---------- */

/**
 * Retired and alias URLs -> canonical page. Served as real 301s by vercel.json (postbuild fails the
 * build if the two lists drift apart) and as client-side redirects by App.tsx.
 */
export const REDIRECTS: Record<string, string> = {
  // retired URLs
  '/golden-triangle-tour-5-days': '/tour-packages/golden-triangle-tour',
  '/taj-mahal-sunrise-tour': '/tour-packages/same-day-agra-tour-from-delhi',
  '/delhi-one-day-tour': '/tour-packages/old-new-delhi-private-city-tour',
  // single tours that used listing-style slugs (renamed so they stop competing with the listing pages)
  '/tour-packages/rajasthan-tour-packages': '/tour-packages/royal-rajasthan-heritage-tour',
  '/tour-packages/agra-tour-packages': '/tour-packages/agra-overnight-sunrise-taj-mahal-tour',
  '/tour-packages/delhi-tour-packages': '/tour-packages/old-new-delhi-private-city-tour',
  '/tour-packages/same-day-tours': '/tour-packages/jaipur-same-day-tour-from-delhi',
  // top-level aliases that used to render duplicate copies of a page
  '/rajasthan-tour-packages': '/rajasthan-tours',
  '/jaipur-tour-packages': '/tour-packages/jaipur-tour-packages',
  '/jaisalmer-tour-packages': '/tour-packages/jaisalmer-tour-packages',
  '/ranthambore-tour-packages': '/tour-packages/ranthambore-tour-packages',
  '/golden-triangle-tour-with-udaipur': '/tour-packages/golden-triangle-tour-with-udaipur',
  '/same-day-agra-tour-from-delhi': '/tour-packages/same-day-agra-tour-from-delhi',
  // merged duplicates (Golden Triangle pages were competing for the same searches)
  '/travel-blog/golden-triangle-tour-complete-guide': '/travel-blog/golden-triangle-tour-2027-guide',
  '/offers/golden-triangle-5d-offer': '/tour-packages/golden-triangle-tour',
  // language roots
  '/de': '/de/indien-rundreise',
  '/fr': '/fr/circuit-inde'
};

/* ---------- main resolver ---------- */

const notFoundMeta = (path: string): RouteMeta =>
  make({
    path,
    title: `Page Not Found | ${SITE_NAME}`,
    description: 'The page you are looking for could not be found. Explore our India tour packages instead.',
    h1: 'Page Not Found',
    noindex: true,
    inSitemap: false
  });

export function getMetaForPath(rawPath: string): RouteMeta {
  const path = normalizePath(rawPath);

  /* Home */
  if (path === '/') {
    return make({
      path,
      title: 'Nivasa India Journey | Rajasthan & Golden Triangle Tours',
      description:
        'Private Rajasthan, Golden Triangle and Taj Mahal sunrise tours with chauffeur-driven cars, verified heritage hotels and licensed guides. Call +91 8126716179.',
      h1: 'Private Rajasthan & Golden Triangle Tours',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          url: SITE_URL,
          name: SITE_NAME,
          inLanguage: 'en',
          publisher: { '@id': AGENCY_ID }
        }
      ],
      preloadImage: '/images/taj_mahal_hero.jpg',
      sourceFiles: ['src/pages/HomePage.tsx', 'src/data/packages.ts']
    });
  }

  /* Listing pages */
  const listing = LISTINGS.find(l => l.path === path);
  if (listing) {
    const pkgs = listing.category ? TOUR_PACKAGES.filter(p => isInCategory(p, listing.category!)) : TOUR_PACKAGES;
    return make({
      path,
      title: listing.title,
      description: listing.description,
      h1: listing.h1,
      jsonLd: [
        crumbsLd([{ name: listing.crumb, path }]),
        itemListLd(listing.h1, pkgs.map(p => ({ name: p.title, path: `/tour-packages/${p.slug}` })))
      ],
      preloadImage: '/images/taj_mahal_hero.jpg',
      sourceFiles: ['src/pages/TourListingPage.tsx', 'src/data/packages.ts']
    });
  }

  /* Package detail: canonical is /tour-packages/:slug */
  const pkgSlug = path.startsWith('/tour-packages/') ? path.replace('/tour-packages/', '') : null;
  if (pkgSlug) {
    const tour = getPackageBySlug(pkgSlug);
    if (!tour) return notFoundMeta(path);
    const canonicalPath = `/tour-packages/${tour.slug}`;
    const isAlias = path !== canonicalPath;
    const desc = `${tour.duration}: ${tour.overview}`;
    return make({
      path,
      canonicalPath,
      title: buildTitle(`${tour.title}`),
      description: clip(desc, 158),
      ogImage: absUrl(tour.featuredImage),
      h1: tour.title,
      inSitemap: !isAlias,
      preloadImage: tour.featuredImage,
      sourceFiles: ['src/pages/PackageDetailPage.tsx', 'src/data/packages.ts'],
      jsonLd: [
        crumbsLd([
          { name: 'Tour Packages', path: '/tour-packages' },
          { name: tour.title, path: canonicalPath }
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'TouristTrip',
          '@id': `${absUrl(canonicalPath)}#trip`,
          name: tour.title,
          description: tour.overview,
          url: absUrl(canonicalPath),
          inLanguage: 'en',
          ...(isoDuration(tour.duration) ? { duration: isoDuration(tour.duration) } : {}),
          image: uniq([tour.featuredImage, ...tour.galleryImages]).slice(0, 4).map(absUrl),
          touristType: tour.categoryLabel,
          provider: providerRef,
          itinerary: {
            '@type': 'ItemList',
            numberOfItems: tour.itinerary.length,
            itemListElement: tour.itinerary.map(d => ({
              '@type': 'ListItem',
              position: d.day,
              name: `Day ${d.day}: ${d.title}`,
              description: clip(d.description, 300)
            }))
          },
          ...offerLd(tour.startingPrice, canonicalPath)
        },
        ...(tour.faqs && tour.faqs.length ? [faqLd(tour.faqs)] : [])
      ]
    });
  }

  /* Keyword landing pages (top-level /<slug>) */
  const landing = getLandingPageBySlug(path.slice(1));
  if (landing) {
    const crumbs = [...(landing.parent ? [landing.parent] : []), { name: landing.h1, path }];
    const areaServed = landing.areaServed.map(name => ({ '@type': 'Place', name }));
    return make({
      path,
      title: buildTitle(landing.seoTitle),
      description: clip(landing.metaDescription, 158),
      ogImage: absUrl(landing.image),
      h1: landing.h1,
      lang: landing.lang ?? 'en',
      preloadImage: landing.image,
      sourceFiles: [
        'src/pages/LandingPageView.tsx',
        landing.lang === 'fr'
          ? 'src/data/landingFr.ts'
          : landing.lang === 'de'
            ? 'src/data/landingDe.ts'
            : landing.kind === 'cab'
              ? 'src/data/landingCabRoutes.ts'
              : 'src/data/landingTours.ts'
      ],
      jsonLd: [
        crumbsLd(crumbs),
        landing.kind === 'cab'
          ? {
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: landing.h1,
              serviceType: 'Private car with driver (taxi service)',
              description: landing.intro,
              url: absUrl(path),
              image: absUrl(landing.image),
              provider: providerRef,
              areaServed
            }
          : {
              '@context': 'https://schema.org',
              '@type': 'TouristTrip',
              name: landing.h1,
              description: landing.intro,
              url: absUrl(path),
              image: absUrl(landing.image),
              provider: providerRef,
              itinerary: { '@type': 'ItemList', itemListElement: areaServed.map((a, i) => ({ '@type': 'ListItem', position: i + 1, item: a })) }
            },
        ...(landing.faqs.length ? [faqLd(landing.faqs)] : [])
      ]
    });
  }

  /* Destinations */
  if (path === '/destinations') {
    return make({
      path,
      title: 'India Destinations: Jaipur, Agra, Udaipur & More',
      description:
        'Explore top India destinations: Jaipur, Agra, Udaipur, Jodhpur, Jaisalmer, Delhi and Ranthambore. Best time to visit, key attractions and recommended trip length.',
      h1: 'India Destinations',
      jsonLd: [
        crumbsLd([{ name: 'Destinations', path }]),
        itemListLd('India Destinations', DESTINATIONS.map(d => ({ name: d.name, path: `/destinations/${d.slug}` })))
      ]
    });
  }
  if (path.startsWith('/destinations/')) {
    const dest = getDestinationBySlug(path.replace('/destinations/', ''));
    if (!dest) return notFoundMeta(path);
    return make({
      path,
      title: buildTitle(`${dest.name} Travel Guide & Tours`),
      description: clip(`${dest.tagline}. ${dest.description}`, 158),
      ogImage: absUrl(dest.image),
      h1: dest.name,
      sourceFiles: ['src/pages/DestinationsPage.tsx', 'src/data/destinations.ts'],
      jsonLd: [
        crumbsLd([
          { name: 'Destinations', path: '/destinations' },
          { name: dest.name, path }
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'TouristDestination',
          name: dest.name,
          description: dest.description,
          url: absUrl(path),
          image: absUrl(dest.image),
          containedInPlace: { '@type': 'State', name: dest.state },
          includesAttraction: dest.keyAttractions.map(a => ({ '@type': 'TouristAttraction', name: a }))
        }
      ]
    });
  }

  /* Offers */
  if (path === '/offers') {
    return make({
      path,
      title: 'India Tour Offers & Holiday Deals | Nivasa India Journey',
      description:
        'Current India tour offers: Rajasthan heritage packages and Golden Triangle deals with private cars, verified hotels and licensed guides. Request a custom quote.',
      h1: 'Tour Offers & Holiday Deals',
      jsonLd: [crumbsLd([{ name: 'Offers', path }])]
    });
  }
  if (path === '/offers/rajasthan-tour-offers' || path === '/offers/golden-triangle-tour-offers') {
    const isRaj = path.includes('rajasthan');
    const list = ALL_OFFERS.filter(o => o.category === (isRaj ? 'rajasthan' : 'golden-triangle'));
    return make({
      path,
      title: isRaj ? 'Rajasthan Tour Offers & Packages | Nivasa' : 'Golden Triangle Tour Offers | Nivasa India Journey',
      description: isRaj
        ? 'Rajasthan tour offers with private AC cars, heritage stays and licensed guides across Jaipur, Jodhpur, Udaipur and Jaisalmer. Request your custom quote.'
        : 'Golden Triangle tour offers covering Delhi, Agra and Jaipur with private cars, verified hotels and Taj Mahal sunrise options. Request your custom quote.',
      h1: isRaj ? 'Rajasthan Tour Offers' : 'Golden Triangle Tour Offers',
      jsonLd: [
        crumbsLd([
          { name: 'Offers', path: '/offers' },
          { name: isRaj ? 'Rajasthan Offers' : 'Golden Triangle Offers', path }
        ]),
        itemListLd(isRaj ? 'Rajasthan Tour Offers' : 'Golden Triangle Tour Offers', list.map(o => ({ name: o.title, path: `/offers/${o.slug}` })))
      ]
    });
  }
  if (path.startsWith('/offers/')) {
    const slug = path.split('/').pop() || '';
    const offer = getOfferBySlug(slug);
    if (!offer) return notFoundMeta(path);
    const canonicalPath = `/offers/${offer.slug}`;
    return make({
      path,
      canonicalPath,
      title: buildTitle(offer.seoTitle || offer.title),
      description: clip(`${offer.duration} offer. ${offer.overview || offer.route} ${offer.validity}.`, 158),
      ogImage: absUrl(offer.image || DEFAULT_OG_IMAGE),
      h1: offer.title,
      inSitemap: path === canonicalPath,
      sourceFiles: ['src/pages/OfferDetailPage.tsx', 'src/data/offers.ts'],
      jsonLd: [
        crumbsLd([
          { name: 'Offers', path: '/offers' },
          { name: offer.title, path: canonicalPath }
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'TouristTrip',
          name: offer.title,
          description: offer.overview || offer.route,
          url: absUrl(canonicalPath),
          image: uniq([offer.image, ...(offer.galleryImages || [])].filter(Boolean) as string[]).slice(0, 4).map(absUrl),
          provider: providerRef,
          ...offerLd(offer.offerPrice, canonicalPath)
        }
      ]
    });
  }

  /* Blog */
  if (path === '/travel-blog') {
    return make({
      path,
      title: 'India Travel Blog & Guides | Nivasa India Journey',
      description:
        'India travel guides from local specialists: Golden Triangle planning, best places to visit in Rajasthan, Taj Mahal sunrise tips and more.',
      h1: 'India Travel Blog & Guides',
      jsonLd: [
        crumbsLd([{ name: 'Travel Blog', path }]),
        itemListLd('India Travel Blog', BLOG_POSTS.map(b => ({ name: b.title, path: `/travel-blog/${b.slug}` })))
      ]
    });
  }
  if (path.startsWith('/travel-blog/')) {
    const post = getBlogPostBySlug(path.replace('/travel-blog/', ''));
    if (!post) return notFoundMeta(path);
    const published = parseDate(post.publishDate);
    const modified = (post.updatedDate && parseDate(post.updatedDate)) || published;
    return make({
      path,
      title: buildTitle(post.seoTitle || post.title),
      description: clip(post.excerpt, 158),
      ogImage: absUrl(post.image),
      ogType: 'article',
      h1: post.title,
      lastmod: modified,
      sourceFiles: ['src/data/blogs.ts', 'src/data/blogs2027.ts', 'src/data/blogsDayTrips2027.ts', 'src/data/blogsFirstTimers2027.ts'],
      jsonLd: [
        crumbsLd([
          { name: 'Travel Blog', path: '/travel-blog' },
          { name: post.title, path }
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          image: absUrl(post.image),
          ...(published && { datePublished: isoIst(published) }),
          ...(modified && { dateModified: isoIst(modified) }),
          keywords: post.tags.join(', '),
          mainEntityOfPage: { '@type': 'WebPage', '@id': absUrl(path) },
          author: post.authorUrl
            ? { '@type': 'Person', name: post.author, jobTitle: post.authorRole, url: absUrl(post.authorUrl) }
            : { '@type': 'Organization', '@id': AGENCY_ID, name: SITE_NAME, url: SITE_URL },
          publisher: { '@id': AGENCY_ID }
        }
      ]
    });
  }

  /* Company / info pages */
  switch (path) {
    case '/about-us':
      return make({
        path,
        title: 'About Us | Nivasa India Journey Travel Agency',
        description:
          'Meet Nivasa India Journey: local India travel specialists offering private chauffeur tours, verified heritage hotels and licensed monument guides.',
        h1: 'About Nivasa India Journey',
        jsonLd: [
          crumbsLd([{ name: 'About Us', path }]),
          { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'About Nivasa India Journey', url: absUrl(path), about: { '@id': AGENCY_ID } }
        ]
      });
    case '/contact':
      return make({
        path,
        title: 'Contact Us | Nivasa India Journey',
        description:
          `Plan your India trip with Nivasa India Journey. Call or WhatsApp +91 8126716179 or email ${SITE_EMAIL} for a custom itinerary and quote.`,
        h1: 'Contact Nivasa India Journey',
        jsonLd: [
          crumbsLd([{ name: 'Contact', path }]),
          { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact Nivasa India Journey', url: absUrl(path), about: { '@id': AGENCY_ID } }
        ]
      });
    case '/travel-faqs':
      return make({
        path,
        title: 'India Travel FAQs: Booking, Taj Mahal & Rajasthan',
        description:
          'Answers to common questions about booking, payments, vehicles, the Taj Mahal Friday closure, best time for Rajasthan and cancellations with Nivasa India Journey.',
        h1: 'India Travel FAQs',
        jsonLd: [crumbsLd([{ name: 'Travel FAQs', path }]), faqLd(ALL_FAQS)]
      });
    case '/privacy-policy':
      return make({
        path,
        title: 'Privacy Policy | Nivasa India Journey',
        description: 'How Nivasa India Journey collects and uses the information you share when you enquire about a tour.',
        h1: 'Privacy Policy',
        jsonLd: [crumbsLd([{ name: 'Privacy Policy', path }])]
      });
    case '/terms-and-conditions':
      return make({
        path,
        title: 'Terms & Conditions | Nivasa India Journey',
        description: 'Booking, payment, vehicle and itinerary terms for tours operated by Nivasa India Journey.',
        h1: 'Terms & Conditions',
        jsonLd: [crumbsLd([{ name: 'Terms & Conditions', path }])]
      });
    case '/cancellation-policy':
      return make({
        path,
        title: 'Cancellation Policy | Nivasa India Journey',
        description: 'Cancellation and refund terms for private tours booked with Nivasa India Journey.',
        h1: 'Cancellation Policy',
        jsonLd: [crumbsLd([{ name: 'Cancellation Policy', path }])]
      });
  }

  return notFoundMeta(path);
}

/** Every real URL on the site (used for prerendering and the sitemap). */
export function getAllPaths(): string[] {
  const paths = new Set<string>(['/']);
  LISTINGS.forEach(l => paths.add(l.path));
  TOUR_PACKAGES.forEach(p => paths.add(`/tour-packages/${p.slug}`));
  LANDING_PAGES.forEach(p => paths.add(`/${p.slug}`));
  paths.add('/destinations');
  DESTINATIONS.forEach(d => paths.add(`/destinations/${d.slug}`));
  paths.add('/offers');
  paths.add('/offers/rajasthan-tour-offers');
  paths.add('/offers/golden-triangle-tour-offers');
  ALL_OFFERS.forEach(o => paths.add(`/offers/${o.slug}`));
  paths.add('/travel-blog');
  BLOG_POSTS.forEach(b => paths.add(`/travel-blog/${b.slug}`));
  ['/about-us', '/contact', '/travel-faqs', '/privacy-policy', '/terms-and-conditions', '/cancellation-policy'].forEach(p => paths.add(p));
  return Array.from(paths);
}
