import { Destination } from './types';

/**
 * A destination with an optional long-form guide.
 *
 * `guide` is written in the MarkdownContent dialect (## / ### headings, lists, tables, **bold**,
 * [links](/path)) and is meant to be rendered below the header on /destinations/:slug with
 * <MarkdownContent content={destination.guide} />. Distances and drive times are approximate
 * road figures as of late 2026; Delhi to Agra is stated as about 230 km on the Yamuna Expressway.
 */
export interface DestinationWithGuide extends Destination {
  guide?: string;
}

export const DESTINATIONS: DestinationWithGuide[] = [
  {
    slug: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    tagline: 'The Royal Pink City of Fortresses & Palaces',
    description: 'Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur is a vibrant UNESCO World Heritage city characterized by terracotta-pink facades, hilltop bastions, astronomical observatories, and exquisite royal handicraft bazaars.',
    bestTimeToVisit: 'October to March (15°C – 28°C)',
    keyAttractions: ['Amer Fort & Sheesh Mahal', 'Hawa Mahal (Palace of Winds)', 'City Palace & Chandra Mahal', 'Jantar Mantar (UNESCO)', 'Jal Mahal', 'Nahargarh Fort'],
    climate: 'Semi-arid with warm sunny winter days and pleasantly cool nights.',
    image: '/images/hawa_mahal_jaipur.jpg',
    recommendedDays: '2 to 3 Days'
  },
  {
    slug: 'agra',
    name: 'Agra',
    state: 'Uttar Pradesh',
    tagline: 'The Mughal Capital & Home to the Taj Mahal',
    description: 'Perched on the banks of the sacred Yamuna River, Agra is home to three UNESCO World Heritage Sites including the ethereal marble Taj Mahal, the imposing red sandstone Agra Fort, and nearby Fatehpur Sikri.',
    bestTimeToVisit: 'October to April (Taj closed on Fridays)',
    keyAttractions: ['The Taj Mahal at Sunrise', 'Agra Fort & Diwan-i-Khas', 'Mehtab Bagh Riverfront Garden', 'Itmad-ud-Daulah (Baby Taj)', 'Fatehpur Sikri'],
    climate: 'Pleasant winter months with crisp morning mist.',
    image: '/images/taj_mahal_hero.jpg',
    recommendedDays: '1 to 2 Days'
  },
  {
    slug: 'udaipur',
    name: 'Udaipur',
    state: 'Rajasthan',
    tagline: 'Lakes, Palaces and the Slowest Pace in Rajasthan',
    description: 'Udaipur is a lake city in southern Rajasthan and the most relaxed stop on most Rajasthan tours. Plan 2 nights, or 3 if you want a day trip to Ranakpur or Kumbhalgarh. The main sights are the City Palace, a boat ride on Lake Pichola, Jagdish Temple and the evening folk-dance show at Bagore Ki Haveli. Udaipur is too far from Delhi for a road day trip. Most visitors fly in from Delhi (about 1.5 hours) or drive from Jaipur (about 6 to 7 hours) or Jodhpur (5 to 6 hours). October to March is the best time to visit.',
    bestTimeToVisit: 'October to March (about 10°C – 28°C)',
    keyAttractions: [
      'City Palace & Museum',
      'Lake Pichola Boat Ride',
      'Jag Mandir Island Palace',
      'Jagdish Temple',
      'Bagore Ki Haveli Folk Dance Show',
      'Saheliyon Ki Bari Garden',
      'Sajjangarh (Monsoon Palace) at Sunset',
      'Ranakpur Jain Temple (day trip)',
      'Kumbhalgarh Fort (day trip)'
    ],
    climate: 'Warm, dry days and cool evenings from October to March. Hot from April to June. Monsoon rain from July to September.',
    image: '/images/udaipur_lake_palace.jpg',
    recommendedDays: '2 to 3 Days',
    guide: `
## What to see in Udaipur
- **City Palace:** a chain of palaces on the east bank of Lake Pichola, begun in the 16th century. Part of it is still home to the former royal family; the rest is a museum. Allow 2 to 3 hours and go at opening time, before the tour groups arrive.
- **Lake Pichola by boat:** boats leave from jetties near the City Palace, and many trips stop at **Jag Mandir**, a 17th-century island palace. The late-afternoon boat is the most popular, so book it early in the day.
- **Jagdish Temple:** a working Hindu temple from 1651, a short walk from the City Palace. Dress modestly and leave your shoes at the entrance.
- **Bagore Ki Haveli:** an 18th-century mansion on Gangaur Ghat. Most evenings it hosts a one-hour show of Rajasthani folk dance and puppets. Tickets are sold at the door.
- **Saheliyon Ki Bari:** a small 18th-century garden with fountains and lotus pools. Good for a quiet half hour.
- **Sajjangarh (Monsoon Palace):** a hilltop palace on the edge of town with wide views at sunset. It sits inside a wildlife sanctuary, which charges its own entry fee at the gate.
- **Ambrai Ghat and Fateh Sagar Lake:** free places for a sunset walk and views back across the water to the City Palace.

### Day trips from Udaipur
- **Ranakpur Jain Temple** (about 90 km, 2 hours): a 15th-century marble temple known for its 1,444 carved pillars. Most people see it on the drive between Jodhpur and Udaipur. Visiting hours for non-Jains are limited, usually from around midday, and leather items are not allowed inside.
- **Kumbhalgarh Fort** (about 85 km, 2 to 2.5 hours): a UNESCO-listed hill fort whose outer wall runs for about 36 km.
- **Chittorgarh Fort** (about 115 km, 2 to 2.5 hours): one of the largest forts in India, also UNESCO-listed. It is an easy stop on the drive from Jaipur.

## How many days do you need in Udaipur?
| Time | What fits |
|---|---|
| 1 night | City Palace, a boat ride and Jagdish Temple. Possible, but rushed |
| 2 nights | All the main sights at an easy pace, with a free evening. Right for most visitors |
| 3 nights | Add a day trip to Ranakpur, Kumbhalgarh or Chittorgarh |

## How to get to Udaipur from Delhi and Jaipur
| From | By road | Other options |
|---|---|---|
| Delhi | About 660 km, 10 to 12 hours. Better split over two days | Direct flights to Udaipur Airport (UDR), about 1.5 hours; overnight trains |
| Jaipur | About 390 to 420 km, 6 to 7 hours | Limited direct flights; check current schedules |
| Jodhpur | About 250 km, 5 to 6 hours, or a full day with a stop at Ranakpur | No direct flights |

Udaipur Airport is about 22 km east of the old city, so allow 40 minutes for the transfer. For the Jaipur drive, see our [Jaipur to Udaipur taxi guide](/jaipur-to-udaipur-taxi).

## Best time to visit Udaipur
- **October to March:** the best months. Days are warm and evenings are cool. December and January nights can drop to around 5 to 8°C.
- **April to June:** hot, often above 40°C. Sightsee early and late.
- **July to September:** monsoon. The hills turn green, and how full the lakes are depends on that year's rain.

## Practical tips
- **Stay near Lake Pichola** (Lal Ghat, Gangaur Ghat or Hanuman Ghat) if you want to walk to the sights. The old-city lanes are narrow, so your driver may drop you at the nearest point a car can reach.
- **Ask for "lake view" in writing.** In some hotels it means a side view from one window.
- **Go early.** The City Palace and the boat jetties are busiest from late morning.
- **End your trip here.** Udaipur has direct flights to Delhi and Mumbai, so it works well as the last stop of a Rajasthan tour.

## Tours that include Udaipur
- [Royal Rajasthan Heritage & Palaces Tour](/tour-packages/royal-rajasthan-heritage-tour): 8 days through Jaipur, Pushkar, Jodhpur and Ranakpur, with 3 nights in Udaipur and a private sunset boat ride.
- [Golden Triangle with Udaipur](/tour-packages/golden-triangle-tour-with-udaipur): 7 days covering Delhi, Agra and Jaipur, then 2 nights in Udaipur.
- See also our [Udaipur tour packages](/udaipur-tour-packages) page, or [send us your dates](/contact) for a custom plan with a private [car and driver](/car-rental-with-driver).
`
  },
  {
    slug: 'jodhpur',
    name: 'Jodhpur',
    state: 'Rajasthan',
    tagline: 'The Blue City Below Mehrangarh Fort',
    description: 'Jodhpur is the second-largest city in Rajasthan and the gateway to the Thar Desert. Its main sight is Mehrangarh Fort, which stands on a rocky ridge about 120 metres above the blue-painted houses of the old city. One full day covers the fort, Jaswant Thada and the Clock Tower market, so most visitors stay 1 to 2 nights. Jodhpur sits between Jaipur (about 5.5 to 6.5 hours by road) and Udaipur (5 to 6 hours), and it is the usual stop before Jaisalmer. The best time to visit is October to March.',
    bestTimeToVisit: 'October to March (about 10°C – 28°C)',
    keyAttractions: [
      'Mehrangarh Fort & Museum',
      'Jaswant Thada',
      'Blue City Lanes (Navchokiya & Brahmpuri)',
      'Clock Tower & Sardar Market',
      'Toorji Ka Jhalra Stepwell',
      'Umaid Bhawan Palace Museum',
      'Rao Jodha Desert Rock Park',
      'Mandore Gardens'
    ],
    climate: 'Dry desert climate. Sunny days and cold nights in winter; very hot from April to June.',
    image: '/images/jodhpur_blue_city.jpg',
    recommendedDays: '1 to 2 Days',
    guide: `
## What to see in Jodhpur
- **Mehrangarh Fort:** founded in 1459 by Rao Jodha, the city's founder. Inside are palace rooms and a museum of palanquins, weapons, textiles and miniature paintings. The ramparts look straight down on the blue houses. Allow 2.5 to 3 hours. There is a lift for part of the climb. Opening hours and tickets are on the [Mehrangarh official website](https://www.mehrangarh.org/).
- **Jaswant Thada:** a white marble memorial built in 1899, five minutes' drive below the fort. It is quiet and takes 30 to 45 minutes.
- **Rao Jodha Desert Rock Park:** walking trails through restored desert land next to the fort. Best in the early morning or late afternoon.
- **The blue city lanes:** the blue houses are mostly in the Navchokiya and Brahmpuri areas below the fort. A walk with a local guide is the easiest way to find them.
- **Clock Tower and Sardar Market:** the busy old market for spices, textiles and street food. Try a mirchi bada (a stuffed chilli fritter) and a glass of makhaniya lassi.
- **Toorji Ka Jhalra:** an 18th-century stepwell near the Clock Tower, restored and now surrounded by cafés.
- **Umaid Bhawan Palace:** finished in 1943. Part of it is still the royal family's home and part is a hotel. A small museum is open to visitors.
- **Mandore Gardens:** the old Marwar capital, about 9 km north, with sandstone memorials to former rulers.

## How many days do you need in Jodhpur?
| Time | What fits |
|---|---|
| 1 night | Mehrangarh Fort, Jaswant Thada and the Clock Tower market |
| 2 nights | Add a blue city walk, the Umaid Bhawan museum, Mandore, or a Bishnoi village visit outside the city |

Most travellers use Jodhpur as a 1 or 2 night stop between Jaipur or Pushkar and Udaipur, or on the way to Jaisalmer.

## How to get to Jodhpur from Delhi and Jaipur
| From | By road | Other options |
|---|---|---|
| Delhi | About 600 km, 10 to 11 hours. Too long for one comfortable day | Direct flights, about 1.5 hours; overnight trains |
| Jaipur | About 340 km, 5.5 to 6.5 hours | Trains, about 5 to 6 hours |
| Pushkar or Ajmer | About 200 km, about 4 hours | |
| Udaipur | About 250 km, 5 to 6 hours, or a full day with a stop at Ranakpur | |
| Jaisalmer | About 280 km, about 5 hours | Trains, about 5 to 6 hours |

## Best time to visit Jodhpur
- **October to March:** the best months, with sunny days around 25°C. December and January nights are cold, so pack a warm layer.
- **April to June:** very hot, often above 40°C. Visit the fort at opening time.
- **July to September:** some rain and humid heat, with few visitors.
- **October events:** the Rajasthan International Folk Festival (RIFF) is held at Mehrangarh in October most years. Check the dates before you book.

## Practical tips
- **Start at the fort.** Mehrangarh is cooler and quieter at opening time.
- **Wear shoes with grip.** Cars cannot enter the narrowest old-city lanes, so your driver will drop you at the Clock Tower or the fort gate and you walk from there.
- **Break up the long drives.** Stop at Pushkar on the way from Jaipur, and at Ranakpur on the way to Udaipur.
- **Pair Jodhpur with Jaisalmer.** They are about 5 hours apart and often travelled together.

## Tours that include Jodhpur
- [Royal Rajasthan Heritage & Palaces Tour](/tour-packages/royal-rajasthan-heritage-tour): 8 days with 2 nights in Jodhpur, a guided visit to Mehrangarh Fort and Jaswant Thada, and the drive to Udaipur via Ranakpur.
- Want Jodhpur with the desert? Our [Jaisalmer desert tour](/tour-packages/jaisalmer-tour-packages) can be combined with Jodhpur on request. [Send us your dates](/contact), or book a private [car with driver](/car-rental-with-driver) for your own route.
`
  },
  {
    slug: 'jaisalmer',
    name: 'Jaisalmer',
    state: 'Rajasthan',
    tagline: 'The Golden Fort City of the Thar Desert',
    description: 'Jaisalmer is a desert town in far-western Rajasthan, built from yellow sandstone. Its fort, founded in 1156, is still home to a few thousand people and is part of the UNESCO-listed Hill Forts of Rajasthan. Plan 2 to 3 nights: one or two in town for the fort and merchant havelis, and one at a desert camp near the Sam or Khuri dunes. Jaisalmer is a long way from Delhi and Jaipur, so most people arrive from Jodhpur (about 5 hours by road) or by overnight train. Visit between October and March.',
    bestTimeToVisit: 'October to March (cold desert nights in December and January)',
    keyAttractions: [
      'Jaisalmer Fort (Sonar Qila) & Jain Temples',
      'Patwon Ki Haveli',
      'Salim Singh Ki Haveli',
      'Nathmal Ki Haveli',
      'Gadisar Lake',
      'Bada Bagh Cenotaphs',
      'Kuldhara Abandoned Village',
      'Sam Sand Dunes Camel Ride & Desert Camp',
      'Khuri Dunes (quieter alternative)'
    ],
    climate: 'True desert climate. Warm, sunny winter days and cold nights; extreme heat from April to June.',
    image: '/images/jaisalmer_desert_camel.jpg',
    recommendedDays: '2 to 3 Days',
    guide: `
## What to see in Jaisalmer
- **Jaisalmer Fort (Sonar Qila):** founded in 1156 by Rawal Jaisal. Unlike most Indian forts, people still live inside, among shops, guesthouses, a palace museum and a group of carved **Jain temples** (12th to 16th century). The Jain temples open to visitors for limited hours, usually in the morning. Allow 3 to 4 hours with a guide.
- **The havelis:** three merchant mansions with carved stone fronts, all a short walk below the fort. **Patwon Ki Haveli** is a group of five houses built in the early 1800s. **Salim Singh Ki Haveli** and **Nathmal Ki Haveli** are smaller and less busy.
- **Gadisar Lake:** a 14th-century reservoir lined with shrines and a carved stone gateway. Best at sunrise or sunset.
- **Bada Bagh:** a hillside of royal memorials (cenotaphs) about 6 km north of town, good in the late afternoon.
- **Kuldhara:** an abandoned village about 18 km west, left by its Paliwal Brahmin families in the 19th century. It is usually seen on the way to the dunes.
- **Sam Sand Dunes:** about 40 km west of town. Camel rides at sunset, then folk music and dinner at a desert camp. It is busy and commercial in peak season.
- **Khuri:** smaller, quieter dunes about 45 km south-west, for travellers who want fewer people.

## How many days do you need in Jaisalmer?
| Time | What fits |
|---|---|
| 2 nights | 1 night in town for the fort and havelis, 1 night at a desert camp. The minimum |
| 3 nights | 2 nights in town and 1 at a camp. A relaxed pace, with time for Bada Bagh and Kuldhara |

## How to get to Jaisalmer from Delhi and Jaipur
| From | By road | Other options |
|---|---|---|
| Jodhpur | About 280 km, about 5 hours | Trains, about 5 to 6 hours |
| Jaipur | About 560 km, 9 to 10 hours. Better to break the trip in Jodhpur | Overnight trains |
| Delhi | About 780 km, 12 to 14 hours. Not a one-day drive | Overnight trains; flights to Jaisalmer have been limited and often seasonal |
| Udaipur | About 500 km, 8 to 9 hours via Jodhpur | |

If you want to fly, Jodhpur Airport is the more reliable choice, with a 5-hour drive onward.

## Best time to visit Jaisalmer
- **October to March:** the best months. Days are around 20 to 28°C. December and January nights at the camps can fall close to freezing, so bring a warm jacket.
- **February:** the Jaisalmer Desert Festival is usually held around the February full moon. Read our [Desert Festival 2027 guide](/travel-blog/jaisalmer-desert-festival-2027) and check dates with [Rajasthan Tourism](https://www.tourism.rajasthan.gov.in/).
- **April to September:** very hot, often above 40°C, and many desert camps close.

## Practical tips
- **Ask what the desert camp includes.** Check for an attached bathroom, hot water, and how far the camp is from the dunes. Camps on the main Sam strip are lively; camps further out are quieter.
- **Camel rides are short,** usually 30 to 60 minutes at sunset. Jeep "dune bashing" is an optional extra and very bumpy.
- **Carry your passport.** Hotels and camps must register foreign guests, and Jaisalmer is close to the international border.
- **Think about staying outside the fort.** The fort's old drainage is under strain, and many visitors now choose a hotel in town and visit the fort by day.

## Tours that include Jaisalmer
- [Jaisalmer Golden Dunes & Desert Safari](/tour-packages/jaisalmer-tour-packages): 4 days and 3 nights, with 2 nights in town, 1 night at a Sam dunes camp, Kuldhara and a sunset camel ride.
- The [Royal Rajasthan Heritage & Palaces Tour](/tour-packages/royal-rajasthan-heritage-tour) can add 2 nights in Jaisalmer after Jodhpur on request. [Contact us](/contact) with your dates.
`
  },
  {
    slug: 'delhi',
    name: 'Delhi',
    state: 'National Capital Territory',
    tagline: 'The Historic Seat of Empires & Modern Metropolis',
    description: 'Delhi stands as a living tapestry of eight historical cities, spanning from the Mughal grandeur of Shahjahanabad to the grand imperial avenues designed by Edwin Lutyens, layered with sacred shrines, monuments, and world-class street food.',
    bestTimeToVisit: 'October to March',
    keyAttractions: ['Qutub Minar', 'Humayun’s Tomb', 'Jama Masjid & Chandni Chowk', 'India Gate & Kartavya Path', 'Red Fort', 'Lotus Temple'],
    climate: 'Comfortable sunny winters with temperatures between 10°C and 22°C.',
    image: '/images/delhi_qutub_minar.jpg',
    recommendedDays: '1 to 2 Days'
  },
  {
    slug: 'ranthambore',
    name: 'Ranthambore',
    state: 'Rajasthan',
    tagline: 'Tiger Safaris Below a Thousand-Year-Old Fort',
    description: 'Ranthambore National Park, next to the town of Sawai Madhopur in eastern Rajasthan, is one of the best-known places in India to see a wild Bengal tiger. You enter on a forest department safari in an open Gypsy (6 seats) or Canter (about 20 seats), in the morning or afternoon, for about 3 hours. Plan 2 nights and 2 to 3 safaris. The park is about 3.5 to 4 hours by road from Jaipur and 6 to 7 hours from Delhi. The main safari zones close for the monsoon, roughly July to September.',
    bestTimeToVisit: 'October to June (main zones closed roughly 1 July – 30 September)',
    keyAttractions: [
      'Jungle Safaris by Gypsy or Canter',
      'Ranthambore Fort (UNESCO) & Trinetra Ganesh Temple',
      'Padam Talao Lake & Jogi Mahal',
      'Rajbagh Talao Ruins',
      'Malik Talao',
      'Birdwatching',
      'Surwal Lake (outside the park)'
    ],
    climate: 'Cool, dry winters with cold early mornings. Very hot from April to June. Monsoon rain from July to September.',
    image: '/images/ranthambore_tiger.jpg',
    recommendedDays: '2 to 3 Days',
    guide: `
## What to expect on a Ranthambore safari
- **Two safaris a day:** a morning and an afternoon shift, each about 3 to 3.5 hours. The forest department sets the exact times, which change with the season.
- **Two vehicle types:** a **Gypsy** is an open jeep for up to 6 visitors. A **Canter** is a larger open truck for about 20. Both come with a forest department driver and guide.
- **Zones:** the park is divided into numbered zones (1 to 10 at the time of writing). Each safari is allotted one zone, and vehicles cannot move between zones. Zones 1 to 5 or 6 are usually described as the core; the higher numbers are on the edges. Tigers are seen in all zones, and no zone is a sure thing.
- **What you may see:** tigers, leopards, sloth bears, sambar and spotted deer, nilgai, mugger crocodiles and a wide range of birds. **No one can guarantee a tiger sighting.** Two or three safaris improve your chances.
- **Rules:** stay in the vehicle, keep your voice low and take all litter with you.

## How to book Ranthambore safaris
- Safaris are booked on the Rajasthan Forest Department's official portal, [fmdss.forest.rajasthan.gov.in](https://fmdss.forest.rajasthan.gov.in/). Each visitor's name and ID (passport for foreign nationals) are needed, and you must carry the same ID on the day.
- Foreign nationals pay a higher fee than Indian citizens. The forest department sets the fees and changes them from time to time, so check the portal for the current rate.
- Seats sell out early for October to March, Christmas, New Year and Diwali. Book as soon as your dates are fixed.
- Be careful with look-alike booking websites. If an agent books for you, ask for the official permit confirmation.

## How many days do you need in Ranthambore?
| Time | What fits |
|---|---|
| 1 night | 2 safaris (an afternoon and the next morning). The bare minimum |
| 2 nights | 3 to 4 safaris, plus Ranthambore Fort. Right for most visitors |
| 3 nights | For keen wildlife photographers who want more time in the park |

## How to get to Ranthambore from Delhi and Jaipur
| From | By road | Other options |
|---|---|---|
| Jaipur | About 180 km, 3.5 to 4 hours | Trains to Sawai Madhopur, about 2 to 2.5 hours |
| Delhi | About 380 km, 6 to 7 hours | Fast trains to Sawai Madhopur, about 5 hours |
| Agra | About 270 km, 5 to 6 hours, with a stop at Fatehpur Sikri | |

The nearest airport is Jaipur. On a Golden Triangle tour, Ranthambore fits neatly between Agra and Jaipur.

## Best time to visit Ranthambore
| Months | What to expect |
|---|---|
| October to November | The park reopens on 1 October. Green and pleasant, but tall grass can hide animals |
| December to February | Peak season. Sunny days, very cold mornings in an open vehicle |
| March to June | Hot (often above 40°C from April). Thin cover and animals near water, so sightings are often good |
| July to September | Monsoon. The main zones are closed. Some outer zones have opened in past years; check the official portal |

## Practical tips
- **Visit Ranthambore Fort.** This UNESCO-listed hill fort stands inside the reserve. You can drive up to it without a safari booking. The Trinetra Ganesh temple at the top draws many pilgrims, especially on Wednesdays.
- **Dress for the season.** Winter mornings are cold in an open vehicle, so bring a jacket, hat and gloves. Wear dull colours and carry a scarf for the dust.
- **Bring binoculars** and a zoom lens if you have one.
- **Stay close to the park.** Hotels along Ranthambore Road cut the early-morning transfer time.

## Tours that include Ranthambore
- [Ranthambore Tiger Safari & Wildlife Expedition](/tour-packages/ranthambore-tour-packages): 3 days and 2 nights with 2 jungle safaris and a visit to Ranthambore Fort.
- [Golden Triangle Tour with Ranthambore](/tour-packages/golden-triangle-tour-with-ranthambore): 7 days covering Delhi, Agra, 2 nights in Ranthambore and Jaipur, with the same private car and driver throughout.
- [Contact us](/contact) with your dates so we can check safari availability.
`
  }
];

export function getDestinationBySlug(slug: string): DestinationWithGuide | undefined {
  return DESTINATIONS.find(d => d.slug === slug);
}
