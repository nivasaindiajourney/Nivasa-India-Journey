import type { LandingPage } from './types';

/**
 * City-to-city cab routes and car-with-driver service pages (India domestic intent).
 *
 * Content rules for this file (real business, accuracy first):
 *  - No fares, per-km rates, discounts, ratings or customer numbers. Every price is "Quote on Request";
 *    pages explain what decides the fare and send readers to WhatsApp for the exact figure.
 *  - Distances and drive times are rounded, well-established figures ("about", "roughly").
 *    Toll amounts, state-permit rules and temple timings change, so they are described, not quoted.
 *  - Fleet matches src/data/faqs.ts: Etios / Dzire sedans (1-3 guests), Innova Crysta (4-6),
 *    9-12 seat Force Urbania / Tempo Traveller (groups).
 *  - Delhi–Dehradun Expressway fully opened 14 April 2026 (keyword research report). The company base is
 *    near Saharanpur (src/seo/siteConfig.ts).
 */

const PARENT = { name: 'Car Rental with Driver', path: '/car-rental-with-driver' };

export const CAB_LANDING_PAGES: LandingPage[] = [
  // ---------------------------------------------------------------------------------------------
  // 1. Hub
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'car-rental-with-driver',
    kind: 'cab',
    h1: 'Car Rental with Driver in Delhi, Jaipur & North India',
    seoTitle: 'Car Rental with Driver: Sedan, Innova & Tempo',
    metaDescription:
      'Car rental with driver from Delhi and Jaipur: AC sedan, Innova Crysta or 12 seater Tempo Traveller with a verified driver. WhatsApp us for an exact quote.',
    primaryKeyword: 'car rental with driver',
    kicker: 'Private Car & Driver · Delhi, Jaipur, Agra',
    intro:
      'Car rental with driver from Nivasa India Journey means a private AC car and a verified commercial driver for a city day, a one-way transfer or a multi-day trip across North India. Choose a sedan for 1 to 3 people, an Innova Crysta for 4 to 6, or a 9 to 12 seat Tempo Traveller or Force Urbania for groups. Send your date and route on WhatsApp and we reply with an exact quote.',
    image: '/images/amber_fort_jaipur.jpg',
    imageAlt: 'Amber Fort above the road into Jaipur, a common stop on a car rental with driver trip from Delhi',
    quickFacts: [
      { label: 'Vehicles', value: 'Sedan, Innova Crysta, Tempo Traveller' },
      { label: 'Group size', value: '1 to 12 travellers' },
      { label: 'Trip types', value: 'Local, one way, round trip, tours' },
      { label: 'Pickup', value: 'Delhi NCR, Jaipur, Saharanpur' },
      { label: 'Drivers', value: 'Verified, Hindi & English' },
      { label: 'Price', value: 'Quote on request' }
    ],
    content: `
## Car rental with driver: what you get
You do not drive. You get a private, air-conditioned vehicle with a professional driver who holds a valid commercial licence, knows the North Indian highways and speaks Hindi and functional English. The car is yours for the trip: it waits while you sightsee, stops when you want a break, and takes you door to door. Nobody else shares it.

This suits Indian families heading to a wedding or a temple, groups of friends on a weekend away, business travellers who need a car for the day, and overseas visitors who would rather not deal with Indian traffic. Foreign visitors do not need an Indian or international driving licence, because the driver drives.

## Choose your vehicle
| Vehicle | Seats | Luggage | Best for |
|---|---|---|---|
| Toyota Etios / Swift Dzire (sedan) | 1 to 3 guests | About 2 medium suitcases plus hand bags | Couples, solo travellers, airport and city runs |
| Toyota Innova Crysta (SUV) | 4 to 6 guests | Several suitcases; less space with 6 guests | Families, long highway days, hill roads |
| Force Urbania / Tempo Traveller | 9 to 12 guests | One bag per person in most cases; tell us if you carry more | Groups, wedding parties, pilgrim groups |

All vehicles are air-conditioned commercial vehicles with chilled bottled water on board. If you are unsure which size fits, tell us the number of people and bags and we will suggest one.

## Tempo Traveller on rent in Delhi (9 to 12 seater)
A 12 seater Tempo Traveller or Force Urbania is the simplest way to move a group together: one vehicle, one driver, one plan. Groups often book one for a Delhi city day, a weekend in Jaipur, a Haridwar and Rishikesh trip, Mathura and Vrindavan darshan, or an Agra day out. Share the number of travellers, the pickup point in Delhi, Noida, Gurugram or Ghaziabad, and your dates, and we will confirm the vehicle and send a quote. If your group is larger than 12, ask us whether two vehicles can be arranged.

## Local hire or outstation?
- **Local hire** is for use inside one city: Delhi sightseeing, meetings across Gurugram and Noida, a wedding day, or Jaipur sightseeing. It is usually planned around a set number of hours in the day.
- **Outstation hire** is any trip out of the city, from a same-day Agra run to a two-week Rajasthan tour. The driver stays with you for the whole trip and the quote covers the distance and the days.

## One way or round trip?
A **one way cab** drops you at your destination, for example Delhi to Dehradun or Jaipur to Udaipur. A **round trip** keeps the car and driver with you and brings you back, either the same day or after a few days. For a one way trip, the driver and car still have to return to base, so ask us to compare both options before you decide. Sometimes keeping the car makes more sense.

## What decides the fare
We do not publish fixed fares because every trip is different. These are the things that change the price:
- **Vehicle type:** a sedan costs less than an Innova Crysta, and a Tempo Traveller costs more again.
- **Distance and days:** total kilometres and the number of days the car is with you.
- **One way or round trip:** including whether the car returns empty.
- **Tolls, parking and state permits:** expressway tolls, monument and city parking, and interstate permit charges where they apply when you cross into Rajasthan, Uttar Pradesh or Uttarakhand.
- **Driver night allowance:** for overnight trips or very late finishes.
- **Waiting time and extra stops:** long waits or detours added on the day.

Every quote lists clearly what is included and what is not, so you know the total before you confirm.

## Popular cab routes
- [Delhi to Agra cab](/delhi-to-agra-cab): about 230 km on the Yamuna Expressway, for the Taj Mahal.
- [Delhi to Jaipur cab](/delhi-to-jaipur-cab): about 270 to 280 km to the Pink City.
- [Delhi to Vrindavan cab](/delhi-to-vrindavan-cab): Mathura and Vrindavan temples in a day.
- [Delhi to Haridwar taxi](/delhi-to-haridwar-taxi): Har Ki Pauri and on to Rishikesh.
- [Delhi to Dehradun taxi](/delhi-to-dehradun-taxi): via the new Delhi–Dehradun Expressway.
- [Delhi to Khatu Shyam cab](/delhi-to-khatu-shyam-cab): distance, route and a Salasar Balaji combination.
- [Jaipur to Udaipur taxi](/jaipur-to-udaipur-taxi): across Rajasthan, with optional stops.
- [Jaipur taxi service](/jaipur-taxi-service): local sightseeing, airport and railway transfers.

## How booking works
1. **Message us** on WhatsApp or call +91 8126716179 with your date, pickup point, destination, number of travellers and bags.
2. **Get a clear quote** that names the vehicle and lists what is included.
3. **Confirm**, and we share the driver's name, phone number and vehicle number before the trip.
4. **Travel.** Our team is on phone and WhatsApp throughout if you need to change a plan.

## Private driver for longer India trips
Many travellers start with a single transfer and then keep the car for a full tour. A private driver for 5 to 15 days is how our [Golden Triangle tour](/golden-triangle-tour), [Rajasthan tours](/rajasthan-tours) and [North India tour packages](/north-india-tour-packages) work. Hotels, guides and monuments are planned around the drive, and the same driver stays with you from start to finish. Browse all [tour packages](/tour-packages) or read our [travel FAQs](/travel-faqs).
    `,
    faqs: [
      {
        question: 'What is included in a car rental with driver?',
        answer:
          'You get a private AC vehicle and a verified commercial driver for your trip. Your quote lists exactly what is included, such as fuel, driver allowance, tolls, parking and state permits, so there are no surprises on the day.'
      },
      {
        question: 'Can I rent a 12 seater Tempo Traveller in Delhi?',
        answer:
          'Yes. We provide 9 to 12 seat Tempo Travellers and Force Urbania vans with a driver for groups, with pickup anywhere in Delhi NCR. Send your group size and dates on WhatsApp for availability and a quote.'
      },
      {
        question: 'Do foreign tourists need a driving licence to hire a car with driver in India?',
        answer:
          'No. The car comes with a professional driver, so you do not drive and do not need an Indian or international driving licence. You only need to share your pickup details and travel dates.'
      },
      {
        question: 'Which car should I choose for my group?',
        answer:
          'A Toyota Etios or Swift Dzire sedan suits 1 to 3 travellers, a Toyota Innova Crysta suits 4 to 6, and a Tempo Traveller or Force Urbania suits 9 to 12. If you carry a lot of luggage, choose the next size up.'
      },
      {
        question: 'Driver ke saath gaadi kiraye par kaise book karein?',
        answer:
          'Send your date, pickup point, destination and number of travellers on WhatsApp to +91 8126716179. We reply with the car type and a clear quote, and share the driver details once you confirm.'
      },
      {
        question: 'Do you offer one way cabs or only round trips?',
        answer:
          'We offer both. One way cabs drop you at your destination; round trips keep the car with you. Because the car must return to base after a one way trip, ask us to compare both before you book.'
      }
    ],
    related: [
      { label: 'Delhi to Agra Cab', path: '/delhi-to-agra-cab' },
      { label: 'Delhi to Jaipur Cab', path: '/delhi-to-jaipur-cab' },
      { label: 'Jaipur Taxi Service', path: '/jaipur-taxi-service' },
      { label: 'Golden Triangle Tour', path: '/golden-triangle-tour' },
      { label: 'Rajasthan Tours', path: '/rajasthan-tours' },
      { label: 'Same Day Tours from Delhi', path: '/same-day-tours' },
      { label: 'Travel FAQs', path: '/travel-faqs' }
    ],
    whatsappText:
      'Hello Nivasa India Journey, I need a car with driver from [pickup city] to [destination] on [date] for [number] people.',
    enquiryContext: 'Car rental with driver',
    areaServed: ['Delhi', 'Noida', 'Gurugram', 'Ghaziabad', 'Agra', 'Jaipur', 'Udaipur', 'Mathura', 'Vrindavan', 'Haridwar', 'Rishikesh', 'Dehradun', 'Saharanpur', 'Rajasthan', 'Uttar Pradesh', 'Uttarakhand']
  },

  // ---------------------------------------------------------------------------------------------
  // 2. Delhi to Agra
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'delhi-to-agra-cab',
    kind: 'cab',
    h1: 'Delhi to Agra Cab: One Way, Round Trip & Same Day',
    seoTitle: 'Delhi to Agra Cab: One Way, Round Trip & Fare',
    metaDescription:
      'Delhi to Agra cab with a private driver: about 230 km, 3.5 to 4 hours on the Yamuna Expressway. One way, round trip or same day. WhatsApp for the exact fare.',
    primaryKeyword: 'delhi to agra cab',
    kicker: 'Delhi → Agra · Private Cab',
    intro:
      'A Delhi to Agra cab covers about 230 km in roughly 3.5 to 4 hours on the Yamuna Expressway. We pick you up anywhere in Delhi, Noida or Gurugram in a private AC sedan, Innova Crysta or Tempo Traveller with a verified driver, for a one way drop, a round trip or a same-day Taj Mahal visit.',
    image: '/images/taj_mahal_hero.jpg',
    imageAlt: 'The Taj Mahal in Agra, the end point of a Delhi to Agra cab on the Yamuna Expressway',
    quickFacts: [
      { label: 'Distance', value: 'About 230 km' },
      { label: 'Drive time', value: 'Roughly 3.5 to 4 hours' },
      { label: 'Route', value: 'Yamuna Expressway' },
      { label: 'Vehicles', value: 'Sedan, Innova, Tempo Traveller' },
      { label: 'Best for', value: 'Taj Mahal day trips, one way drops' },
      { label: 'Pickup', value: 'Delhi, Noida, Gurugram, airport' }
    ],
    content: `
## Delhi to Agra cab: route and drive time
Agra is about 230 km from central Delhi. Most of the drive is on the six-lane **Yamuna Expressway**, which starts at Greater Noida and runs straight to the edge of Agra. From central or South Delhi the trip takes roughly **3.5 to 4 hours**. From Gurugram or West Delhi, add some time to cross the city. The expressway is fast and well kept, with food courts and fuel stops along the way.

## Best time to leave Delhi
- **Around 3:00 AM** if you want to see the Taj Mahal at sunrise. The roads are empty and you can sleep in the back.
- **Around 6:00 AM** for a relaxed same-day trip that still beats the Delhi morning rush.
- **Avoid 8 to 11 AM** on weekdays if you can, when city traffic slows the first hour.
- **December and January:** dense morning fog can slow the expressway. Allow extra time, and your driver will not rush in poor visibility.

## The Taj Mahal is closed on Fridays
The Taj Mahal is closed to general visitors every Friday. Agra Fort and the rest of the city stay open, but if the Taj is the reason for your trip, plan your Agra cab for Saturday to Thursday. The Taj opens 30 minutes before sunrise and closes 30 minutes before sunset.

## Stops worth making
- **Mathura and Vrindavan:** the Krishna temple towns sit just off the expressway. Add a few hours, or see our [Delhi to Vrindavan cab](/delhi-to-vrindavan-cab) page.
- **Agra Fort and Mehtab Bagh:** Agra Fort is a short drive from the Taj, and Mehtab Bagh across the river is the classic sunset viewpoint.
- **Fatehpur Sikri:** the Mughal ghost city about 40 km west of Agra, an easy stop if you continue to Jaipur.

## Choose your car
| Vehicle | Seats | Luggage | Best for |
|---|---|---|---|
| Toyota Etios / Swift Dzire | 1 to 3 | About 2 medium suitcases | Couples, same-day trips |
| Toyota Innova Crysta | 4 to 6 | Several suitcases | Families, sunrise departures |
| Tempo Traveller / Force Urbania | 9 to 12 | About one bag per person | Groups, office outings |

## One way, round trip or same day?
- **Same-day round trip:** the most popular choice. The driver waits while you visit the Taj and Agra Fort, then brings you back to Delhi in the evening. Our [Same Day Agra Tour](/tour-packages/same-day-agra-tour-from-delhi) adds a licensed guide and a timed plan.
- **One way Delhi to Agra taxi:** a drop at your Agra hotel or station. Useful if you are continuing by train.
- **Round trip with a night in Agra:** see the Taj at sunset and sunrise without a 3 AM alarm. Our [Agra overnight tour](/tour-packages/agra-overnight-sunrise-taj-mahal-tour) is built this way.
- **Onward to Jaipur:** keep the car and continue via Fatehpur Sikri. That is the [Golden Triangle tour](/golden-triangle-tour) route.

## What decides the Delhi to Agra cab fare
- The **vehicle** you choose.
- **One way or round trip**, and whether you stay overnight.
- **Expressway tolls and parking** at the monuments.
- **Driver night allowance** if you stay in Agra.
- **Waiting time** and any extra stops such as Mathura.

We do not quote a fixed rate on the website. Send your date, pickup point and group size on WhatsApp and we reply with an exact fare that lists what is included.

## How to book
1. WhatsApp or call +91 8126716179 with your date, pickup address and number of travellers.
2. Get the vehicle and fare in writing.
3. Confirm, and receive the driver's name, phone number and car number before the trip.

Planning the day? Read our [same day Agra tour guide](/travel-blog/same-day-agra-tour-from-delhi-2027).
    `,
    faqs: [
      {
        question: 'How far is Agra from Delhi by road?',
        answer:
          'Agra is about 230 km from central Delhi by road. Most of the drive is on the Yamuna Expressway from Greater Noida to Agra.'
      },
      {
        question: 'Delhi se Agra cab kitne ghante lagti hai?',
        answer:
          'A cab from Delhi to Agra takes roughly 3.5 to 4 hours via the Yamuna Expressway. Leaving early in the morning avoids Delhi traffic and keeps the drive at the shorter end.'
      },
      {
        question: 'Can I book a one way Delhi to Agra taxi?',
        answer:
          'Yes. We offer one way drops to any hotel, station or address in Agra. Since the car returns to Delhi empty, ask us to compare the one way and round trip fares before you book.'
      },
      {
        question: 'Is a same-day Delhi to Agra trip by cab possible?',
        answer:
          'Yes. With an early start you can see the Taj Mahal and Agra Fort and be back in Delhi by evening. The driver waits for you in Agra all day.'
      },
      {
        question: 'Is the Taj Mahal open on Fridays?',
        answer:
          'No. The Taj Mahal is closed to general visitors every Friday. Plan your Delhi to Agra cab for Saturday to Thursday if you want to go inside.'
      },
      {
        question: 'How much is the Delhi to Agra cab fare?',
        answer:
          'The fare depends on the car type, one way or round trip, tolls, parking and any night stay. WhatsApp +91 8126716179 with your date and group size for an exact fare.'
      }
    ],
    related: [
      { label: 'Same Day Agra Tour from Delhi', path: '/tour-packages/same-day-agra-tour-from-delhi' },
      { label: 'Agra Overnight Sunrise Tour', path: '/tour-packages/agra-overnight-sunrise-taj-mahal-tour' },
      { label: 'Agra Tour Packages', path: '/agra-tour-packages' },
      { label: 'Agra City Guide', path: '/destinations/agra' },
      { label: 'Delhi to Vrindavan Cab', path: '/delhi-to-vrindavan-cab' },
      { label: 'Golden Triangle Tour', path: '/golden-triangle-tour' }
    ],
    parent: PARENT,
    whatsappText: 'Hello Nivasa India Journey, I need a Delhi to Agra cab on [date] for [number] people.',
    enquiryContext: 'Cab: Delhi to Agra',
    areaServed: ['Delhi', 'Noida', 'Greater Noida', 'Gurugram', 'Agra', 'Mathura']
  },

  // ---------------------------------------------------------------------------------------------
  // 3. Delhi to Jaipur
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'delhi-to-jaipur-cab',
    kind: 'cab',
    h1: 'Delhi to Jaipur Cab & Taxi: One Way or Round Trip',
    seoTitle: 'Delhi to Jaipur Cab & Taxi: One Way or Round Trip',
    metaDescription:
      'Delhi to Jaipur cab and taxi: about 270 to 280 km, roughly 4.5 to 6 hours, private AC car with driver. One way or round trip. WhatsApp us for an exact fare.',
    primaryKeyword: 'delhi to jaipur cab',
    kicker: 'Delhi → Jaipur · Private Cab & Taxi',
    intro:
      'A Delhi to Jaipur cab covers about 270 to 280 km and takes roughly 4.5 to 6 hours, depending on your pickup point and traffic. We send a private AC sedan, Innova Crysta or Tempo Traveller with a verified driver to your door in Delhi, Gurugram or Noida, for a one way taxi drop or a round trip.',
    image: '/images/hawa_mahal_jaipur.jpg',
    imageAlt: 'Hawa Mahal in Jaipur, a first stop after a Delhi to Jaipur cab ride',
    quickFacts: [
      { label: 'Distance', value: 'About 270 to 280 km' },
      { label: 'Drive time', value: 'Roughly 4.5 to 6 hours' },
      { label: 'Route', value: 'NH48 or Delhi–Mumbai Expressway' },
      { label: 'Vehicles', value: 'Sedan, Innova, Tempo Traveller' },
      { label: 'Best for', value: 'One way drops, weekends, day trips' },
      { label: 'Pickup', value: 'Delhi, Gurugram, Noida, airport' }
    ],
    content: `
## Delhi to Jaipur cab: route and drive time
Jaipur is about 270 to 280 km from Delhi. Drivers use one of two routes:
- **NH48** through Gurugram, Manesar, Neemrana and Kotputli. This is the traditional highway, with plenty of dhabas and fuel stops.
- **The Delhi–Mumbai Expressway section** with its link towards Jaipur. It can be quicker, especially from South Delhi and Gurugram.

Your driver chooses on the day based on your pickup point and traffic. Plan on **roughly 4.5 to 6 hours** door to door. The first hour inside Delhi and Gurugram makes the biggest difference.

## Best time to leave Delhi
- **5:00 to 6:00 AM** gets you clear of Gurugram before the rush and into Jaipur by late morning.
- **After 8:00 PM** works well for a one way taxi if you want to arrive and sleep.
- **Avoid Friday evenings and Sunday evenings** if you can, when weekend traffic builds on the highway near Gurugram.
- **December and January:** morning fog can slow the first part of the drive.

## Stops worth making
- **Neemrana:** roughly halfway, home to the Neemrana Fort-Palace heritage hotel and a good place for a break.
- **Highway dhabas around Behror and Kotputli** for parathas and chai.
- **Amber Fort and Jal Mahal** sit on the Delhi side of Jaipur, so you can stop on the way in rather than doubling back.

## Choose your car
| Vehicle | Seats | Luggage | Best for |
|---|---|---|---|
| Toyota Etios / Swift Dzire | 1 to 3 | About 2 medium suitcases | Couples, business trips, one way drops |
| Toyota Innova Crysta | 4 to 6 | Several suitcases | Families, weekend trips |
| Tempo Traveller / Force Urbania | 9 to 12 | About one bag per person | Wedding groups, friends' trips |

## Delhi to Jaipur one way taxi
A one way taxi drops you at your Jaipur hotel, the airport or Jaipur Junction station. It suits people relocating, attending a wedding or starting a Rajasthan trip by train or flight from Jaipur. The car and driver have to come back to Delhi, so the one way fare reflects that. Ask us for both one way and round trip fares and we will tell you which works out better for your dates.

## Round trip and same-day ideas
- **Same-day Jaipur trip:** about 8 to 10 hours of driving in total, with Amber Fort, Hawa Mahal and the City Palace in between. Our [Jaipur same day tour from Delhi](/tour-packages/jaipur-same-day-tour-from-delhi) has a timed plan and a guide.
- **Weekend in Jaipur:** keep the car for two or three days. See our [Jaipur tour package](/tour-packages/jaipur-tour-packages).
- **Continue across Rajasthan:** the same car can carry on to [Udaipur](/jaipur-to-udaipur-taxi), Jodhpur or Jaisalmer. Browse [Rajasthan tours](/rajasthan-tours).

## What decides the Delhi to Jaipur taxi fare
- **Car type:** sedan, Innova Crysta or Tempo Traveller.
- **One way or round trip**, and how many days.
- **Tolls, parking and the Rajasthan state permit**, where it applies to vehicles entering from Delhi.
- **Driver night allowance** for overnight trips.
- **Waiting time** and sightseeing stops added on the day.

Send your date and pickup on WhatsApp and we reply with the exact fare and what it includes.

## How to book
1. WhatsApp or call +91 8126716179 with your date, pickup address, drop point in Jaipur and number of travellers.
2. Get the car type and fare in writing.
3. Confirm, and receive the driver's details before the trip.

For planning, read our [Jaipur day trip guide](/travel-blog/jaipur-day-trip-from-delhi-2027) or the [Jaipur city guide](/destinations/jaipur).
    `,
    faqs: [
      {
        question: 'How long does a Delhi to Jaipur cab take?',
        answer:
          'Roughly 4.5 to 6 hours for about 270 to 280 km. An early start from Delhi or Gurugram keeps the drive at the shorter end.'
      },
      {
        question: 'Do you offer a Delhi to Jaipur one way taxi?',
        answer:
          'Yes. We drop you at any hotel, address, the airport or Jaipur Junction station. Ask us to compare one way and round trip fares, because the car has to return to Delhi.'
      },
      {
        question: 'Which route does the driver take from Delhi to Jaipur?',
        answer:
          'Either NH48 via Gurugram, Neemrana and Kotputli, or the Delhi–Mumbai Expressway section towards Jaipur. The driver picks the faster one on the day based on your pickup point and traffic.'
      },
      {
        question: 'Can I do a Delhi to Jaipur round trip in one day?',
        answer:
          'Yes, but it is a long day of 14 hours or more. Leave around 5 AM to see Amber Fort, Hawa Mahal and the City Palace and return by late evening.'
      },
      {
        question: 'Delhi se Jaipur taxi ka kiraya kitna hai?',
        answer:
          'The fare depends on the car type, one way or round trip, tolls, parking and state permit. WhatsApp +91 8126716179 with your date and group size for an exact fare.'
      },
      {
        question: 'Can I stop at Amber Fort on the way into Jaipur?',
        answer:
          'Yes. Amber Fort and Jal Mahal are on the Delhi side of Jaipur, so the driver can stop there before dropping you at your hotel.'
      }
    ],
    related: [
      { label: 'Jaipur Same Day Tour from Delhi', path: '/tour-packages/jaipur-same-day-tour-from-delhi' },
      { label: 'Jaipur Weekend Tour', path: '/tour-packages/jaipur-tour-packages' },
      { label: 'Jaipur Taxi Service', path: '/jaipur-taxi-service' },
      { label: 'Jaipur to Udaipur Taxi', path: '/jaipur-to-udaipur-taxi' },
      { label: 'Delhi to Khatu Shyam Cab', path: '/delhi-to-khatu-shyam-cab' },
      { label: 'Rajasthan Tours', path: '/rajasthan-tours' }
    ],
    parent: PARENT,
    whatsappText: 'Hello Nivasa India Journey, I need a Delhi to Jaipur cab (one way / round trip) on [date] for [number] people.',
    enquiryContext: 'Cab: Delhi to Jaipur',
    areaServed: ['Delhi', 'Gurugram', 'Noida', 'Neemrana', 'Jaipur', 'Rajasthan']
  },

  // ---------------------------------------------------------------------------------------------
  // 4. Delhi to Vrindavan
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'delhi-to-vrindavan-cab',
    kind: 'cab',
    h1: 'Delhi to Vrindavan Cab with Mathura Darshan',
    seoTitle: 'Delhi to Vrindavan Cab: Mathura & Vrindavan Trip',
    metaDescription:
      'Delhi to Vrindavan cab: about 160 to 180 km, roughly 3 hours via the Yamuna Expressway. Add Mathura, Govardhan or Barsana. WhatsApp us for the exact fare.',
    primaryKeyword: 'delhi to vrindavan cab',
    kicker: 'Delhi → Vrindavan & Mathura · Private Cab',
    intro:
      'A Delhi to Vrindavan cab covers about 160 to 180 km and takes roughly 3 hours via the Yamuna Expressway. Our driver picks you up anywhere in Delhi NCR in a private AC sedan, Innova Crysta or Tempo Traveller, takes you to the temples of Vrindavan and Mathura, waits through darshan and brings you home the same day.',
    image: '/images/mathura_vrindavan.jpg',
    imageAlt: 'Temple in Mathura and Vrindavan, visited on a Delhi to Vrindavan cab day trip',
    quickFacts: [
      { label: 'Distance', value: 'About 160 to 180 km' },
      { label: 'Drive time', value: 'Roughly 3 hours' },
      { label: 'Route', value: 'Yamuna Expressway' },
      { label: 'Mathura to Vrindavan', value: 'About 15 km' },
      { label: 'Vehicles', value: 'Sedan, Innova, Tempo Traveller' },
      { label: 'Pickup', value: 'Delhi, Noida, Gurugram, Ghaziabad' }
    ],
    content: `
## Delhi to Vrindavan cab: route and drive time
Vrindavan is about 160 to 180 km from Delhi depending on where you start. The quickest way is the **Yamuna Expressway** from Greater Noida, leaving it at the Vrindavan / Mathura exit. Plan on **roughly 3 hours** from central Delhi, a little more from Gurugram or West Delhi. Mathura is about 15 km from Vrindavan, so most families see both towns in the same day.

## Best time to leave Delhi
- **5:30 to 6:30 AM** gets you to Vrindavan for the morning darshan, before the temples close for their afternoon break.
- **Weekends and Ekadashi days** are much busier at Banke Bihari. Leave earlier on those days.
- **Return after the Prem Mandir lights** in the evening and you are home late at night. Many groups prefer this to a midday return.

## A typical Mathura Vrindavan day by cab
1. Early pickup in Delhi, Noida, Gurugram or Ghaziabad.
2. **Banke Bihari Temple** in Vrindavan for morning darshan. Lanes are narrow, so the driver drops you as close as parking allows.
3. **ISKCON Krishna Balaram Temple** and lunch.
4. **Krishna Janmabhoomi** and **Vishram Ghat** in Mathura in the afternoon. Phones and bags are not allowed inside the Janmabhoomi complex, so leave them in the car.
5. **Prem Mandir** after dark for the lights and fountain show.
6. Drive back to Delhi.

Temple timings change with the season and on festival days, so we check them for your date. Our [Mathura Vrindavan same day tour](/tour-packages/mathura-vrindavan-same-day-tour) follows this plan.

## Add Govardhan, Barsana or Gokul
With a full day or a night in Braj, the cab can also cover **Govardhan** for the parikrama, **Barsana** and **Nandgaon** (famous for Lathmar Holi), and **Gokul**. Tell us which places you want and we plan the order around temple timings. See our [Mathura Vrindavan tour packages](/mathura-vrindavan-tour-packages) for 2-day plans, and our [Braj Holi 2027 guide](/travel-blog/braj-holi-2027-barsana-vrindavan) if you are going for Holi.

## Choose your car
| Vehicle | Seats | Luggage | Best for |
|---|---|---|---|
| Toyota Etios / Swift Dzire | 1 to 3 | Day bags | Couples, small families |
| Toyota Innova Crysta | 4 to 6 | Day bags and a few suitcases | Families with elders |
| Tempo Traveller / Force Urbania | 9 to 12 | About one bag per person | Satsang groups, extended families |

## Combine with Agra
Agra is about an hour further down the same expressway. A popular plan is Mathura and Vrindavan on day one, a night in Agra and the Taj Mahal at sunrise. See our [Delhi to Agra cab](/delhi-to-agra-cab) page. Remember the Taj Mahal is closed on Fridays.

## What decides the Delhi to Vrindavan cab fare
- **Car type** and number of travellers.
- **Same-day return or overnight stay**, and the driver night allowance if you stay.
- **Expressway tolls and parking** in Vrindavan and Mathura.
- **Extra places** such as Govardhan, Barsana or Agra.
- **Waiting time** on busy festival days.

WhatsApp us your date and group size and we reply with the exact fare and what it includes.

## How to book
1. WhatsApp or call +91 8126716179 with your date, pickup address and number of travellers.
2. Tell us which temples you want to visit.
3. Confirm, and receive the driver's details before the trip.

Read more in our [Mathura and Vrindavan day trip guide](/travel-blog/mathura-vrindavan-day-trip-2027).
    `,
    faqs: [
      {
        question: 'How far is Vrindavan from Delhi?',
        answer:
          'Vrindavan is about 160 to 180 km from Delhi depending on your starting point. By cab it takes roughly 3 hours via the Yamuna Expressway.'
      },
      {
        question: 'Can I visit Mathura and Vrindavan in one day by cab?',
        answer:
          'Yes. The two towns are about 15 km apart. With an early start you can see Banke Bihari, ISKCON, Krishna Janmabhoomi and Prem Mandir and be back in Delhi the same night.'
      },
      {
        question: 'Delhi se Vrindavan cab kitne baje nikalna chahiye?',
        answer:
          'Leave Delhi between 5:30 and 6:30 AM to reach Vrindavan for morning darshan, before the temples close for their afternoon break.'
      },
      {
        question: 'Can the cab take us to Govardhan and Barsana too?',
        answer:
          'Yes. Tell us when you book and we add Govardhan, Barsana, Nandgaon or Gokul to the plan. Covering them comfortably may need a longer day or an overnight stay.'
      },
      {
        question: 'Do you have Tempo Travellers for group trips to Vrindavan?',
        answer:
          'Yes. We provide 9 to 12 seat Tempo Travellers and Force Urbania vans with a driver for group darshan trips from Delhi NCR.'
      },
      {
        question: 'What is the Delhi to Vrindavan cab fare?',
        answer:
          'It depends on the car, same-day or overnight, tolls, parking and any extra places. WhatsApp +91 8126716179 with your date and group size for an exact fare.'
      }
    ],
    related: [
      { label: 'Mathura Vrindavan Same Day Tour', path: '/tour-packages/mathura-vrindavan-same-day-tour' },
      { label: 'Mathura Vrindavan Tour Packages', path: '/mathura-vrindavan-tour-packages' },
      { label: 'Mathura Vrindavan Day Trip Guide', path: '/travel-blog/mathura-vrindavan-day-trip-2027' },
      { label: 'Braj Holi 2027 Guide', path: '/travel-blog/braj-holi-2027-barsana-vrindavan' },
      { label: 'Delhi to Agra Cab', path: '/delhi-to-agra-cab' },
      { label: 'Same Day Tours from Delhi', path: '/same-day-tours' }
    ],
    parent: PARENT,
    whatsappText: 'Hello Nivasa India Journey, I need a Delhi to Vrindavan cab (with Mathura) on [date] for [number] people.',
    enquiryContext: 'Cab: Delhi to Vrindavan',
    areaServed: ['Delhi', 'Noida', 'Gurugram', 'Ghaziabad', 'Vrindavan', 'Mathura', 'Govardhan', 'Barsana', 'Gokul']
  },

  // ---------------------------------------------------------------------------------------------
  // 5. Delhi to Haridwar
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'delhi-to-haridwar-taxi',
    kind: 'cab',
    h1: 'Delhi to Haridwar Taxi & Rishikesh Cab Service',
    seoTitle: 'Delhi to Haridwar Taxi & Rishikesh Cab Service',
    metaDescription:
      'Delhi to Haridwar taxi: about 220 km, roughly 5 to 6 hours, private AC car with driver. Add Rishikesh and the Ganga Aarti. WhatsApp us for the exact fare.',
    primaryKeyword: 'delhi to haridwar taxi',
    kicker: 'Delhi → Haridwar & Rishikesh · Private Taxi',
    intro:
      'A Delhi to Haridwar taxi covers about 220 km and takes roughly 5 to 6 hours, depending on traffic through Meerut and Muzaffarnagar. We send a private AC sedan, Innova Crysta or Tempo Traveller with a verified driver to your door in Delhi NCR, and the same car can continue about 25 km to Rishikesh.',
    image: '/images/varanasi_ganga_aarti.jpg',
    imageAlt: 'Evening Ganga Aarti with lamps on the river, like the aarti at Har Ki Pauri in Haridwar',
    quickFacts: [
      { label: 'Distance', value: 'About 220 km' },
      { label: 'Drive time', value: 'Roughly 5 to 6 hours' },
      { label: 'Haridwar to Rishikesh', value: 'About 25 km' },
      { label: 'Vehicles', value: 'Sedan, Innova, Tempo Traveller' },
      { label: 'Best for', value: 'Ganga Aarti, pilgrim groups' },
      { label: 'Pickup', value: 'Delhi NCR, Saharanpur' }
    ],
    content: `
## Delhi to Haridwar taxi: route and drive time
Haridwar is about 220 km from Delhi. The usual route leaves East Delhi on the **Delhi–Meerut Expressway**, then follows the highway through **Meerut, Muzaffarnagar and Roorkee** to Haridwar. On some days the new Delhi–Dehradun Expressway can be quicker for part of the way. Your driver picks the faster route for your pickup point and the traffic.

Plan on **roughly 5 to 6 hours**. Weekends, festival days and holiday seasons can add more.

## Best time to leave Delhi
- **5:00 to 6:00 AM** gets you to Haridwar by late morning, with time for a dip at Har Ki Pauri and lunch.
- **For the evening Ganga Aarti**, which starts around sunset at Har Ki Pauri, leave by late morning at the latest. Arrive early, because the ghats fill up well before the aarti.
- **Saturday and Sunday mornings** are busy on this highway. A weekday is easier if you can choose.

## Kanwar Yatra and festival days
During the **Kanwar Yatra** in the month of Shravan (usually July to August), heavy pilgrim traffic and road diversions affect the Delhi–Meerut–Haridwar highway for several days. Big bathing days on the Ganga also bring traffic restrictions in Haridwar. If your trip falls in these periods, tell us your dates and we will advise the best timing or route.

## Stops worth making
- **Highway restaurants around Khatauli and Muzaffarnagar**, the traditional breakfast stop on this road.
- **Roorkee**, the last town before Haridwar, if you need a break.
- **Rishikesh**, about 25 km beyond Haridwar: Triveni Ghat, the Parmarth Niketan aarti, and the riverside ashrams and cafés.

## Add Rishikesh, Dehradun or Mussoorie
The same taxi can continue from Haridwar to Rishikesh in about an hour, and on to Dehradun or Mussoorie on a longer trip. A common plan is Haridwar for the evening aarti, a night's stay, and Rishikesh the next morning. If you only need to reach Dehradun, see our [Delhi to Dehradun taxi](/delhi-to-dehradun-taxi) page.

## Choose your car
| Vehicle | Seats | Luggage | Best for |
|---|---|---|---|
| Toyota Etios / Swift Dzire | 1 to 3 | About 2 medium suitcases | Couples, short trips |
| Toyota Innova Crysta | 4 to 6 | Several suitcases | Families, hill drives beyond Rishikesh |
| Tempo Traveller / Force Urbania | 9 to 12 | About one bag per person | Pilgrim groups, friends' trips |

## Pickups near Saharanpur
Our base is near Saharanpur, so Haridwar, Roorkee and the surrounding area are home ground for our drivers. We also arrange pickups from Saharanpur and nearby towns for Haridwar, Rishikesh and Delhi.

## What decides the Delhi to Haridwar taxi fare
- **Car type** and number of travellers.
- **One way, round trip or multi-day**, and whether you add Rishikesh.
- **Tolls, parking and the Uttarakhand state permit**, where it applies.
- **Driver night allowance** for overnight stays.
- **Waiting time** and extra stops.

Send your date and pickup on WhatsApp and we reply with the exact fare and what it includes.

## How to book
1. WhatsApp or call +91 8126716179 with your date, pickup address and number of travellers.
2. Tell us if you want Rishikesh, an overnight stay or the evening aarti.
3. Confirm, and receive the driver's details before the trip.

Looking for a wider North India trip? See our [North India tour packages](/north-india-tour-packages).
    `,
    faqs: [
      {
        question: 'How far is Haridwar from Delhi by taxi?',
        answer:
          'Haridwar is about 220 km from Delhi. A taxi takes roughly 5 to 6 hours via Meerut, Muzaffarnagar and Roorkee, longer on weekends and festival days.'
      },
      {
        question: 'Can the same taxi take us to Rishikesh?',
        answer:
          'Yes. Rishikesh is about 25 km from Haridwar, roughly an hour by road. Add it when you book, as a same-day stop or the next morning.'
      },
      {
        question: 'Can we see the Ganga Aarti at Har Ki Pauri on a day trip?',
        answer:
          'Yes, but it makes a long day because the aarti is around sunset and the drive back is 5 to 6 hours. Most families stay one night in Haridwar.'
      },
      {
        question: 'Delhi se Haridwar taxi kab book karni chahiye?',
        answer:
          'Book a few days ahead for normal dates, and well in advance for weekends, Kanwar Yatra and major bathing days, when cars and roads are busiest.'
      },
      {
        question: 'Does the Kanwar Yatra affect the Delhi to Haridwar road?',
        answer:
          'Yes. During the Kanwar Yatra in Shravan, usually July to August, heavy pilgrim traffic and diversions slow the route for several days. Tell us your dates and we will advise.'
      },
      {
        question: 'Do you pick up from Saharanpur for Haridwar?',
        answer:
          'Yes. Our base is near Saharanpur, so we arrange pickups from Saharanpur and nearby towns to Haridwar, Rishikesh and Delhi.'
      }
    ],
    related: [
      { label: 'Delhi to Dehradun Taxi', path: '/delhi-to-dehradun-taxi' },
      { label: 'North India Tour Packages', path: '/north-india-tour-packages' },
      { label: 'Delhi to Vrindavan Cab', path: '/delhi-to-vrindavan-cab' },
      { label: 'Car Rental with Driver', path: '/car-rental-with-driver' },
      { label: 'Contact Us', path: '/contact' }
    ],
    parent: PARENT,
    whatsappText: 'Hello Nivasa India Journey, I need a Delhi to Haridwar taxi (with / without Rishikesh) on [date] for [number] people.',
    enquiryContext: 'Cab: Delhi to Haridwar',
    areaServed: ['Delhi', 'Noida', 'Ghaziabad', 'Meerut', 'Muzaffarnagar', 'Roorkee', 'Haridwar', 'Rishikesh', 'Saharanpur']
  },

  // ---------------------------------------------------------------------------------------------
  // 6. Delhi to Dehradun
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'delhi-to-dehradun-taxi',
    kind: 'cab',
    h1: 'Delhi to Dehradun Taxi via the New Expressway',
    seoTitle: 'Delhi to Dehradun Taxi via the New Expressway',
    metaDescription:
      'Delhi to Dehradun taxi on the new Delhi–Dehradun Expressway via Saharanpur. Private AC car with driver, one way or round trip. WhatsApp us for the exact fare.',
    primaryKeyword: 'delhi to dehradun taxi',
    kicker: 'Delhi → Dehradun · Private Taxi',
    intro:
      'A Delhi to Dehradun taxi now runs on the Delhi–Dehradun Expressway, fully open since 14 April 2026, past Baghpat, Shamli and Saharanpur. Expect roughly 3 to 4 hours door to door, depending on your pickup point. We send a private AC sedan, Innova Crysta or Tempo Traveller with a verified driver, one way or round trip.',
    image: '/images/varanasi_ganga_aarti.jpg',
    imageAlt: 'Evening Ganga Aarti lamps on the river, the kind of ceremony held at Haridwar and Rishikesh near Dehradun',
    quickFacts: [
      { label: 'Route', value: 'Delhi–Dehradun Expressway' },
      { label: 'Drive time', value: 'Roughly 3 to 4 hours' },
      { label: 'Passes', value: 'Baghpat, Shamli, Saharanpur' },
      { label: 'Vehicles', value: 'Sedan, Innova, Tempo Traveller' },
      { label: 'Best for', value: 'One way drops, Mussoorie trips' },
      { label: 'Pickup', value: 'Delhi NCR, Saharanpur' }
    ],
    content: `
## Delhi to Dehradun taxi on the new expressway
The **Delhi–Dehradun Expressway** opened fully on 14 April 2026. It starts in East Delhi, runs north past **Baghpat, Shamli and Saharanpur**, and crosses the Shivalik hills into Dehradun. It has replaced the old road through Meerut and Muzaffarnagar as the main route for most trips.

Plan on **roughly 3 to 4 hours** door to door. Where you start in Delhi NCR matters most: East Delhi, Noida and Ghaziabad are closest to the start of the expressway, while Gurugram and South Delhi add time to cross the city.

## Pickups in Saharanpur
Our base is near **Saharanpur**, on this route. That makes it easy for us to arrange:
- **Saharanpur to Dehradun** and **Saharanpur to Delhi** one way cabs.
- **Saharanpur to Haridwar, Rishikesh or Mussoorie** trips.
- Pickups from towns nearby, such as Chutmalpur, Deoband and Roorkee, on request.

## Best time to leave Delhi
- **Early morning (5:00 to 7:00 AM)** gets you out of Delhi before traffic and into Dehradun by mid-morning.
- **Friday evenings and Sunday evenings** are busy with weekend travellers to and from the hills.
- **Monsoon (July to September):** the expressway is fine, but hill roads beyond Dehradun, such as the Mussoorie road, can be affected by rain. Keep some buffer time.

## Stops and onward trips
- **Mussoorie** is roughly an hour or more uphill from Dehradun. An Innova Crysta is the most comfortable car for the climb with a family.
- **Rishikesh** and **Haridwar** are about an hour or so from Dehradun. A loop of Dehradun, Rishikesh and Haridwar works well over two or three days. See our [Delhi to Haridwar taxi](/delhi-to-haridwar-taxi) page.
- **Saharanpur** itself is a convenient break on the way.

## Choose your car
| Vehicle | Seats | Luggage | Best for |
|---|---|---|---|
| Toyota Etios / Swift Dzire | 1 to 3 | About 2 medium suitcases | Students, couples, one way drops |
| Toyota Innova Crysta | 4 to 6 | Several suitcases | Families, Mussoorie hill road |
| Tempo Traveller / Force Urbania | 9 to 12 | About one bag per person | Groups, school and college trips |

## One way or round trip?
Many Dehradun trips are **one way**: students going to college, families moving, or people flying out of Jolly Grant Airport. A **round trip** keeps the car with you for Mussoorie, Rishikesh or a few days in the hills. Ask us to compare both. Since the car returns to base after a one way drop, the difference is sometimes smaller than you expect.

## What decides the Delhi to Dehradun taxi fare
- **Car type** and number of travellers.
- **One way or round trip**, and the number of days.
- **Expressway tolls, parking and the Uttarakhand state permit**, where it applies.
- **Driver night allowance** for overnight stays.
- **Hill driving** to Mussoorie or beyond, and extra stops.

WhatsApp us your date, pickup point and group size, and we reply with the exact fare and what it includes.

## How to book
1. WhatsApp or call +91 8126716179 with your date, pickup address and drop point in Dehradun.
2. Get the car type and fare in writing.
3. Confirm, and receive the driver's details before the trip.

Planning a longer trip? See our [North India tour packages](/north-india-tour-packages).
    `,
    faqs: [
      {
        question: 'How long does a Delhi to Dehradun taxi take on the new expressway?',
        answer:
          'Roughly 3 to 4 hours door to door on the Delhi–Dehradun Expressway, depending on where you start in Delhi NCR and the traffic leaving the city.'
      },
      {
        question: 'When did the Delhi–Dehradun Expressway open?',
        answer:
          'The Delhi–Dehradun Expressway opened fully on 14 April 2026. It runs from East Delhi past Baghpat, Shamli and Saharanpur to Dehradun.'
      },
      {
        question: 'Do you offer Saharanpur to Dehradun or Saharanpur to Delhi taxis?',
        answer:
          'Yes. Our base is near Saharanpur, so we arrange one way and round trip cabs from Saharanpur to Dehradun, Delhi, Haridwar and Rishikesh.'
      },
      {
        question: 'Can the taxi go on to Mussoorie?',
        answer:
          'Yes. Mussoorie is uphill from Dehradun, and the same car and driver can take you there. An Innova Crysta is the most comfortable choice for families on the hill road.'
      },
      {
        question: 'Delhi se Dehradun taxi one way milegi?',
        answer:
          'Yes, we provide one way taxis from Delhi to Dehradun as well as round trips. WhatsApp +91 8126716179 with your date and pickup for the exact fare.'
      }
    ],
    related: [
      { label: 'Delhi to Haridwar Taxi', path: '/delhi-to-haridwar-taxi' },
      { label: 'North India Tour Packages', path: '/north-india-tour-packages' },
      { label: 'Car Rental with Driver', path: '/car-rental-with-driver' },
      { label: 'Delhi Tour Packages', path: '/delhi-tour-packages' },
      { label: 'Contact Us', path: '/contact' }
    ],
    parent: PARENT,
    whatsappText: 'Hello Nivasa India Journey, I need a Delhi to Dehradun taxi (one way / round trip) on [date] for [number] people.',
    enquiryContext: 'Cab: Delhi to Dehradun',
    areaServed: ['Delhi', 'Noida', 'Ghaziabad', 'Baghpat', 'Shamli', 'Saharanpur', 'Dehradun', 'Mussoorie', 'Rishikesh', 'Haridwar']
  },

  // ---------------------------------------------------------------------------------------------
  // 7. Jaipur to Udaipur
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'jaipur-to-udaipur-taxi',
    kind: 'cab',
    h1: 'Jaipur to Udaipur Taxi: Route, Stops & Cars',
    seoTitle: 'Jaipur to Udaipur Taxi: Route, Stops & Cars',
    metaDescription:
      'Jaipur to Udaipur taxi: about 390 to 420 km, roughly 6 to 7 hours, with optional stops at Chittorgarh or Pushkar. Private car and driver. WhatsApp for a fare.',
    primaryKeyword: 'jaipur to udaipur taxi',
    kicker: 'Jaipur → Udaipur · Private Taxi',
    intro:
      'A Jaipur to Udaipur taxi covers about 390 to 420 km, depending on the route, and takes roughly 6 to 7 hours of driving. We send a private AC sedan, Innova Crysta or Tempo Traveller with a verified driver to your Jaipur hotel, and you can break the day at Chittorgarh Fort or Pushkar on the way.',
    image: '/images/udaipur_lake_palace.jpg',
    imageAlt: 'Lake Palace on Lake Pichola in Udaipur, the destination of a Jaipur to Udaipur taxi',
    quickFacts: [
      { label: 'Distance', value: 'About 390 to 420 km' },
      { label: 'Drive time', value: 'Roughly 6 to 7 hours' },
      { label: 'Stops', value: 'Chittorgarh, Ajmer, Pushkar' },
      { label: 'Vehicles', value: 'Sedan, Innova, Tempo Traveller' },
      { label: 'Best for', value: 'Rajasthan tours, one way drops' },
      { label: 'Pickup', value: 'Jaipur hotel, airport, station' }
    ],
    content: `
## Jaipur to Udaipur taxi: route and drive time
Udaipur is about 390 to 420 km from Jaipur by road, depending on the route your driver takes. Both main options follow good national highways south-west from Jaipur past Kishangarh, then either via **Bhilwara and Chittorgarh** or via **Rajsamand**. Allow **roughly 6 to 7 hours of driving**, plus time for meals and any sightseeing stops. With a stop at Chittorgarh Fort, it becomes a full day.

## Best time to leave Jaipur
- **7:00 to 8:00 AM** is ideal. You can see Chittorgarh Fort in the late morning or early afternoon and still reach Udaipur before dark.
- **Leave earlier in April to June** so you are not walking around a fort in the afternoon heat.
- **Driving after dark** on long Rajasthan highways is best avoided where possible, so we plan the day to arrive by evening.

## Stops worth making
- **Chittorgarh Fort:** one of India's largest forts and a UNESCO World Heritage Site, with the Vijay Stambh (Tower of Victory) and Rani Padmini's palace. Chittorgarh is roughly 2 hours before Udaipur, so it breaks the drive well. Plan on 2 to 3 hours at the fort.
- **Ajmer and Pushkar:** the Ajmer Sharif Dargah and the holy lake and ghats of Pushkar sit close to the start of the drive. Adding them makes a very long day, so many travellers stay a night in Pushkar.
- **Via Jodhpur and Ranakpur:** if you have more time, go Jaipur to Jodhpur first and then Jodhpur to Udaipur via the **Ranakpur Jain Temple**. This is the route of our [Royal Rajasthan Heritage Tour](/tour-packages/royal-rajasthan-heritage-tour), and it takes at least two days of driving.

## Choose your car
| Vehicle | Seats | Luggage | Best for |
|---|---|---|---|
| Toyota Etios / Swift Dzire | 1 to 3 | About 2 medium suitcases | Couples, one way transfers |
| Toyota Innova Crysta | 4 to 6 | Several suitcases | Families, long highway days |
| Tempo Traveller / Force Urbania | 9 to 12 | About one bag per person | Wedding groups, friends' trips |

For a 6 to 7 hour drive with full luggage, an Innova Crysta is noticeably more comfortable than a sedan for four adults.

## One way taxi or full Rajasthan tour?
- **One way Jaipur to Udaipur taxi:** a drop at your Udaipur hotel, airport or station. Useful when you fly or take the train onward from Udaipur.
- **Keep the car for Udaipur sightseeing:** the City Palace, Lake Pichola, Saheliyon ki Bari and the sunset at Sajjangarh. See our [Udaipur tour packages](/udaipur-tour-packages).
- **A full Rajasthan circuit:** Jaipur, Jodhpur, Udaipur and more with one driver. See [Rajasthan tours](/rajasthan-tours) or the [Golden Triangle with Udaipur](/tour-packages/golden-triangle-tour-with-udaipur).

## What decides the Jaipur to Udaipur taxi fare
- **Car type** and number of travellers.
- **One way or round trip**, and the total days.
- **Route and stops**, for example Chittorgarh, Pushkar or Jodhpur.
- **Tolls and parking** at forts and in the cities.
- **Driver night allowance** if you stay overnight on the way.

WhatsApp us your date and plan, and we reply with the exact fare and what it includes.

## How to book
1. WhatsApp or call +91 8126716179 with your date, Jaipur pickup point and number of travellers.
2. Tell us which stops you want.
3. Confirm, and receive the driver's details before the trip.

Read the [Udaipur city guide](/destinations/udaipur) and our [Rajasthan trip plan](/travel-blog/rajasthan-trip-plan-2027) for more ideas.
    `,
    faqs: [
      {
        question: 'How far is Udaipur from Jaipur by taxi?',
        answer:
          'Udaipur is about 390 to 420 km from Jaipur, depending on the route. A taxi takes roughly 6 to 7 hours of driving, plus breaks.'
      },
      {
        question: 'Can we stop at Chittorgarh Fort on the way from Jaipur to Udaipur?',
        answer:
          'Yes. Chittorgarh is roughly 2 hours before Udaipur, so it is the most popular stop. Allow 2 to 3 hours at the fort and leave Jaipur by about 8 AM.'
      },
      {
        question: 'Is Ranakpur on the way from Jaipur to Udaipur?',
        answer:
          'Not on the direct route. Ranakpur Jain Temple lies between Jodhpur and Udaipur, so it fits if you travel Jaipur to Jodhpur first and then on to Udaipur.'
      },
      {
        question: 'Jaipur se Udaipur taxi mein kitna time lagta hai?',
        answer:
          'Roughly 6 to 7 hours of driving for about 390 to 420 km. With a sightseeing stop at Chittorgarh, plan a full day.'
      },
      {
        question: 'Do you offer a one way Jaipur to Udaipur taxi?',
        answer:
          'Yes. We drop you at any hotel, the airport or the station in Udaipur. Ask us to compare the one way and round trip fares for your dates.'
      },
      {
        question: 'Which car is best for the Jaipur to Udaipur drive?',
        answer:
          'A sedan suits 1 to 3 travellers with light luggage. For four or more people, or a lot of luggage, an Innova Crysta is far more comfortable for a 6 to 7 hour drive.'
      }
    ],
    related: [
      { label: 'Udaipur Tour Packages', path: '/udaipur-tour-packages' },
      { label: 'Royal Rajasthan Heritage Tour', path: '/tour-packages/royal-rajasthan-heritage-tour' },
      { label: 'Golden Triangle with Udaipur', path: '/tour-packages/golden-triangle-tour-with-udaipur' },
      { label: 'Jaipur Taxi Service', path: '/jaipur-taxi-service' },
      { label: 'Udaipur City Guide', path: '/destinations/udaipur' },
      { label: 'Rajasthan Tours', path: '/rajasthan-tours' }
    ],
    parent: PARENT,
    whatsappText: 'Hello Nivasa India Journey, I need a Jaipur to Udaipur taxi on [date] for [number] people. Stops: [Chittorgarh / none].',
    enquiryContext: 'Cab: Jaipur to Udaipur',
    areaServed: ['Jaipur', 'Ajmer', 'Pushkar', 'Chittorgarh', 'Udaipur', 'Jodhpur', 'Ranakpur', 'Rajasthan']
  },

  // ---------------------------------------------------------------------------------------------
  // 8. Delhi to Khatu Shyam
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'delhi-to-khatu-shyam-cab',
    kind: 'cab',
    h1: 'Delhi to Khatu Shyam Distance, Route & Cab',
    seoTitle: 'Delhi to Khatu Shyam Distance, Route & Cab',
    metaDescription:
      'Delhi to Khatu Shyam distance is roughly 260 to 290 km, about 5 to 6 hours by road. Private cab with driver, add Salasar Balaji. WhatsApp us for the fare.',
    primaryKeyword: 'delhi to khatu shyam distance',
    kicker: 'Delhi → Khatu Shyam Ji · Private Cab',
    intro:
      'The Delhi to Khatu Shyam distance is roughly 260 to 290 km by road, depending on your pickup point, and the drive takes about 5 to 6 hours. Khatu Shyam Ji is in Sikar district, Rajasthan. We run private cabs with a verified driver from Delhi NCR for darshan, and many families add Salasar Balaji on the same trip.',
    image: '/images/rajasthan_folk_dance.jpg',
    imageAlt: 'Rajasthani folk performers in traditional dress, Rajasthan, home of the Khatu Shyam temple',
    quickFacts: [
      { label: 'Distance', value: 'Roughly 260 to 290 km' },
      { label: 'Drive time', value: 'About 5 to 6 hours' },
      { label: 'Location', value: 'Khatu, Sikar district, Rajasthan' },
      { label: 'From Jaipur', value: 'About 80 km' },
      { label: 'Combine with', value: 'Salasar Balaji' },
      { label: 'Vehicles', value: 'Sedan, Innova, Tempo Traveller' }
    ],
    content: `
## Delhi to Khatu Shyam distance and drive time
Khatu Shyam Ji is roughly **260 to 290 km** from Delhi by road. The exact figure depends on where you start: East Delhi and Noida are further than Gurugram or Dwarka. By car the drive takes **about 5 to 6 hours**, longer on weekends and festival days when traffic near the temple town builds up.

Khatu is in **Sikar district, Rajasthan**, about 80 km north-west of Jaipur. The nearest railway station is Ringas, a short drive from the temple.

## Delhi to Khatu Shyam route
The usual route follows **NH48** south-west from Delhi through Gurugram into Rajasthan, then leaves the highway and continues on state roads towards Ringas and Khatu. Your driver will choose the best way on the day, depending on your pickup point and traffic. Highway dhabas along NH48 make good breakfast stops.

## Best time to leave Delhi
- **4:00 to 5:00 AM** gets you to Khatu by late morning on a normal day.
- **Ekadashi days and weekends** are the busiest at the temple. Leave earlier and expect queues.
- **The Phalgun Lakhi Mela** (usually February or March) brings very large crowds, road diversions and parking restrictions in Khatu. Book well ahead and allow extra time.
- **Overnight departures** work for families who want darshan at the morning aarti and a rest in the afternoon.

## Add Salasar Balaji
**Salasar Balaji**, the famous Hanuman temple in Churu district, is about 100 km from Khatu, roughly 2 to 2.5 hours by road. Many families do both:
1. Early start from Delhi.
2. Khatu Shyam darshan in the morning.
3. Lunch and the drive to Salasar Balaji.
4. Darshan at Salasar in the afternoon or evening.
5. Night stay near Salasar or Khatu, or a late drive back to Delhi.

Doing both in a single day from Delhi is possible but very long. A one-night trip is much more comfortable, especially with elders.

## Choose your car
| Vehicle | Seats | Luggage | Best for |
|---|---|---|---|
| Toyota Etios / Swift Dzire | 1 to 3 | Day bags or 2 suitcases | Couples, small families |
| Toyota Innova Crysta | 4 to 6 | Several bags | Families with elders, overnight trips |
| Tempo Traveller / Force Urbania | 9 to 12 | About one bag per person | Bhajan mandalis, family groups |

## Delhi to Khatu Shyam cab: one day or overnight?
- **Same-day round trip:** about 10 to 12 hours of driving plus darshan time. Possible, but tiring.
- **One night:** Khatu Shyam and Salasar Balaji at an easy pace.
- **Add Jaipur:** Jaipur is only about 80 km from Khatu, so you can combine darshan with a day of sightseeing. See our [Jaipur taxi service](/jaipur-taxi-service).

## What decides the Delhi to Khatu Shyam cab fare
- **Car type** and number of travellers.
- **Same-day or overnight**, and the driver night allowance.
- **Salasar Balaji or Jaipur** added to the trip.
- **Tolls, parking and the Rajasthan state permit**, where it applies.
- **Waiting time** on crowded days such as Ekadashi and the Lakhi Mela.

WhatsApp us your date and group size, and we reply with the exact fare and what it includes.

## How to book
1. WhatsApp or call +91 8126716179 with your date, pickup address and number of travellers.
2. Tell us if you want Salasar Balaji or an overnight stay.
3. Confirm, and receive the driver's details before the trip.
    `,
    faqs: [
      {
        question: 'What is the distance from Delhi to Khatu Shyam?',
        answer:
          'Khatu Shyam Ji is roughly 260 to 290 km from Delhi by road, depending on your pickup point. The drive takes about 5 to 6 hours.'
      },
      {
        question: 'Where is Khatu Shyam temple?',
        answer:
          'Khatu Shyam Ji temple is in the town of Khatu in Sikar district, Rajasthan, about 80 km from Jaipur. The nearest railway station is Ringas.'
      },
      {
        question: 'How far is Salasar Balaji from Khatu Shyam?',
        answer:
          'Salasar Balaji is about 100 km from Khatu Shyam, roughly 2 to 2.5 hours by road. Many families visit both on a one-night trip from Delhi.'
      },
      {
        question: 'Delhi se Khatu Shyam kitne ghante ka safar hai?',
        answer:
          'By car it is about 5 to 6 hours from Delhi to Khatu Shyam. On Ekadashi, weekends and during the Lakhi Mela, allow extra time for traffic and parking.'
      },
      {
        question: 'Can we do Delhi to Khatu Shyam and back in one day?',
        answer:
          'Yes, with a very early start, but it means 10 to 12 hours of driving plus darshan time. A one-night trip is more comfortable, especially with elders.'
      },
      {
        question: 'How do I book a Delhi to Khatu Shyam cab?',
        answer:
          'WhatsApp or call +91 8126716179 with your date, pickup point and group size. We confirm the car, send the exact fare and share driver details before the trip.'
      }
    ],
    related: [
      { label: 'Delhi to Jaipur Cab', path: '/delhi-to-jaipur-cab' },
      { label: 'Jaipur Taxi Service', path: '/jaipur-taxi-service' },
      { label: 'Car Rental with Driver', path: '/car-rental-with-driver' },
      { label: 'Delhi to Vrindavan Cab', path: '/delhi-to-vrindavan-cab' },
      { label: 'Rajasthan Tours', path: '/rajasthan-tours' }
    ],
    parent: PARENT,
    whatsappText: 'Hello Nivasa India Journey, I need a Delhi to Khatu Shyam cab on [date] for [number] people. Salasar Balaji too: [yes / no].',
    enquiryContext: 'Cab: Delhi to Khatu Shyam',
    areaServed: ['Delhi', 'Gurugram', 'Noida', 'Khatu', 'Sikar', 'Ringas', 'Salasar', 'Jaipur', 'Rajasthan']
  },

  // ---------------------------------------------------------------------------------------------
  // 9. Jaipur taxi service
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'jaipur-taxi-service',
    kind: 'cab',
    h1: 'Jaipur Taxi Service: Sightseeing, Airport & Outstation',
    seoTitle: 'Jaipur Taxi Service: Sightseeing & Airport Cabs',
    metaDescription:
      'Jaipur taxi service with a private driver: full or half day sightseeing, airport and railway transfers, outstation trips. WhatsApp us for an exact quote.',
    primaryKeyword: 'jaipur taxi service',
    kicker: 'Jaipur · Local & Outstation Taxi',
    intro:
      'Our Jaipur taxi service gives you a private AC car and a verified local driver for full-day or half-day sightseeing, airport and railway station transfers, and outstation trips across Rajasthan. Choose a sedan, Innova Crysta or Tempo Traveller, and WhatsApp us your plan for an exact quote.',
    image: '/images/amber_fort_jaipur.jpg',
    imageAlt: 'Amber Fort in Jaipur, the first stop on a Jaipur local sightseeing taxi',
    quickFacts: [
      { label: 'Services', value: 'Sightseeing, transfers, outstation' },
      { label: 'Sightseeing', value: 'Full day or half day' },
      { label: 'Transfers', value: 'Airport, Jaipur Junction, hotels' },
      { label: 'Vehicles', value: 'Sedan, Innova, Tempo Traveller' },
      { label: 'Drivers', value: 'Local, Hindi & English' },
      { label: 'Price', value: 'Quote on request' }
    ],
    content: `
## Jaipur taxi service: what we offer
- **Local sightseeing taxi:** a car and driver for a full day or half day around Jaipur's forts, palaces and bazaars.
- **Airport and railway transfers:** pickups and drops at Jaipur International Airport, Jaipur Junction and other city stations. We can arrange for the driver to meet you with a name board.
- **Outstation taxi from Jaipur:** one way or round trips to Ajmer, Pushkar, Ranthambore, Udaipur, Jodhpur, Agra, Delhi and Khatu Shyam.

Every booking is a private car with a verified commercial driver who knows the city. Nobody else shares your car.

## Jaipur local sightseeing taxi: full day
A full day covers the main sights at a comfortable pace:
1. **Amber (Amer) Fort** in the morning, before the heat and the crowds.
2. A photo stop at **Jal Mahal**, the Water Palace.
3. **City Palace** and the **Jantar Mantar** observatory next door.
4. **Hawa Mahal**, best photographed from the cafés opposite.
5. **Albert Hall Museum** and the bazaars: Johari Bazaar for jewellery, Bapu Bazaar for textiles.
6. Sunset at **Nahargarh Fort** above the city.

Add **Jaigarh Fort**, **Panna Meena ka Kund** stepwell or **Birla Mandir** if you have time. The driver waits at each stop.

## Jaipur half day taxi
A half day suits travellers with a short stop in Jaipur or an evening flight. Choose either:
- **Morning:** Amber Fort, Jal Mahal and Panna Meena ka Kund.
- **Afternoon:** City Palace, Jantar Mantar, Hawa Mahal and the bazaars.

## Choose your car
| Vehicle | Seats | Luggage | Best for |
|---|---|---|---|
| Toyota Etios / Swift Dzire | 1 to 3 | About 2 medium suitcases | Couples, airport transfers, city sightseeing |
| Toyota Innova Crysta | 4 to 6 | Several suitcases | Families, outstation trips |
| Tempo Traveller / Force Urbania | 9 to 12 | About one bag per person | Wedding guests, groups |

## Outstation taxi from Jaipur
| Trip | Roughly | Good for |
|---|---|---|
| Ajmer and Pushkar | About 145 km to Pushkar | Dargah, Pushkar lake and ghats |
| Abhaneri stepwell | About 95 km | Chand Baori, a half-day trip |
| Khatu Shyam Ji | About 80 km | Darshan, with Salasar Balaji |
| Ranthambore | About 180 km | Tiger safaris |
| Agra | About 240 km | Taj Mahal, via Fatehpur Sikri |
| Udaipur | About 390 to 420 km | See [Jaipur to Udaipur taxi](/jaipur-to-udaipur-taxi) |

Coming from Delhi? See our [Delhi to Jaipur cab](/delhi-to-jaipur-cab).

## What decides the Jaipur taxi fare
- **Car type:** sedan, Innova Crysta or Tempo Traveller.
- **Local or outstation:** hours used in the city, or the distance and days out of town.
- **Full day or half day** for sightseeing.
- **Parking, tolls and state permits** on outstation trips.
- **Driver night allowance** for overnight trips.
- **Waiting time** and late-night or early-morning transfers.

Monument entry tickets are not part of a taxi fare. WhatsApp us your plan and we reply with the exact quote and what it includes.

## How to book
1. WhatsApp or call +91 8126716179 with your date, hotel or flight details and number of travellers.
2. Get the car type and quote in writing.
3. Confirm, and receive the driver's name, phone number and car number before your trip.

For longer stays, see our [Jaipur weekend tour](/tour-packages/jaipur-tour-packages) and the [Jaipur city guide](/destinations/jaipur).
    `,
    faqs: [
      {
        question: 'Do you offer a Jaipur local sightseeing taxi for a full day?',
        answer:
          'Yes. A full-day taxi covers Amber Fort, Jal Mahal, City Palace, Jantar Mantar, Hawa Mahal and the bazaars, with the driver waiting at each stop. Nahargarh at sunset can be added.'
      },
      {
        question: 'Can I book a half-day taxi in Jaipur?',
        answer:
          'Yes. Choose a morning with Amber Fort and Jal Mahal, or an afternoon with City Palace, Jantar Mantar, Hawa Mahal and shopping.'
      },
      {
        question: 'Do you provide Jaipur airport taxi pickups?',
        answer:
          'Yes. We arrange pickups and drops at Jaipur International Airport and Jaipur Junction railway station, and the driver can meet you with a name board on request.'
      },
      {
        question: 'Jaipur mein ghumne ke liye taxi kaise book karein?',
        answer:
          'WhatsApp +91 8126716179 with your date, hotel and number of travellers. We suggest a car, send a clear quote and share the driver details once you confirm.'
      },
      {
        question: 'Can I hire a taxi from Jaipur to Ranthambore or Pushkar?',
        answer:
          'Yes. We run one way and round trip taxis from Jaipur to Ranthambore, Ajmer, Pushkar, Udaipur, Jodhpur, Agra and Delhi.'
      },
      {
        question: 'Are monument tickets included in the Jaipur taxi fare?',
        answer:
          'No. The taxi fare covers the car and driver. Monument entry tickets are paid separately, and the driver can show you where to buy them.'
      }
    ],
    related: [
      { label: 'Jaipur Weekend Tour', path: '/tour-packages/jaipur-tour-packages' },
      { label: 'Jaipur City Guide', path: '/destinations/jaipur' },
      { label: 'Delhi to Jaipur Cab', path: '/delhi-to-jaipur-cab' },
      { label: 'Jaipur to Udaipur Taxi', path: '/jaipur-to-udaipur-taxi' },
      { label: 'Ranthambore Tiger Safari Tour', path: '/tour-packages/ranthambore-tour-packages' },
      { label: 'Delhi to Khatu Shyam Cab', path: '/delhi-to-khatu-shyam-cab' },
      { label: 'Rajasthan Tours', path: '/rajasthan-tours' }
    ],
    parent: PARENT,
    whatsappText: 'Hello Nivasa India Journey, I need a Jaipur taxi for [sightseeing / airport transfer / outstation] on [date] for [number] people.',
    enquiryContext: 'Cab: Jaipur taxi service',
    areaServed: ['Jaipur', 'Amer', 'Ajmer', 'Pushkar', 'Abhaneri', 'Khatu', 'Ranthambore', 'Sawai Madhopur', 'Udaipur', 'Jodhpur', 'Rajasthan']
  }
];
