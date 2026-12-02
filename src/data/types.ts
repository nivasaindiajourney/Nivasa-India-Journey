export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals?: string;
  stay?: string;
  highlights?: string[];
  image?: string;
  timeOfDay?: string;
  approxDuration?: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  category: 'rajasthan' | 'golden-triangle' | 'agra-taj' | 'delhi' | 'same-day';
  /** Extra listing pages this tour also appears on (e.g. the Agra day trip is also a same-day tour). */
  alsoListedIn?: TourPackage['category'][];
  categoryLabel: string;
  destination: string;
  duration: string;
  durationDays: number;
  durationNights: number;
  startingPrice?: string;
  priceNote?: string;
  overview: string;
  idealFor: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  transportDetails: string;
  bestTimeToVisit: string;
  featuredImage: string;
  galleryImages: string[];
  faqs: { question: string; answer: string }[];
  isFeatured?: boolean;
  isOffer?: boolean;
  offerTag?: string;
}

export interface Destination {
  slug: string;
  name: string;
  state: string;
  tagline: string;
  description: string;
  bestTimeToVisit: string;
  keyAttractions: string[];
  climate: string;
  image: string;
  recommendedDays: string;
}

export interface TourOffer {
  id: string;
  slug: string;
  category: 'rajasthan' | 'golden-triangle';
  title: string;
  duration: string;
  offerPrice?: string;
  originalPrice?: string;
  savings?: string;
  validity: string;
  route: string;
  highlights: string[];
  inclusions: string[];
  terms: string[];
  image?: string;
  galleryImages?: string[];
  relatedPackageSlug?: string;
  overview?: string;
  /** Shorter title for the browser tab / Google result when `title` is too long. */
  seoTitle?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  publishDate: string;
  /** Set when the article is substantively revised (e.g. 'December 2, 2026'). */
  updatedDate?: string;
  /** Shorter title for the browser tab / Google result when `title` is too long. */
  seoTitle?: string;
  /** Link to the author's bio page; when set, the author is marked up as a Person. */
  authorUrl?: string;
  readTime: string;
  tags: string[];
  image: string;
  keyTakeaways: string[];
}

/**
 * A keyword landing page served at a top-level URL (e.g. /delhi-to-agra-cab).
 * Built for one search intent from reports/Tour lead keywords for 2027.md.
 */
export interface LandingPage {
  /** URL path without the leading slash, e.g. 'delhi-to-agra-cab' or 'fr/circuit-rajasthan'. */
  slug: string;
  /** Page language. Defaults to 'en'. French/German pages live under /fr/ and /de/. */
  lang?: 'en' | 'fr' | 'de';
  /** 'cab' = city-to-city or car-with-driver service; 'tour' = tour-package style landing page. */
  kind: 'cab' | 'tour';
  /** Visible H1. Contains the primary keyword. */
  h1: string;
  /** <title> base (brand is appended automatically when it fits). Aim for 45-55 characters. */
  seoTitle: string;
  /** Meta description, 140-158 characters, with the keyword and a call to action. */
  metaDescription: string;
  /** Primary keyword the page targets (for reference and llms.txt). */
  primaryKeyword: string;
  /** Short eyebrow label above the H1, e.g. 'Delhi → Agra · Private Cab'. */
  kicker: string;
  /** 2-3 sentence answer-first intro shown under the H1. */
  intro: string;
  /** Hero image path under /public, e.g. '/images/taj_mahal_hero.jpg'. */
  image: string;
  imageAlt: string;
  /** 3-6 at-a-glance facts (distance, drive time, best for...). */
  quickFacts: { label: string; value: string }[];
  /** Main body in the MarkdownContent dialect (## / ### headings, lists, tables, **bold**, [links](/path)). */
  content: string;
  faqs: { question: string; answer: string }[];
  /** Internal links to related tours, routes and guides. */
  related: { label: string; path: string }[];
  /** Parent page for the breadcrumb, e.g. { name: 'Car Rental with Driver', path: '/car-rental-with-driver' }. */
  parent?: { name: string; path: string };
  /** Prefilled WhatsApp message. */
  whatsappText: string;
  /** Context label passed to the enquiry form. */
  enquiryContext: string;
  /** Places the service covers (schema.org areaServed). */
  areaServed: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'booking' | 'rajasthan' | 'golden-triangle' | 'transport' | 'cancellation';
}
