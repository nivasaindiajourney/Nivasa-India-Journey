import type { LandingPage } from './types';
import { CAB_LANDING_PAGES } from './landingCabRoutes';
import { TOUR_LANDING_PAGES } from './landingTours';
import { FR_LANDING_PAGES } from './landingFr';
import { DE_LANDING_PAGES } from './landingDe';

/** All top-level keyword landing pages, served at /<slug>. */
export const LANDING_PAGES: LandingPage[] = [
  ...CAB_LANDING_PAGES,
  ...TOUR_LANDING_PAGES,
  ...FR_LANDING_PAGES,
  ...DE_LANDING_PAGES
];

export const getLandingPageBySlug = (slug: string): LandingPage | undefined =>
  LANDING_PAGES.find(p => p.slug === slug);
