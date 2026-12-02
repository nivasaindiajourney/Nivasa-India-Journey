import type { LandingPage } from './types';

/**
 * French landing pages (/fr/...).
 *
 * Keyword map (Semrush FR, 1 December 2026, see reports/Tour lead keywords for 2027.md):
 *  - fr/circuit-inde                -> "circuit inde" (2,400, KD 21), "voyage inde" (2,900). Hub.
 *  - fr/circuit-rajasthan           -> "circuit rajasthan" (720), "voyage rajasthan" (590), "circuit rajasthan 15 jours" (260).
 *  - fr/circuit-inde-du-nord        -> "circuit inde du nord" (720), "voyage inde du nord" (720).
 *  - fr/triangle-d-or-inde          -> "triangle d'or inde" (70, KD 10).
 *  - fr/voyage-inde-avec-chauffeur  -> "voyage sur mesure inde" (390), "inde voiture avec chauffeur" (30), "agence locale inde" (90).
 *
 * Facts follow the English pages (packages.ts, landingTours.ts). Prices are "sur devis"; no ticket fees; times are approximate.
 */

const FR_PARENT = { name: 'Circuit en Inde', path: '/fr/circuit-inde' };

export const FR_LANDING_PAGES: LandingPage[] = [
  /* ------------------------------------------------------------------ */
  /* 1. Hub : circuit Inde                                               */
  /* ------------------------------------------------------------------ */
  {
    slug: 'fr/circuit-inde',
    lang: 'fr',
    kind: 'tour',
    h1: 'Circuit Inde sur mesure avec voiture privée et chauffeur',
    seoTitle: 'Circuit Inde sur mesure avec chauffeur privé',
    metaDescription:
      'Circuit Inde sur mesure en voiture privée avec chauffeur : Triangle d’or, Rajasthan, Varanasi. Envoyez vos dates sur WhatsApp et recevez votre devis.',
    primaryKeyword: 'circuit inde',
    kicker: 'Delhi · Agra · Rajasthan · Varanasi · Circuits privés',
    intro: `Circuit Inde sur mesure : Nivasa India Journey organise des voyages privés en Inde du Nord, avec votre propre voiture climatisée et le même chauffeur du premier au dernier jour. La plupart de nos voyageurs partent de 5 à 15 jours, entre le Taj Mahal, les forts du Rajasthan et les ghats de Varanasi. Envoyez-nous vos dates : nous vous répondons avec un itinéraire jour par jour et un devis détaillé.`,
    image: '/images/taj_mahal_hero.jpg',
    imageAlt: 'Le Taj Mahal à Agra, vu au bout de son long bassin bordé de cyprès',
    quickFacts: [
      { label: 'Durée conseillée', value: '5 à 15 jours' },
      { label: 'Meilleure saison', value: 'Octobre à mars' },
      { label: 'Départ', value: 'Delhi ou l’aéroport de votre choix' },
      { label: 'Formule', value: 'Voiture privée et chauffeur' },
      { label: 'Idéal pour', value: 'Premier voyage, familles, couples' },
      { label: 'Tarif', value: 'Sur devis' }
    ],
    content: `
## Circuit Inde : les grands itinéraires de l’Inde du Nord
L’Inde du Nord réunit sur une distance raisonnable le Taj Mahal, les palais et forteresses du Rajasthan, les réserves de tigres et le Gange à Varanasi. Tout se fait par la route, à votre rythme. Voici les circuits que nos voyageurs choisissent le plus souvent. Chacun peut être raccourci, allongé ou combiné avec un autre, et tous se font en voiture privée climatisée, avec le même chauffeur du début à la fin.

### Le Triangle d’or : Delhi, Agra et Jaipur
C’est le circuit classique pour un premier voyage en Inde. En cinq jours, vous découvrez le Vieux et le Nouveau Delhi, le Taj Mahal au lever du soleil, le fort d’Agra, Fatehpur Sikri, puis le fort d’Amber et le City Palace de Jaipur. Tous les détails, jour par jour, sur notre page [Triangle d’or en Inde](/fr/triangle-d-or-inde).

### Le Rajasthan : palais, forts et désert
Jaipur la ville rose, Pushkar et son lac sacré, Jodhpur la ville bleue, Jaisalmer aux portes du désert du Thar, Udaipur et ses lacs : le Rajasthan se découvre en 8 à 15 jours. Itinéraires et conseils sur notre page [circuit Rajasthan](/fr/circuit-rajasthan), avec un exemple de circuit de 15 jours.

### L’Inde du Nord complète : du Taj Mahal au Gange
Pour un voyage de deux semaines, on associe le Triangle d’or, une partie du Rajasthan et Varanasi, la ville sainte au bord du Gange, avec sa cérémonie du soir (Ganga aarti) et sa promenade en barque à l’aube. Voir notre page [circuit Inde du Nord](/fr/circuit-inde-du-nord).

### Les extensions les plus demandées
- **Ranthambore** : deux nuits entre Agra et Jaipur pour des safaris en véhicule ouvert dans le parc national, à la recherche du tigre. Voir le [Triangle d’or avec Ranthambore](/tour-packages/golden-triangle-tour-with-ranthambore) (page en anglais).
- **Udaipur** : la ville des lacs, avec une promenade en bateau sur le lac Pichola au coucher du soleil. Voir le [Triangle d’or avec Udaipur](/tour-packages/golden-triangle-tour-with-udaipur) (page en anglais).
- **Varanasi** : à environ 1 h 30 de vol de Delhi. Voir le [Triangle d’or avec Varanasi](/tour-packages/golden-triangle-tour-with-varanasi) (page en anglais).
- **Mathura et Vrindavan** : les villes associées à Krishna, à environ trois heures de Delhi par l’autoroute de la Yamuna.

## Combien de jours pour un voyage en Inde ?
| Durée | Itinéraire | Pour qui |
|---|---|---|
| 5 jours | Triangle d’or : Delhi, Agra, Jaipur | Premier voyage, temps limité |
| 7 jours | Triangle d’or et Ranthambore, ou Triangle d’or et Udaipur | Amateurs de nature, couples |
| 8 jours | Triangle d’or et Varanasi | Intérêt pour la culture et la spiritualité |
| 8 à 10 jours | Rajasthan : Jaipur, Pushkar, Jodhpur, Udaipur | Palais et forteresses |
| 12 à 15 jours | Triangle d’or, Rajasthan et désert, ou Rajasthan et Varanasi | Un premier grand voyage sans courir |

Vous hésitez ? Dites-nous combien de jours vous avez et ce qui vous attire le plus. Nous vous proposerons un itinéraire qui ne vous laisse pas toute la journée dans la voiture.

## Quand partir en Inde du Nord ?
- **D’octobre à mars**, c’est la haute saison : journées sèches et ensoleillées, soirées fraîches à Delhi, Agra et au Rajasthan.
- **En décembre et janvier**, les nuits sont froides et le brouillard du matin peut retarder vols et trains dans la plaine. Prévoyez une petite laine, surtout dans le désert.
- **D’avril à juin**, il fait très chaud, souvent plus de 40 °C. On visite tôt le matin et en fin de journée.
- **De juillet à septembre**, c’est la mousson : Udaipur est verdoyante et calme, mais les zones principales de Ranthambore sont fermées.

Bon à savoir : le Taj Mahal est fermé tous les vendredis. Nous organisons toujours l’ordre des étapes pour que votre journée à Agra ne tombe pas un vendredi. Côté fêtes, Holi a lieu le 22 mars 2027 et Diwali le 29 octobre 2027 : ces périodes se réservent tôt.

## Pourquoi un circuit avec voiture et chauffeur ?
- **Votre propre rythme.** Départ à l’aube pour le Taj Mahal, pause thé au bord de la route, ou après-midi de repos : c’est vous qui décidez.
- **Un seul chauffeur pour tout le voyage.** Il vous accueille le premier jour et vous dépose le dernier ; vos bagages restent dans la voiture entre deux hôtels.
- **Du porte-à-porte.** Pas de taxi à chercher devant les gares, pas de négociation.
- **Un véhicule adapté à votre groupe.** Berline pour 2 à 3 personnes, Toyota Innova Crysta pour 4 à 6, minibus Tempo Traveller au-delà.

Nos chauffeurs sont des chauffeurs professionnels, pas des guides : ils connaissent les routes, les haltes et les temps de trajet réels. Aux monuments, ce sont des guides agréés qui vous accompagnent. Plus de détails sur notre page [voyage en Inde avec chauffeur](/fr/voyage-inde-avec-chauffeur).

## Ce qui est inclus dans nos circuits en Inde
- Accueil à l’aéroport ou à la gare à l’arrivée et au départ
- Un coordinateur de voyage qui gère pour vous les arrivées à l’hôtel, les guides et les horaires
- Des hôtels du niveau que vous choisissez, du 3 étoiles confortable aux havelis et palais-hôtels, nommés par écrit sur votre devis
- Les petits-déjeuners, et les dîners lorsque votre devis le précise
- Une voiture privée climatisée avec chauffeur pendant tout le circuit, carburant, péages, parkings, taxes entre États et frais du chauffeur compris
- Des guides locaux agréés aux principaux monuments

En général non compris : vols internationaux et intérieurs, billets d’entrée des monuments, déjeuners et pourboires. Votre devis indique précisément ce qui est inclus et ce qui ne l’est pas.

## Comment réserver votre circuit en Inde
1. **Envoyez-nous vos dates**, le nombre de voyageurs, les lieux qui vous intéressent et le niveau d’hôtel souhaité, par WhatsApp, téléphone ou formulaire.
2. **Nous vous envoyons un itinéraire jour par jour**, avec les hôtels proposés, le type de véhicule et un devis clair.
3. **Ajustez-le** jusqu’à ce que le parcours et le rythme vous conviennent.
4. **Confirmez par écrit.** Les conditions de paiement figurent sur votre devis.
5. **Avant le départ**, vous recevez le nom et le numéro de votre chauffeur, et nous restons joignables sur WhatsApp pendant tout le voyage.

Vous lisez l’anglais ? Consultez aussi l’ensemble de nos [circuits en Inde](/tour-packages) (page en anglais).
`,
    faqs: [
      {
        question: 'Combien de jours faut-il pour un circuit en Inde du Nord ?',
        answer: `Cinq jours suffisent pour le Triangle d’or (Delhi, Agra, Jaipur). Sept à huit jours permettent d’ajouter Ranthambore, Udaipur ou Varanasi, et douze à quinze jours couvrent le Triangle d’or, une bonne partie du Rajasthan ou Varanasi sans précipitation.`
      },
      {
        question: 'Quel circuit choisir pour un premier voyage en Inde ?',
        answer: `Pour la plupart des voyageurs, le Triangle d’or est le meilleur point de départ : le Taj Mahal, le Delhi moghol et Jaipur en cinq jours. Avec une semaine, ajoutez deux nuits à Udaipur pour les lacs ou deux nuits à Ranthambore pour les safaris.`
      },
      {
        question: 'Combien coûte un circuit en Inde ?',
        answer: `Le prix dépend du nombre de jours, du niveau des hôtels, de la taille du véhicule, de la saison et du nombre de voyageurs. Nous ne publions pas de tarifs fixes : envoyez-nous vos dates et la composition du groupe, nous vous répondons avec un devis écrit et détaillé.`
      },
      {
        question: 'Le Taj Mahal est-il ouvert tous les jours ?',
        answer: `Non, le Taj Mahal est fermé tous les vendredis. Nous planifions votre circuit pour que votre visite à Agra ait lieu un autre jour, idéalement au lever du soleil.`
      },
      {
        question: 'Le circuit doit-il commencer à Delhi ?',
        answer: `Non. Le circuit peut commencer et se terminer à Delhi, Jaipur, Udaipur, Agra ou Varanasi, selon vos vols. Votre chauffeur vous attend à l’aéroport ou à la gare d’arrivée.`
      },
      {
        question: 'Quelle est la meilleure période pour un voyage en Inde du Nord ?',
        answer: `D’octobre à mars, avec des journées sèches et ensoleillées. Les matinées de décembre et janvier peuvent être froides et brumeuses, avril à juin est très chaud, et la mousson arrive de juillet à septembre.`
      },
      {
        question: 'Les vols sont-ils compris ?',
        answer: `Non, vous réservez vos vols internationaux. Pour les longues étapes, comme Delhi–Varanasi, nous prévoyons un vol intérieur ou un train dans l’itinéraire ; ces billets sont facturés en plus.`
      }
    ],
    related: [
      { label: 'Circuit Rajasthan', path: '/fr/circuit-rajasthan' },
      { label: 'Circuit Inde du Nord', path: '/fr/circuit-inde-du-nord' },
      { label: 'Triangle d’or en Inde', path: '/fr/triangle-d-or-inde' },
      { label: 'Voyage en Inde avec chauffeur', path: '/fr/voyage-inde-avec-chauffeur' },
      { label: 'Triangle d’or et Ranthambore (en anglais)', path: '/tour-packages/golden-triangle-tour-with-ranthambore' }
    ],
    whatsappText: `Bonjour Nivasa India Journey, je souhaite un devis pour un circuit en Inde de [X] jours en [mois] pour [X] personnes.`,
    enquiryContext: 'FR: Circuit Inde',
    areaServed: ['Delhi', 'Agra', 'Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer', 'Pushkar', 'Ranthambore', 'Varanasi', 'Mathura', 'Vrindavan']
  },

  /* ------------------------------------------------------------------ */
  /* 2. Circuit Rajasthan                                                */
  /* ------------------------------------------------------------------ */
  {
    slug: 'fr/circuit-rajasthan',
    lang: 'fr',
    kind: 'tour',
    h1: 'Circuit Rajasthan privé avec chauffeur : palais, forts et désert',
    seoTitle: 'Circuit Rajasthan avec chauffeur : 8 à 15 jours',
    metaDescription:
      'Circuit Rajasthan privé avec chauffeur : Jaipur, Jodhpur, Jaisalmer, Udaipur. Exemple de voyage de 15 jours. Envoyez vos dates sur WhatsApp pour un devis.',
    primaryKeyword: 'circuit rajasthan',
    kicker: 'Jaipur · Jodhpur · Jaisalmer · Udaipur · Circuit privé',
    intro: `Un circuit Rajasthan avec Nivasa India Journey se fait en voiture privée climatisée, avec le même chauffeur de la première à la dernière étape. Jaipur, Pushkar, Jodhpur, Jaisalmer et Udaipur se découvrent idéalement en 8 à 15 jours, souvent précédés du Taj Mahal à Agra. Envoyez-nous vos dates pour recevoir un itinéraire et un devis.`,
    image: '/images/jodhpur_blue_city.jpg',
    imageAlt: 'Les maisons peintes en bleu de Jodhpur, vues depuis les hauteurs du fort de Mehrangarh',
    quickFacts: [
      { label: 'Durée conseillée', value: '8 à 15 jours' },
      { label: 'Meilleure saison', value: 'Octobre à mars' },
      { label: 'Villes clés', value: 'Jaipur, Jodhpur, Jaisalmer, Udaipur' },
      { label: 'Formule', value: 'Voiture privée et chauffeur' },
      { label: 'Hébergement', value: 'Hôtels et havelis selon votre budget' },
      { label: 'Tarif', value: 'Sur devis' }
    ],
    content: `
## Voyage au Rajasthan : ce que vous allez découvrir
Le Rajasthan est la région des maharajas : des forteresses perchées, des palais au bord des lacs, des marchés colorés et le désert du Thar. Chaque ville a sa couleur et son caractère, et les distances se parcourent bien par la route, à condition de ne pas vouloir tout voir en une semaine.
- **Jaipur, la ville rose** : le fort d’Amber et sa salle des miroirs (Sheesh Mahal), le City Palace, l’observatoire Jantar Mantar et la façade du Hawa Mahal. Voir notre [guide de Jaipur](/destinations/jaipur) (page en anglais).
- **Pushkar** : petite ville sainte autour d’un lac, avec ses ghats et l’un des rares temples dédiés à Brahma.
- **Jodhpur, la ville bleue** : le fort de Mehrangarh domine la vieille ville ; à voir aussi, le cénotaphe de marbre de Jaswant Thada et le marché de la tour de l’Horloge.
- **Jaisalmer, la ville dorée** : un fort habité en grès jaune, des havelis de marchands finement sculptées, le village abandonné de Kuldhara et une nuit sous tente dans les dunes de Sam. Voir notre [circuit Jaisalmer](/tour-packages/jaisalmer-tour-packages) (page en anglais).
- **Ranakpur** : un temple jaïn en marbre célèbre pour ses centaines de piliers sculptés, sur la route entre Jodhpur et Udaipur.
- **Udaipur, la ville des lacs** : le City Palace, le temple de Jagdish et une promenade en bateau sur le lac Pichola au coucher du soleil.
- **Ranthambore** : un parc national où l’on part en safari à la recherche du tigre, à environ 3 h 30 à 4 h de route de Jaipur.

## Circuit Rajasthan 15 jours : exemple d’itinéraire
Ce circuit de 15 jours et 14 nuits commence par le Taj Mahal, puis traverse le Rajasthan d’est en ouest avant de finir à Udaipur, d’où vous reprenez un vol. Les temps de route sont approximatifs et dépendent de la circulation.

| Jour | Étape | Au programme |
|---|---|---|
| 1 | Delhi | Accueil à l’aéroport, installation à l’hôtel |
| 2 | Delhi | Vieux Delhi en cyclo-pousse, Jama Masjid, tombeau d’Humayun, Qutub Minar |
| 3 | Delhi → Agra | Autoroute de la Yamuna (environ 3 h 30 à 4 h), fort d’Agra, coucher de soleil à Mehtab Bagh |
| 4 | Agra → Jaipur | Taj Mahal au lever du soleil, Fatehpur Sikri en route, arrivée à Jaipur le soir |
| 5 | Jaipur | Fort d’Amber, Jal Mahal, City Palace, Jantar Mantar, Hawa Mahal |
| 6 | Jaipur → Pushkar | Route d’environ 3 h, temple de Brahma et ghats du lac au coucher du soleil |
| 7 | Pushkar → Jodhpur | Route d’environ 4 à 5 h, soirée libre face au fort |
| 8 | Jodhpur | Fort de Mehrangarh, Jaswant Thada, ruelles bleues et marché de la tour de l’Horloge |
| 9 | Jodhpur → Jaisalmer | Route d’environ 5 h, coucher de soleil sur le lac Gadisar |
| 10 | Jaisalmer | Fort de Jaisalmer, temples jaïns, Patwon Ki Haveli |
| 11 | Jaisalmer → dunes de Sam | Village abandonné de Kuldhara, balade à dos de chameau au coucher du soleil, nuit en camp de tentes |
| 12 | Sam → Jodhpur | Lever de soleil sur les dunes, retour vers Jodhpur (environ 5 à 6 h), étape d’une nuit |
| 13 | Jodhpur → Udaipur | Temple jaïn de Ranakpur en route (environ 6 h de route au total) |
| 14 | Udaipur | City Palace, temple de Jagdish, bateau sur le lac Pichola au coucher du soleil |
| 15 | Udaipur | Matinée libre, transfert à l’aéroport d’Udaipur pour votre vol |

Ce circuit se modifie facilement. Vous préférez les animaux au désert ? Remplacez Jaisalmer par deux nuits à [Ranthambore](/destinations/ranthambore) (page en anglais) entre Agra et Jaipur. Vous voulez plus de calme ? Ajoutez une troisième nuit à Udaipur. Entre Jaipur et Udaipur, on peut aussi prendre un vol court d’environ 50 minutes au lieu de 6 à 7 heures de route.

## Circuits Rajasthan plus courts
- **8 jours** : Jaipur, Pushkar, Jodhpur et Udaipur, sans le désert. C’est notre [circuit Royal Rajasthan](/tour-packages/royal-rajasthan-heritage-tour) (page en anglais).
- **10 à 12 jours** : le même parcours avec deux ou trois nuits à Jaisalmer, ou avec le Taj Mahal au début.
- **7 jours** : le [Triangle d’or](/fr/triangle-d-or-inde) prolongé par Udaipur ou Ranthambore, si c’est votre premier voyage en Inde.

## Quand partir au Rajasthan ?
- **D’octobre à mars** : la meilleure période, avec des journées ensoleillées et des soirées fraîches, en général entre 12 et 28 °C.
- **Décembre et janvier** : les nuits dans le désert sont froides, prévoyez une veste chaude pour le camp.
- **D’avril à juin** : très chaud, surtout à Jodhpur et Jaisalmer.
- **De juillet à septembre** : la mousson. Udaipur est verte et paisible, mais les zones principales de Ranthambore sont fermées.

## Ce qui est inclus dans votre circuit Rajasthan
- Accueil à l’aéroport ou à la gare à l’arrivée et au départ
- Un coordinateur de voyage qui gère pour vous les arrivées à l’hôtel, les guides et les horaires
- Des hôtels du niveau que vous choisissez, des hôtels confortables aux havelis et hôtels de charme, nommés sur votre devis
- Les petits-déjeuners, et les dîners lorsque votre devis le précise
- Une voiture privée climatisée (berline ou Toyota Innova Crysta selon le groupe) avec chauffeur, carburant, péages, parkings, taxes et frais du chauffeur compris
- Des guides locaux agréés aux principaux monuments de Jaipur, Jodhpur et Udaipur

En général non compris : vols, billets d’entrée des monuments, déjeuners, pourboires et activités optionnelles. Votre devis le précise.

## Comment réserver votre voyage au Rajasthan
1. **Envoyez vos dates**, le nombre de voyageurs et le niveau d’hôtel souhaité par WhatsApp ou via le formulaire.
2. **Recevez un itinéraire jour par jour** avec les hôtels proposés et un devis clair.
3. **Ajustez** les étapes et le rythme, puis confirmez par écrit.
4. **Avant le départ**, vous recevez les coordonnées de votre chauffeur.

Pour d’autres idées d’itinéraires, voir aussi notre page [circuit en Inde](/fr/circuit-inde).
`,
    faqs: [
      {
        question: 'Combien de jours faut-il pour visiter le Rajasthan ?',
        answer: `Comptez 8 jours pour Jaipur, Pushkar, Jodhpur et Udaipur, et 12 à 15 jours pour ajouter Jaisalmer et le désert, ou le Taj Mahal au début du voyage.`
      },
      {
        question: 'Peut-on faire un circuit Rajasthan de 15 jours sans trop de route ?',
        answer: `Oui. Avec 15 jours, nous prévoyons deux nuits dans la plupart des villes et nous coupons les longues étapes. Certaines journées comptent tout de même 5 à 6 heures de route, notamment vers et depuis Jaisalmer.`
      },
      {
        question: 'Le désert de Jaisalmer vaut-il le détour ?',
        answer: `Pour beaucoup de voyageurs, oui : le fort habité, les havelis sculptées et une nuit en camp dans les dunes de Sam changent des grandes villes. Prévoyez au moins deux nuits, car Jaisalmer est à environ 5 heures de route de Jodhpur.`
      },
      {
        question: 'Peut-on dormir dans des palais ou des havelis ?',
        answer: `Oui. Le Rajasthan compte de nombreux palais et havelis transformés en hôtels, à Udaipur, Jaipur ou Jodhpur. Les disponibilités varient selon la saison, c’est pourquoi nous nommons les hôtels sur votre devis avant toute réservation.`
      },
      {
        question: 'Le circuit peut-il commencer à Jaipur ou à Udaipur ?',
        answer: `Oui. Votre chauffeur vous attend à l’aéroport ou à la gare de la ville d’arrivée, et le circuit peut se terminer dans une autre ville pour éviter un long trajet retour.`
      },
      {
        question: 'Les safaris de Ranthambore sont-ils possibles toute l’année ?',
        answer: `Non. Les zones principales du parc ferment pendant la mousson, environ de juillet à septembre. Les permis de safari sont limités : envoyez vos dates tôt pour que nous puissions les réserver.`
      }
    ],
    related: [
      { label: 'Circuit Inde du Nord', path: '/fr/circuit-inde-du-nord' },
      { label: 'Triangle d’or en Inde', path: '/fr/triangle-d-or-inde' },
      { label: 'Voyage en Inde avec chauffeur', path: '/fr/voyage-inde-avec-chauffeur' },
      { label: 'Royal Rajasthan, 8 jours (en anglais)', path: '/tour-packages/royal-rajasthan-heritage-tour' },
      { label: 'Circuits Rajasthan (en anglais)', path: '/rajasthan-tours' }
    ],
    parent: FR_PARENT,
    whatsappText: `Bonjour Nivasa India Journey, je souhaite un devis pour un circuit au Rajasthan de [X] jours en [mois] pour [X] personnes.`,
    enquiryContext: 'FR: Circuit Rajasthan',
    areaServed: ['Rajasthan', 'Jaipur', 'Pushkar', 'Jodhpur', 'Jaisalmer', 'Ranakpur', 'Udaipur', 'Ranthambore', 'Agra', 'Delhi']
  },

  /* ------------------------------------------------------------------ */
  /* 3. Circuit Inde du Nord                                             */
  /* ------------------------------------------------------------------ */
  {
    slug: 'fr/circuit-inde-du-nord',
    lang: 'fr',
    kind: 'tour',
    h1: 'Circuit Inde du Nord : du Taj Mahal au Gange, en voiture privée',
    seoTitle: 'Circuit Inde du Nord privé avec chauffeur',
    metaDescription:
      'Circuit Inde du Nord en voiture privée avec chauffeur : Delhi, Agra, Rajasthan et Varanasi en 12 à 14 jours. Envoyez vos dates sur WhatsApp pour un devis.',
    primaryKeyword: 'circuit inde du nord',
    kicker: 'Delhi · Agra · Rajasthan · Varanasi · Voyage privé',
    intro: `Un circuit Inde du Nord avec Nivasa India Journey relie Delhi, le Taj Mahal, les villes du Rajasthan et Varanasi au bord du Gange, en voiture privée avec chauffeur et quelques vols intérieurs pour les longues distances. Comptez 12 à 14 jours pour un premier grand voyage. Envoyez-nous vos dates et nous vous proposons un itinéraire sur mesure.`,
    image: '/images/varanasi_ganga_aarti.jpg',
    imageAlt: 'Un prêtre lève une lampe en laiton enflammée pendant la Ganga aarti du soir sur les ghats de Varanasi',
    quickFacts: [
      { label: 'Durée conseillée', value: '12 à 14 jours' },
      { label: 'Meilleure saison', value: 'Octobre à mars' },
      { label: 'Étapes', value: 'Delhi, Agra, Rajasthan, Varanasi' },
      { label: 'Transport', value: 'Voiture privée et vols intérieurs' },
      { label: 'Idéal pour', value: 'Un premier grand voyage en Inde' },
      { label: 'Tarif', value: 'Sur devis' }
    ],
    content: `
## Voyage en Inde du Nord : un itinéraire, plusieurs mondes
L’Inde du Nord, c’est d’abord le Delhi des empereurs moghols et le Taj Mahal à Agra. C’est aussi le Rajasthan des maharajas, avec ses forts et ses palais, et Varanasi, la ville sainte où la vie se déroule sur les marches qui descendent vers le Gange. Un circuit Inde du Nord bien construit enchaîne ces étapes sans vous faire passer vos journées sur la route : la voiture privée pour Delhi, Agra et le Rajasthan, un vol intérieur pour rejoindre Varanasi.

## Circuit Inde du Nord en 14 jours : exemple jour par jour
- **Jour 1 – Delhi.** Accueil à l’aéroport par votre chauffeur, installation à l’hôtel.
- **Jour 2 – Delhi.** Le Vieux Delhi en cyclo-pousse dans Chandni Chowk, la Jama Masjid, puis le tombeau d’Humayun et le Qutub Minar.
- **Jour 3 – Delhi → Agra.** Autoroute de la Yamuna (environ 3 h 30 à 4 h). Visite guidée du fort d’Agra et coucher de soleil à Mehtab Bagh, face au Taj Mahal.
- **Jour 4 – Agra → Jaipur.** Le Taj Mahal au lever du soleil avec votre guide, puis Fatehpur Sikri, l’ancienne capitale d’Akbar, sur la route de Jaipur.
- **Jour 5 – Jaipur.** Le fort d’Amber, le Jal Mahal, le City Palace, l’observatoire Jantar Mantar et le Hawa Mahal.
- **Jour 6 – Jaipur → Jodhpur.** Environ 5 à 6 heures de route, avec un arrêt possible à Pushkar.
- **Jour 7 – Jodhpur.** Le fort de Mehrangarh, Jaswant Thada et les ruelles bleues de la vieille ville.
- **Jour 8 – Jodhpur → Udaipur.** Le temple jaïn de Ranakpur en chemin (environ 6 heures de route au total).
- **Jour 9 – Udaipur.** Le City Palace, le temple de Jagdish et une promenade en bateau sur le lac Pichola.
- **Jour 10 – Udaipur → Varanasi.** Vol vers Varanasi, en général avec une correspondance à Delhi. Accueil à l’arrivée.
- **Jour 11 – Varanasi.** Promenade dans la vieille ville avec votre guide et cérémonie de la Ganga aarti le soir à Dashashwamedh Ghat.
- **Jour 12 – Varanasi.** Barque au lever du soleil le long des ghats, puis Sarnath, où le Bouddha a prononcé son premier sermon.
- **Jour 13 – Varanasi → Delhi.** Vol d’environ 1 h 30, dernière soirée à Delhi.
- **Jour 14 – Départ.** Transfert à l’aéroport de Delhi.

Moins de temps ? Le [Triangle d’or avec Varanasi](/tour-packages/golden-triangle-tour-with-varanasi) (page en anglais) tient en 8 jours. Envie de nature ? Remplacez Jodhpur par deux nuits à Ranthambore pour les safaris. Plus de temps ? Ajoutez Jaisalmer et le désert : voir notre [circuit Rajasthan](/fr/circuit-rajasthan).

## Les étapes d’un voyage en Inde du Nord
| Étape | À ne pas manquer | Nuits conseillées |
|---|---|---|
| Delhi | Vieux Delhi, tombeau d’Humayun, Qutub Minar | 1 à 2 |
| Agra | Taj Mahal au lever du soleil, fort d’Agra, Mehtab Bagh | 1 |
| Ranthambore | Safaris dans le parc national | 2 (en option) |
| Jaipur | Fort d’Amber, City Palace, Hawa Mahal | 2 |
| Jodhpur | Fort de Mehrangarh, ville bleue | 1 à 2 |
| Udaipur | City Palace, lac Pichola | 2 à 3 |
| Varanasi | Ganga aarti, barque à l’aube, Sarnath | 2 à 3 |

Autres idées en Inde du Nord : Mathura et Vrindavan, liées à Krishna, à environ trois heures de Delhi ; ou Haridwar et Rishikesh, au pied de l’Himalaya, à environ 5 à 6 heures de route de Delhi.

## Quand partir en Inde du Nord ?
- **D’octobre à mars** : la saison la plus agréable, sèche et ensoleillée.
- **Décembre et janvier** : matinées froides et souvent brumeuses dans la plaine, notamment à Agra et Varanasi. Le brouillard peut retarder vols et trains.
- **D’avril à juin** : forte chaleur, souvent au-delà de 40 °C.
- **De juillet à septembre** : mousson. À Varanasi, quand le fleuve est haut, les promenades en barque peuvent être suspendues.

Le Taj Mahal est fermé le vendredi : nous plaçons votre journée à Agra un autre jour.

## Ce qui est inclus dans votre circuit
- Accueil à l’aéroport ou à la gare à chaque arrivée et au départ
- Un coordinateur de voyage qui gère hôtels, guides et horaires
- Des hôtels du niveau que vous choisissez, nommés sur votre devis, avec petits-déjeuners
- Une voiture privée climatisée avec chauffeur pour toutes les étapes par la route, carburant, péages, parkings, taxes et frais du chauffeur compris, et une voiture locale à Varanasi
- Des guides locaux agréés aux principaux monuments
- La promenade en barque au lever du soleil à Varanasi

En général non compris : vols internationaux et intérieurs, billets d’entrée des monuments, déjeuners et pourboires. Nous pouvons réserver les vols intérieurs pour vous ; ils sont alors indiqués à part sur le devis.

## Comment réserver
1. Envoyez vos dates, le nombre de voyageurs et vos envies par WhatsApp ou via le formulaire.
2. Recevez un itinéraire jour par jour et un devis clair.
3. Ajustez le parcours, puis confirmez par écrit.
4. Avant le départ, vous recevez les coordonnées de votre chauffeur et de vos guides.

Voir aussi notre page [circuit en Inde](/fr/circuit-inde) et nos conseils pour un [voyage en Inde avec chauffeur](/fr/voyage-inde-avec-chauffeur).
`,
    faqs: [
      {
        question: 'Combien de jours pour un circuit en Inde du Nord ?',
        answer: `Douze à quatorze jours permettent de voir Delhi, Agra, trois villes du Rajasthan et Varanasi à un rythme raisonnable. Avec huit jours, on se limite au Triangle d’or et à une extension.`
      },
      {
        question: 'Comment rejoint-on Varanasi depuis Delhi ou le Rajasthan ?',
        answer: `Le plus simple est l’avion : environ 1 h 30 de vol depuis Delhi. Le train prend huit heures ou plus, et la route plus de dix heures, ce que nous déconseillons sans étape.`
      },
      {
        question: 'Les vols intérieurs sont-ils inclus ?',
        answer: `Ils ne sont pas compris par défaut. Nous les intégrons à l’itinéraire et pouvons les réserver ; leur prix apparaît alors séparément sur votre devis.`
      },
      {
        question: 'Varanasi convient-elle à un premier voyage en Inde ?',
        answer: `Oui, avec un guide local. La ville est dense et intense ; le guide vous oriente dans les ruelles, explique les rites et vous indique où les photos sont mal venues, notamment près des ghats de crémation.`
      },
      {
        question: 'Peut-on ajouter un safari à Ranthambore ?',
        answer: `Oui, deux nuits entre Agra et Jaipur. Le parc ferme ses zones principales pendant la mousson, environ de juillet à septembre, et l’observation du tigre n’est jamais garantie.`
      },
      {
        question: 'Quelle est la meilleure saison pour voyager en Inde du Nord ?',
        answer: `D’octobre à mars. Décembre et janvier sont plus froids, avec du brouillard le matin ; avril à juin est très chaud.`
      }
    ],
    related: [
      { label: 'Circuit Rajasthan', path: '/fr/circuit-rajasthan' },
      { label: 'Triangle d’or en Inde', path: '/fr/triangle-d-or-inde' },
      { label: 'Voyage en Inde avec chauffeur', path: '/fr/voyage-inde-avec-chauffeur' },
      { label: 'Triangle d’or et Varanasi (en anglais)', path: '/tour-packages/golden-triangle-tour-with-varanasi' },
      { label: 'Circuits à Varanasi (en anglais)', path: '/varanasi-tour-packages' }
    ],
    parent: FR_PARENT,
    whatsappText: `Bonjour Nivasa India Journey, je souhaite un devis pour un circuit en Inde du Nord de [X] jours en [mois] pour [X] personnes.`,
    enquiryContext: 'FR: Circuit Inde du Nord',
    areaServed: ['Delhi', 'Agra', 'Jaipur', 'Jodhpur', 'Ranakpur', 'Udaipur', 'Ranthambore', 'Varanasi', 'Sarnath']
  },

  /* ------------------------------------------------------------------ */
  /* 4. Triangle d'or                                                    */
  /* ------------------------------------------------------------------ */
  {
    slug: 'fr/triangle-d-or-inde',
    lang: 'fr',
    kind: 'tour',
    h1: 'Triangle d’or en Inde : Delhi, Agra et Jaipur avec chauffeur',
    seoTitle: 'Triangle d’or Inde : Delhi, Agra, Jaipur privé',
    metaDescription:
      'Triangle d’or en Inde en voiture privée avec chauffeur : Delhi, Taj Mahal, Jaipur en 5 jours, extensions possibles. Écrivez-nous sur WhatsApp pour un devis.',
    primaryKeyword: 'triangle d’or inde',
    kicker: 'Delhi · Agra · Jaipur · 5 à 8 jours',
    intro: `Le Triangle d’or en Inde relie Delhi, Agra et le Taj Mahal, puis Jaipur, la ville rose : environ 750 km de route, idéalement en 5 jours avec votre voiture privée et votre chauffeur. Vous pouvez le prolonger par Ranthambore, Udaipur ou Varanasi. Envoyez-nous vos dates pour recevoir un itinéraire et un devis.`,
    image: '/images/taj_mahal_sunrise.jpg',
    imageAlt: 'Le Taj Mahal encadré par une arche de grès rouge sculptée, dans la lumière douce du matin',
    quickFacts: [
      { label: 'Durée', value: '5 jours / 4 nuits' },
      { label: 'Extensions', value: 'Ranthambore, Udaipur, Varanasi' },
      { label: 'Meilleure saison', value: 'Octobre à mars' },
      { label: 'À savoir', value: 'Taj Mahal fermé le vendredi' },
      { label: 'Formule', value: 'Voiture privée, chauffeur et guides' },
      { label: 'Tarif', value: 'Sur devis' }
    ],
    content: `
## Le Triangle d’or en Inde, en bref
Le Triangle d’or est l’itinéraire classique d’un premier voyage en Inde. Il relie trois villes : **Delhi**, la capitale, avec ses monuments moghols et ses quartiers anciens ; **Agra**, celle du Taj Mahal et du fort d’Agra ; et **Jaipur**, la capitale du Rajasthan, avec ses forts et ses palais. Les trois étapes sont reliées par de bonnes routes :
- Delhi → Agra : environ 230 km, 3 h 30 à 4 h par l’autoroute de la Yamuna
- Agra → Jaipur : environ 240 km, 4 h 30 à 5 h, avec un arrêt à Fatehpur Sikri
- Jaipur → Delhi : environ 280 km, 4 à 6 h selon la circulation

## Itinéraire du Triangle d’or en 5 jours
| Jour | Étape | Au programme |
|---|---|---|
| 1 | Delhi | Accueil à l’aéroport. Vieux Delhi : Jama Masjid, Chandni Chowk en cyclo-pousse. Nouveau Delhi : India Gate et tombeau d’Humayun |
| 2 | Delhi → Agra | Route par l’autoroute de la Yamuna. Fort d’Agra l’après-midi, coucher de soleil dans les jardins de Mehtab Bagh |
| 3 | Agra → Jaipur | Taj Mahal au lever du soleil avec un guide agréé, puis Fatehpur Sikri, l’ancienne capitale d’Akbar, sur la route de Jaipur |
| 4 | Jaipur | Fort d’Amber et Sheesh Mahal, arrêt photo au Jal Mahal, City Palace, Jantar Mantar, Hawa Mahal |
| 5 | Jaipur → Delhi | Retour à Delhi, dépôt à l’aéroport ou à votre hôtel |

C’est notre [circuit Triangle d’or de 5 jours](/tour-packages/golden-triangle-tour) (page en anglais). Le circuit peut aussi commencer à Jaipur ou à Agra selon vos vols. Si vous atterrissez tard, nous décalons les visites de Delhi au lendemain matin.

## Triangle d’or : les extensions possibles
### Triangle d’or et Ranthambore (7 jours)
Deux nuits entre Agra et Jaipur, près du parc national de Ranthambore, pour des safaris en véhicule ouvert (Gypsy ou Canter) avec un naturaliste du département des forêts. Tigres, léopards, ours lippus, cerfs, crocodiles et nombreux oiseaux : l’observation du tigre n’est jamais garantie, mais deux ou trois safaris augmentent vos chances. Les permis sont limités, et les zones principales du parc ferment pendant la mousson, environ de juillet à septembre. Voir le [Triangle d’or avec Ranthambore](/tour-packages/golden-triangle-tour-with-ranthambore) (page en anglais).

### Triangle d’or et Udaipur (7 jours)
Après Jaipur, cap au sud vers Udaipur, la ville des lacs : environ 6 à 7 heures de route (avec un arrêt possible à Pushkar ou Ajmer) ou un vol d’environ 50 minutes. Au programme : le City Palace, le temple de Jagdish, le jardin de Saheliyon ki Bari et le bateau sur le lac Pichola au coucher du soleil. Voir le [Triangle d’or avec Udaipur](/tour-packages/golden-triangle-tour-with-udaipur) (page en anglais).

### Triangle d’or et Varanasi (8 jours)
Après Jaipur, vol vers Varanasi pour trois nuits au bord du Gange : la Ganga aarti du soir, une barque au lever du soleil le long des ghats et une excursion à Sarnath. Voir le [Triangle d’or avec Varanasi](/tour-packages/golden-triangle-tour-with-varanasi) (page en anglais) et notre [circuit Inde du Nord](/fr/circuit-inde-du-nord).

Vous voulez aller plus loin dans le Rajasthan ? Voir notre [circuit Rajasthan](/fr/circuit-rajasthan).

## Pourquoi faire le Triangle d’or en voiture privée ?
Entre Delhi, Agra et Jaipur, les trains existent, mais la voiture privée change le voyage. Votre chauffeur vous attend à la sortie de l’hôtel à l’heure qui vous convient, y compris avant l’aube pour le Taj Mahal. Fatehpur Sikri, à mi-chemin entre Agra et Jaipur, se visite sans détour ni correspondance. Vos bagages restent dans le coffre d’une étape à l’autre, et vous pouvez vous arrêter pour une photo, un thé ou un marché quand vous le souhaitez. Pour une famille ou un petit groupe, c’est aussi la façon la plus simple de voyager ensemble.

## Quand faire le Triangle d’or ?
- **D’octobre à mars** : la meilleure période, avec des journées agréables. Novembre et février sont très demandés.
- **Décembre et janvier** : le brouillard du matin peut voiler le Taj Mahal et ralentir la route ; prévoyez des vêtements chauds.
- **D’avril à juin** : forte chaleur. Les visites se font tôt le matin et en fin de journée.
- **Juillet à septembre** : mousson, mais le circuit reste faisable ; c’est l’extension Ranthambore qui n’est plus possible.

**Le Taj Mahal est fermé tous les vendredis.** Les autres jours, il ouvre environ 30 minutes avant le lever du soleil. Nous organisons l’ordre des étapes pour que votre visite ne tombe pas un vendredi.

## Ce qui est inclus
- Accueil à l’aéroport ou à la gare à l’arrivée et au départ
- Un coordinateur de voyage qui gère pour vous les hôtels, les guides et les horaires
- 4 nuits dans des hôtels du niveau que vous choisissez, nommés sur votre devis
- Petits-déjeuners et dîners à l’hôtel
- Une voiture privée climatisée avec chauffeur de Delhi à Delhi (berline pour 2 à 3 personnes, Toyota Innova Crysta pour 4 à 6), carburant, péages de l’autoroute, parkings et taxes compris
- Des guides agréés à Delhi, Agra et Jaipur
- Le cyclo-pousse dans Chandni Chowk

Non compris : billets d’entrée des monuments, déjeuners, achats personnels et pourboires.

## Comment réserver votre Triangle d’or
1. Envoyez vos dates, le nombre de voyageurs et le niveau d’hôtel souhaité par WhatsApp ou via le formulaire.
2. Recevez un itinéraire jour par jour et un devis clair.
3. Ajoutez une extension si vous le souhaitez, puis confirmez par écrit.
4. Avant le départ, vous recevez les coordonnées de votre chauffeur.
`,
    faqs: [
      {
        question: 'Combien de jours pour le Triangle d’or en Inde ?',
        answer: `Cinq jours et quatre nuits suffisent pour Delhi, Agra et Jaipur. Comptez sept jours avec Ranthambore ou Udaipur, et huit jours avec Varanasi.`
      },
      {
        question: 'Le Taj Mahal est-il ouvert tous les jours ?',
        answer: `Non, il est fermé tous les vendredis. Les autres jours, il ouvre environ 30 minutes avant le lever du soleil et ferme environ 30 minutes avant le coucher du soleil.`
      },
      {
        question: 'Faut-il voir le Taj Mahal au lever du soleil ?',
        answer: `C’est ce que nous conseillons : la lumière est plus douce, il fait plus frais et il y a moins de monde. Nous prévoyons donc une nuit à Agra.`
      },
      {
        question: 'Le circuit peut-il commencer à Jaipur ou à Agra ?',
        answer: `Oui. Selon vos vols, le Triangle d’or peut commencer à Delhi, Agra ou Jaipur, et votre chauffeur vient vous chercher à l’aéroport, à la gare ou à votre hôtel.`
      },
      {
        question: 'Quelle extension choisir après le Triangle d’or ?',
        answer: `Ranthambore pour la faune et les safaris, Udaipur pour les lacs et un rythme plus calme, Varanasi pour le Gange et la vie spirituelle. Chacune ajoute deux à trois jours.`
      },
      {
        question: 'Combien coûte un Triangle d’or privé ?',
        answer: `Le prix dépend de la saison, du niveau des hôtels, du véhicule et du nombre de voyageurs. Envoyez-nous vos dates : nous vous répondons avec un devis écrit et détaillé.`
      }
    ],
    related: [
      { label: 'Circuit Rajasthan', path: '/fr/circuit-rajasthan' },
      { label: 'Circuit Inde du Nord', path: '/fr/circuit-inde-du-nord' },
      { label: 'Voyage en Inde avec chauffeur', path: '/fr/voyage-inde-avec-chauffeur' },
      { label: 'Triangle d’or, 5 jours (en anglais)', path: '/tour-packages/golden-triangle-tour' },
      { label: 'Triangle d’or et Ranthambore (en anglais)', path: '/tour-packages/golden-triangle-tour-with-ranthambore' },
      { label: 'Guide d’Agra (en anglais)', path: '/destinations/agra' }
    ],
    parent: FR_PARENT,
    whatsappText: `Bonjour Nivasa India Journey, je souhaite un devis pour un circuit Triangle d’or de [X] jours en [mois] pour [X] personnes.`,
    enquiryContext: 'FR: Triangle d’or',
    areaServed: ['Delhi', 'Agra', 'Fatehpur Sikri', 'Jaipur', 'Ranthambore', 'Udaipur', 'Varanasi']
  },

  /* ------------------------------------------------------------------ */
  /* 5. Voyage en Inde avec chauffeur / agence locale                    */
  /* ------------------------------------------------------------------ */
  {
    slug: 'fr/voyage-inde-avec-chauffeur',
    lang: 'fr',
    kind: 'tour',
    h1: 'Voyage sur mesure en Inde avec chauffeur privé',
    seoTitle: 'Voyage sur mesure en Inde avec chauffeur',
    metaDescription:
      'Voyage sur mesure en Inde avec voiture et chauffeur, organisé par une agence locale : Delhi, Agra, Rajasthan. Envoyez vos dates sur WhatsApp pour un devis.',
    primaryKeyword: 'voyage sur mesure inde avec chauffeur',
    kicker: 'Voiture privée · Chauffeur · Agence locale en Inde',
    intro: `Un voyage sur mesure en Inde avec chauffeur, c’est votre propre voiture climatisée et le même chauffeur pendant tout le séjour, sur un itinéraire construit autour de vos dates et de vos envies. Nivasa India Journey est une petite agence locale basée en Inde du Nord : vous réservez directement auprès de ceux qui organisent votre voyage sur place.`,
    image: '/images/amber_fort_jaipur.jpg',
    imageAlt: 'Les remparts ocre du fort d’Amber, près de Jaipur, dans la lumière dorée de fin de journée',
    quickFacts: [
      { label: 'Véhicules', value: 'Berline, Innova Crysta, minibus' },
      { label: 'Chauffeur', value: 'Le même pendant tout le voyage' },
      { label: 'Régions', value: 'Delhi, Agra, Rajasthan, Varanasi' },
      { label: 'Durée', value: 'De 1 jour à plusieurs semaines' },
      { label: 'Réservation', value: 'En direct, sans intermédiaire' },
      { label: 'Tarif', value: 'Sur devis' }
    ],
    content: `
## Voyager en Inde avec voiture et chauffeur : comment ça marche
En Inde, on ne loue pas de voiture pour conduire soi-même : on voyage avec un chauffeur. La circulation dense et les règles non écrites de la conduite locale en font de loin la solution la plus simple pour un voyageur étranger. Concrètement :
- **Votre chauffeur vous accueille** à l’aéroport ou à la gare, avec une pancarte à votre nom.
- **Il reste avec vous pendant tout le voyage**, de ville en ville et pour les visites. Vos bagages restent dans la voiture entre deux hôtels.
- **Vous décidez du rythme** : départ tôt pour le Taj Mahal, arrêt photo, pause thé au bord de la route ou après-midi libre.
- **Il vous dépose le dernier jour** à l’aéroport, à la gare ou à votre hôtel.

Nos chauffeurs sont des chauffeurs professionnels qui empruntent ces routes chaque semaine. Ce ne sont pas des guides : aux monuments, des guides locaux agréés prennent le relais pour les visites.

## Quel véhicule pour votre voyage en Inde ?
| Véhicule | Voyageurs | Pour qui |
|---|---|---|
| Berline climatisée (type Dzire ou Etios) | 2 à 3 | Couples, petits groupes avec peu de bagages |
| Toyota Innova Crysta | 4 à 6 | Familles, plus d’espace pour les longues étapes |
| Minibus Tempo Traveller | Au-delà de 6 | Grandes familles et groupes d’amis |

Le carburant, les péages, les parkings, les taxes entre États et les frais du chauffeur sont compris dans le devis. Vous n’avez rien à payer en route pour la voiture.

## Les itinéraires les plus demandés
- **Le Triangle d’or** (Delhi, Agra, Jaipur) en 5 jours : voir notre page [Triangle d’or en Inde](/fr/triangle-d-or-inde).
- **Le Rajasthan** en 8 à 15 jours, de Jaipur à Udaipur en passant par Jodhpur et Jaisalmer : voir notre [circuit Rajasthan](/fr/circuit-rajasthan).
- **L’Inde du Nord**, du Taj Mahal à Varanasi, en 12 à 14 jours : voir notre [circuit Inde du Nord](/fr/circuit-inde-du-nord).
- **Une journée à Agra** depuis Delhi, pour voir le Taj Mahal : voir notre [excursion à Agra depuis Delhi](/tour-packages/same-day-agra-tour-from-delhi) (page en anglais).
- **Le transport seul**, si vous avez déjà réservé vos hôtels : voir notre page [location de voiture avec chauffeur](/car-rental-with-driver) (page en anglais).

## Pourquoi réserver avec une agence locale en Inde ?
Beaucoup de voyageurs français préparent leur voyage en Inde avec une agence en France ; d’autres préfèrent réserver directement auprès d’une agence locale. Les deux approches ont leurs avantages, et il vaut mieux choisir en connaissance de cause.

**Ce que vous apporte une agence locale comme Nivasa India Journey :**
- **Un contact direct** avec les personnes qui organisent votre voyage sur place, qui réservent vos hôtels et choisissent votre chauffeur. Pas d’intermédiaire entre votre demande et le terrain.
- **Un itinéraire vraiment sur mesure.** Vous partez d’une page blanche : dates, rythme, niveau d’hôtel, étapes. Nous vous envoyons un programme jour par jour, que vous ajustez autant que nécessaire.
- **De la souplesse pendant le voyage.** Un changement de programme, une journée de repos, un retard de vol : vous nous écrivez sur WhatsApp et nous adaptons sur place.
- **Un devis lisible**, qui précise les hôtels proposés, le type de véhicule, ce qui est inclus et ce qui ne l’est pas.

**Ce qu’il faut savoir honnêtement :**
- Nous sommes une petite équipe basée en Inde. Nous organisons tout sur place, mais vous réservez vous-même vos vols internationaux.
- Une agence en France offre d’autres atouts, comme un interlocuteur dans votre langue et votre fuseau horaire, et le cadre juridique européen du voyage à forfait. À vous de voir ce qui compte le plus pour vous.
- Lisez attentivement les conditions de paiement et d’annulation indiquées sur votre devis avant de confirmer. Nos [questions fréquentes](/travel-faqs) (page en anglais) détaillent ces points.

## Meilleure saison pour un voyage en Inde du Nord
- **D’octobre à mars** : la meilleure période, sèche et ensoleillée.
- **Décembre et janvier** : brouillard possible le matin dans la plaine, qui peut allonger les temps de route.
- **D’avril à juin** : forte chaleur ; on roule et on visite tôt le matin.
- **De juillet à septembre** : mousson ; certaines routes sont plus lentes et le parc de Ranthambore est en grande partie fermé.

Rappel : le Taj Mahal est fermé le vendredi.

## Ce qui est inclus dans un voyage sur mesure
- Accueil à l’aéroport ou à la gare à l’arrivée et au départ
- Un coordinateur de voyage qui gère pour vous hôtels, guides et horaires
- Une voiture privée climatisée avec chauffeur pendant tout le séjour, frais de route compris
- Des hôtels du niveau que vous choisissez, nommés sur votre devis, avec petits-déjeuners
- Des guides locaux agréés aux principaux monuments

En général non compris : vols, billets d’entrée des monuments, déjeuners et pourboires.

## Comment réserver
1. **Envoyez vos dates**, le nombre de voyageurs, les lieux qui vous intéressent et le niveau d’hôtel souhaité, par WhatsApp ou via le formulaire.
2. **Recevez un itinéraire et un devis** détaillés.
3. **Ajustez**, puis confirmez par écrit.
4. **Avant le départ**, vous recevez le nom et le numéro de votre chauffeur.
`,
    faqs: [
      {
        question: 'Peut-on louer une voiture sans chauffeur en Inde ?',
        answer: `C’est possible mais rarement conseillé aux voyageurs étrangers : la conduite y est très différente de l’Europe. Pour les visiteurs, voyager avec un chauffeur est la norme.`
      },
      {
        question: 'Le chauffeur sert-il aussi de guide ?',
        answer: `Non. Votre chauffeur connaît les routes et les haltes, mais les visites des monuments se font avec des guides locaux agréés, prévus dans votre itinéraire.`
      },
      {
        question: 'Où dort le chauffeur pendant le circuit ?',
        answer: `Le chauffeur voyage avec vous de ville en ville. Ses frais de séjour et de repas sont couverts par l’indemnité chauffeur comprise dans le devis : vous n’avez rien à prévoir pour lui, en dehors d’un éventuel pourboire.`
      },
      {
        question: 'Pourquoi réserver auprès d’une agence locale en Inde ?',
        answer: `Pour être en contact direct avec ceux qui organisent votre voyage sur place, obtenir un itinéraire entièrement sur mesure et pouvoir l’adapter pendant le séjour. Une agence en France apporte d’autres garanties ; c’est à vous de choisir.`
      },
      {
        question: 'Combien coûte un voyage en Inde avec chauffeur ?',
        answer: `Le prix dépend de la durée, du véhicule, du niveau des hôtels et de la saison. Nous ne publions pas de tarifs fixes : envoyez vos dates et nous vous adressons un devis écrit.`
      },
      {
        question: 'Peut-on réserver seulement la voiture et le chauffeur ?',
        answer: `Oui. Si vous avez déjà vos hôtels, nous pouvons ne fournir que la voiture et le chauffeur, pour une journée ou pour tout le voyage.`
      }
    ],
    related: [
      { label: 'Circuit en Inde', path: '/fr/circuit-inde' },
      { label: 'Circuit Rajasthan', path: '/fr/circuit-rajasthan' },
      { label: 'Circuit Inde du Nord', path: '/fr/circuit-inde-du-nord' },
      { label: 'Triangle d’or en Inde', path: '/fr/triangle-d-or-inde' },
      { label: 'Location de voiture avec chauffeur (en anglais)', path: '/car-rental-with-driver' }
    ],
    parent: FR_PARENT,
    whatsappText: `Bonjour Nivasa India Journey, je souhaite un devis pour un voyage en Inde avec voiture et chauffeur de [X] jours en [mois] pour [X] personnes.`,
    enquiryContext: 'FR: Voyage avec chauffeur',
    areaServed: ['Delhi', 'Agra', 'Jaipur', 'Rajasthan', 'Udaipur', 'Jodhpur', 'Jaisalmer', 'Varanasi']
  }
];
