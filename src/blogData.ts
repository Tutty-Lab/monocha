import type { Lang } from './i18n';
import { postText } from './content/blog';

export type BlogPost = {
  slug: string;
  title: string;
  /** Shorter <title> when "title | MONOCHA" would pass 60 characters; the page keeps `title` as its H1. */
  metaTitle?: string;
  description: string;
  image: string;
  alt: string;
  category: string;
  sections: { heading: string; paragraphs: string[] }[];
  relatedHref: string;
  relatedLabel: string;
  sources?: { label: string; url: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'bubble-tea-heidenheim',
    title: 'Bubble Tea in Heidenheim: Sorten, Toppings und Preise',
    metaTitle: 'Bubble Tea in Heidenheim: Sorten & Preise | MONOCHA',
    description: 'Wo gibt es Bubble Tea in Heidenheim? Alle Milk Teas und Fruit Teas bei MONOCHA in den Schloss Arkaden, mit Toppings, Größen, Preisen und Bestelltipps.',
    image: '/redesign/blog/blog-bubble-tea.webp',
    alt: 'Bubble Tea und Matcha in MONOCHA Bechern vor lavendelfarbenem Hintergrund',
    category: 'Bubble Tea',
    sections: [
      {
        heading: 'Bubble Tea in Heidenheim: hier findest du uns',
        paragraphs: [
          'Bubble Tea in Heidenheim gibt es bei MONOCHA in den Schloss Arkaden, Karlstraße 12, mitten in der Innenstadt. Wir haben Montag bis Samstag von 09:30 bis 19:00 Uhr geöffnet. Du kannst deinen Bubble Tea vor Ort trinken oder zum Mitnehmen bestellen, zum Beispiel für den Einkaufsbummel durch das Center.',
          'Auf unserer Karte stehen zwanzig Bubble Teas: zehn cremige Milk Teas und zehn fruchtige Fruit Teas. Dazu kommen Matcha-Varianten, Latte-Drinks und saisonale Specials wie unser Golden Winter.',
        ],
      },
      {
        heading: 'Milk Tea: cremig und klassisch',
        paragraphs: [
          'Milk Tea ist die bekannteste Form von Bubble Tea. Schwarzer, Jasmin- oder Oolong-Tee wird mit Milch gemischt und mit Eis serviert. Unsere Milk Teas sind Brown Sugar, Jasmin, Royal, Oolong, Taro Dream, Golden Caramel, Lovely Strawberry, Mango Paradise und Matcha Milk Tea für 4,00 € (M) oder 5,00 € (L), dazu Roasted Oolong Cookie für 4,50 / 5,50 €.',
          'Für den Einstieg empfehlen wir Brown Sugar Milk Tea: dunkler Zuckersirup an der Becherwand, Tapioka-Perlen und Milch. Wer es blumig mag, nimmt Jasmin Milk Tea, wer es süß und nussig mag, Taro Dream.',
        ],
      },
      {
        heading: 'Fruit Tea: frisch und ohne Milch',
        paragraphs: [
          'Fruit Teas sind Eistees mit Frucht und ohne Milch, leicht und erfrischend. Bei MONOCHA gibt es Erdbeere, Erdbeer-Orange, Tropical Blue, Blaubeere, Litschi-Himbeere, Guave-Pfirsich, Pfirsich, Mango-Maracuja, Zitrone-Honig und Kiwi-Apfel für 4,00 € (M) oder 4,50 € (L).',
          'Fruit Teas passen besonders gut zu Popping Boba, kleinen Kugeln mit Fruchtsaft, die beim Draufbeißen platzen. Unser Tipp: Mango-Maracuja mit Maracuja Boba.',
        ],
      },
      {
        heading: 'Toppings: Perlen, Jelly und Popping Boba',
        paragraphs: [
          'Jedes Topping kostet 0,50 € extra. Zur Auswahl stehen Brown Sugar Tapioka, Cream Cheese, Creme Brulee, Matcha Creme, Litchi Jelly sowie Popping Boba in Litchi, Erdbeere, Blaubeere, Maracuja, Wassermelone und Honigmelone.',
          'Statt Kuhmilch bekommst du deinen Milk Tea gegen 0,50 € Aufpreis auch mit Soja- oder Mandelmilch. Bei Allergien frag unser Team bitte vor der Bestellung nach den genauen Zutaten.',
        ],
      },
      {
        heading: 'So bestellst du deinen ersten Bubble Tea',
        paragraphs: [
          'Wähle zuerst die Basis, also Milk Tea oder Fruit Tea, dann die Größe M oder L und zum Schluss ein oder mehrere Toppings. Unser Team hilft dir gern, wenn du unsicher bist. Hunger dazu? Bei MONOCHA gibt es auch Sushi, Poke-Bowls und Bánh Mì.',
        ],
      },
    ],
    relatedHref: '/bubble-tea/',
    relatedLabel: 'Alle Bubble Teas mit Bildern und Preisen',
  },
  {
    slug: 'matcha-heidenheim',
    title: 'Matcha in Heidenheim: Matcha Latte, Mango, Erdbeer und mehr',
    metaTitle: 'Matcha in Heidenheim: Latte, Mango, Erdbeer | MONOCHA',
    description: 'Matcha Latte in Heidenheim: Was Matcha ausmacht, welche Matcha-Drinks es bei MONOCHA in den Schloss Arkaden gibt und welche Sorte zu dir passt.',
    image: '/redesign/blog/blog-matcha.webp',
    alt: 'Zwei Matcha-Getränke mit Creme bei MONOCHA',
    category: 'Matcha',
    sections: [
      {
        heading: 'Was ist Matcha?',
        paragraphs: [
          'Matcha ist fein gemahlener grüner Tee aus Japan. Anders als bei einem Teeaufguss wird das Pulver aufgeschlagen und vollständig getrunken. Dadurch schmeckt Matcha intensiver, leicht herb und grasig, mit einer milden Süße, wenn Milch dazukommt.',
          'Matcha enthält von Natur aus Koffein. Wie viel in deinem Getränk steckt, hängt von der Menge Pulver und der Zubereitung ab.',
        ],
      },
      {
        heading: 'Matcha-Drinks bei MONOCHA in Heidenheim',
        paragraphs: [
          'Bei MONOCHA in den Schloss Arkaden gibt es sechs Matcha-Varianten für 5,00 € (M) oder 5,50 € (L): Matcha Latte, Matcha Mango, Matcha Erdbeer, Karamell Matcha Latte, Matcha Blaubeer und Matcha Brown Sugar. Dazu kommen Matcha Milk Tea, Taro Matcha Cream und Matcha Bingsu.',
          'Unsere Matcha-Drinks werden geschichtet serviert: unten Frucht oder Sirup, darüber Milch und oben der aufgeschlagene Matcha. Vor dem Trinken einmal umrühren, dann verbinden sich die Schichten.',
        ],
      },
      {
        heading: 'Welcher Matcha passt zu dir?',
        paragraphs: [
          'Zum Kennenlernen ist Matcha Latte die beste Wahl: nur Matcha und Milch, ohne Ablenkung. Wer es fruchtig mag, nimmt Matcha Mango oder Matcha Erdbeer, die Frucht mildert die herbe Note. Süß und karamellig wird es mit Karamell Matcha Latte oder Matcha Brown Sugar mit Tapioka-Perlen.',
          'Im Winter gibt es außerdem Tiramisu Matcha mit Mascarpone-Creme und Biscoff Matcha mit Karamellkeks.',
        ],
      },
      {
        heading: 'Matcha mit Pflanzenmilch',
        paragraphs: [
          'Alle Matcha-Drinks bekommst du gegen 0,50 € Aufpreis mit Soja- oder Mandelmilch. Bei Allergien und Unverträglichkeiten frag bitte vor der Bestellung nach den Zutaten.',
        ],
      },
    ],
    relatedHref: '/matcha/',
    relatedLabel: 'Alle Matcha-Drinks mit Bildern und Preisen',
  },
  {
    slug: 'sushi-heidenheim',
    title: 'Sushi in Heidenheim: Maki, Inside-Out, Sushi-Boxen und Poke-Bowls',
    metaTitle: 'Sushi in Heidenheim: Maki, Boxen & Bowls | MONOCHA',
    description: 'Sushi in Heidenheim bei MONOCHA in den Schloss Arkaden: Maki ab 3,50 €, Inside-Out, Futo, Sushi-Boxen und Poke-Bowls, auch vegetarisch und zum Mitnehmen.',
    image: '/redesign/blog/blog-sushi.webp',
    alt: 'Sushi, Poke-Bowls und Getränke auf einem MONOCHA Tisch',
    category: 'Sushi',
    sections: [
      {
        heading: 'Sushi in Heidenheim: frisch in den Schloss Arkaden',
        paragraphs: [
          'Bei MONOCHA in den Schloss Arkaden gibt es neben Bubble Tea und Matcha auch Sushi und Poke-Bowls. Alles wird frisch zubereitet und ist auch zum Mitnehmen erhältlich, ideal für die Mittagspause oder den Abend zu Hause.',
        ],
      },
      {
        heading: 'Maki: der einfache Einstieg',
        paragraphs: [
          'Maki sind dünne Rollen mit Nori außen. Bei uns gibt es Maki Avocado (3,90 €), Maki Gurke (3,50 €) und Maki Lachs (4,50 €) mit je 8 Stück, außerdem gemischte Teller mit 16 Stück: Avocado und Gurke (6,90 €), Avocado und Lachs (7,90 €) oder Gurke und Lachs (7,50 €).',
        ],
      },
      {
        heading: 'Inside-Out und Futo',
        paragraphs: [
          'Bei Inside-Out-Rollen liegt der Reis außen, meist mit Sesam. Auf der Karte stehen Varianten mit Lachs, Avocado und Käse, mit gekochtem Lachs oder Thunfisch und gerösteten Zwiebeln sowie vegetarische Rollen mit Avocado, Gurke, Rucola und Karotte, je 8 Stück ab 6,50 €.',
          'Futo sind dicke Rollen mit mehreren Zutaten, zum Beispiel Lachs, Avocado und Gurke für 7,90 € (5 Stück).',
        ],
      },
      {
        heading: 'Sushi-Boxen und Poke-Bowls',
        paragraphs: [
          'Wer sich nicht entscheiden möchte, nimmt eine Box: Box 17 mit zwei Lachs-Nigiri und Futo für 10,90 € oder die vegetarische Box 18 mit Inari, Avocado-Nigiri und Inside-Out für 8,90 €.',
          'Unsere Poke-Bowls Omelette (8,90 €), Sake mit Lachs und Ebi mit Garnelen (je 10,90 €) kommen mit Sushireis, Avocado, Mais, Gurke, Paprika, Ingwer und Salat, dazu Teriyaki- oder Cocktailsauce.',
        ],
      },
      {
        heading: 'Sushi ohne rohen Fisch',
        paragraphs: [
          'Sushi muss nicht roh sein. Maki Avocado und Gurke, die vegetarischen Inside-Outs, die Omelette-Bowl und die Box 18 kommen ganz ohne Fisch aus, Rollen mit gekochtem Lachs oder Thunfisch sind gegart. Bei Allergien frag unser Team bitte nach den Zutaten.',
        ],
      },
    ],
    relatedHref: '/sushi/',
    relatedLabel: 'Alle Sushi und Poke-Bowls mit Bildern und Preisen',
  },
  {
    slug: 'vietnamesischer-kaffee',
    title: 'Vietnamesischer Kaffee: Was ist Cà phê sữa đá?',
    description: 'Vietnamesischer Kaffee mit Kondensmilch erklärt: Herkunft, Geschmack und Zubereitung, und wo du Cà phê sữa đá in Heidenheim trinken kannst.',
    image: '/redesign/blog/blog-kaffee.webp',
    alt: 'Kaffee mit Phin-Filter und Tiramisu Kaffee vor lavendelfarbenem Hintergrund',
    category: 'Kaffee',
    sections: [
      {
        heading: 'Kaffee mit Kondensmilch: ein Klassiker aus Vietnam',
        paragraphs: [
          'Vietnam ist einer der größten Kaffeeproduzenten der Welt. Der bekannteste Kaffee des Landes ist Cà phê sữa đá: starker, dunkel gerösteter Kaffee mit gesüßter Kondensmilch, serviert auf Eis. Die Kondensmilch wurde früher verwendet, weil frische Milch schwer zu bekommen war, und ist bis heute fester Bestandteil.',
        ],
      },
      {
        heading: 'Wie schmeckt Vietnamesischer Kaffee?',
        paragraphs: [
          'Intensiv, süß und cremig. Der Kaffee ist kräftiger als ein Latte, die Kondensmilch rundet die Bitterkeit ab und gibt eine karamellige Süße. Auf Eis wird daraus ein erfrischender Eiskaffee, der auch im Winter seine Fans hat.',
          'Traditionell tropft der Kaffee langsam durch einen kleinen Metallfilter, den Phin, direkt auf die Kondensmilch im Glas.',
        ],
      },
      {
        heading: 'Vietnamesischer Kaffee in Heidenheim',
        paragraphs: [
          'Bei MONOCHA in den Schloss Arkaden bekommst du Vietnamesischen Kaffee mit Kondensmilch für 4,00 €. Wer es milder mag, wählt Eiskaffee mit Milch oder Caramel Kaffee Latte für je 4,50 €. Im Winter gibt es außerdem Biscoff Kaffee und Tiramisu Kaffee.',
          'Alle Kaffees gibt es auch zum Mitnehmen, Montag bis Samstag von 09:30 bis 19:00 Uhr.',
        ],
      },
      {
        heading: 'Kaffee oder lieber Bubble Tea?',
        paragraphs: [
          'Wer Koffein mag, aber Lust auf etwas anderes hat, probiert Matcha Latte oder einen Milk Tea mit schwarzem Tee. Ganz ohne Kaffee kommen unsere Fruit Teas aus.',
        ],
      },
    ],
    relatedHref: '/kaffee/',
    relatedLabel: 'Alle Kaffees mit Bildern und Preisen',
  },
  {
    slug: 'matcha-oder-kaffee',
    title: 'Matcha oder Kaffee: Was passt zu deinem Geschmack?',
    description: 'Matcha und Kaffee unterscheiden sich in Zubereitung und Geschmack. Ein verständlicher Einstieg für deine nächste Getränkewahl bei MONOCHA.',
    image: '/redesign/blog/blog-drinks.webp',
    alt: 'Zwei grüne Matcha-Getränke in Gläsern auf einem Tablett',
    category: 'Getränkewissen',
    sections: [
      {
        heading: 'Zwei Getränke mit eigenem Charakter',
        paragraphs: [
          'Du stehst vor der Getränkewahl und hast auf beides Lust: einen vertrauten Kaffee oder etwas Grünes im Glas. Matcha und Kaffee lassen sich nicht einfach in besser oder schlechter einteilen. Sie unterscheiden sich vor allem darin, woraus sie entstehen, wie sie zubereitet werden und welche Aromen sie mitbringen. Für deine Entscheidung hilft deshalb eine andere Frage: Was möchtest du gerade schmecken?',
          'Bei MONOCHA gehören Matcha und Kaffee zur Getränkewelt. Dieser Beitrag erklärt die allgemeinen Unterschiede. Welche Zubereitungen, Größen und Varianten aktuell angeboten werden, erfährst du direkt beim Team. Die Wahl im Laden muss dabei keine Entscheidung für immer sein: Heute Kaffee, beim nächsten Besuch Matcha ist genauso eine gute Reihenfolge wie umgekehrt.',
        ],
      },
      {
        heading: 'Was Matcha von einem Teeaufguss unterscheidet',
        paragraphs: [
          'Matcha ist fein gemahlener grüner Tee. Bei einem klassischen Aufguss ziehen Teeblätter in Wasser und werden anschließend entfernt. Bei Matcha wird das Pulver in der Flüssigkeit verteilt; der gemahlene Tee bleibt Bestandteil des Getränks. Daraus entsteht ein anderer Eindruck im Mund als bei einem klaren Teeaufguss.',
          'Geschmacklich kann Matcha pflanzliche, herbe und umamiartige Noten zeigen. Wie deutlich sie hervortreten, hängt unter anderem vom Tee, dem Verhältnis zur Flüssigkeit und der jeweiligen Zubereitung ab. Milch oder andere zusätzliche Bestandteile verändern diesen Eindruck ebenfalls. Ein leuchtendes Grün allein sagt deshalb noch nicht, wie ein fertiger Drink schmecken wird.',
        ],
      },
      {
        heading: 'Warum Kaffee anders schmeckt',
        paragraphs: [
          'Kaffee entsteht aus gerösteten Kaffeebohnen. Bei der Zubereitung werden lösliche Bestandteile mit Wasser herausgelöst. Röstung, Mahlgrad und Brühmethode beeinflussen das Ergebnis. Kaffee kann zum Beispiel nussige, schokoladige, fruchtige oder herbe Eindrücke vermitteln; nicht jeder Kaffee hat dieselbe ausgeprägte Bitterkeit.',
          'Auch hier macht die Zubereitung einen Unterschied. Ein Getränk mit Milch wirkt anders als ein schwarzer Kaffee. Dazu kommen Temperatur, Konzentration und weitere Zutaten. Wer sonst immer dieselbe Variante wählt, kann beim nächsten Besuch gezielt nach einer anderen Richtung fragen, ohne gleich die ganze eigene Routine aufzugeben.',
        ],
      },
      {
        heading: 'Nach Geschmack wählen, nicht nach Versprechen',
        paragraphs: [
          'Sowohl Matcha als auch Kaffee enthalten natürlicherweise Koffein. Wie viel in deinem Getränk steckt, hängt von Menge und Zubereitung ab. Pauschale Aussagen wie sanfter, gesünder oder besser für alle helfen bei einer konkreten Auswahl wenig. Wenn du Koffein meiden musst oder empfindlich darauf reagierst, kläre die passende Getränkewahl für dich gesondert.',
          'Für einen geschmacklichen Einstieg kannst du dagegen ganz praktisch überlegen: Möchtest du Röstaromen oder eher den Charakter von grünem Tee? Lieber ein vertrautes Getränk oder eine neue Richtung? Frage außerdem nach Zutaten, wenn du Allergien oder Unverträglichkeiten berücksichtigen musst. Aus Farbe und Aussehen eines Drinks lassen sie sich nicht sicher ableiten.',
        ],
      },
      {
        heading: 'Dein nächster Schluck bei MONOCHA',
        paragraphs: [
          'Ein Getränk kann der ganze Besuch sein oder der Anfang eines gemeinsamen Essens. Matcha und Kaffee passen in unterschiedliche Tagesmomente, ohne dass daraus eine feste Regel werden muss. Lass deinen Geschmack entscheiden und frage beim Team nach der aktuellen Auswahl. In unserer Getränkewelt kannst du dich schon vorher orientieren.',
        ],
      },
    ],
    relatedHref: '/matcha/',
    relatedLabel: 'Matcha bei MONOCHA entdecken',
  },
  {
    slug: 'was-ist-bubble-tea',
    title: 'Was ist Bubble Tea? Perlen, Milk Tea und Fruit Tea erklärt',
    metaTitle: 'Was ist Bubble Tea? Perlen & Sorten erklärt | MONOCHA',
    description: 'Woher kommt Bubble Tea, was sind Tapioka-Perlen und Popping Boba, und was unterscheidet Milk Tea von Fruit Tea? Der Guide von MONOCHA aus Heidenheim.',
    image: '/redesign/blog/blog-tea-guide.webp',
    alt: 'Mango Matcha im MONOCHA Becher vor lavendelfarbenem Hintergrund',
    category: 'Bubble Tea',
    sections: [
      {
        heading: 'Tee mit Perlen: der Klassiker aus Taiwan',
        paragraphs: [
          'Bubble Tea, auch Boba Tea genannt, entstand in den 1980er-Jahren in Taiwan. Die Grundidee ist einfach: Tee wird mit Milch oder Fruchtsirup, Eis und Toppings gemischt und mit einem breiten Strohhalm getrunken, durch den auch die Perlen passen.',
          'Heute gibt es Bubble Tea weltweit, in Heidenheim zum Beispiel bei MONOCHA in den Schloss Arkaden. Bei uns stehen zehn Milk Teas und zehn Fruit Teas auf der Karte, dazu Matcha-Varianten.',
        ],
      },
      {
        heading: 'Tapioka-Perlen, Jelly und Popping Boba',
        paragraphs: [
          'Tapioka-Perlen werden aus Maniokstärke gemacht und gekocht, bis sie weich und leicht zäh sind. In Brown Sugar Sirup bekommen sie ihre dunkle Farbe und karamellige Süße. Wir kochen unsere Perlen bei MONOCHA selbst.',
          'Popping Boba sind kleine Kugeln mit flüssigem Fruchtsaft, die beim Draufbeißen platzen, zum Beispiel mit Erdbeere, Mango, Maracuja oder Wassermelone. Jelly, etwa Litchi Jelly, ist fester und fruchtig. Jedes Topping kostet bei uns 0,50 € extra.',
        ],
      },
      {
        heading: 'Milk Tea oder Fruit Tea?',
        paragraphs: [
          'Milk Tea basiert auf schwarzem, Jasmin- oder Oolong-Tee mit Milch. Er schmeckt cremig, Klassiker sind Brown Sugar, Taro Dream oder Royal Milk Tea. Auf Wunsch gibt es Soja- oder Mandelmilch.',
          'Fruit Tea ist ein Eistee mit Frucht und ohne Milch, leicht und erfrischend. Beliebt sind Mango-Maracuja, Litschi-Himbeere oder Tropical Blue. Wer beides mag, probiert Matcha Bubble Tea mit Perlen.',
        ],
      },
      {
        heading: 'Bubble Tea in Heidenheim probieren',
        paragraphs: [
          'Bei MONOCHA bekommst du Bubble Tea in M und L ab 4,00 €, Montag bis Samstag von 09:30 bis 19:00 Uhr in den Schloss Arkaden, Karlstraße 12. Dazu passen Sushi und Poke-Bowls.',
          'Bei Allergien oder Unverträglichkeiten frag unser Team bitte vor der Bestellung nach den Zutaten.',
        ],
      },
    ],
    relatedHref: '/bubble-tea/',
    relatedLabel: 'Bubble Tea bei MONOCHA entdecken',
  },

];

/** The posts in a language; slugs, photos and sources stay the German post's. */
export const blogPostsIn = (lang: Lang): BlogPost[] => blogPosts.map(post => {
  const text = postText[lang]?.[post.slug];
  // A translation without its own metaTitle must not inherit the German one.
  return text ? { ...post, metaTitle: undefined, ...text } : post;
});
