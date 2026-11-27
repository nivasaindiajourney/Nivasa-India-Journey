import { TourOffer } from './types';

/**
 * 2027 seasonal offers.
 * - For travellers from abroad: Golden Triangle for first-time visitors, Pushkar Mela & Royal Rajasthan.
 * - For travellers within India: Holi 2027 long weekend, Diwali 2027 long weekend.
 * No prices or discounts are stated (quotes are tailored); inclusions mirror the matching tour packages.
 */
export const OFFERS_2027: TourOffer[] = [
  {
    id: 'off-2027-gt-intl',
    slug: 'golden-triangle-first-time-visitors-2027',
    category: 'golden-triangle',
    title: 'Golden Triangle 2027 for First-Time Visitors: 7 Days Delhi · Agra · Jaipur',
    seoTitle: 'Golden Triangle Tour 2027 for First-Time Visitors',
    duration: '7 Days / 6 Nights',
    offerPrice: 'Quote on Request',
    savings: 'Airport Pickup, Taj Mahal Sunrise & Licensed Guides',
    validity: 'For travel from January to December 2027 (best season: October to March)',
    route: 'Delhi (2N) → Agra (1N) → Fatehpur Sikri & Abhaneri → Jaipur (3N) → Delhi Airport',
    image: '/images/taj_mahal_sunrise.jpg',
    galleryImages: [
      '/images/taj_mahal_sunrise.jpg',
      '/images/delhi_humayun_tomb.jpg',
      '/images/agra_fort.jpg',
      '/images/hawa_mahal_jaipur.jpg'
    ],
    relatedPackageSlug: 'golden-triangle-tour',
    overview:
      'Made for international travellers on their first trip to India in 2027: a relaxed 7-day private Golden Triangle tour with airport pickup, a Taj Mahal sunrise, government-licensed guides and a dedicated English-speaking chauffeur, with 24/7 WhatsApp support throughout.',
    highlights: [
      'Meet-and-greet pickup at Delhi International Airport (IGI) and drop-off on departure day',
      'Taj Mahal at sunrise plus a sunset view from Mehtab Bagh',
      'A slow-paced 7-day plan built around jet lag, with no 10-hour driving days',
      'Government-licensed English-speaking guides in Delhi, Agra and Jaipur',
      'Itinerary arranged around the Taj Mahal’s Friday closure'
    ],
    inclusions: [
      '6 nights in verified 4-star or heritage hotels with daily breakfast',
      'Private air-conditioned sedan or SUV with a professional chauffeur throughout',
      'Fuel, tolls, parking, state taxes and driver allowances',
      'Licensed monument guides in Delhi, Agra and Jaipur',
      'Cycle-rickshaw ride through Chandni Chowk in Old Delhi'
    ],
    terms: [
      'Private tour for couples, families and small groups; start date of your choice',
      'Monument entrance tickets, international flights and India e-Visa fees are not included',
      'Christmas, New Year, Diwali (29 Oct 2027) and Pushkar Fair dates are subject to hotel availability',
      'Itinerary can be extended to Udaipur, Ranthambore or Varanasi'
    ]
  },
  {
    id: 'off-2027-pushkar-intl',
    slug: 'pushkar-mela-2027-royal-rajasthan',
    category: 'rajasthan',
    title: 'Pushkar Mela 2027 & Royal Rajasthan: 9 Days Delhi · Jaipur · Pushkar · Udaipur',
    seoTitle: 'Pushkar Mela 2027 Tour: Camel Fair & Royal Rajasthan',
    duration: '9 Days / 8 Nights',
    offerPrice: 'Quote on Request',
    savings: 'Camel Fair Days Planned Around Kartik Purnima (14 Nov 2027)',
    validity: 'Departures in November 2027, timed to the official Pushkar Fair programme',
    route: 'Delhi (1N) → Jaipur (2N) → Pushkar (2N) → Jodhpur (1N) → Udaipur (2N)',
    image: '/images/day3_pushkar_ghats.jpg',
    galleryImages: [
      '/images/day3_pushkar_ghats.jpg',
      '/images/rajasthan_folk_dance.jpg',
      '/images/day4_jodhpur_mehrangarh.jpg',
      '/images/udaipur_lake_palace.jpg'
    ],
    relatedPackageSlug: 'royal-rajasthan-heritage-tour',
    overview:
      'Experience one of the world’s great traditional fairs. The Pushkar Camel Fair 2027 culminates on Kartik Purnima (14 November 2027), when pilgrims gather at the holy lake. We time your two nights in Pushkar to the fair’s official programme, then continue through Jodhpur’s blue city to the lakes of Udaipur.',
    highlights: [
      'Two nights in Pushkar during the camel fair, with time at the livestock grounds at dawn',
      'Evening aarti at the Pushkar ghats and a visit to the Brahma Temple',
      'Amber Fort and the City Palace in Jaipur; Mehrangarh Fort in Jodhpur',
      'Lake Pichola and the City Palace in Udaipur',
      'Photography-friendly timings with a local guide at the fair'
    ],
    inclusions: [
      '8 nights in verified hotels and heritage stays with daily breakfast (fair-season camp option in Pushkar on request)',
      'Private air-conditioned car with chauffeur from Delhi to Udaipur',
      'Fuel, tolls, parking, state taxes and driver allowances',
      'Licensed local guides in Jaipur, Pushkar, Jodhpur and Udaipur'
    ],
    terms: [
      'Exact fair dates are announced by Rajasthan Tourism; your itinerary is confirmed against the official programme',
      'Pushkar hotels and camps fill early during the fair; we recommend confirming by July 2027',
      'Return from Udaipur by domestic flight or road (quoted separately)',
      'Monument entrance tickets and international flights are not included'
    ]
  },
  {
    id: 'off-2027-holi-in',
    slug: 'holi-2027-jaipur-pushkar-long-weekend',
    category: 'rajasthan',
    title: 'Holi 2027 Long Weekend: Jaipur & Pushkar from Delhi (3 Days)',
    duration: '3 Days / 2 Nights',
    offerPrice: 'Quote on Request',
    savings: 'Holi Long Weekend: Saturday 20 to Monday 22 March 2027',
    validity: 'Holi long weekend, 20 to 22 March 2027 (extendable to 28 March with Good Friday)',
    route: 'Delhi → Jaipur (1N) → Pushkar (1N, Holi celebrations) → Delhi',
    image: '/images/hawa_mahal_jaipur.jpg',
    galleryImages: [
      '/images/hawa_mahal_jaipur.jpg',
      '/images/amber_fort_jaipur.jpg',
      '/images/day3_pushkar_ghats.jpg',
      '/images/rajasthan_folk_dance.jpg'
    ],
    relatedPackageSlug: 'jaipur-tour-packages',
    overview:
      'Celebrate Holi 2027 in Rajasthan without using leave. Holi falls on Monday 22 March 2027, giving you a three-day weekend: see Jaipur’s forts on Saturday, watch the Holika Dahan bonfire on Sunday evening, and play colours in Pushkar on Holi morning before your chauffeur drives you home.',
    highlights: [
      'Amber Fort, Hawa Mahal and the City Palace in Jaipur',
      'Holika Dahan evening on Sunday 21 March 2027',
      'Holi colour celebrations on Monday 22 March 2027',
      'Private car from your home in Delhi NCR and back, with a single driver for the whole weekend',
      'Extend to 9 days with Good Friday (26 March) by taking 3 days of leave'
    ],
    inclusions: [
      '2 nights in verified hotels with breakfast',
      'Private air-conditioned car (sedan or Innova Crysta) with chauffeur from Delhi NCR',
      'Fuel, tolls, parking, state taxes and driver allowances',
      'Sightseeing as per itinerary'
    ],
    terms: [
      'Holi is a peak weekend; hotels are confirmed in order of booking',
      'Holi celebrations are public events; please follow your guide’s safety advice',
      'Can be customised as Jaipur only, or extended to Udaipur over the Holi and Good Friday week',
      'Monument entrance tickets and personal expenses are not included'
    ]
  },
  {
    id: 'off-2027-diwali-in',
    slug: 'diwali-2027-rajasthan-long-weekend',
    category: 'rajasthan',
    title: 'Diwali 2027 Long Weekend in Jaipur & Udaipur from Delhi',
    duration: '3 to 5 Days',
    offerPrice: 'Quote on Request',
    savings: 'Diwali Long Weekend: Friday 29 to Sunday 31 October 2027',
    validity: 'Diwali week 2027, with departures from 28 October 2027',
    route: 'Delhi → Jaipur (2N, Diwali lights) → optional Udaipur (2N) → Delhi',
    image: '/images/udaipur_lake_palace.jpg',
    galleryImages: [
      '/images/udaipur_lake_palace.jpg',
      '/images/amber_fort_jaipur.jpg',
      '/images/day6_udaipur_lake_pichola.jpg',
      '/images/royal_heritage_haveli.jpg'
    ],
    relatedPackageSlug: 'jaipur-tour-packages',
    overview:
      'Diwali falls on Friday 29 October 2027, making a natural long weekend. See Jaipur’s walled city glowing with lights and decorated bazaars, stay in a heritage haveli, and add Udaipur’s lakes if you can take two more days. Ideal for families travelling from Delhi NCR.',
    highlights: [
      'Diwali evening in Jaipur, when Johari Bazaar and the walled city are lit up',
      'Amber Fort, Nahargarh sunset and the City Palace',
      'Heritage haveli stays chosen for families',
      'Optional 2-night Udaipur extension with a Lake Pichola boat ride',
      'Innova Crysta for families of 4 to 6 with luggage'
    ],
    inclusions: [
      'Verified hotels or heritage havelis with breakfast',
      'Private air-conditioned car with chauffeur from Delhi NCR and back',
      'Fuel, tolls, parking, state taxes and driver allowances',
      'Sightseeing as per itinerary'
    ],
    terms: [
      'Diwali is a peak period; we recommend booking by August 2027',
      'Festive dinners and special events at hotels are optional and quoted separately',
      'Monument entrance tickets and personal expenses are not included'
    ]
  }
];
