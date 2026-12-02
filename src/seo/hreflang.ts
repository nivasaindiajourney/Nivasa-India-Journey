/**
 * Language alternates (hreflang). Each group lists pages that answer the same search intent in
 * different languages. Every page in a group links to every other page in it (and to itself),
 * which keeps the annotations reciprocal as Google requires. x-default points to the English page,
 * or to the first page when a group has no English page.
 */
export type SiteLang = 'en' | 'fr' | 'de';

export const HREFLANG_GROUPS: Partial<Record<SiteLang, string>>[] = [
  { en: '/tour-packages', fr: '/fr/circuit-inde', de: '/de/indien-rundreise' },
  { en: '/rajasthan-tours', fr: '/fr/circuit-rajasthan', de: '/de/rajasthan-rundreise' },
  { en: '/north-india-tour-packages', fr: '/fr/circuit-inde-du-nord', de: '/de/nordindien-rundreise' },
  { en: '/golden-triangle-tour', fr: '/fr/triangle-d-or-inde', de: '/de/goldenes-dreieck-indien' },
  { en: '/car-rental-with-driver', fr: '/fr/voyage-inde-avec-chauffeur', de: '/de/indien-privatreise-mit-fahrer' }
];

const HREFLANG_CODE: Record<SiteLang, string> = { en: 'en', fr: 'fr', de: 'de' };

export const OG_LOCALE: Record<SiteLang, string> = { en: 'en_IN', fr: 'fr_FR', de: 'de_DE' };
export const HTML_LANG: Record<SiteLang, string> = { en: 'en-IN', fr: 'fr', de: 'de' };

/** hreflang alternates for a canonical path, or [] when it has no other-language version. */
export const alternatesFor = (canonicalPath: string): { hreflang: string; path: string }[] => {
  const group = HREFLANG_GROUPS.find(g => Object.values(g).includes(canonicalPath));
  if (!group) return [];
  const entries = (Object.entries(group) as [SiteLang, string][]).map(([lang, path]) => ({
    hreflang: HREFLANG_CODE[lang],
    path
  }));
  return [...entries, { hreflang: 'x-default', path: group.en ?? entries[0].path }];
};
