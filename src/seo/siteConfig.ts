export const SITE_URL = 'https://nivasaindiajourney.com';
export const SITE_NAME = 'Nivasa India Journey';
export const SITE_PHONE = '+918126716179';
export const SITE_PHONE_DISPLAY = '+91 8126716179';
export const SITE_EMAIL = 'booking@nivasaindiajourney.com';
export const DEFAULT_OG_IMAGE = '/og-default.jpg';
export const LOGO_PATH = '/logo.png';

/**
 * Business identity used by the footer, contact page and TravelAgency structured data.
 *
 * Fill in the empty values with REAL details only. Anything left empty is simply not shown and
 * not put into the schema, so nothing here is ever invented. Each one you add strengthens local
 * SEO, Google Business Profile matching and trust (E-E-A-T).
 */
export const BUSINESS = {
  legalName: '', // e.g. registered company / proprietorship name
  foundingYear: '', // e.g. '2019'
  address: {
    streetAddress: 'Ramgarh, Post Biharigarh, Chutmalpur',
    addressLocality: 'Saharanpur',
    addressRegion: 'Uttar Pradesh',
    postalCode: '247662',
    addressCountry: 'IN'
  },
  geo: { latitude: '', longitude: '' }, // from Google Maps, 5 decimals
  googleMapsUrl: 'https://share.google/BTWTdtsWmWBy6bXes', // Google Business Profile
  /** Public profile URLs: Google Business Profile, TripAdvisor, Instagram, Facebook, YouTube, LinkedIn… */
  sameAs: ['https://share.google/BTWTdtsWmWBy6bXes', 'https://www.instagram.com/nivasaindiajourney/'] as string[],
  /** Registrations you actually hold, shown in the footer and About page. */
  credentials: {
    gstin: '09JOTPS7627B1Z5',
    ministryOfTourismApproval: '', // MoT approval / recognition number
    memberships: [] as string[] // e.g. ['IATO', 'ADTOI']
  },
  /** Matches the hours shown on the Contact page. */
  openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '08:00', closes: '22:00' },
  operatingBases: 'New Delhi NCR & Jaipur'
};

export const hasAddress = (): boolean => Boolean(BUSINESS.address.streetAddress && BUSINESS.address.addressLocality);

export const formattedAddress = (): string =>
  [BUSINESS.address.streetAddress, BUSINESS.address.addressLocality, BUSINESS.address.addressRegion, BUSINESS.address.postalCode]
    .filter(Boolean)
    .join(', ');

export const absUrl = (pathOrUrl: string): string => {
  if (!pathOrUrl) return SITE_URL;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
};
