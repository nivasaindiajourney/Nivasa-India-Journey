import type { LandingPage } from './types';

/**
 * Long-tail tour landing pages (international and domestic tour intent).
 *
 * Keyword map (Semrush, 1 December 2026, see reports/Tour lead keywords for 2027.md):
 *  - north-india-tour-packages          -> "north india tour packages" (US 140, KD 5). Hub for all circuits.
 *  - luxury-india-tours                 -> "luxury india tours" (US 590 / AU 480 / UK 390, KD 13-28),
 *                                          UK "luxury india holidays", "tailor made india holidays".
 *  - varanasi-tour-packages             -> "varanasi tour package" (IN 4,400).
 *  - udaipur-tour-packages              -> "udaipur tour package" (IN 5,400), "udaipur honeymoon package" (IN 480, KD 10).
 *  - mathura-vrindavan-tour-packages    -> "mathura vrindavan tour package" (IN 5,400). Multi-day Braj circuit.
 *  - rajasthan-tour-package-from-mumbai -> "rajasthan tour package from mumbai" (1,300) and "... from pune" (1,600).
 *
 * All prices are "Quote on Request". Drive times are approximate and hedged; no ticket fees are quoted.
 */

const NORTH_INDIA_PARENT = { name: 'North India Tour Packages', path: '/north-india-tour-packages' };

export const TOUR_LANDING_PAGES: LandingPage[] = [
  /* ------------------------------------------------------------------ */
  /* 1. North India hub                                                  */
  /* ------------------------------------------------------------------ */
  {
    slug: 'north-india-tour-packages',
    kind: 'tour',
    h1: 'North India Tour Packages with a Private Car and Driver',
    seoTitle: 'North India Tour Packages: Private Car & Driver',
    metaDescription:
      'North India tour packages by private car and driver: Golden Triangle, Rajasthan, Ranthambore, Varanasi and Braj. Send your dates for a tailor-made quote.',
    primaryKeyword: 'north india tour packages',
    kicker: 'Delhi · Agra · Rajasthan · Varanasi · Private Tours',
    intro: `North India tour packages from Nivasa India Journey are private, tailor-made trips by car and driver across Delhi, Agra, Rajasthan, Varanasi and the holy towns of Mathura, Vrindavan, Haridwar and Rishikesh. Most travellers take 5 to 14 days, starting with the Golden Triangle and adding wildlife, lakes or the Ganges. Send your dates and we reply with a day-by-day plan and a clear quote.`,
    image: '/images/taj_mahal_hero.jpg',
    imageAlt: 'The Taj Mahal in Agra seen across its long reflecting pool and cypress-lined gardens',
    quickFacts: [
      { label: 'Ideal length', value: '5 to 14 days' },
      { label: 'Best time', value: 'October to March' },
      { label: 'Starts from', value: 'Delhi or any airport' },
      { label: 'Travel style', value: 'Private car & driver' },
      { label: 'Good for', value: 'First-timers, families, couples' },
      { label: 'Price', value: 'Quote on request' }
    ],
    content: `
## North India tour packages: the main circuits
North India packs the Taj Mahal, the forts and palaces of Rajasthan, tiger country, the Ganges at Varanasi and the Krishna temples of Braj into a region you can cover by road. The circuits below are the ones our guests book most. Every one can be shortened, lengthened or joined to another, and all of them run with your own air-conditioned car and the same driver from start to finish.

### Golden Triangle: Delhi, Agra and Jaipur
The classic first trip to India. Five days covers Old and New Delhi, the Taj Mahal at sunrise, Agra Fort, Fatehpur Sikri and Jaipur's Amber Fort and City Palace. See the [Golden Triangle tours page](/golden-triangle-tour) or the [5-day Golden Triangle package](/tour-packages/golden-triangle-tour), and read our [Golden Triangle 2027 guide](/travel-blog/golden-triangle-tour-2027-guide) for the detail.

### Golden Triangle with Ranthambore
Seven days with two nights near [Ranthambore National Park](/destinations/ranthambore) between Agra and Jaipur, and jungle safaris in search of tigers. See the [Golden Triangle tour with Ranthambore](/tour-packages/golden-triangle-tour-with-ranthambore). The park's core zones close for the monsoon, roughly July to September.

### Golden Triangle with Udaipur
Seven days that end by the lakes of [Udaipur](/destinations/udaipur), a favourite with couples. See the [Golden Triangle with Udaipur package](/tour-packages/golden-triangle-tour-with-udaipur) and our [Udaipur tour packages](/udaipur-tour-packages).

### Golden Triangle with Varanasi
Eight days that add the ghats, the evening Ganga aarti and a sunrise boat on the Ganges. Varanasi is a short flight from Delhi. See the [Golden Triangle with Varanasi package](/tour-packages/golden-triangle-tour-with-varanasi) and our [Varanasi tour packages](/varanasi-tour-packages).

### Rajasthan
Jaipur, Jodhpur, Udaipur, Pushkar and the desert city of Jaisalmer, usually in 8 to 12 days. Start with our [Rajasthan tours](/rajasthan-tours), the [Royal Rajasthan heritage tour](/tour-packages/royal-rajasthan-heritage-tour) or the [Jaisalmer desert package](/tour-packages/jaisalmer-tour-packages). Coming from western India? See our [Rajasthan tour package from Mumbai and Pune](/rajasthan-tour-package-from-mumbai).

### Mathura and Vrindavan (Braj)
The towns linked with the life of Krishna, about three hours from Delhi on the Yamuna Expressway. Do it as a [same-day tour from Delhi](/tour-packages/mathura-vrindavan-same-day-tour) or stay a night or two with our [Mathura Vrindavan tour packages](/mathura-vrindavan-tour-packages), which add Gokul, Govardhan, Barsana and Nandgaon.

### Haridwar and Rishikesh
Two holy towns on the Ganges at the foot of the Himalaya, about five to six hours' drive from Delhi. Watch the evening aarti at Har Ki Pauri in Haridwar, then spend a day or two in Rishikesh among its ashrams, yoga schools and riverside ghats. We run this as a 2 to 3 day private trip; see our [Delhi to Haridwar taxi](/delhi-to-haridwar-taxi) and [Delhi to Dehradun taxi](/delhi-to-dehradun-taxi) pages for the drive.

## Suggested durations for a North India tour
| Trip length | Route | Good for |
|---|---|---|
| 1 day | Agra, Jaipur or Mathura-Vrindavan from Delhi | Short stopovers ([same-day tours](/same-day-tours)) |
| 2 to 3 days | Mathura-Vrindavan circuit, or Haridwar and Rishikesh | Pilgrims, weekend breaks |
| 5 days | Golden Triangle | First-timers with limited time |
| 7 days | Golden Triangle with Ranthambore or with Udaipur | Wildlife lovers, couples |
| 8 days | Golden Triangle with Varanasi | Culture and spiritual interest |
| 8 to 10 days | Rajasthan: Jaipur, Jodhpur, Udaipur, Pushkar | Palaces and forts |
| 12 to 14 days | Golden Triangle, Rajasthan and Varanasi | A full first visit |

If you are unsure, tell us how many days you have and what you most want to see. We will suggest a route that does not leave you in the car all day.

## Best time for a North India tour
- **October to March** is the main season: dry, sunny days and cool evenings in Delhi, Agra and Rajasthan.
- **December and January** bring cold nights and morning fog on the plains, which can delay flights and trains. Pack a warm layer.
- **April to June** is hot on the plains, often above 40°C. Plan sightseeing early and late in the day. Ranthambore stays open until about the end of June.
- **July to September** is the monsoon. Udaipur is green and quiet, but Ranthambore's core zones are closed and some days are wet.

Festivals are worth planning around: Holi falls on 22 March 2027 and is most famous in Braj ([Braj Holi 2027 guide](/travel-blog/braj-holi-2027-barsana-vrindavan)); the [Jaisalmer Desert Festival](/travel-blog/jaisalmer-desert-festival-2027) is in February; [Gangaur](/travel-blog/gangaur-festival-2027) is in April; Diwali falls on 29 October 2027; and [Dev Deepawali in Varanasi](/travel-blog/dev-deepawali-2027-varanasi) on 13 November 2027.

## Why travel North India by private car and driver
- **Your own timetable.** Leave at dawn for the Taj Mahal, stop for chai at a roadside dhaba, or skip a monument and rest. No group to wait for.
- **One driver for the whole trip.** The same person collects you on day one and drops you on the last day, so your luggage stays in the car between hotels.
- **Door to door.** No hunting for taxis outside stations or bargaining at hotel gates.
- **Drivers who know the roads.** Our drivers are commercial drivers who travel these routes every week. They are not guides, but they know where to park, where to eat and how long each leg really takes.
- **A car to fit your group.** A sedan suits 2 to 3 people, an Innova Crysta 4 to 6, and a Tempo Traveller larger families and groups. See [car rental with driver](/car-rental-with-driver) if you only need transport.

## What is included in our North India tour packages
- Meet and assist at the airport or railway station on arrival and departure
- A trip coordinator who manages hotel check-ins, guides and timings for you
- Hotels of the level you choose, from comfortable 3-star to heritage havelis and palace hotels, named in writing on your quote
- Daily breakfast, and dinners where your quote says so
- A private air-conditioned car with a professional driver throughout, including fuel, tolls, parking, interstate taxes and driver allowances
- Licensed local guides at the main monuments in Delhi, Agra, Jaipur and other cities on your route

Usually not included: international and domestic flights, monument entry tickets, lunches, and tips. Your quote lists exactly what is in and what is out.

## How booking works
1. **Send your dates**, number of travellers, the places you are interested in and the hotel level you prefer, by WhatsApp, phone or the enquiry form.
2. **We send a day-by-day plan** with named hotels, the car type and a clear quote.
3. **Adjust it** until the route and pace feel right. Changing days or hotels is normal.
4. **Confirm in writing.** Payment terms are set out on your quote. Read our [travel FAQs](/travel-faqs) for cancellation and payment questions.
5. **Before you travel**, you receive your driver's name and phone number, and you can reach us on WhatsApp throughout the trip.

Browse all [tour packages](/tour-packages) or see our [luxury India tours](/luxury-india-tours) if you want palace hotels and extra time at each stop.
`,
    faqs: [
      {
        question: 'How many days do I need for a North India tour?',
        answer: `Five days is the minimum for the Golden Triangle of Delhi, Agra and Jaipur. Seven to eight days lets you add Ranthambore, Udaipur or Varanasi, and 12 to 14 days covers the Golden Triangle, more of Rajasthan and Varanasi without rushing.`
      },
      {
        question: 'What is the best North India tour for a first visit?',
        answer: `For most first-time visitors the Golden Triangle is the best start, because it covers the Taj Mahal, Mughal Delhi and Rajput Jaipur in five days. If you have a week, add two nights in Udaipur for lakes and palaces or two nights in Ranthambore for tiger safaris.`
      },
      {
        question: 'How much does a North India tour package cost?',
        answer: `It depends on the number of days, the hotel level, the car size, the season and how many people share the car. We do not publish fixed prices; send your dates and group size and we reply with a written quote that lists what is included.`
      },
      {
        question: 'Is the Taj Mahal open every day?',
        answer: `No. The Taj Mahal is closed every Friday. On other days it opens around sunrise, and we plan your route so that your Agra day does not fall on a Friday.`
      },
      {
        question: 'Can the tour start somewhere other than Delhi?',
        answer: `Yes. Tours can start and end in Delhi, Jaipur, Udaipur, Agra, Varanasi or any city on the route. Our driver meets you at the airport or station where you arrive.`
      },
      {
        question: 'When is the best time to visit North India?',
        answer: `October to March is the most comfortable time, with dry, sunny days. December and January can be foggy and cold in the mornings, April to June is very hot, and in July to September the monsoon arrives and Ranthambore's core safari zones close.`
      },
      {
        question: 'Can you include trains or flights between cities?',
        answer: `Yes. For long legs such as Delhi to Varanasi we plan a flight or train, and our driver or a local car meets you at the other end. Flight and train fares are charged separately.`
      }
    ],
    related: [
      { label: 'Golden Triangle Tours', path: '/golden-triangle-tour' },
      { label: 'Golden Triangle with Ranthambore', path: '/tour-packages/golden-triangle-tour-with-ranthambore' },
      { label: 'Rajasthan Tours', path: '/rajasthan-tours' },
      { label: 'Varanasi Tour Packages', path: '/varanasi-tour-packages' },
      { label: 'Luxury India Tours', path: '/luxury-india-tours' },
      { label: 'Mathura Vrindavan Tour Packages', path: '/mathura-vrindavan-tour-packages' },
      { label: 'Car Rental with Driver', path: '/car-rental-with-driver' }
    ],
    whatsappText: `Hello Nivasa India Journey, I'm interested in a North India tour package. Travel dates: ___. Number of travellers: ___. Places we'd like to see: ___. Hotel level: ___. Please send an itinerary and quote.`,
    enquiryContext: 'Tour: North India',
    areaServed: ['Delhi', 'Agra', 'Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer', 'Ranthambore', 'Varanasi', 'Mathura', 'Vrindavan', 'Haridwar', 'Rishikesh']
  },

  /* ------------------------------------------------------------------ */
  /* 2. Luxury India tours                                               */
  /* ------------------------------------------------------------------ */
  {
    slug: 'luxury-india-tours',
    kind: 'tour',
    h1: 'Luxury India Tours with Private Chauffeur and Heritage Hotels',
    seoTitle: 'Luxury India Tours: Palaces, Taj & Private Driver',
    metaDescription:
      'Luxury India tours, fully private: palace and heritage hotels, your own chauffeur, licensed guides and the Taj Mahal at sunrise. Send your dates for a quote.',
    primaryKeyword: 'luxury india tours',
    kicker: 'Tailor-made · Palace Hotels · Private Chauffeur',
    intro: `Luxury India tours with Nivasa India Journey are fully private, tailor-made trips with your own chauffeur-driven car, licensed guides and the hotels you choose, up to heritage havelis and former royal palaces in Rajasthan. Most guests combine Delhi, the Taj Mahal at sunrise and Jaipur, then add Udaipur, Jodhpur or Ranthambore. Tell us your dates and style and we plan the trip around you.`,
    image: '/images/royal_heritage_haveli.jpg',
    imageAlt: 'Painted palace façade in Rajasthan with peacock motifs and an ornate jharokha balcony against a blue sky',
    quickFacts: [
      { label: 'Ideal length', value: '8 to 14 days' },
      { label: 'Best time', value: 'October to March' },
      { label: 'Hotels', value: 'Heritage & palace hotels' },
      { label: 'Travel style', value: 'Private chauffeur & guides' },
      { label: 'Good for', value: 'Couples, families, celebrations' },
      { label: 'Price', value: 'Quote on request' }
    ],
    content: `
## What makes our luxury India tours different
Luxury in India is less about gold taps and more about time, space and the right person at your side. A good luxury trip means you never queue for a taxi, never share a minibus and never feel rushed out of a palace courtyard. This is how we plan it:
- **Completely private.** Your own car, driver and guides from the airport to your final departure. Nobody else joins.
- **Hotels you choose.** Rajasthan has many former royal residences that now run as hotels, such as the palace hotels in Udaipur and Jaipur, as well as smaller family-run havelis with a dozen rooms. We suggest options at your level and name each hotel in writing on your quote. If you already have a favourite hotel, we build around it.
- **A chauffeur, not just a driver.** A clean, air-conditioned sedan or SUV such as an Innova Crysta, with the same professional driver for the whole trip. Your bags stay in the car between hotels.
- **Licensed guides.** English-speaking, government-licensed guides at the Taj Mahal, Agra Fort, Amber Fort, City Palace and the other main monuments.
- **The right timing.** We plan the Taj Mahal at sunrise, Amber Fort before the crowds and a sunset boat on Lake Pichola, because when you visit matters more than anything else.
- **Space in the day.** Luxury also means fewer early starts and a free afternoon to enjoy the hotel you are paying for.

## Sample 10-day luxury India itinerary
| Day | Where | Highlights |
|---|---|---|
| 1 | Delhi | Airport welcome, transfer to your hotel, evening at leisure |
| 2 | Delhi | Old Delhi by cycle rickshaw, Jama Masjid, Humayun's Tomb, Qutub Minar |
| 3 | Delhi to Agra | Yamuna Expressway (about 3.5 to 4 hours), Agra Fort, sunset at Mehtab Bagh |
| 4 | Agra to Jaipur | Taj Mahal at sunrise with your guide, Fatehpur Sikri on the way to Jaipur |
| 5 | Jaipur | Amber Fort, Jal Mahal, City Palace, Jantar Mantar |
| 6 | Jaipur | Free morning; optional cooking class, block-printing workshop or hot-air balloon flight |
| 7 | Jaipur to Udaipur | Drive (about 6 to 7 hours) or a short flight |
| 8 | Udaipur | City Palace, Jagdish Temple, sunset boat on Lake Pichola |
| 9 | Udaipur | Day trip to Kumbhalgarh Fort and the Ranakpur Jain temple, or a slow day at the hotel |
| 10 | Udaipur | Transfer to Udaipur Airport for your flight home or onward |

Want wildlife? Swap the Jaipur free day for two nights at [Ranthambore](/tour-packages/golden-triangle-tour-with-ranthambore) between Agra and Jaipur. Prefer the Ganges? Add two or three nights in [Varanasi](/varanasi-tour-packages) at the end. The shorter base versions are our [Golden Triangle with Udaipur](/tour-packages/golden-triangle-tour-with-udaipur) and the [Royal Rajasthan heritage tour](/tour-packages/royal-rajasthan-heritage-tour); we upgrade the hotels and slow the pace for a luxury trip.

## Luxury India holidays and tailor-made India holidays
Many of our UK guests call this a tailor-made India holiday, and that is exactly what it is. You choose the dates, the hotels, the pace and the places. We arrange everything on the ground in India: hotels, car and driver, guides, safaris, boat rides and any domestic flights or trains. You book your international flights, and we start wherever you land, whether that is Delhi, Jaipur or Udaipur.

A luxury India holiday does not have to be long. Seven days can cover the Golden Triangle and Udaipur at a comfortable pace. With two weeks you can add Jodhpur's Mehrangarh Fort, the desert at [Jaisalmer](/destinations/jaisalmer) or Varanasi without long drives every day.

## Best time for a luxury India tour
- **October to March** has the best weather across Delhi, Agra and Rajasthan.
- **Christmas, New Year and Diwali** (29 October in 2027) are the busiest weeks. Palace hotels fill early, so book several months ahead.
- **February and March** are warm, clear and a little quieter after the New Year rush. Holi falls on 22 March 2027.
- **April to June** is hot, often above 40°C, but hotel pools and slower days help.
- **July to September** is the monsoon: Udaipur's lakes and hills are green, but Ranthambore's core zones are closed.

## What is included
- Meet and assist at the airport on arrival and departure
- A trip coordinator who manages hotel check-ins, guides and timings for you
- Hotels of your chosen level, named on your quote, with daily breakfast
- A private air-conditioned car with a professional chauffeur throughout, including fuel, tolls, parking, interstate taxes and driver allowances
- Licensed local guides at the main monuments
- Experiences you ask for, such as safaris, boat rides or cooking classes, listed on the quote

Usually not included: international flights, monument entry tickets, some meals and tips. Read our [first-time India guide](/travel-blog/first-time-in-india-2027) for visas, money and what to pack.

## How booking works
1. **Tell us your dates**, who is travelling, the places on your list and the kind of hotels you like.
2. **We send a day-by-day itinerary** with named hotels, the car type and a clear quote.
3. **Refine it** until it is right. Most luxury trips go through two or three versions.
4. **Confirm in writing.** Payment terms are on your quote; see our [travel FAQs](/travel-faqs).
5. **Before you fly**, you receive your driver's details and a WhatsApp contact for the whole trip.

See more routes on our [North India tour packages](/north-india-tour-packages) page.
`,
    faqs: [
      {
        question: 'What is the best luxury India tour for a first visit?',
        answer: `The Golden Triangle of Delhi, Agra and Jaipur with two or three nights in Udaipur, over 8 to 10 days, is the most popular. It combines the Taj Mahal at sunrise, Rajasthan's forts and a palace hotel by the lake in Udaipur.`
      },
      {
        question: 'Can we stay in palace hotels in India?',
        answer: `Yes. Rajasthan has several former royal palaces and many heritage havelis that now run as hotels, especially in Udaipur, Jaipur and Jodhpur. Availability and rates change by season, so we name the exact hotels on your quote before you pay.`
      },
      {
        question: 'How much does a luxury India tour cost?',
        answer: `The hotels make the biggest difference, followed by the number of days and the season. We do not publish fixed prices; send your dates and hotel preferences and we reply with a written quote.`
      },
      {
        question: 'What is a tailor-made India holiday?',
        answer: `It is a private trip planned around your dates, interests and pace rather than a fixed group departure. You choose the route and hotels, and you travel with your own car, driver and guides.`
      },
      {
        question: 'Are international flights included?',
        answer: `No. You book your flights to and from India, and we arrange everything on the ground, including any domestic flights or trains inside India if your route needs them.`
      },
      {
        question: 'Is the Taj Mahal open every day?',
        answer: `The Taj Mahal is closed every Friday. We plan your Agra day around it and book a licensed guide for a sunrise visit, when the light is softest and the crowds are smallest.`
      }
    ],
    related: [
      { label: 'North India Tour Packages', path: '/north-india-tour-packages' },
      { label: 'Golden Triangle with Udaipur', path: '/tour-packages/golden-triangle-tour-with-udaipur' },
      { label: 'Royal Rajasthan Heritage Tour', path: '/tour-packages/royal-rajasthan-heritage-tour' },
      { label: 'Golden Triangle with Ranthambore', path: '/tour-packages/golden-triangle-tour-with-ranthambore' },
      { label: 'Udaipur Tour Packages', path: '/udaipur-tour-packages' },
      { label: 'Agra Overnight Sunrise Taj Tour', path: '/tour-packages/agra-overnight-sunrise-taj-mahal-tour' }
    ],
    parent: NORTH_INDIA_PARENT,
    whatsappText: `Hello Nivasa India Journey, I'm interested in a luxury India tour. Travel dates: ___. Number of travellers: ___. Places we'd like to see: ___. Hotel preference (heritage / palace / 5-star): ___. Please send an itinerary and quote.`,
    enquiryContext: 'Tour: Luxury India',
    areaServed: ['Delhi', 'Agra', 'Jaipur', 'Udaipur', 'Jodhpur', 'Ranthambore', 'Varanasi']
  },

  /* ------------------------------------------------------------------ */
  /* 3. Varanasi                                                         */
  /* ------------------------------------------------------------------ */
  {
    slug: 'varanasi-tour-packages',
    kind: 'tour',
    h1: 'Varanasi Tour Package: Ghats, Ganga Aarti and Sarnath',
    seoTitle: 'Varanasi Tour Package: Ghats, Aarti & Sarnath',
    metaDescription:
      'Private Varanasi tour package: evening Ganga aarti, sunrise boat on the Ganges, Kashi Vishwanath and Sarnath, with car, driver and guide. Get a quote today.',
    primaryKeyword: 'varanasi tour package',
    kicker: 'Varanasi · Kashi · Sarnath · Private Tour',
    intro: `A Varanasi tour package from Nivasa India Journey covers the ghats of the Ganges, the evening Ganga aarti at Dashashwamedh Ghat, a sunrise boat ride, the Kashi Vishwanath Temple and Sarnath, with a private car, driver and local guide. Two to three nights is the usual length, on its own or added to the Golden Triangle. Send your dates for a quote.`,
    image: '/images/varanasi_ganga_aarti.jpg',
    imageAlt: 'A priest raises a flaming brass lamp during the evening Ganga aarti on the ghats of Varanasi',
    quickFacts: [
      { label: 'Ideal length', value: '2 to 3 nights' },
      { label: 'Best time', value: 'October to March' },
      { label: 'Highlights', value: 'Ganga aarti & sunrise boat' },
      { label: 'Getting there', value: 'About 1.5 h flight from Delhi' },
      { label: 'Travel style', value: 'Private car, driver & guide' },
      { label: 'Good for', value: 'Culture, pilgrims, photographers' }
    ],
    content: `
## What our Varanasi tour package covers
Varanasi, also called Kashi or Banaras, is one of the oldest living cities in the world and the holiest place in Hinduism for many pilgrims. Life here faces the river: people bathe, pray, wash, do yoga and cremate their dead on the stone steps of the ghats. A private Varanasi tour lets you see it with a local guide who explains what is happening and keeps you out of the way of rituals.
- **The ghats.** More than 80 ghats line the west bank of the Ganges. You walk the busiest stretch around Dashashwamedh Ghat and see Manikarnika, the main cremation ghat, from a respectful distance.
- **Evening Ganga aarti.** Every evening around sunset, priests at Dashashwamedh Ghat perform the aarti with large brass lamps, bells, conch shells and incense. It lasts about 45 minutes. You can watch from the steps or from a boat on the river.
- **Sunrise boat ride.** The best hour in Varanasi. A rowing boat takes you along the ghats as the city wakes, with pilgrims bathing in the first light.
- **Kashi Vishwanath Temple.** One of the twelve jyotirlinga temples of Shiva, now reached through a wide corridor from the river. Phones and bags are not allowed inside; there are lockers near the entrances.
- **Sarnath.** About 10 km from the city, where the Buddha gave his first sermon. See the Dhamek Stupa, the ruins of the old monasteries and the museum.
- **The old city.** Narrow lanes full of shrines, sweet shops and silk weavers. Banarasi silk sarees are made here, and the morning kachori and evening lassi are part of the visit.

## Sample 3-day Varanasi itinerary
**Day 1: Arrival and evening aarti.** Pickup at Varanasi Airport (VNS) or the railway station; the airport is about an hour from the ghats in normal traffic. Check in and rest. In the evening your guide walks you to Dashashwamedh Ghat for the Ganga aarti, by boat or from the steps.

**Day 2: Sunrise boat, temples and Sarnath.** Sunrise boat ride along the ghats. Walk through the old city to the Kashi Vishwanath Temple, then breakfast. In the afternoon, drive to Sarnath for the stupa, ruins and museum. Evening free, or a second aarti at a quieter ghat.

**Day 3: Departure.** A morning walk at Assi Ghat or time for silk shopping, then transfer to the airport or station.

With a fourth day, add a day trip to Prayagraj, where the Ganges and Yamuna meet at the Triveni Sangam (about three hours each way), or continue by road to Ayodhya.

## Golden Triangle with Varanasi
Many first-time visitors join Varanasi to Delhi, Agra and Jaipur. Our [Golden Triangle with Varanasi package](/tour-packages/golden-triangle-tour-with-varanasi) runs over 8 days: the Golden Triangle by private car, then a flight from Delhi to Varanasi (about an hour and a half) for three nights on the Ganges. Trains are also possible but take about eight hours or more. See our [North India tour packages](/north-india-tour-packages) for other combinations.

## Dev Deepawali in Varanasi
Dev Deepawali, on 13 November 2027, is the night the ghats are lit with thousands of clay lamps, about two weeks after Diwali. It is the most spectacular evening of the year in Varanasi and also the most crowded. Hotels with river views and boats for the evening book out months ahead, so send your dates early. Read our [Dev Deepawali 2027 guide](/travel-blog/dev-deepawali-2027-varanasi).

## Best time to visit Varanasi
- **October to March** is the most comfortable season, with dry days and cool evenings on the river.
- **December and January** mornings are cold and often foggy; the sunrise boat is atmospheric but bring a warm layer.
- **April to June** is very hot; plan the ghats at dawn and after sunset.
- **July to September** is the monsoon. When the river is high, boat rides can be suspended and the aarti may move higher up the steps.

## What is included in a private Varanasi tour
- Pickup and drop at Varanasi Airport or railway station
- Hotel of your chosen level, from comfortable city hotels to heritage properties near the ghats, with breakfast
- A private air-conditioned car and driver for transfers and the Sarnath trip
- A licensed local guide for the ghats, old city and Sarnath
- Sunrise boat ride on the Ganges and guided viewing of the evening aarti

Cars cannot enter the old city lanes or reach the river at Dashashwamedh, so parts of each day are on foot with your guide. Temple offerings, entry tickets and tips are extra.

## How booking works
1. Send your dates, number of travellers and hotel level by WhatsApp, phone or the enquiry form.
2. We reply with a day-by-day plan and a clear quote.
3. Confirm in writing; payment terms are on your quote.
4. Before you arrive you get your driver's and guide's contact details.
`,
    faqs: [
      {
        question: 'How many days are enough for Varanasi?',
        answer: `Two nights is the minimum to see the evening aarti, a sunrise boat ride, the old city and Sarnath. Three nights gives you a slower pace or a day trip to Prayagraj.`
      },
      {
        question: 'What time is the Ganga aarti in Varanasi?',
        answer: `The main aarti at Dashashwamedh Ghat starts around sunset, roughly 6 pm in winter and closer to 7 pm in summer, and lasts about 45 minutes. Arrive early for a good spot on the steps or a boat.`
      },
      {
        question: 'Can I watch the Ganga aarti from a boat?',
        answer: `Yes. Watching from a boat moored in front of the ghat is popular and gives a clear view of the priests. Your guide arranges the boat as part of the tour.`
      },
      {
        question: 'How do I get from Delhi to Varanasi?',
        answer: `The quickest way is a flight of about an hour and a half to Varanasi Airport (VNS). Trains take about eight hours or more. By road it is a long drive of 10 hours or more, so we only suggest it with an overnight stop.`
      },
      {
        question: 'Can I combine Varanasi with the Golden Triangle?',
        answer: `Yes. Our 8-day Golden Triangle with Varanasi tour covers Delhi, Agra and Jaipur by private car and then flies you to Varanasi for three nights.`
      },
      {
        question: 'Can I take photos at the cremation ghats?',
        answer: `Photographing cremations at Manikarnika and Harishchandra ghats is considered disrespectful and is often stopped by the families. Your guide will show you where photos are fine.`
      },
      {
        question: 'Is Varanasi suitable for first-time foreign visitors?',
        answer: `Yes, with a local guide. Varanasi is crowded and intense, and a guide helps you find your way through the lanes, explains the rituals and keeps the day relaxed.`
      }
    ],
    related: [
      { label: 'Golden Triangle with Varanasi', path: '/tour-packages/golden-triangle-tour-with-varanasi' },
      { label: 'Dev Deepawali 2027 in Varanasi', path: '/travel-blog/dev-deepawali-2027-varanasi' },
      { label: 'North India Tour Packages', path: '/north-india-tour-packages' },
      { label: 'Golden Triangle Tours', path: '/golden-triangle-tour' },
      { label: 'Mathura Vrindavan Tour Packages', path: '/mathura-vrindavan-tour-packages' },
      { label: 'Luxury India Tours', path: '/luxury-india-tours' }
    ],
    parent: NORTH_INDIA_PARENT,
    whatsappText: `Hello Nivasa India Journey, I'm interested in a Varanasi tour package. Travel dates: ___. Number of travellers: ___. Arriving by flight / train from: ___. Hotel level: ___. Please send an itinerary and quote.`,
    enquiryContext: 'Tour: Varanasi',
    areaServed: ['Varanasi', 'Sarnath', 'Prayagraj', 'Ayodhya', 'Delhi']
  },

  /* ------------------------------------------------------------------ */
  /* 4. Udaipur                                                          */
  /* ------------------------------------------------------------------ */
  {
    slug: 'udaipur-tour-packages',
    kind: 'tour',
    h1: 'Udaipur Tour Packages: Lakes, Palaces and Honeymoon Trips',
    seoTitle: 'Udaipur Tour Packages & Udaipur Honeymoon Trips',
    metaDescription:
      'Udaipur tour packages by private car and driver: City Palace, Lake Pichola boat, Kumbhalgarh and Ranakpur, plus honeymoon trips. Send your dates for a quote.',
    primaryKeyword: 'udaipur tour package',
    kicker: 'Udaipur · City of Lakes · Private Tour',
    intro: `Udaipur tour packages from Nivasa India Journey give you 2 to 4 nights in Rajasthan's city of lakes with a private car and driver: the City Palace, a boat on Lake Pichola, old-city temples and havelis, and day trips to Kumbhalgarh, Ranakpur or Chittorgarh. Couples can turn it into an Udaipur honeymoon package with lake-view rooms and sunset cruises. Send your dates for a quote.`,
    image: '/images/udaipur_lake_palace.jpg',
    imageAlt: 'The City Palace of Udaipur rising above Lake Pichola, with a tourist boat in the foreground at sunset',
    quickFacts: [
      { label: 'Ideal length', value: '2 to 4 nights' },
      { label: 'Best time', value: 'September to March' },
      { label: 'Day trips', value: 'Kumbhalgarh, Ranakpur, Chittorgarh' },
      { label: 'Travel style', value: 'Private car & driver' },
      { label: 'Good for', value: 'Couples, honeymoons, families' },
      { label: 'Price', value: 'Quote on request' }
    ],
    content: `
## What an Udaipur tour package covers
[Udaipur](/destinations/udaipur) was the capital of the Mewar kingdom and is built around a chain of lakes in the Aravalli hills. It is smaller and calmer than Jaipur, and most of what you come for is within a short drive or walk of Lake Pichola.
- **City Palace.** A huge palace complex on the east bank of Lake Pichola, with courtyards, museum rooms, mirror work and views over the lake.
- **Lake Pichola boat ride.** Best in the late afternoon. Most boats stop at Jag Mandir, the island palace, and pass the Lake Palace on the water.
- **Jagdish Temple.** A carved Vishnu temple in the old city, a short walk from the palace gate.
- **Bagore ki Haveli.** A restored lakeside mansion with a museum, and an evening show of Rajasthani folk dance.
- **Saheliyon ki Bari.** A garden of fountains, lotus pools and marble pavilions built for the royal ladies.
- **Fateh Sagar Lake and Sajjangarh.** A promenade by the second lake, and the hilltop Monsoon Palace for sunset views over the city.

### Day trips from Udaipur
- **Kumbhalgarh Fort** (about 2 to 2.5 hours): a hill fort with walls that run for kilometres over the hills, part of the UNESCO-listed Hill Forts of Rajasthan.
- **Ranakpur Jain temple** (about 2.5 hours): a marble temple famous for its hundreds of carved pillars. Kumbhalgarh and Ranakpur fit into one long day, or into the drive to Jodhpur.
- **Chittorgarh Fort** (about 2 hours): one of the largest forts in India, also part of the Hill Forts of Rajasthan.
- **Nathdwara and Eklingji** (about 1 hour): important Krishna and Shiva temples to the north of the city.

## Sample Udaipur itineraries
### 3 days / 2 nights
- **Day 1:** Pickup at Udaipur Airport (UDR) or the railway station. Afternoon at Jagdish Temple and the old city, then a sunset boat on Lake Pichola.
- **Day 2:** City Palace in the morning, Saheliyon ki Bari and Fateh Sagar after lunch, sunset at Sajjangarh, and the folk dance show at Bagore ki Haveli.
- **Day 3:** Free morning, then transfer to the airport or station.

### 4 days / 3 nights
As above, with a full day out to Kumbhalgarh and Ranakpur on day 3 and departure on day 4. If you are continuing to Jodhpur, we visit both on the drive instead.

## Udaipur honeymoon package
Udaipur is one of India's most popular honeymoon cities, and it is easy to see why: lake-view rooms, rooftop restaurants over the water, palace hotels and quiet evenings. Our Udaipur honeymoon packages follow the same private format, with a few changes:
- **A lake-view or heritage room.** We suggest hotels on or near Lake Pichola and Fateh Sagar at your budget and name them on your quote.
- **A sunset boat on Lake Pichola**, timed for the best light.
- **A slower pace.** Late breakfasts, one main sight a day and free evenings.
- **Your own car and driver**, so you never join a shared tour or wait for taxis.
- **Easy extensions.** Add Mount Abu (about 3 to 3.5 hours away), Jodhpur, or the [Golden Triangle with Udaipur](/tour-packages/golden-triangle-tour-with-udaipur) for a 7-day trip that includes the Taj Mahal.

Tell us if it is your honeymoon or an anniversary and we will let the hotel know. Udaipur honeymoons are popular in winter and also in the monsoon (July to September), when the hills turn green and the lakes fill after a good rain.

## Golden Triangle with Udaipur
Udaipur is the most popular extension to the Golden Triangle. Our [7-day Golden Triangle with Udaipur](/tour-packages/golden-triangle-tour-with-udaipur) covers Delhi, Agra and Jaipur, then drives (about 6 to 7 hours) or flies to Udaipur for two nights. For a one-way car between the two cities, see [Jaipur to Udaipur taxi](/jaipur-to-udaipur-taxi). For a longer Rajasthan loop with Jodhpur and Pushkar, see the [Royal Rajasthan heritage tour](/tour-packages/royal-rajasthan-heritage-tour) or all [Rajasthan tours](/rajasthan-tours).

## Best time to visit Udaipur
- **September to March** is the most comfortable season, with sunny days and cool evenings.
- **April to June** is hot; sightseeing is best early and late.
- **July to September** brings the monsoon: green hills, fuller lakes and fewer foreign visitors, with some wet days.
- **Gangaur and the Mewar Festival**, around 9 to 11 April 2027, bring processions and celebrations to the lakeside. See our [Gangaur festival 2027 guide](/travel-blog/gangaur-festival-2027).

## What is included
- Pickup and drop at Udaipur Airport or railway station
- Hotel of your chosen level with daily breakfast
- A private air-conditioned car and driver for all sightseeing and day trips, including fuel, tolls, parking and driver allowances
- A licensed local guide for the City Palace and old city
- Lake Pichola boat ride where included on your quote

Entry tickets, lunches and tips are usually extra.

## How booking works
1. Send your dates, number of travellers and hotel level, and tell us if it is a honeymoon.
2. We reply with a day-by-day plan and a clear quote.
3. Adjust it, then confirm in writing; payment terms are on your quote.
4. Before you arrive you get your driver's name and number.
`,
    faqs: [
      {
        question: 'How many days are enough for Udaipur?',
        answer: `Two nights covers the City Palace, a Lake Pichola boat ride and the old city. Three nights lets you add a day trip to Kumbhalgarh and Ranakpur or Chittorgarh.`
      },
      {
        question: 'Is Udaipur good for a honeymoon?',
        answer: `Yes. Udaipur is one of India's favourite honeymoon cities, with lake-view hotels, palace stays, sunset boat rides and a calmer pace than most Indian cities.`
      },
      {
        question: 'What is the best time for an Udaipur honeymoon?',
        answer: `October to March has the most comfortable weather. July to September is also popular with couples because the monsoon turns the hills green and fills the lakes, though some days are wet.`
      },
      {
        question: 'How do I reach Udaipur?',
        answer: `Udaipur Airport (UDR) has direct flights from Delhi, Mumbai and other cities and is about 30 to 40 minutes from the lakes. By road, Udaipur is about 6 to 7 hours from Jaipur. Our driver meets you at the airport, station or your hotel.`
      },
      {
        question: 'Can I combine Udaipur with Jaipur, Jodhpur or the Taj Mahal?',
        answer: `Yes. The Golden Triangle with Udaipur covers Delhi, Agra, Jaipur and Udaipur in 7 days, and Udaipur to Jodhpur is about 5 to 6 hours by road with a stop at Ranakpur on the way.`
      },
      {
        question: 'How much does an Udaipur tour package cost?',
        answer: `It depends on your hotel, the number of nights, the car and the season. We do not publish fixed prices; send your dates and we reply with a written quote.`
      }
    ],
    related: [
      { label: 'Golden Triangle with Udaipur', path: '/tour-packages/golden-triangle-tour-with-udaipur' },
      { label: 'Udaipur Destination Guide', path: '/destinations/udaipur' },
      { label: 'Jaipur to Udaipur Taxi', path: '/jaipur-to-udaipur-taxi' },
      { label: 'Royal Rajasthan Heritage Tour', path: '/tour-packages/royal-rajasthan-heritage-tour' },
      { label: 'Rajasthan Tour Package from Mumbai', path: '/rajasthan-tour-package-from-mumbai' },
      { label: 'Luxury India Tours', path: '/luxury-india-tours' }
    ],
    parent: NORTH_INDIA_PARENT,
    whatsappText: `Hello Nivasa India Journey, I'm interested in an Udaipur tour package. Travel dates: ___. Number of travellers: ___. Honeymoon: yes / no. Arriving from: ___. Please send an itinerary and quote.`,
    enquiryContext: 'Tour: Udaipur',
    areaServed: ['Udaipur', 'Kumbhalgarh', 'Ranakpur', 'Chittorgarh', 'Nathdwara', 'Mount Abu', 'Jaipur', 'Jodhpur']
  },

  /* ------------------------------------------------------------------ */
  /* 5. Mathura Vrindavan                                                */
  /* ------------------------------------------------------------------ */
  {
    slug: 'mathura-vrindavan-tour-packages',
    kind: 'tour',
    h1: 'Mathura Vrindavan Tour Package: 2 and 3 Day Braj Trips',
    seoTitle: 'Mathura Vrindavan Tour Package: 2 & 3 Days',
    metaDescription:
      'Mathura Vrindavan tour package by private car: 2 or 3 days across Braj with Gokul, Govardhan, Barsana and Nandgaon. Pickup from Delhi or Agra. Get a quote.',
    primaryKeyword: 'mathura vrindavan tour package',
    kicker: 'Mathura · Vrindavan · Braj · Private Car',
    intro: `A Mathura Vrindavan tour package from Nivasa India Journey is a private 2-day or 3-day trip by car around Braj, the land of Krishna: Mathura, Vrindavan, Gokul, Govardhan, Barsana and Nandgaon, with pickup from Delhi, Noida, Gurgaon or Agra. Staying overnight gives you time for morning and evening darshan without the rush of a day trip. Send your dates for a quote.`,
    image: '/images/mathura_vrindavan.jpg',
    imageAlt: 'The white marble Prem Mandir temple in Vrindavan with carved pillars and painted panels of Krishna',
    quickFacts: [
      { label: 'Ideal length', value: '2D/1N or 3D/2N' },
      { label: 'Best time', value: 'October to March; Holi in March' },
      { label: 'Starts from', value: 'Delhi, Noida, Gurgaon or Agra' },
      { label: 'Drive from Delhi', value: 'About 3 hours' },
      { label: 'Travel style', value: 'Private car & driver' },
      { label: 'Good for', value: 'Families, pilgrims, Holi' }
    ],
    content: `
## Why stay a night or two in Braj
Mathura and Vrindavan are about three hours from Delhi on the Yamuna Expressway, so many people visit on our [same-day Mathura Vrindavan tour](/tour-packages/mathura-vrindavan-same-day-tour). The catch is temple timings. Most main temples close their inner sanctum for a few hours around midday (roughly 12 to 4 pm), and the most moving darshan and aartis happen early in the morning and in the evening. A day trip catches one of those windows. A Mathura Vrindavan tour package with an overnight stay catches both, and leaves time for the rest of Braj: Gokul, Govardhan, Barsana and Nandgaon.

## Places covered in our Mathura Vrindavan tour packages
### Mathura
- **Shri Krishna Janmabhoomi**, the temple complex at the traditional birthplace of Krishna. Security is strict; phones and bags usually stay in the car.
- **Dwarkadhish Temple** in the old city, known for its decorations at festivals.
- **Vishram Ghat**, where the evening aarti is performed on the Yamuna.

### Vrindavan
- **Banke Bihari Temple**, the most visited temple in Vrindavan. Expect large, energetic crowds.
- **ISKCON Krishna Balaram Mandir**, calm and well organised, with regular kirtan.
- **Prem Mandir**, a white marble temple whose lights and fountains are best seen after dark.
- **Radha Raman Temple, Nidhivan and Keshi Ghat**, the quieter heart of old Vrindavan, with a short boat ride on the Yamuna if the river allows.

### Gokul
Where Krishna is said to have spent his childhood, across the Yamuna from Mathura. Raman Reti, a sandy grove sacred to devotees, is nearby.

### Govardhan
Govardhan Hill, which Krishna is said to have lifted to shelter the people of Braj. Many pilgrims walk the parikrama around it, roughly 21 km, which takes most of a day on foot. We can drop you at the start and meet you at points along the way, or drive past the main sites: Daan Ghati, Radha Kund and Kusum Sarovar.

### Barsana and Nandgaon
Barsana is the village of Radha, with the Radha Rani (Shriji) temple on a hilltop reached by a long flight of steps. Nandgaon, a short drive away, is the village of Krishna's foster father Nanda. Both are the centre of Lathmar Holi each spring.

## Sample itineraries
| Day | 2 days / 1 night | 3 days / 2 nights |
|---|---|---|
| 1 | Early pickup in Delhi NCR. Krishna Janmabhoomi and Dwarkadhish Temple in Mathura, evening aarti at Vishram Ghat or Prem Mandir lights in Vrindavan. Night in Vrindavan. | Same as the 2-day trip. Night in Vrindavan. |
| 2 | Early darshan at Banke Bihari, ISKCON and Radha Raman. Nidhivan and Keshi Ghat, then Gokul on the way out. Back in Delhi by evening. | Morning darshan in Vrindavan. Govardhan and Radha Kund, then Barsana and Nandgaon. Night in Vrindavan or Mathura. |
| 3 | | Gokul and Raman Reti, then return to Delhi or drop in Agra for the Taj Mahal. |

Travelling as a large family? We use an Innova Crysta for up to 6 people and a Tempo Traveller for bigger groups. For transport only, see [Delhi to Vrindavan cab](/delhi-to-vrindavan-cab).

## Holi in Braj (March 2027)
Braj is the most famous place in India to celebrate Holi. In 2027, the Lathmar Holi in Barsana and Nandgaon is expected around 16 to 18 March, and Holi itself falls on 22 March; the Vrindavan temples celebrate in the days before. Festival dates follow the lunar calendar, so we confirm them as the season approaches. Crowds are very large, roads close near the temples, and hotels in Vrindavan and Mathura fill early. Book as soon as you have dates, and read our [Braj Holi 2027 guide](/travel-blog/braj-holi-2027-barsana-vrindavan) for what to expect.

Janmashtami, Krishna's birthday in August or September, is the other great festival in Mathura and Vrindavan, with similar crowds.

## Best time to visit Mathura and Vrindavan
- **October to March** is pleasant for walking between temples and doing the parikrama.
- **March** is Holi season: colourful and joyful, but very crowded, so plan it deliberately.
- **April to June** is hot; visit temples early and late.
- **July to September** is the monsoon, with Janmashtami crowds in some years.

## What is included in our Mathura Vrindavan packages
- Pickup and drop at your home or hotel in Delhi, Noida or Gurgaon, Delhi Airport or Agra
- A private air-conditioned car with a professional driver, including fuel, tolls, parking and driver allowances
- Hotel or guesthouse of your chosen level in Vrindavan or Mathura with breakfast
- A local guide in Mathura and Vrindavan on request

Temple offerings, special darshan arrangements, meals and tips are extra. If your flights use the new Noida International Airport at Jewar, which sits on the Yamuna Expressway, we can pick you up there too.

## How booking works
1. Send your dates, number of travellers, pickup point and the places you want to include.
2. We reply with a day-by-day plan and a clear quote.
3. Confirm in writing; payment terms are on your quote.
4. Before you travel you get your driver's name and number.

Combine Braj with the Taj Mahal on our [Agra tour packages](/agra-tour-packages), or see all [North India tour packages](/north-india-tour-packages).
`,
    faqs: [
      {
        question: 'How many days are needed for Mathura and Vrindavan?',
        answer: `One day covers the main temples of Mathura and Vrindavan. Two days lets you see both the morning and evening darshan without rushing, and three days adds Govardhan, Barsana, Nandgaon and Gokul.`
      },
      {
        question: 'How far is Vrindavan from Delhi?',
        answer: `Vrindavan is roughly 160 to 180 km from central Delhi, about three hours by car on the Yamuna Expressway depending on where you start and the traffic.`
      },
      {
        question: 'What are the temple timings in Vrindavan?',
        answer: `Most main temples open early in the morning, close their inner sanctum for a few hours around midday (roughly 12 to 4 pm) and reopen until the evening. Timings change with the season and festivals, so we plan the day around them.`
      },
      {
        question: 'When is Lathmar Holi in 2027?',
        answer: `Lathmar Holi in Barsana and Nandgaon is expected around 16 to 18 March 2027, with Holi on 22 March 2027. The dates follow the lunar calendar, so confirm them closer to the time.`
      },
      {
        question: 'Can you pick us up from Agra or the airport?',
        answer: `Yes. We pick up from Delhi, Noida, Gurgaon, Delhi Airport, Noida International Airport at Jewar and Agra. Mathura is about an hour to an hour and a half from Agra by road.`
      },
      {
        question: 'Is the Govardhan parikrama included?',
        answer: `We can include it. The full parikrama is roughly 21 km and takes most of a day on foot, so many families walk part of it and drive the rest. Our driver drops you at the start and meets you along the route.`
      }
    ],
    related: [
      { label: 'Mathura Vrindavan Same-Day Tour', path: '/tour-packages/mathura-vrindavan-same-day-tour' },
      { label: 'Braj Holi 2027 Guide', path: '/travel-blog/braj-holi-2027-barsana-vrindavan' },
      { label: 'Delhi to Vrindavan Cab', path: '/delhi-to-vrindavan-cab' },
      { label: 'Mathura Vrindavan Day Trip Guide', path: '/travel-blog/mathura-vrindavan-day-trip-2027' },
      { label: 'Agra Tour Packages', path: '/agra-tour-packages' },
      { label: 'North India Tour Packages', path: '/north-india-tour-packages' }
    ],
    parent: NORTH_INDIA_PARENT,
    whatsappText: `Hello Nivasa India Journey, I'm interested in a Mathura Vrindavan tour package. Travel dates: ___. Number of travellers: ___. Pickup from: ___. 2 days or 3 days: ___. Please send an itinerary and quote.`,
    enquiryContext: 'Tour: Mathura Vrindavan',
    areaServed: ['Mathura', 'Vrindavan', 'Gokul', 'Govardhan', 'Barsana', 'Nandgaon', 'Delhi', 'Noida', 'Gurgaon', 'Agra']
  },

  /* ------------------------------------------------------------------ */
  /* 6. Rajasthan from Mumbai / Pune                                     */
  /* ------------------------------------------------------------------ */
  {
    slug: 'rajasthan-tour-package-from-mumbai',
    kind: 'tour',
    h1: 'Rajasthan Tour Package from Mumbai and Pune',
    seoTitle: 'Rajasthan Tour Package from Mumbai & Pune',
    metaDescription:
      'Rajasthan tour package from Mumbai or Pune: fly to Udaipur or Jaipur and our car and driver meet you. Sample 5, 7 and 9 day routes. Send dates for a quote.',
    primaryKeyword: 'rajasthan tour package from mumbai',
    kicker: 'Mumbai · Pune → Udaipur · Jaipur · Private Car',
    intro: `A Rajasthan tour package from Mumbai works best as a short flight to Udaipur or Jaipur, where our car and driver meet you at the airport and stay with you for the whole trip. Most Mumbai and Pune travellers take 5, 7 or 9 days, flying into one city and home from another so no day is wasted driving back. Send your dates for a quote.`,
    image: '/images/hawa_mahal_jaipur.jpg',
    imageAlt: 'The pink sandstone façade of Hawa Mahal, the Palace of Winds, in Jaipur',
    quickFacts: [
      { label: 'Ideal length', value: '5 to 9 days' },
      { label: 'Best time', value: 'October to March' },
      { label: 'Fly into', value: 'Udaipur or Jaipur' },
      { label: 'Travel style', value: 'Private car & driver from the airport' },
      { label: 'Good for', value: 'Families, couples, Diwali & winter breaks' },
      { label: 'Price', value: 'Quote on request' }
    ],
    content: `
## How a Rajasthan tour package from Mumbai works
Rajasthan is too far to drive from Mumbai for a holiday: Udaipur is around 700 km or more by road and Jaipur more than 1,000 km. Flying in and travelling around Rajasthan by private car is quicker and far more relaxing.
1. **You fly to Udaipur or Jaipur.** Both have direct flights from Mumbai, and the flight takes under two hours. Overnight trains also run if you prefer.
2. **Our driver meets you at arrivals** with a name board, in an air-conditioned sedan, Innova Crysta or Tempo Traveller depending on your group.
3. **The same car and driver stay with you** for the whole trip, from city to city and for all sightseeing.
4. **You fly home from the last city.** Flying into Udaipur and out of Jaipur (or the other way round) saves a long drive back to where you started.

## Sample routes from Mumbai
| Trip length | Route | Fly in / fly out | Good for |
|---|---|---|---|
| 5 days / 4 nights | Udaipur (2 nights), Jaipur (2 nights) | Udaipur in, Jaipur out | A first taste of Rajasthan, long weekends |
| 7 days / 6 nights | Udaipur (2), Jodhpur (2), Jaipur (2) | Udaipur in, Jaipur out | Families and couples, Diwali break |
| 9 days / 8 nights | Jaipur (2), Pushkar (1), Jodhpur (2), Udaipur (3) | Jaipur in, Udaipur out | A full first visit at an easy pace |

### 7-day Rajasthan tour package from Mumbai, day by day
- **Day 1: Udaipur.** Morning flight from Mumbai; our driver meets you at Udaipur Airport. Afternoon at Jagdish Temple and the old city, then a sunset boat on Lake Pichola.
- **Day 2: Udaipur.** City Palace, Saheliyon ki Bari, Fateh Sagar Lake and the folk dance show at Bagore ki Haveli.
- **Day 3: Udaipur to Jodhpur via Ranakpur.** Stop at the marble Jain temple at Ranakpur, then continue to Jodhpur (about 6 hours of driving in total).
- **Day 4: Jodhpur.** Mehrangarh Fort above the blue city, Jaswant Thada, and the Clock Tower market.
- **Day 5: Jodhpur to Jaipur.** About 5 to 6 hours by road, with a stop at Pushkar or Ajmer if you like.
- **Day 6: Jaipur.** Amber Fort, Jal Mahal, City Palace, Jantar Mantar and Hawa Mahal, with evening shopping in the bazaars.
- **Day 7: Jaipur.** Free morning, then transfer to Jaipur Airport for your flight back to Mumbai.

Want the desert? Add two nights in [Jaisalmer](/tour-packages/jaisalmer-tour-packages) after Jodhpur (about 5 hours each way) for the fort, havelis and a night in a desert camp. Want tigers? Add two nights at [Ranthambore](/tour-packages/ranthambore-tour-packages), about 3.5 to 4 hours from Jaipur (closed for the monsoon, roughly July to September).

## Rajasthan tour package from Pune
Pune travellers book the same routes. The only difference is the flight: depending on the season and airline, you may find a direct flight from Pune to Jaipur or Udaipur, or you may need to connect through Mumbai or Delhi. Tell us your flight times once you have them and we plan the first and last day around them, so a late arrival is not wasted. The same works from Bengaluru, Kolkata, Hyderabad and other cities: fly in, and our car is waiting.

Many Pune and Mumbai families travel in school holidays, Diwali week and over Christmas, and the Holi and Good Friday break in late March 2027 is another busy window. Hotels in Udaipur and Jaipur fill up at these times, so send your dates early.

## Best time for a Rajasthan trip from Mumbai
- **October to March** is the main season, with sunny days and cool evenings. Desert nights in December and January are cold, so pack a jacket.
- **Diwali** (29 October 2027), **Christmas and New Year** are the busiest weeks and need early booking.
- **April to June** is very hot, especially in Jodhpur and Jaisalmer.
- **July to September** is the monsoon. Udaipur is green and lovely, but Ranthambore is closed and the desert is humid.

## What is included
- Meet and assist at the airport or railway station on arrival and departure
- A trip coordinator who manages hotel check-ins, guides and timings for you
- Hotels of the level you choose, with daily breakfast, named on your quote
- A private air-conditioned car and driver from the first airport to the last, including fuel, tolls, parking, interstate taxes and driver allowances
- Licensed local guides at the main forts and palaces

Flights from Mumbai or Pune, monument tickets, lunches and tips are usually extra.

## How booking works
1. Send your dates, the number of adults and children, your departure city and the hotel level you want.
2. We reply with a day-by-day route and a clear quote. If you have not booked flights yet, we suggest the best city to fly into and out of.
3. Adjust it, then confirm in writing; payment terms are on your quote.
4. Before you fly you get your driver's name and number, and we stay in touch on WhatsApp throughout.

See more routes on our [Rajasthan tours](/rajasthan-tours) and [North India tour packages](/north-india-tour-packages) pages.
`,
    faqs: [
      {
        question: 'What is the best Rajasthan tour package from Mumbai for a first visit?',
        answer: `A 7-day trip flying into Udaipur and out of Jaipur, with two nights each in Udaipur, Jodhpur and Jaipur, covers the lakes, the blue city and the Pink City without long drives every day.`
      },
      {
        question: 'Should I fly into Udaipur or Jaipur?',
        answer: `Either works. Both have direct flights from Mumbai. Flying into one and out of the other is usually best, because you do not have to drive back to your starting point.`
      },
      {
        question: 'Do you provide the car from Mumbai?',
        answer: `No. Driving from Mumbai to Rajasthan takes well over a day each way. Our car and driver meet you at the airport or station in Rajasthan and stay with you for the whole trip.`
      },
      {
        question: 'Do you offer a Rajasthan tour package from Pune?',
        answer: `Yes. The routes are the same as from Mumbai. You fly from Pune to Jaipur or Udaipur, directly or with a connection depending on the airline, and our driver meets you on arrival.`
      },
      {
        question: 'Are flights included in the package?',
        answer: `Usually not, because most travellers book their own flights from Mumbai or Pune. We suggest the best cities and timings, and our quote covers hotels, the car and driver, and guides in Rajasthan.`
      },
      {
        question: 'How many days do I need for Rajasthan?',
        answer: `Five days is enough for two cities such as Udaipur and Jaipur. Seven days covers three cities, and 9 to 10 days lets you add Pushkar, Jaisalmer or Ranthambore at a comfortable pace.`
      }
    ],
    related: [
      { label: 'Rajasthan Tours', path: '/rajasthan-tours' },
      { label: 'Udaipur Tour Packages', path: '/udaipur-tour-packages' },
      { label: 'Royal Rajasthan Heritage Tour', path: '/tour-packages/royal-rajasthan-heritage-tour' },
      { label: 'Jaisalmer Desert Package', path: '/tour-packages/jaisalmer-tour-packages' },
      { label: 'Jaipur Taxi Service', path: '/jaipur-taxi-service' },
      { label: 'Rajasthan Trip Plan 2027', path: '/travel-blog/rajasthan-trip-plan-2027' }
    ],
    parent: NORTH_INDIA_PARENT,
    whatsappText: `Hello Nivasa India Journey, I'm looking for a Rajasthan tour package from Mumbai / Pune. Travel dates: ___. Adults and children: ___. Number of days: ___. Hotel level: ___. Please send a route and quote.`,
    enquiryContext: 'Tour: Rajasthan from Mumbai/Pune',
    areaServed: ['Udaipur', 'Jaipur', 'Jodhpur', 'Pushkar', 'Jaisalmer', 'Ranthambore', 'Mumbai', 'Pune']
  }
];
