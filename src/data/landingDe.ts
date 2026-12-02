import type { LandingPage } from './types';

/**
 * German landing pages (/de/...).
 *
 * Keyword map (Semrush DE, 1 December 2026, see reports/Tour lead keywords for 2027.md):
 *  - de/indien-rundreise               -> "indien rundreise" 1,300 (KD 20), "rundreise indien" 880. Hub.
 *  - de/rajasthan-rundreise            -> "rajasthan rundreise" 320 (KD 15), "rajasthan reise" 70.
 *  - de/nordindien-rundreise           -> "nordindien rundreise" 260 (KD 16), "indien rundreise 14 tage" 110 (KD 8),
 *                                         "indien rundreise 2 wochen" 170.
 *  - de/goldenes-dreieck-indien        -> "goldenes dreieck indien" 260 (KD 11), "goldenes dreieck indien rundreise" 40.
 *  - de/indien-privatreise-mit-fahrer  -> "indien rundreise individuell" 40 ($4.23), "indien privatreise" 30 ($3.70),
 *                                         "indien mit privatem fahrer" (no volume data).
 *
 * Facts follow src/data/packages.ts and src/data/landingTours.ts. Prices are "auf Anfrage";
 * drive times are hedged; no entrance fees, visa rules or service-language claims.
 */

const HUB_PARENT = { name: 'Indien Rundreise', path: '/de/indien-rundreise' };

export const DE_LANDING_PAGES: LandingPage[] = [
  /* ------------------------------------------------------------------ */
  /* 1. Hub: Indien Rundreise                                            */
  /* ------------------------------------------------------------------ */
  {
    slug: 'de/indien-rundreise',
    lang: 'de',
    kind: 'tour',
    h1: 'Indien Rundreise mit privatem Auto und Fahrer',
    seoTitle: 'Indien Rundreise: privat mit Auto und Fahrer',
    metaDescription:
      'Indien Rundreise privat mit eigenem Auto und Fahrer: Goldenes Dreieck, Rajasthan, Varanasi. Reisedaten per WhatsApp senden und Angebot erhalten.',
    primaryKeyword: 'indien rundreise',
    kicker: 'Delhi · Agra · Rajasthan · Varanasi · Privatreise',
    intro: `Eine Indien Rundreise mit Nivasa India Journey ist eine private Reise mit eigenem klimatisiertem Auto und Fahrer durch Nordindien: Delhi, der Taj Mahal in Agra, Jaipur, Rajasthan und Varanasi am Ganges. Die meisten Reisenden planen 5 bis 14 Tage. Senden Sie uns Ihre Reisedaten, und Sie erhalten einen Reiseverlauf Tag für Tag mit einem klaren Angebot.`,
    image: '/images/taj_mahal_hero.jpg',
    imageAlt: 'Der Taj Mahal in Agra mit dem langen Wasserbecken und den von Zypressen gesäumten Gärten',
    quickFacts: [
      { label: 'Reisedauer', value: '5 bis 14 Tage' },
      { label: 'Beste Reisezeit', value: 'Oktober bis März' },
      { label: 'Start', value: 'Delhi oder jeder Flughafen' },
      { label: 'Reiseart', value: 'Privat mit Auto und Fahrer' },
      { label: 'Geeignet für', value: 'Erstbesucher, Paare, Familien' },
      { label: 'Preis', value: 'Auf Anfrage' }
    ],
    content: `
## Indien Rundreise: die wichtigsten Routen im Norden
Nordindien vereint auf vergleichsweise kurzen Strecken vieles, was man mit Indien verbindet: die Mogulbauten in Delhi und Agra, die Festungen und Paläste Rajasthans, den Nationalpark Ranthambore und die Ghats von Varanasi. Alle Routen lassen sich mit dem Auto fahren, für weite Etappen wie nach Varanasi planen wir einen Inlandsflug oder Zug ein.

Wir sind ein kleiner Reiseveranstalter in Nordindien und organisieren ausschließlich Privatreisen. Das heißt: kein Bus, keine fremde Gruppe, keine festen Abfahrtstermine. Sie reisen mit einem eigenen Auto und demselben Fahrer vom ersten bis zum letzten Tag. Die folgenden Routen sind Vorschläge, die wir für Sie kürzen, verlängern oder kombinieren.

### Goldenes Dreieck: Delhi, Agra und Jaipur
Der Klassiker für die erste Indienreise. In fünf Tagen sehen Sie Alt- und Neu-Delhi, den Taj Mahal bei Sonnenaufgang, das Rote Fort von Agra, Fatehpur Sikri und in Jaipur das Amber Fort und den Stadtpalast. Alles zu Route und Verlängerungen finden Sie auf unserer Seite [Goldenes Dreieck Indien](/de/goldenes-dreieck-indien).

### Rajasthan Rundreise
Jaipur, Pushkar, Jodhpur mit der Festung Mehrangarh und Udaipur am Pichola-See, auf Wunsch mit der Wüstenstadt Jaisalmer oder Tigersafaris in Ranthambore. Üblich sind 8 bis 12 Tage. Mehr dazu auf der Seite [Rajasthan Rundreise](/de/rajasthan-rundreise).

### Nordindien Rundreise und Indien Rundreise 14 Tage
Wer zwei Wochen Zeit hat, kann das Goldene Dreieck, die Höhepunkte Rajasthans und Varanasi verbinden, ohne jeden Tag lange im Auto zu sitzen. Einen Reiseverlauf für 14 Tage finden Sie auf der Seite [Nordindien Rundreise](/de/nordindien-rundreise).

### Individuelle Privatreise mit Fahrer
Wie eine Rundreise mit eigenem Fahrer im Alltag abläuft, was der Fahrer übernimmt und was nicht, und warum viele Reisende direkt bei einem Veranstalter vor Ort buchen, erklären wir auf der Seite [Indien Privatreise mit Fahrer](/de/indien-privatreise-mit-fahrer).

## Wie viele Tage für eine Indien Rundreise?
| Reisedauer | Route | Passt für |
|---|---|---|
| 1 Tag | Agra oder Jaipur als Tagesausflug ab Delhi | Kurze Aufenthalte, Stopover |
| 5 Tage | Goldenes Dreieck: Delhi, Agra, Jaipur | Erste Indienreise mit wenig Zeit |
| 7 Tage | Goldenes Dreieck mit Ranthambore oder mit Udaipur | Tierbeobachtung, Paare |
| 8 Tage | Goldenes Dreieck mit Varanasi | Kultur und Spiritualität |
| 8 bis 10 Tage | Rajasthan: Jaipur, Pushkar, Jodhpur, Udaipur | Paläste und Festungen |
| 12 bis 14 Tage | Goldenes Dreieck, Rajasthan und Varanasi | Eine umfassende erste Reise |

Wenn Sie unsicher sind, nennen Sie uns einfach die Anzahl Ihrer Reisetage und was Sie am meisten interessiert. Wir schlagen Ihnen eine Route vor, bei der die Fahrzeiten im Rahmen bleiben.

## Beste Reisezeit für Nordindien
- **Oktober bis März** ist die Hauptsaison: trockene, sonnige Tage und kühle Abende in Delhi, Agra und Rajasthan.
- **Dezember und Januar** bringen kalte Nächte und morgens oft Nebel in der Ebene, der Flüge und Züge verzögern kann. Eine warme Jacke gehört ins Gepäck.
- **April bis Juni** ist es in der Ebene sehr heiß, oft über 40 °C. Besichtigungen planen wir dann früh am Morgen und am späten Nachmittag.
- **Juli bis September** ist Monsunzeit. Udaipur ist dann grün und ruhig, die Kernzonen von Ranthambore sind aber geschlossen.

Wichtig für jede Route: Der Taj Mahal ist freitags geschlossen. Wir legen Ihren Tag in Agra so, dass er nicht auf einen Freitag fällt.

## Leistungen bei unseren Rundreisen
- Empfang am Flughafen oder Bahnhof bei Ankunft und Abreise
- Ein Reisekoordinator, der Hotel-Check-ins, Guides und Zeiten für Sie organisiert
- Hotels in der Kategorie Ihrer Wahl, von gutem Mittelklassehotel bis Haveli oder Palasthotel, im Angebot namentlich genannt
- Täglich Frühstück, Abendessen dort, wo es im Angebot steht
- Privates klimatisiertes Auto mit Fahrer für die gesamte Reise, inklusive Benzin, Maut, Parkgebühren, Staatssteuern und Spesen des Fahrers
- Lizenzierte örtliche Guides an den wichtigsten Sehenswürdigkeiten in Delhi, Agra, Jaipur und den weiteren Städten Ihrer Route

In der Regel nicht enthalten sind internationale Flüge und Inlandsflüge, Eintrittsgelder, Mittagessen und Trinkgelder. Ihr Angebot listet genau auf, was enthalten ist und was nicht.

Für zwei bis drei Personen setzen wir eine Limousine ein (etwa Dzire oder Etios), für vier bis sechs Personen einen Toyota Innova Crysta und für größere Familien oder Gruppen einen Tempo Traveller.

## So funktioniert die Buchung
1. **Senden Sie uns Ihre Reisedaten**, die Zahl der Reisenden, die Orte, die Sie interessieren, und die gewünschte Hotelkategorie, per WhatsApp, Telefon oder Anfrageformular.
2. **Sie erhalten einen Reiseverlauf Tag für Tag** mit namentlich genannten Hotels, Fahrzeugtyp und einem klaren Preis.
3. **Passen Sie den Plan an**, bis Route und Tempo stimmen. Änderungen an Tagen oder Hotels sind ganz normal.
4. **Bestätigen Sie schriftlich.** Die Zahlungsbedingungen stehen in Ihrem Angebot.
5. **Vor der Reise** erhalten Sie Namen und Telefonnummer Ihres Fahrers. Während der ganzen Reise erreichen Sie uns per WhatsApp.

Einen Überblick über alle Reisen auf unserer englischsprachigen Website finden Sie unter [North India Tour Packages](/north-india-tour-packages) (Seite auf Englisch). Für direkte Fragen nutzen Sie gern unsere [Kontaktseite](/contact).
`,
    faqs: [
      {
        question: 'Wie lange sollte eine Indien Rundreise dauern?',
        answer: `Für das Goldene Dreieck mit Delhi, Agra und Jaipur reichen fünf Tage. Mit sieben bis acht Tagen können Sie Ranthambore, Udaipur oder Varanasi ergänzen, mit 12 bis 14 Tagen sehen Sie zusätzlich mehr von Rajasthan, ohne zu hetzen.`
      },
      {
        question: 'Welche Route eignet sich für die erste Indienreise?',
        answer: `Für die meisten Erstbesucher ist das Goldene Dreieck der beste Einstieg: Taj Mahal, Mogul-Delhi und Jaipur in fünf Tagen. Wer eine Woche hat, ergänzt zwei Nächte in Udaipur oder in Ranthambore.`
      },
      {
        question: 'Was kostet eine private Indien Rundreise?',
        answer: `Der Preis hängt von Reisedauer, Hotelkategorie, Fahrzeuggröße, Saison und der Zahl der Mitreisenden ab. Wir veröffentlichen keine Pauschalpreise. Senden Sie uns Ihre Reisedaten, und Sie erhalten ein schriftliches Angebot mit allen Leistungen.`
      },
      {
        question: 'Wann ist die beste Reisezeit für Nordindien?',
        answer: `Oktober bis März ist die angenehmste Zeit mit trockenen, sonnigen Tagen. Im Dezember und Januar kann es morgens neblig und kalt sein, April bis Juni ist es sehr heiß, und von Juli bis September herrscht Monsun.`
      },
      {
        question: 'Ist der Taj Mahal jeden Tag geöffnet?',
        answer: `Nein, der Taj Mahal ist freitags geschlossen. Wir planen Ihren Tag in Agra so, dass Sie an einem anderen Wochentag dort sind, idealerweise bei Sonnenaufgang.`
      },
      {
        question: 'Muss die Rundreise in Delhi beginnen?',
        answer: `Nein. Die Reise kann in Delhi, Jaipur, Udaipur, Agra, Varanasi oder jeder anderen Stadt auf der Route beginnen und enden. Ihr Fahrer holt Sie am Flughafen oder Bahnhof ab.`
      }
    ],
    related: [
      { label: 'Goldenes Dreieck Indien', path: '/de/goldenes-dreieck-indien' },
      { label: 'Rajasthan Rundreise', path: '/de/rajasthan-rundreise' },
      { label: 'Nordindien Rundreise (14 Tage)', path: '/de/nordindien-rundreise' },
      { label: 'Indien Privatreise mit Fahrer', path: '/de/indien-privatreise-mit-fahrer' },
      { label: 'North India Tour Packages (Englisch)', path: '/north-india-tour-packages' }
    ],
    whatsappText: `Hallo Nivasa India Journey, ich hätte gern ein Angebot für eine Indien Rundreise, [X] Tage im [Monat], [X] Personen.`,
    enquiryContext: 'DE: Indien Rundreise',
    areaServed: ['Delhi', 'Agra', 'Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer', 'Pushkar', 'Ranthambore', 'Varanasi']
  },

  /* ------------------------------------------------------------------ */
  /* 2. Rajasthan Rundreise                                              */
  /* ------------------------------------------------------------------ */
  {
    slug: 'de/rajasthan-rundreise',
    lang: 'de',
    kind: 'tour',
    h1: 'Rajasthan Rundreise privat mit Auto und Fahrer',
    seoTitle: 'Rajasthan Rundreise: privat mit eigenem Fahrer',
    metaDescription:
      'Rajasthan Rundreise privat: Jaipur, Pushkar, Jodhpur, Udaipur, auf Wunsch Jaisalmer. Eigenes Auto mit Fahrer. Per WhatsApp anfragen und Angebot erhalten.',
    primaryKeyword: 'rajasthan rundreise',
    kicker: 'Jaipur · Jodhpur · Udaipur · Jaisalmer · Privatreise',
    intro: `Eine Rajasthan Rundreise mit Nivasa India Journey führt Sie privat mit eigenem Auto und Fahrer zu den Festungen und Palästen von Jaipur, Jodhpur und Udaipur, über den Pilgerort Pushkar und auf Wunsch bis in die Wüste bei Jaisalmer. Unser Vorschlag umfasst 8 Tage und lässt sich frei anpassen. Senden Sie uns Ihre Reisedaten für ein Angebot.`,
    image: '/images/amber_fort_jaipur.jpg',
    imageAlt: 'Das Amber Fort bei Jaipur mit ockerfarbenen Mauern und Zinnen auf einem grünen Hügel',
    quickFacts: [
      { label: 'Reisedauer', value: '8 bis 12 Tage' },
      { label: 'Beste Reisezeit', value: 'Oktober bis März' },
      { label: 'Start', value: 'Jaipur oder Delhi' },
      { label: 'Reiseart', value: 'Privat mit Auto und Fahrer' },
      { label: 'Unterkünfte', value: 'Hotels und Havelis nach Wahl' },
      { label: 'Preis', value: 'Auf Anfrage' }
    ],
    content: `
## Rajasthan Rundreise: Reiseverlauf für 8 Tage
Rajasthan ist das Land der Maharadschas: Bergfestungen, Stadtpaläste, Tempel und alte Kaufmannshäuser, dazwischen Dörfer, Felder und im Westen die Wüste Thar. Die Entfernungen sind groß, deshalb ist ein privates Auto mit Fahrer hier besonders praktisch. Ihr Gepäck bleibt im Wagen, und Sie halten, wo Sie möchten.

Unser Vorschlag folgt der Route unserer [Royal Rajasthan Heritage Tour](/tour-packages/royal-rajasthan-heritage-tour) (Seite auf Englisch):

| Tag | Etappe | Programm |
|---|---|---|
| 1 | Ankunft in Jaipur | Abholung am Flughafen oder Bahnhof, Albert Hall Museum, abends Johari und Bapu Bazaar |
| 2 | Jaipur | Amber Fort mit Spiegelsaal (Sheesh Mahal), Fotostopp am Jal Mahal, Stadtpalast, Jantar Mantar, Hawa Mahal |
| 3 | Jaipur – Pushkar – Jodhpur | Brahma-Tempel und Ghats am heiligen See von Pushkar, Weiterfahrt nach Jodhpur |
| 4 | Jodhpur | Festung Mehrangarh hoch über der „blauen Stadt“, Marmorkenotaph Jaswant Thada, Uhrturm und Sardar-Markt |
| 5 | Jodhpur – Ranakpur – Udaipur | Fahrt durch die Aravalli-Berge, Jain-Tempel von Ranakpur mit seinen geschnitzten Marmorsäulen |
| 6 | Udaipur | Stadtpalast, Jagdish-Tempel, Garten Saheliyon-ki-Bari, Bootsfahrt auf dem Pichola-See bei Sonnenuntergang |
| 7 | Udaipur | Oldtimer-Sammlung, Werkstätten für Miniaturmalerei, Monsunpalast Sajjangarh, abends Volkstanz in der Bagore ki Haveli |
| 8 | Abreise | Transfer zum Flughafen Udaipur oder zum Bahnhof |

Die Fahrt von Udaipur nach Jodhpur dauert mit Halt in Ranakpur etwa 5 bis 6 Stunden. Kommen Sie über Delhi, holt Ihr Fahrer Sie dort ab; die Strecke nach Jaipur dauert je nach Verkehr etwa 4 bis 6 Stunden.

## Verlängerungen: Wüste, Tiger und das Goldene Dreieck
### Jaisalmer und die Wüste Thar
Die „goldene Stadt“ Jaisalmer liegt rund 5 Stunden Fahrt westlich von Jodhpur. Die bewohnte Festung, die Jain-Tempel und die reich verzierten Kaufmannshäuser Patwon ki Haveli und Nathmal ki Haveli lohnen zwei Nächte. Dazu gehören meist das verlassene Dorf Kuldhara und eine Nacht im Wüstencamp bei den Sanddünen von Sam mit Kamelritt zum Sonnenuntergang. Details zeigt unser [Jaisalmer-Paket](/tour-packages/jaisalmer-tour-packages) (Seite auf Englisch).

### Ranthambore Nationalpark
Zwischen Agra und Jaipur oder vor Ihrer Rajasthan-Route lassen sich zwei Nächte im [Ranthambore Nationalpark](/destinations/ranthambore) (Seite auf Englisch) einplanen, mit Jeep- oder Canter-Safaris in Begleitung eines Naturführers der Forstbehörde. Tiger sind wilde Tiere, eine Sichtung kann niemand garantieren. Die Safari-Genehmigungen sind begrenzt, deshalb buchen wir sie so früh wie möglich. Von Juli bis September sind die Kernzonen wegen des Monsuns geschlossen.

### Rajasthan mit dem Goldenen Dreieck
Wer zum ersten Mal in Indien ist, möchte meist auch den Taj Mahal sehen. Dann beginnt die Reise in Delhi, führt über Agra nach Jaipur und weiter durch Rajasthan. So entsteht eine Rundreise von 12 bis 14 Tagen, wie wir sie auf der Seite [Nordindien Rundreise](/de/nordindien-rundreise) beschreiben. Die kurze Variante finden Sie unter [Goldenes Dreieck Indien](/de/goldenes-dreieck-indien).

## Fahrzeiten und Reisetempo in Rajasthan
Auf einer Rajasthan Rundreise verbringen Sie einen Teil der Zeit im Auto. Damit kein Tag nur aus Fahren besteht, verbinden wir längere Etappen mit einem Halt unterwegs, etwa in Pushkar oder Ranakpur. Ungefähre Fahrzeiten:

| Strecke | Fahrzeit (etwa) |
|---|---|
| Delhi – Jaipur | 4 bis 6 Stunden, je nach Verkehr |
| Jaipur – Udaipur | 6 bis 7 Stunden (alternativ kurzer Flug) |
| Udaipur – Jodhpur über Ranakpur | 5 bis 6 Stunden |
| Jodhpur – Jaisalmer | rund 5 Stunden |
| Ranthambore – Jaipur | 3,5 bis 4 Stunden |

Als Faustregel planen wir in jeder Stadt mindestens zwei Nächte ein. So haben Sie nach einem Fahrtag einen vollen Tag für Besichtigungen und Zeit, durch die Basare zu gehen oder einfach im Hotel zu bleiben.

## Beste Reisezeit für Rajasthan
- **Oktober bis März:** sonnige Tage und kühle Abende, die angenehmste Zeit für Besichtigungen. In der Wüste bei Jaisalmer werden die Nächte im Dezember und Januar kalt.
- **April bis Juni:** sehr heiß. Wir legen Besichtigungen dann in die frühen Morgen- und späten Nachmittagsstunden.
- **Juli bis September:** Monsunzeit. Udaipur mit seinen Seen und Hügeln ist dann grün und ruhig, Ranthambore ist geschlossen.

## Leistungen
- Empfang am Flughafen oder Bahnhof bei Ankunft und Abreise
- Ein Reisekoordinator, der Hotel-Check-ins, Guides und Zeiten für Sie organisiert
- Übernachtung in Hotels der Kategorie Ihrer Wahl, gern auch in Heritage-Hotels und Havelis, im Angebot namentlich genannt
- Täglich Frühstück, Abendessen laut Angebot
- Privates klimatisiertes Auto mit Fahrer für alle Transfers und Besichtigungen: Limousine für bis zu drei Personen, Toyota Innova Crysta für vier bis sechs Personen
- Benzin, Maut, Parkgebühren, Staatssteuern und Spesen des Fahrers
- Lizenzierte örtliche Guides an den Sehenswürdigkeiten in Jaipur, Jodhpur und Udaipur
- Bootsfahrt auf dem Pichola-See in Udaipur

Nicht enthalten sind in der Regel Flüge oder Bahnfahrten bis zum Startort, Eintrittsgelder und Kameragebühren, Mittagessen und Trinkgelder.

## So funktioniert die Buchung
1. **Senden Sie uns Ihre Reisedaten**, die Zahl der Reisenden und Ihre Wunschorte in Rajasthan.
2. **Sie erhalten einen Reiseverlauf** mit Hotels, Fahrzeugtyp und Preis.
3. **Wir passen den Plan an**, bis er zu Ihnen passt, etwa mit einer zusätzlichen Nacht in Udaipur oder einem Abstecher nach Jaisalmer.
4. **Sie bestätigen schriftlich** und erhalten vor der Reise die Kontaktdaten Ihres Fahrers.

Weitere Routen auf Englisch finden Sie auf unserer Seite [Rajasthan Tours](/rajasthan-tours) (Seite auf Englisch).
`,
    faqs: [
      {
        question: 'Wie viele Tage braucht man für eine Rajasthan Rundreise?',
        answer: `Für Jaipur, Pushkar, Jodhpur und Udaipur sind 8 Tage ein gutes Maß. Mit Jaisalmer und der Wüste sollten Sie 10 bis 12 Tage einplanen, mit dem Goldenen Dreieck und dem Taj Mahal etwa zwei Wochen.`
      },
      {
        question: 'Wo beginnt die Rajasthan Rundreise?',
        answer: `Unser Vorschlag beginnt in Jaipur und endet in Udaipur, weil beide Städte Flughäfen haben. Sie können aber auch in Delhi starten; Ihr Fahrer holt Sie dort ab und fährt Sie nach Jaipur.`
      },
      {
        question: 'Kann ich in Heritage-Hotels oder Havelis übernachten?',
        answer: `Ja. In Jaipur, Jodhpur und Udaipur gibt es viele historische Havelis und ehemalige Paläste, die heute Hotels sind. Wir schlagen Ihnen passende Häuser in Ihrer Preisklasse vor und nennen sie im Angebot.`
      },
      {
        question: 'Lässt sich eine Tigersafari in Ranthambore einbauen?',
        answer: `Ja, mit zwei Nächten in Ranthambore und zwei oder drei Safaris. Der Park ist von Juli bis September geschlossen, und die Genehmigungen sind begrenzt, deshalb sollten Sie früh anfragen. Eine Tigersichtung ist nie garantiert.`
      },
      {
        question: 'Was kostet eine Rajasthan Rundreise?',
        answer: `Das hängt von Reisedauer, Hotelkategorie, Fahrzeug und Saison ab. Preise gibt es auf Anfrage: Senden Sie uns Ihre Daten, und Sie erhalten ein schriftliches Angebot.`
      },
      {
        question: 'Ist Rajasthan im Sommer bereisbar?',
        answer: `Möglich ist es, aber von April bis Juni ist es sehr heiß. Dann planen wir Besichtigungen früh morgens und am späten Nachmittag. Angenehmer ist die Zeit von Oktober bis März.`
      }
    ],
    related: [
      { label: 'Indien Rundreise: Überblick', path: '/de/indien-rundreise' },
      { label: 'Nordindien Rundreise (14 Tage)', path: '/de/nordindien-rundreise' },
      { label: 'Goldenes Dreieck Indien', path: '/de/goldenes-dreieck-indien' },
      { label: 'Indien Privatreise mit Fahrer', path: '/de/indien-privatreise-mit-fahrer' },
      { label: 'Royal Rajasthan Heritage Tour (Englisch)', path: '/tour-packages/royal-rajasthan-heritage-tour' },
      { label: 'Jaisalmer Desert Tour (Englisch)', path: '/tour-packages/jaisalmer-tour-packages' }
    ],
    parent: HUB_PARENT,
    whatsappText: `Hallo Nivasa India Journey, ich hätte gern ein Angebot für eine Rajasthan Rundreise, [X] Tage im [Monat], [X] Personen.`,
    enquiryContext: 'DE: Rajasthan Rundreise',
    areaServed: ['Jaipur', 'Pushkar', 'Jodhpur', 'Ranakpur', 'Udaipur', 'Jaisalmer', 'Ranthambore', 'Rajasthan']
  },

  /* ------------------------------------------------------------------ */
  /* 3. Nordindien Rundreise (+ Indien Rundreise 14 Tage)                */
  /* ------------------------------------------------------------------ */
  {
    slug: 'de/nordindien-rundreise',
    lang: 'de',
    kind: 'tour',
    h1: 'Nordindien Rundreise: Taj Mahal, Rajasthan und Ganges',
    seoTitle: 'Nordindien Rundreise: 14 Tage privat mit Fahrer',
    metaDescription:
      'Nordindien Rundreise privat mit Fahrer: Delhi, Taj Mahal, Rajasthan und Varanasi, Reiseverlauf für 14 Tage. Reisedaten per WhatsApp senden, Angebot erhalten.',
    primaryKeyword: 'nordindien rundreise',
    kicker: 'Delhi · Agra · Rajasthan · Varanasi · 14 Tage',
    intro: `Eine Nordindien Rundreise mit Nivasa India Journey verbindet Delhi, den Taj Mahal in Agra, die Paläste Rajasthans und die Ghats von Varanasi zu einer privaten Reise mit eigenem Auto und Fahrer. Unten finden Sie einen Reiseverlauf für 14 Tage, den wir nach Ihren Wünschen kürzen oder ändern. Senden Sie uns Ihre Reisedaten für ein Angebot.`,
    image: '/images/varanasi_ganga_aarti.jpg',
    imageAlt: 'Ein Priester hebt bei der abendlichen Ganga Aarti an den Ghats von Varanasi eine brennende Messinglampe',
    quickFacts: [
      { label: 'Reisedauer', value: '10 bis 14 Tage' },
      { label: 'Beste Reisezeit', value: 'Oktober bis März' },
      { label: 'Route', value: 'Delhi, Agra, Rajasthan, Varanasi' },
      { label: 'Reiseart', value: 'Privat mit Auto und Fahrer' },
      { label: 'Lange Etappen', value: 'Inlandsflug oder Zug' },
      { label: 'Preis', value: 'Auf Anfrage' }
    ],
    content: `
## Was eine Nordindien Rundreise ausmacht
Der Norden Indiens zeigt auf einer Reise sehr unterschiedliche Seiten des Landes: die Hauptstadt Delhi mit Mogulgräbern und den engen Gassen der Altstadt, den Taj Mahal in Agra, die Festungen und Paläste Rajasthans und Varanasi, eine der ältesten Pilgerstädte am Ganges. Mit zwei Wochen Zeit lässt sich das gut verbinden, ohne dass jeder Tag mit langen Fahrten gefüllt ist.

Sie reisen privat mit einem klimatisierten Auto und demselben Fahrer. Für die lange Strecke nach Varanasi planen wir einen Inlandsflug oder Zug ein; vor Ort holt Sie ein Fahrer ab.

## Indien Rundreise 14 Tage: Reiseverlauf
| Tag | Etappe | Programm |
|---|---|---|
| 1 | Ankunft in Delhi | Abholung am Flughafen, Transfer ins Hotel, je nach Ankunftszeit erste Besichtigungen |
| 2 | Delhi | Alt-Delhi mit Fahrradrikscha durch Chandni Chowk, Jama Masjid, Humayun-Mausoleum, Qutub Minar, India Gate |
| 3 | Delhi – Agra | Fahrt über den Yamuna Expressway (etwa 3,5 bis 4 Stunden), Rotes Fort von Agra, Sonnenuntergang im Garten Mehtab Bagh |
| 4 | Agra – Jaipur | Taj Mahal bei Sonnenaufgang, unterwegs Fatehpur Sikri, die Residenzstadt Akbars |
| 5 | Jaipur | Amber Fort, Jal Mahal, Stadtpalast, Jantar Mantar, Hawa Mahal |
| 6 | Jaipur – Pushkar – Jodhpur | Brahma-Tempel und Ghats in Pushkar, Weiterfahrt nach Jodhpur |
| 7 | Jodhpur | Festung Mehrangarh, Jaswant Thada, Uhrturm und Sardar-Markt |
| 8 | Jodhpur – Ranakpur – Udaipur | Jain-Tempel von Ranakpur, Ankunft in Udaipur am Nachmittag |
| 9 | Udaipur | Stadtpalast, Jagdish-Tempel, Bootsfahrt auf dem Pichola-See |
| 10 | Udaipur | Freier Vormittag, Monsunpalast Sajjangarh, abends Volkstanz in der Bagore ki Haveli |
| 11 | Udaipur – Varanasi | Flug nach Varanasi (je nach Verbindung mit Umstieg), abends Ganga Aarti am Dashashwamedh Ghat |
| 12 | Varanasi | Bootsfahrt auf dem Ganges bei Sonnenaufgang, Gassen der Altstadt, nachmittags Sarnath |
| 13 | Varanasi – Delhi | Flug zurück nach Delhi, Abend zur freien Verfügung |
| 14 | Abreise | Transfer zum Flughafen Delhi |

Der Taj Mahal ist freitags geschlossen. Wir legen die Reisedaten so, dass Ihr Morgen in Agra nicht auf einen Freitag fällt.

### Kürzere Varianten
- **10 Tage:** Delhi, Agra, Jaipur, Jodhpur und Udaipur, ohne Varanasi.
- **8 Tage:** das [Goldene Dreieck](/de/goldenes-dreieck-indien) mit Varanasi; Details im [Paket Golden Triangle with Varanasi](/tour-packages/golden-triangle-tour-with-varanasi) (Seite auf Englisch).
- **7 Tage:** das Goldene Dreieck mit zwei Nächten in Ranthambore oder in Udaipur.

### Andere Schwerpunkte
Statt Varanasi können Sie zwei Nächte in Jaisalmer und der Wüste Thar einplanen (mehr auf der Seite [Rajasthan Rundreise](/de/rajasthan-rundreise)) oder Tigersafaris im [Ranthambore Nationalpark](/tour-packages/golden-triangle-tour-with-ranthambore) (Seite auf Englisch). Auch Mathura und Vrindavan, die mit Krishna verbundenen Pilgerorte, liegen etwa drei Stunden von Delhi entfernt und passen als Zwischenstopp auf dem Weg nach Agra. Haridwar und Rishikesh am Fuß des Himalaya erreichen Sie von Delhi in rund 5 bis 6 Stunden.

## Beste Reisezeit für Nordindien
- **Oktober bis März** ist die beste Zeit für Delhi, Agra, Rajasthan und Varanasi: trocken, sonnig, abends kühl.
- **Dezember und Januar** sind die kühlsten Monate. Morgennebel in der Ebene kann Flüge und Züge verzögern, deshalb planen wir bei Inlandsflügen etwas Puffer ein.
- **April bis Juni** wird es sehr heiß, oft über 40 °C.
- **Juli bis September** ist Monsunzeit, Ranthambore ist dann geschlossen.

## Tipps für die Planung einer Nordindien Rundreise
- **Früh anfragen für die Hauptsaison.** Weihnachten, Neujahr und die Zeit um Diwali (2027 am 29. Oktober) sind besonders gefragt; beliebte Hotels sind dann früh ausgebucht.
- **Ankunftstag locker planen.** Viele Flüge aus Europa landen nachts in Delhi. Ist das bei Ihnen so, verschieben wir die Besichtigungen auf den nächsten Tag.
- **Inlandsflüge mit Puffer.** Gerade im Dezember und Januar können Nebel und Verspätungen den Zeitplan verschieben. Wir planen Flüge nicht zu knapp vor Ihrem Rückflug.
- **Nicht zu viele Orte.** Lieber zwei Nächte an einem Ort als jeden Tag ein neues Hotel. Wer weniger Ziele wählt, sieht meist mehr.

## Leistungen
- Empfang am Flughafen oder Bahnhof bei Ankunft und Abreise
- Ein Reisekoordinator, der Hotel-Check-ins, Guides und Zeiten für Sie organisiert
- Hotels in der Kategorie Ihrer Wahl, im Angebot namentlich genannt, mit täglichem Frühstück
- Privates klimatisiertes Auto mit Fahrer auf allen Straßenetappen, inklusive Benzin, Maut, Parkgebühren, Staatssteuern und Spesen des Fahrers
- Transfers in Varanasi und Bootsfahrt auf dem Ganges bei Sonnenaufgang
- Lizenzierte örtliche Guides an den wichtigsten Sehenswürdigkeiten

Inlandsflüge und Bahnfahrten buchen wir auf Wunsch für Sie; sie werden separat berechnet. Eintrittsgelder, Mittagessen und Trinkgelder sind in der Regel nicht enthalten.

## So funktioniert die Buchung
1. **Senden Sie uns Ihre Reisedaten**, die Zahl der Reisenden und Ihre Wunschorte.
2. **Sie erhalten einen Reiseverlauf Tag für Tag** mit Hotels, Fahrzeugtyp und Preis.
3. **Wir passen Route und Tempo an**, bis alles stimmt.
4. **Sie bestätigen schriftlich** und erhalten vor der Reise die Kontaktdaten Ihres Fahrers.

Alle Routen im Überblick finden Sie auf unserer Seite [Indien Rundreise](/de/indien-rundreise) und auf Englisch unter [North India Tour Packages](/north-india-tour-packages) (Seite auf Englisch).
`,
    faqs: [
      {
        question: 'Reichen 14 Tage für eine Nordindien Rundreise?',
        answer: `Ja. In 14 Tagen sehen Sie Delhi, Agra mit dem Taj Mahal, Jaipur, Jodhpur, Udaipur und Varanasi in einem ruhigen Tempo. Wer weniger Zeit hat, lässt Varanasi weg oder beschränkt sich auf das Goldene Dreieck mit einer Verlängerung.`
      },
      {
        question: 'Wie kommt man auf einer Nordindien Rundreise nach Varanasi?',
        answer: `Varanasi liegt weit von Delhi und Rajasthan entfernt, deshalb planen wir einen Inlandsflug oder Zug ein. Ab Delhi dauert der Flug etwa anderthalb Stunden. In Varanasi holt Sie ein Fahrer am Flughafen ab.`
      },
      {
        question: 'Wann ist die beste Reisezeit für Nordindien?',
        answer: `Oktober bis März. Im Dezember und Januar kann es morgens neblig und kalt sein, von April bis Juni ist es sehr heiß, und von Juli bis September ist Monsun.`
      },
      {
        question: 'Ist der Fahrer auch mein Reiseleiter?',
        answer: `Nein. Ihr Fahrer kennt die Strecken und hilft unterwegs, er ist aber kein Guide. An den wichtigsten Sehenswürdigkeiten begleiten Sie lizenzierte örtliche Guides.`
      },
      {
        question: 'Kann ich die Reihenfolge der Orte ändern?',
        answer: `Ja. Die Reise kann zum Beispiel in Varanasi beginnen und in Udaipur enden. Wir richten die Route nach Ihren Flügen und achten darauf, dass Agra nicht auf einen Freitag fällt, weil der Taj Mahal dann geschlossen ist.`
      },
      {
        question: 'Was kostet eine Nordindien Rundreise?',
        answer: `Der Preis richtet sich nach Reisedauer, Hotelkategorie, Fahrzeug, Saison und der Zahl der Reisenden. Preise gibt es auf Anfrage; Sie erhalten ein schriftliches Angebot mit allen Leistungen.`
      }
    ],
    related: [
      { label: 'Indien Rundreise: Überblick', path: '/de/indien-rundreise' },
      { label: 'Rajasthan Rundreise', path: '/de/rajasthan-rundreise' },
      { label: 'Goldenes Dreieck Indien', path: '/de/goldenes-dreieck-indien' },
      { label: 'Indien Privatreise mit Fahrer', path: '/de/indien-privatreise-mit-fahrer' },
      { label: 'Varanasi Tour Packages (Englisch)', path: '/varanasi-tour-packages' }
    ],
    parent: HUB_PARENT,
    whatsappText: `Hallo Nivasa India Journey, ich hätte gern ein Angebot für eine Nordindien Rundreise, [X] Tage im [Monat], [X] Personen.`,
    enquiryContext: 'DE: Nordindien Rundreise',
    areaServed: ['Delhi', 'Agra', 'Fatehpur Sikri', 'Jaipur', 'Pushkar', 'Jodhpur', 'Udaipur', 'Varanasi', 'Sarnath']
  },

  /* ------------------------------------------------------------------ */
  /* 4. Goldenes Dreieck Indien                                          */
  /* ------------------------------------------------------------------ */
  {
    slug: 'de/goldenes-dreieck-indien',
    lang: 'de',
    kind: 'tour',
    h1: 'Goldenes Dreieck Indien: Delhi, Agra und Jaipur privat',
    seoTitle: 'Goldenes Dreieck Indien: Delhi, Agra, Jaipur',
    metaDescription:
      'Goldenes Dreieck Indien privat mit Fahrer: Delhi, Taj Mahal, Jaipur in 5 Tagen, auf Wunsch mit Ranthambore, Udaipur oder Varanasi. Angebot per WhatsApp.',
    primaryKeyword: 'goldenes dreieck indien',
    kicker: 'Delhi · Agra · Jaipur · 5 bis 8 Tage',
    intro: `Das Goldene Dreieck Indien verbindet die drei Städte Delhi, Agra und Jaipur und ist die beliebteste Route für die erste Indienreise. Mit Nivasa India Journey reisen Sie privat mit eigenem Auto und Fahrer, sehen den Taj Mahal bei Sonnenaufgang und können um Ranthambore, Udaipur oder Varanasi verlängern. Senden Sie uns Ihre Reisedaten für ein Angebot.`,
    image: '/images/taj_mahal_sunrise.jpg',
    imageAlt: 'Der Taj Mahal in Agra, gesehen durch einen reich verzierten Torbogen aus rotem Sandstein',
    quickFacts: [
      { label: 'Reisedauer', value: '5 Tage / 4 Nächte' },
      { label: 'Verlängerung', value: 'Ranthambore, Udaipur, Varanasi' },
      { label: 'Beste Reisezeit', value: 'Oktober bis März' },
      { label: 'Start und Ende', value: 'Delhi' },
      { label: 'Reiseart', value: 'Privat mit Auto und Fahrer' },
      { label: 'Preis', value: 'Auf Anfrage' }
    ],
    content: `
## Goldenes Dreieck Indien: die Route
Die drei Städte liegen in einem Dreieck, das sich gut mit dem Auto fahren lässt: Von Delhi nach Agra sind es auf dem Yamuna Expressway etwa 3,5 bis 4 Stunden, von Agra nach Jaipur gut einen halben Tag mit Halt in Fatehpur Sikri, und von Jaipur zurück nach Delhi je nach Verkehr etwa 4 bis 6 Stunden. In fünf Tagen sehen Sie die Mogulbauten Delhis und Agras und die Festungen und Paläste der rajputischen Fürsten in Jaipur.

## Was Sie in Delhi, Agra und Jaipur sehen
### Delhi
Die Hauptstadt hat zwei Gesichter: Alt-Delhi mit der Freitagsmoschee Jama Masjid und dem Gewimmel der Basare rund um Chandni Chowk, und das weitläufige Neu-Delhi mit dem India Gate, Regierungsbauten und dem Humayun-Mausoleum, einem Vorläufer des Taj Mahal. Mehr auf unserer Seite zu [Delhi](/destinations/delhi) (Seite auf Englisch).

### Agra
Neben dem Taj Mahal lohnt das Rote Fort von Agra, von dem aus man über die Yamuna zum Taj Mahal blickt. Vom Garten Mehtab Bagh am anderen Flussufer sehen Sie den Taj Mahal bei Sonnenuntergang. Mehr zu [Agra](/destinations/agra) (Seite auf Englisch).

### Jaipur
Die „rosa Stadt“ ist das Tor nach Rajasthan: das Amber Fort auf einem Hügel vor der Stadt, der Stadtpalast, die Sternwarte Jantar Mantar und die Fassade des Hawa Mahal. Mehr zu [Jaipur](/destinations/jaipur) (Seite auf Englisch).

## Reiseverlauf: 5 Tage Goldenes Dreieck
| Tag | Etappe | Programm |
|---|---|---|
| 1 | Ankunft in Delhi | Abholung am Flughafen, Alt-Delhi mit Jama Masjid und Fahrradrikscha durch Chandni Chowk, Raj Ghat, India Gate, Humayun-Mausoleum |
| 2 | Delhi – Agra | Fahrt über den Yamuna Expressway, Rotes Fort von Agra, Sonnenuntergang im Garten Mehtab Bagh gegenüber dem Taj Mahal |
| 3 | Agra – Jaipur | Taj Mahal bei Sonnenaufgang mit Guide, Frühstück im Hotel, Fahrt nach Jaipur mit Halt in Fatehpur Sikri |
| 4 | Jaipur | Amber Fort mit Spiegelsaal, Fotostopp am Wasserpalast Jal Mahal, Stadtpalast, Jantar Mantar, Hawa Mahal |
| 5 | Jaipur – Delhi | Rückfahrt nach Delhi, Transfer zum Flughafen oder Hotel |

Der Taj Mahal ist freitags geschlossen. Wir planen die Reihenfolge so, dass Ihr Morgen in Agra nicht auf einen Freitag fällt. Die Reise kann auch in Jaipur oder Agra beginnen, wenn das besser zu Ihren Flügen passt. Den englischen Reiseplan finden Sie im [Paket Golden Triangle Tour](/tour-packages/golden-triangle-tour) (Seite auf Englisch).

## Verlängerungen des Goldenen Dreiecks
### Mit Ranthambore: 7 Tage
Zwischen Agra und Jaipur verbringen Sie zwei Nächte am Ranthambore Nationalpark und unternehmen Safaris im offenen Jeep (Gypsy) oder im größeren Canter, begleitet von einem Naturführer der Forstbehörde. Neben Tigern leben dort Leoparden, Lippenbären, Hirsche, Krokodile und viele Vogelarten. Eine Tigersichtung kann niemand garantieren. Die Kernzonen sind von etwa Juli bis September geschlossen, und Safari-Genehmigungen sind begrenzt. Mehr im [Paket mit Ranthambore](/tour-packages/golden-triangle-tour-with-ranthambore) (Seite auf Englisch).

### Mit Udaipur: 7 Tage
Nach Jaipur geht es weiter nach Udaipur, mit dem Auto etwa 6 bis 7 Stunden oder per kurzem Flug. Dort besuchen Sie den Stadtpalast, den Jagdish-Tempel und den Garten Saheliyon-ki-Bari und machen eine Bootsfahrt auf dem Pichola-See. Die Reise endet am Flughafen Udaipur. Mehr im [Paket mit Udaipur](/tour-packages/golden-triangle-tour-with-udaipur) (Seite auf Englisch) und auf der Seite [Udaipur Tour Packages](/udaipur-tour-packages) (Seite auf Englisch).

### Mit Varanasi: 8 Tage
Von Delhi fliegen oder fahren Sie mit dem Zug nach Varanasi. Dort erleben Sie die abendliche Ganga Aarti am Dashashwamedh Ghat, eine Bootsfahrt auf dem Ganges bei Sonnenaufgang und einen Ausflug nach Sarnath, wo Buddha seine erste Predigt gehalten haben soll. Mehr im [Paket mit Varanasi](/tour-packages/golden-triangle-tour-with-varanasi) (Seite auf Englisch).

Wer noch mehr Zeit hat, verbindet das Goldene Dreieck mit Rajasthan: siehe [Rajasthan Rundreise](/de/rajasthan-rundreise) und [Nordindien Rundreise](/de/nordindien-rundreise) mit einem Reiseverlauf für 14 Tage.

## Beste Reisezeit
- **Oktober bis März** ist ideal: trocken, sonnig und abends angenehm kühl.
- **Dezember und Januar** kann es morgens neblig sein. Der Taj Mahal bei Sonnenaufgang liegt dann manchmal im Dunst.
- **April bis Juni** ist es sehr heiß; Besichtigungen planen wir früh am Morgen.
- **Juli bis September** ist Monsun. Das Goldene Dreieck ist dann gut machbar, Ranthambore aber geschlossen.

## Leistungen
- Empfang am Flughafen oder Bahnhof bei Ankunft und Abreise
- Ein Reisekoordinator, der Hotel-Check-ins, Guides und Zeiten für Sie organisiert
- Vier Nächte in Hotels der Kategorie Ihrer Wahl, im Angebot namentlich genannt, mit Frühstück und Abendessen laut Angebot
- Privates klimatisiertes Auto mit Fahrer von der Abholung bis zur Rückkehr nach Delhi: Limousine für zwei bis drei Personen, Toyota Innova Crysta für vier bis sechs Personen
- Benzin, Maut auf dem Yamuna Expressway, Parkgebühren, Staatssteuern und Spesen des Fahrers
- Lizenzierte Guides in Delhi, Agra und Jaipur
- Fahrradrikscha durch Chandni Chowk in Alt-Delhi

Nicht enthalten sind Eintrittsgelder, Mittagessen, Einkäufe und Trinkgelder.

## So funktioniert die Buchung
1. **Senden Sie uns Ihre Reisedaten** und die Zahl der Reisenden, gern mit Ihren Flugzeiten.
2. **Sie erhalten einen Reiseverlauf** mit Hotels, Fahrzeugtyp und Preis.
3. **Wir passen den Plan an**, etwa mit einer Verlängerung oder einem anderen Startort.
4. **Sie bestätigen schriftlich** und erhalten vor der Reise die Kontaktdaten Ihres Fahrers.

Nur einen Tag Zeit? Dann ist der [Tagesausflug nach Agra ab Delhi](/tour-packages/same-day-agra-tour-from-delhi) (Seite auf Englisch) eine Alternative.
`,
    faqs: [
      {
        question: 'Was ist das Goldene Dreieck in Indien?',
        answer: `So nennt man die Rundreise durch Delhi, Agra und Jaipur, die auf der Karte ein Dreieck bilden. Sie ist die klassische Route für die erste Indienreise, weil sie den Taj Mahal, Mogul-Delhi und Jaipur in wenigen Tagen verbindet.`
      },
      {
        question: 'Wie viele Tage braucht man für das Goldene Dreieck?',
        answer: `Fünf Tage sind ein gutes Maß, vier Tage gehen mit etwas mehr Tempo. Mit Ranthambore oder Udaipur sind es sieben Tage, mit Varanasi acht.`
      },
      {
        question: 'Wie lange fährt man von Delhi nach Agra?',
        answer: `Über den Yamuna Expressway etwa 3,5 bis 4 Stunden, je nach Verkehr und Abfahrtsort in Delhi.`
      },
      {
        question: 'Ist der Taj Mahal jeden Tag geöffnet?',
        answer: `Nein, freitags ist er geschlossen. An den übrigen Tagen öffnet er um den Sonnenaufgang. Wir planen Ihren Agra-Tag so, dass er nicht auf einen Freitag fällt.`
      },
      {
        question: 'Kann die Reise in Jaipur statt in Delhi beginnen?',
        answer: `Ja. Je nach Flugplan beginnen wir in Delhi, Agra oder Jaipur. Ihr Fahrer holt Sie dort am Flughafen oder Bahnhof ab.`
      },
      {
        question: 'Was kostet das Goldene Dreieck als Privatreise?',
        answer: `Der Preis hängt von Hotelkategorie, Fahrzeug, Saison und Gruppengröße ab. Preise gibt es auf Anfrage; senden Sie uns Ihre Reisedaten, und Sie erhalten ein schriftliches Angebot.`
      }
    ],
    related: [
      { label: 'Indien Rundreise: Überblick', path: '/de/indien-rundreise' },
      { label: 'Rajasthan Rundreise', path: '/de/rajasthan-rundreise' },
      { label: 'Nordindien Rundreise (14 Tage)', path: '/de/nordindien-rundreise' },
      { label: 'Indien Privatreise mit Fahrer', path: '/de/indien-privatreise-mit-fahrer' },
      { label: 'Golden Triangle Tour (Englisch)', path: '/golden-triangle-tour' },
      { label: 'Golden Triangle mit Ranthambore (Englisch)', path: '/tour-packages/golden-triangle-tour-with-ranthambore' }
    ],
    parent: HUB_PARENT,
    whatsappText: `Hallo Nivasa India Journey, ich hätte gern ein Angebot für das Goldene Dreieck (Delhi, Agra, Jaipur), [X] Tage im [Monat], [X] Personen.`,
    enquiryContext: 'DE: Goldenes Dreieck Indien',
    areaServed: ['Delhi', 'Agra', 'Fatehpur Sikri', 'Jaipur', 'Ranthambore', 'Udaipur', 'Varanasi']
  },

  /* ------------------------------------------------------------------ */
  /* 5. Indien Privatreise mit Fahrer                                    */
  /* ------------------------------------------------------------------ */
  {
    slug: 'de/indien-privatreise-mit-fahrer',
    lang: 'de',
    kind: 'tour',
    h1: 'Indien Privatreise mit Fahrer: Ihre Rundreise individuell',
    seoTitle: 'Indien Privatreise mit Fahrer: individuell',
    metaDescription:
      'Indien Privatreise mit eigenem Fahrer: Rundreise individuell geplant, direkt beim Veranstalter vor Ort gebucht. Reisedaten per WhatsApp senden, Angebot holen.',
    primaryKeyword: 'indien privatreise',
    kicker: 'Individuell · Eigenes Auto · Eigener Fahrer',
    intro: `Eine Indien Privatreise mit Fahrer bedeutet: Sie reisen mit einem eigenen klimatisierten Auto und demselben Fahrer vom ersten bis zum letzten Tag, auf einer Route, die wir gemeinsam mit Ihnen festlegen. Nivasa India Journey ist ein kleiner Veranstalter in Nordindien und plant Rundreisen individuell durch Delhi, Agra, Rajasthan und Varanasi. Senden Sie uns Ihre Reisedaten für ein Angebot.`,
    image: '/images/udaipur_lake_palace.jpg',
    imageAlt: 'Der Stadtpalast von Udaipur über dem Pichola-See bei Sonnenuntergang, im Vordergrund ein Ausflugsboot',
    quickFacts: [
      { label: 'Reiseart', value: 'Privat, keine Gruppe' },
      { label: 'Fahrzeug', value: 'Limousine, Innova Crysta, Kleinbus' },
      { label: 'Route', value: 'Frei wählbar' },
      { label: 'Beste Reisezeit', value: 'Oktober bis März' },
      { label: 'Buchung', value: 'Direkt beim Veranstalter vor Ort' },
      { label: 'Preis', value: 'Auf Anfrage' }
    ],
    content: `
## Indien Rundreise individuell: so funktioniert eine Privatreise mit Fahrer
Bei einer Privatreise sind Sie nicht Teil einer Reisegruppe. Es gibt keinen festen Abfahrtstermin und keinen Bus. Sie bestimmen Reisedatum, Route, Hotelkategorie und Tempo, und wir organisieren alles vor Ort: Hotels, Auto und Fahrer, Guides an den Sehenswürdigkeiten, Safaris, Bootsfahrten und bei Bedarf Inlandsflüge oder Züge.

### Ein Reisetag mit eigenem Fahrer
- **Am Morgen** holt Ihr Fahrer Sie zur vereinbarten Zeit am Hotel ab. Wer den Taj Mahal bei Sonnenaufgang sehen möchte, fährt früh los; wer lieber ausschläft, startet später.
- **An den Sehenswürdigkeiten** übernimmt ein lizenzierter örtlicher Guide die Führung, der Fahrer wartet am Parkplatz.
- **Unterwegs** halten Sie, wo Sie möchten: für einen Chai am Straßenrand, ein Foto, einen Markt oder eine Pause.
- **Zwischen zwei Städten** bleibt Ihr Gepäck im Auto. Sie müssen sich nicht um Taxis, Bahnhöfe oder Gepäckträger kümmern.
- **Am Abend** bringt Sie der Fahrer zum Hotel. Unterkunft und Verpflegung des Fahrers sind im Reisepreis enthalten und werden von uns geregelt.

Wichtig zu wissen: Ihr Fahrer ist ein erfahrener Berufsfahrer, der die Strecken regelmäßig fährt. Er weiß, wo man parkt, wo man gut isst und wie lange eine Etappe wirklich dauert. Ein Reiseleiter ist er nicht; die Führungen übernehmen lizenzierte Guides.

### Welches Auto?
| Reisende | Fahrzeug |
|---|---|
| 1 bis 3 Personen | Klimatisierte Limousine, etwa Dzire oder Etios |
| 4 bis 6 Personen | Toyota Innova Crysta |
| Größere Familien und Gruppen | Tempo Traveller (Kleinbus) |

Wer nur Auto und Fahrer ohne Hotels und Guides buchen möchte, findet Informationen auf unserer Seite [Car Rental with Driver](/car-rental-with-driver) (Seite auf Englisch).

## Indien mit privatem Fahrer: die Vorteile
- **Ihr eigener Zeitplan.** Kein Warten auf andere Reisende, keine festen Programmpunkte, die Sie nicht interessieren.
- **Ein Fahrer für die ganze Reise.** Dieselbe Person holt Sie am ersten Tag ab und bringt Sie am letzten Tag zum Flughafen.
- **Von Tür zu Tür.** Keine Taxisuche vor Bahnhöfen und kein Verhandeln am Hotel.
- **Flexibel unterwegs.** Wenn Sie einen Tag länger in Udaipur bleiben oder einen Programmpunkt streichen möchten, passen wir den Plan an, soweit Hotels und Genehmigungen es zulassen.
- **Hotels nach Ihrem Geschmack.** Von gutem Mittelklassehotel bis zum Heritage-Haveli oder Palasthotel in Rajasthan; jedes Hotel steht namentlich im Angebot.

## Für wen eignet sich eine Privatreise?
- **Erstbesucher**, die Indien in Ruhe kennenlernen möchten, ohne sich um Transport und Organisation zu kümmern.
- **Paare**, die ihr eigenes Tempo wollen und gern länger an einem Ort bleiben.
- **Familien mit Kindern oder älteren Mitreisenden**, für die Pausen nach Bedarf und kurze Wege zum Auto wichtig sind.
- **Fotografen und Kulturinteressierte**, die früh am Morgen oder spät am Nachmittag an den Sehenswürdigkeiten sein möchten, wenn das Licht am schönsten ist.

## Direkt beim Veranstalter vor Ort buchen
Viele Reisende buchen ihre Indien Privatreise über einen Reiseveranstalter im eigenen Land, und das hat seine Vorteile. Wer direkt bei einem Veranstalter in Indien bucht, hat andere:
- **Direkter Kontakt.** Sie sprechen mit dem Team, das Ihre Reise tatsächlich organisiert und Ihren Fahrer einteilt.
- **Kurze Wege während der Reise.** Wenn sich unterwegs etwas ändert, erreichen Sie uns per WhatsApp und wir regeln es vor Ort.
- **Ein Ansprechpartner für alles.** Hotels, Auto, Guides und Safaris kommen aus einer Hand.
- **Klare Angebote.** Ihr Angebot nennt Hotels, Fahrzeugtyp und alle enthaltenen Leistungen schriftlich.

Zur Ehrlichkeit gehört auch: Internationale Flüge buchen Sie selbst, und wir sind ein Veranstalter mit Sitz in Indien. Wenn Ihnen eine Pauschalreise nach deutschem Reiserecht mit Sicherungsschein wichtig ist, ist ein Veranstalter in Deutschland die passende Wahl.

## Beliebte Routen für eine Privatreise
- [Goldenes Dreieck Indien](/de/goldenes-dreieck-indien): Delhi, Agra und Jaipur in fünf Tagen, auf Wunsch mit Ranthambore, Udaipur oder Varanasi
- [Rajasthan Rundreise](/de/rajasthan-rundreise): Jaipur, Pushkar, Jodhpur, Udaipur und auf Wunsch Jaisalmer
- [Nordindien Rundreise](/de/nordindien-rundreise): Reiseverlauf für 14 Tage mit Taj Mahal, Rajasthan und Varanasi
- [Luxury India Tours](/luxury-india-tours) (Seite auf Englisch): Palasthotels und mehr Zeit an jedem Ort

## Beste Reisezeit
Die angenehmste Zeit ist **Oktober bis März** mit trockenen, sonnigen Tagen. Im Dezember und Januar kann morgens Nebel liegen. April bis Juni ist es sehr heiß, Juli bis September ist Monsun. Der Taj Mahal ist freitags geschlossen; wir berücksichtigen das in jeder Planung.

## Leistungen
- Empfang am Flughafen oder Bahnhof bei Ankunft und Abreise
- Ein Reisekoordinator, der Hotel-Check-ins, Guides und Zeiten für Sie organisiert
- Hotels in der Kategorie Ihrer Wahl mit Frühstück, Abendessen laut Angebot
- Privates klimatisiertes Auto mit Fahrer, inklusive Benzin, Maut, Parkgebühren, Staatssteuern und Spesen des Fahrers
- Lizenzierte örtliche Guides an den wichtigsten Sehenswürdigkeiten

Nicht enthalten sind in der Regel Flüge, Eintrittsgelder, Mittagessen und Trinkgelder.

## So funktioniert die Buchung
1. **Senden Sie uns Ihre Reisedaten**, die Zahl der Reisenden, Ihre Wunschorte und die gewünschte Hotelkategorie.
2. **Sie erhalten einen Reiseverlauf Tag für Tag** mit Hotels, Fahrzeugtyp und Preis.
3. **Wir überarbeiten den Plan**, bis Route und Tempo passen.
4. **Sie bestätigen schriftlich.** Die Zahlungsbedingungen stehen im Angebot.
5. **Vor der Reise** erhalten Sie Namen und Telefonnummer Ihres Fahrers.

Fragen vorab? Schreiben Sie uns über die [Kontaktseite](/contact).
`,
    faqs: [
      {
        question: 'Was ist eine Indien Privatreise?',
        answer: `Eine Rundreise nur für Sie und Ihre Mitreisenden, mit eigenem Auto, eigenem Fahrer und Guides an den Sehenswürdigkeiten. Termin, Route, Hotels und Tempo legen Sie fest; es reisen keine fremden Personen mit.`
      },
      {
        question: 'Ist der Fahrer die ganze Reise über dabei?',
        answer: `Ja. Auf allen Straßenetappen begleitet Sie derselbe Fahrer vom ersten bis zum letzten Tag. Nur bei Flügen, etwa nach Varanasi, holt Sie vor Ort ein anderer Fahrer ab.`
      },
      {
        question: 'Wo übernachtet der Fahrer?',
        answer: `Der Fahrer übernachtet in einer eigenen Unterkunft am jeweiligen Ort. Seine Unterkunft und Verpflegung sind über die Fahrerspesen im Reisepreis enthalten; darum müssen Sie sich nicht kümmern.`
      },
      {
        question: 'Ist der Fahrer auch Reiseleiter?',
        answer: `Nein. Der Fahrer kennt die Strecken und hilft unterwegs, die Führungen an den Sehenswürdigkeiten übernehmen lizenzierte örtliche Guides.`
      },
      {
        question: 'Kann ich die Route unterwegs ändern?',
        answer: `Kleine Änderungen wie eine andere Abfahrtszeit oder ein zusätzlicher Halt sind jederzeit möglich. Größere Änderungen, etwa eine zusätzliche Nacht, stimmen wir per WhatsApp ab, soweit Hotels und Genehmigungen es erlauben.`
      },
      {
        question: 'Was kostet eine Privatreise mit Fahrer in Indien?',
        answer: `Der Preis hängt von Reisedauer, Hotelkategorie, Fahrzeug, Saison und Gruppengröße ab. Preise gibt es auf Anfrage; Sie erhalten ein schriftliches Angebot mit allen Leistungen.`
      },
      {
        question: 'Trinkgeld für Fahrer und Guides: ist das üblich?',
        answer: `Trinkgelder sind in Indien üblich, aber freiwillig und nicht im Reisepreis enthalten. Wie viel Sie geben, entscheiden Sie selbst.`
      }
    ],
    related: [
      { label: 'Indien Rundreise: Überblick', path: '/de/indien-rundreise' },
      { label: 'Goldenes Dreieck Indien', path: '/de/goldenes-dreieck-indien' },
      { label: 'Rajasthan Rundreise', path: '/de/rajasthan-rundreise' },
      { label: 'Nordindien Rundreise (14 Tage)', path: '/de/nordindien-rundreise' },
      { label: 'Car Rental with Driver (Englisch)', path: '/car-rental-with-driver' },
      { label: 'Luxury India Tours (Englisch)', path: '/luxury-india-tours' }
    ],
    parent: HUB_PARENT,
    whatsappText: `Hallo Nivasa India Journey, ich hätte gern ein Angebot für eine Indien Privatreise mit Fahrer, [X] Tage im [Monat], [X] Personen.`,
    enquiryContext: 'DE: Indien Privatreise mit Fahrer',
    areaServed: ['Delhi', 'Agra', 'Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer', 'Ranthambore', 'Varanasi']
  }
];
