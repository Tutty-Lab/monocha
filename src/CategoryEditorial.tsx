import CategoryFAQ from './CategoryFAQ';
import ResponsiveImage from './ResponsiveImage';
import MapsCTA from './MapsCTA';
import React, { useState } from 'react';
import { menuGroups, menuImages } from './MenuPage';
import { formatPrice, langs, localize, useLang, useLink, type Lang } from './i18n';
import { useUI } from './content/ui';
import { aboutText, editorial } from './content/editorial';
import { groupText, itemDescription, itemName } from './content/menu';


type EditorialPhoto = { image: string; alt: string; caption: string };
type Editorial = {
  heading: string;
  paragraphs: string[];
  galleryHeading: string;
  galleryCopy: string;
  photos: EditorialPhoto[];
  feature: { heading: string; paragraphs: string[]; photo: EditorialPhoto };
  questions: { question: string; answer: string }[];
};

const stories: Editorial[] = [
  {
    heading: 'Bubble Tea, frisch zubereitet',
    paragraphs: [
      'Bubble Tea ist Tee mit Milch oder Frucht, Eis und Toppings, die du durch den dicken Strohhalm trinkst. Bei MONOCHA kochen wir die Tapioka-Perlen selbst und mischen jeden Becher frisch hinter der Theke, mitten in den Schloss Arkaden in Heidenheim.',
      'Auf der Karte stehen zehn Milk Teas, von Brown Sugar und Taro Dream bis Roasted Oolong Cookie, dazu zehn fruchtige Eistees wie Mango-Maracuja oder Litschi-Himbeere. Größen M und L, Preise ab 4,00 €.',
    ],
    galleryHeading: 'Dein Bubble Tea, deine Toppings',
    galleryCopy: 'Brown Sugar Tapioka, Cream Cheese, Litchi Jelly oder Popping Boba mit Erdbeere, Mango, Maracuja und Wassermelone: Jedes Topping kostet 0,50 € extra. Statt Kuhmilch geht auch Soja- oder Mandelmilch.',
    photos: [
      { image: 'pour-cinematic.jpg', alt: 'Fruit Tea wird in einen MONOCHA Becher gegossen', caption: 'Frisch gemischt' },
      { image: 'fresh-mango-lav.jpg', alt: 'Matcha Mango im MONOCHA Becher mit Schichten aus Mango, Milch und Matcha', caption: 'Schicht für Schicht gemischt' },
      { image: 'fresh-brown-sugar-lav.jpg', alt: 'Brown Sugar Milk Tea mit Tapioka-Perlen im MONOCHA Becher', caption: 'Brown Sugar Milk Tea' },
    ],
    feature: {
      heading: 'Milk Tea oder Fruit Tea?',
      paragraphs: ['Cremig mit Milch und schwarzem, Jasmin- oder Oolong-Tee, oder leicht und fruchtig als Eistee: Beides gibt es bei MONOCHA mit Perlen, Jelly oder Popping Boba.', 'Unsicher? Unser Team empfiehlt dir gern einen Favoriten, zum Beispiel Brown Sugar Milk Tea für den Einstieg.'],
      photo: { image: 'counter-cheers-lav.jpg', alt: 'Drei Hände stoßen mit Fruit Teas in MONOCHA Bechern an', caption: 'Fruit Tea mit Beeren und Mango' },
    },
    questions: [
      { question: 'Was ist Bubble Tea?', answer: 'Ein Tee-Getränk aus Taiwan: Tee mit Milch oder Frucht, Eis und Toppings wie Tapioka-Perlen, Jelly oder Popping Boba. Getrunken wird er mit einem breiten Strohhalm.' },
      { question: 'Gibt es Bubble Tea ohne Milch oder vegan?', answer: 'Ja. Unsere Eistees kommen ohne Milch aus, und Milk Teas bekommst du für 0,50 € mit Soja- oder Mandelmilch. Frag bei Allergien bitte vor der Bestellung nach den Zutaten.' },
    ],
  },
  {
    heading: 'Matcha bei MONOCHA',
    paragraphs: [
      'Matcha ist fein gemahlener grüner Tee. Anders als bei einem Teeaufguss wird das Pulver aufgeschlagen und ganz getrunken, so bleibt der volle, leicht herbe Geschmack im Glas.',
      'Bei MONOCHA gibt es Matcha Latte sowie Matcha mit Mango, Erdbeer, Blaubeer, Karamell und Brown Sugar, dazu Matcha Milk Tea, Taro Matcha Cream und im Winter Tiramisu und Biscoff Matcha. Größen M und L ab 5,00 €.',
    ],
    galleryHeading: 'Aufgeschlagen, geschichtet, serviert',
    galleryCopy: 'Erst das Eis, dann Milch und Frucht, zum Schluss der frisch aufgeschlagene Matcha: So entstehen die grünen Schichten, die du von unseren Bechern kennst.',
    photos: [
      { image: 'tea-pour.jpg', alt: 'Matcha wird mit einem elektrischen Milchaufschäumer aufgeschlagen', caption: 'Frisch aufgeschlagen' },
      { image: 'matcha-duo-lav.jpg', alt: 'Zwei Matcha-Getränke mit Creme und Keks', caption: 'Matcha mit Topping' },
      { image: 'winter-matcha.jpg', alt: 'Ein Glas wird für ein Matcha-Getränk vorbereitet, daneben Löffelbiskuits', caption: 'Schicht für Schicht' },
    ],
    feature: {
      heading: 'Matcha und Bubble Tea zusammen',
      paragraphs: ['Matcha geht auch als Bubble Tea: Matcha Milk Tea oder Matcha Brown Sugar mit Tapioka-Perlen verbinden beides in einem Becher.', 'Dazu passt eine Sushi-Box oder eine Poke-Bowl, wenn aus dem Getränk eine Mittagspause wird.'],
      photo: { image: 'IMG_1720.jpg', alt: 'Zwei grüne Matcha-Getränke nebeneinander', caption: 'Zwei Gläser, zwei Favoriten' },
    },
    questions: [
      { question: 'Was unterscheidet Matcha von normalem Grüntee?', answer: 'Für Matcha werden die Teeblätter zu Pulver vermahlen und mit Flüssigkeit aufgeschlagen. Du trinkst also das ganze Blatt mit, bei aufgegossenem Tee nur den Aufguss.' },
      { question: 'Welche Matcha-Sorten gibt es?', answer: 'Matcha Latte, Matcha Mango, Erdbeer, Blaubeer, Karamell und Brown Sugar sowie Matcha Milk Tea und saisonale Varianten. Alle Preise findest du in der Speisekarte.' },
    ],
  },
  {
    heading: 'Sushi und Poke-Bowls in Heidenheim',
    paragraphs: [
      'Zu Bubble Tea und Matcha gibt es bei MONOCHA frisches Sushi: Maki, Inside-Out, Futo und Sushi-Boxen, mit Lachs, Thunfisch, Avocado oder Gemüse. Roher Fisch ist kein Muss, viele Rollen sind vegetarisch.',
      'Wer es lieber in einer Schale mag, nimmt eine Poke-Bowl: Omelette, Sake (Lachs) oder Ebi (Garnele) mit Sushireis, Avocado, Mais, Gurke, Paprika, Ingwer und Teriyaki- oder Cocktailsauce.',
    ],
    galleryHeading: 'Maki, Inside-Out und Sushi-Boxen',
    galleryCopy: 'Maki gibt es ab 3,50 € für 8 Stück, Inside-Out-Rollen ab 6,50 €. Die Box 17 und Box 18 kombinieren Nigiri, Futo und Inside-Out für alle, die sich nicht entscheiden wollen.',
    photos: [
      { image: 'IMG_1828.jpg', alt: 'Sushi auf einem Holzbrett neben Bubble Tea und einer Bowl', caption: 'Sushi mit Bubble Tea' },
      { image: 'IMG_1833.jpg', alt: 'Sushirollen aus der Nähe', caption: 'Stück für Stück' },
      { image: 'IMG_1832.jpg', alt: 'Sushi vor zwei MONOCHA Bechern', caption: 'Ein Tisch, alles dabei' },
    ],
    feature: {
      heading: 'Zusammen essen, verschieden wählen',
      paragraphs: ['Einer nimmt Sushi, die andere eine Bowl, dazu zwei Bubble Teas: So sieht ein typischer Tisch bei MONOCHA aus.', 'Zum Mitnehmen packen wir dir alles ein, für die Pause im Büro oder den Abend zu Hause.'],
      photo: { image: 'IMG_1835.jpg', alt: 'Poke-Bowls und Sushi auf einem Tisch', caption: 'Bowls, Sushi und Bubble Tea' },
    },
    questions: [
      { question: 'Ist Sushi immer mit rohem Fisch?', answer: 'Nein. Maki mit Avocado oder Gurke, Inside-Out mit Gemüse sowie Rollen mit gekochtem Lachs oder Thunfisch stehen ebenfalls auf der Karte.' },
      { question: 'Kann ich Sushi und Bowls mitnehmen?', answer: 'Ja, alles auf unserer Karte gibt es auch zum Mitnehmen. Bei Allergien kläre die Zutaten bitte vor der Bestellung mit dem Team.' },
    ],
  },
  {
    heading: 'Bánh Mì bei MONOCHA',
    paragraphs: [],
    galleryHeading: 'Ein Name, eine Geschichte',
    galleryCopy: '„Bánh mì“ heißt auf Vietnamesisch zunächst Brot. Gemeint ist meist das belegte Baguette, das während der französischen Kolonialzeit nach Vietnam kam und dort mit eigenen Zutaten weiterentwickelt wurde.',
    photos: [
      { image: 'banhmi-duo-lav.jpg', alt: 'Zwei belegte Baguettes auf einem hellen Tisch', caption: 'Das Baguette als Anfang' },
      { image: 'sig-banh-mi.jpg', alt: 'Bánh Mì neben einem Fruit Tea im MONOCHA Becher auf einem Holzbrett', caption: 'Füllung und Kräuter' },
      { image: 'banhmi-hands-lav.jpg', alt: 'Ein belegtes Baguette wird über einem zweiten gehalten', caption: 'Brot und Füllung zusammen' },
    ],
    feature: {
      heading: 'Bánh Mì und Bubble Tea',
      paragraphs: ['Ein Bánh Mì auf die Hand und ein Bubble Tea dazu: die schnelle Mittagspause in den Schloss Arkaden.', 'Alle vier Varianten gibt es auch zum Mitnehmen.'],
      photo: { image: 'banhmi-guest-lav.jpg', alt: 'Ein Gast isst ein Baguette am Tisch', caption: 'Der erste Bissen' },
    },
    questions: [
      { question: 'Welche Bánh Mì gibt es?', answer: 'Chicken mit gegrilltem Hähnchen, Pork mit mariniertem Schweinefleisch, Veggie mit geräuchertem Tofu und Mix mit Schwein und Hähnchen, jeweils mit Karotte, Koriander, Kohlrabi und Gurke.' },
      { question: 'Gibt es ein vegetarisches Bánh Mì?', answer: 'Ja, das Veggie Bánh Mì mit geräuchertem Tofu. Bei Allergien kläre die Zutaten bitte vor der Bestellung mit dem Team.' },
    ],
  },
  {
    heading: 'Kaffee bei MONOCHA',
    paragraphs: [],
    galleryHeading: 'Vietnamesischer Kaffee',
    galleryCopy: 'Cà phê sữa đá: kräftiger, dunkel gerösteter Kaffee trifft auf gesüßte Kondensmilch und Eis. Süß, intensiv und cremig, ein Klassiker aus Vietnam und bei uns für 4,00 €. Daneben gibt es Eiskaffee mit Milch, Caramel Kaffee Latte und im Winter Biscoff und Tiramisu Kaffee mit Keks und Mascarpone-Creme.',
    photos: [
      { image: 'kaffee-pour-lav.jpg', alt: 'Kaffee wird in ein Glas mit Milch gegossen', caption: 'Kaffee über Milch' },
      { image: 'kaffee-cream-lav.jpg', alt: 'Creme wird auf einen Eiskaffee gegeben', caption: 'Mit Creme gekrönt' },
      { image: 'winter-biscoff.jpg', alt: 'Biscoff Kaffee mit Keks', caption: 'Biscoff Kaffee' },
    ],
    feature: {
      heading: 'Kaffeepause in den Schloss Arkaden',
      paragraphs: ['Ein Eiskaffee zum Mitnehmen beim Einkaufen oder ein Caramel Kaffee Latte am Tisch: Kaffee gibt es bei MONOCHA den ganzen Tag, Montag bis Samstag von 09:30 bis 19:00 Uhr.', 'Lieber ohne Koffein-Kick? Dann probier einen Bubble Tea oder Matcha.'],
      photo: { image: 'place-guests-lav.jpg', alt: 'Gäste mit Getränken an einem Tisch bei MONOCHA', caption: 'Eine Pause mitten im Trubel' },
    },
    questions: [
      { question: 'Was ist Vietnamesischer Kaffee?', answer: 'Starker Kaffee mit gesüßter Kondensmilch, meist auf Eis serviert. In Vietnam heißt er Cà phê sữa đá.' },
      { question: 'Gibt es Kaffee mit Pflanzenmilch?', answer: 'Ja, gegen 0,50 € Aufpreis mit Soja- oder Mandelmilch. Frag bei Allergien bitte vor der Bestellung nach den Zutaten.' },
      { question: 'Wie stark ist Vietnamesischer Kaffee?', answer: 'Kräftiger als ein Latte: Der dunkel geröstete Kaffee ist intensiv, die Kondensmilch macht ihn süß und rund. Wer es milder mag, nimmt einen Eiskaffee mit Milch oder einen Caramel Kaffee Latte.' },
      { question: 'Was kostet ein Kaffee bei MONOCHA?', answer: 'Vietnamesischer Kaffee kostet 4,00 €, Eiskaffee mit Milch und Caramel Kaffee Latte 4,50 €. Die Winterdrinks Biscoff und Tiramisu Kaffee gibt es für 5,00 / 6,00 € (M / L).' },
      { question: 'Kann ich Kaffee mitnehmen?', answer: 'Ja, alle Kaffees gibt es auch To Go, praktisch für einen Einkaufsbummel durch die Schloss Arkaden.' },
    ],
  },
];

/** A category's story in a language: the German photos with that language's alt text and captions. */
function storyIn(lang: Lang, index: number): Editorial | undefined {
  const story = stories[index];
  const text = editorial[lang]?.stories[index];
  if (!story || !text) return story;
  return { ...text, photos: story.photos.map((photo, i) => ({ ...photo, ...text.photos[i] })), feature: { ...text.feature, photo: { ...story.feature.photo, ...text.feature.photo } } };
}

type Product = { name: string; price: string; description?: string; group: string; anchor: string };
const productSets: { title: string; intro: string; pick: (all: Product[]) => Product[] }[] = [
  { title: 'Unsere Bubble Teas', intro: 'Milk Tea und Fruit Tea in M und L. Toppings wie Tapioka, Jelly oder Popping Boba kommen für 0,50 € dazu.', pick: all => all.filter(p => p.anchor === 'milchtee' || p.anchor === 'eistee') },
  { title: 'Unsere Matcha-Drinks', intro: 'Alle Matcha-Varianten in M und L, frisch aufgeschlagen. Dazu Matcha als Milk Tea, Cream und Bingsu.', pick: all => [...all.filter(p => p.anchor === 'matcha'), ...all.filter(p => ['Matcha Milk Tea', 'Taro Matcha Cream', 'Biscoff Matcha', 'Tiramisu Matcha', 'Matcha Bingsu'].includes(p.name))] },
  { title: 'Sushi & Poke-Bowls', intro: 'Maki, Inside-Out, Futo und Sushi-Boxen sowie drei Poke-Bowls, frisch zubereitet und auch zum Mitnehmen.', pick: all => [...all.filter(p => p.anchor === 'bowls'), ...all.filter(p => p.anchor === 'sushi')] },
  { title: 'Unsere Bánh Mì', intro: 'Vier Varianten im knusprigen Baguette, mit hausgemachter Pate und frischem Gemüse.', pick: all => all.filter(p => p.anchor === 'banh-mi') },
  { title: 'Unsere Kaffees', intro: 'Vietnamesischer Kaffee, Eiskaffee und Caramel Kaffee Latte, im Winter dazu Biscoff und Tiramisu Kaffee.', pick: all => [...all.filter(p => ['Vietnamesischer Kaffee', 'Eiskaffee mit Milch', 'Caramel Kaffee Latte', 'Biscoff Kaffee', 'Tiramisu Kaffee', 'Biscoff Latte'].includes(p.name))] },
];
const allProducts: Product[] = menuGroups.flatMap(g => g.items.map(i => ({ ...i, group: g.title, anchor: g.id })));
export function CategoryProducts({ index }: { index: number }) {
  const [expanded, setExpanded] = useState(false);
  const lang = useLang();
  const t = useUI().category;
  const link = useLink();
  const set = productSets[index];
  if (!set) return null;
  const text = editorial[lang]?.products[index] ?? set;
  const items = set.pick(allProducts).map(item => ({ ...item, label: itemName(lang, item.name), description: itemDescription(lang, item.description), badge: groupText(lang, { id: item.anchor, title: item.group }).title.split(' · ')[0], price: formatPrice(lang, item.price) }));
  const textOnly = items.some(i => !menuImages[i.name]);
  const collapsible = items.length > 9;
  return <section className="section section--lg" id="sorten" aria-labelledby="sorten-title">
    <div className="sec-head"><div className="sec-head__text"><h2 id="sorten-title" className="t-title">{text.title}</h2><p>{text.intro}</p></div><a className="btn btn--line" href={link(`/speisekarte/#${items[0]?.anchor ?? ''}`)}>{t.fullMenu}</a></div>
    <ul className={`product-grid${textOnly ? ' product-grid--text' : ''}${collapsible && !expanded ? ' is-collapsed' : ''}`}>
      {items.map(item => <li key={item.group + item.name}>{textOnly
        ? <div className="product product--text"><span className="mono">{item.badge}</span><h3 className="t-card">{item.label}</h3>{item.description && <p>{item.description}</p>}<span className="product__price">{item.price}</span></div>
        : <div className="product"><div className="product__media">{menuImages[item.name] ? <ResponsiveImage src={`/images/${menuImages[item.name]}`} alt={item.label} loading="lazy" width={1280} height={720} sizes="(max-width: 1024px) 50vw, 33vw" /> : <span className="product__placeholder" aria-hidden="true">MONOCHA</span>}<span className="product__badge">{item.badge}</span></div><div className="product__body"><h3 className="t-card">{item.label}</h3><span className="product__price">{item.price}</span></div></div>}
      </li>)}
    </ul>
    {collapsible && <div className="grid-actions"><button className="btn btn--line" type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? t.showLess : t.showAll(items.length)}</button></div>}
  </section>;
}

const faqPaths = ['/bubble-tea/', '/matcha/', '/sushi/', '/banh-mi/', '/kaffee/'];
/** FAQ per category page in every language, keyed by the page's address; used for FAQPage structured data. */
export const categoryFaqs: Record<string, { question: string; answer: string }[]> = Object.fromEntries(langs.flatMap(lang => faqPaths.map((path, i) => [localize(lang, path), storyIn(lang, i)?.questions ?? []])));
const relatedPosts: ({ slug: string; label: string } | null)[] = [
  { slug: 'bubble-tea-heidenheim', label: 'Bubble Tea in Heidenheim: Sorten, Toppings und Preise' },
  { slug: 'matcha-heidenheim', label: 'Matcha in Heidenheim: welche Sorte passt zu dir?' },
  { slug: 'sushi-heidenheim', label: 'Sushi in Heidenheim: Maki, Inside-Out und Poke-Bowls' },
  null,
  { slug: 'vietnamesischer-kaffee', label: 'Vietnamesischer Kaffee: Was ist Cà phê sữa đá?' },
];

function ImageFigure({ photo, className = '' }: { photo: EditorialPhoto; className?: string }) {
  return <figure className={className}><ResponsiveImage src={`/images/${photo.image}`} alt={photo.alt} width="1067" height="1600" loading="lazy" sizes="(max-width: 1024px) 100vw, 50vw" /></figure>;
}

export default function CategoryEditorial({ index }: { index: number }) {
  const lang = useLang();
  const t = useUI().category;
  const link = useLink();
  const story = storyIn(lang, index);
  if (!story) return null;
  const related = relatedPosts[index];
  const relatedLabel = editorial[lang]?.related[index] ?? related?.label;
  return <>
    <section className="section" aria-labelledby="gallery-title">
      <div className="sec-head"><div className="sec-head__text"><h2 id="gallery-title" className="t-title">{story.galleryHeading}</h2><p>{story.galleryCopy}</p></div></div>
      <ul className="gallery-3">{story.photos.map(photo => <li key={photo.image} className="story-card"><ResponsiveImage src={`/images/${photo.image}`} alt={photo.alt} width="1067" height="1600" loading="lazy" sizes="(max-width: 760px) 80vw, 33vw" /><div className="story-card__bar"><span className="t-card">{photo.caption}</span></div></li>)}</ul>
    </section>
    <section className="section section--lg split" aria-labelledby="feature-title">
      <ImageFigure photo={story.feature.photo} className="feature-img feature-img--tall" />
      <div className="split__copy"><h2 id="feature-title" className="t-title">{story.feature.heading}</h2><div className="rte">{story.feature.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>{index === 1 && <a className="btn" href={link('/bubble-tea/')}>{t.discoverBubbleTea}</a>}</div>
    </section>
    <section className="section section--lg qa" aria-labelledby="qa-title">
      <div><h2 id="qa-title" className="t-title-md">{t.goodToKnow}</h2><div className="qa__more"><span className="mono">{related ? t.moreInBlog : t.onTheMenu}</span>{related ? <a href={link(`/blog/${related.slug}/`)}>{relatedLabel}</a> : <a href={link('/speisekarte/#banh-mi')}>{t.banhMiMenu}</a>}</div></div>
      <div className="faq-box"><CategoryFAQ items={story.questions} /></div>
    </section>
  </>;
}

export function AboutEditorial() {
  const a = aboutText[useLang()];
  const link = useLink();
  return <>
    <section className="section section--lg split split--top" aria-labelledby="about-intro-title">
      <h2 id="about-intro-title" className="t-title">{a.introTitle}</h2>
      <div className="rte" style={{ fontSize: 17, lineHeight: 1.65 }}>{a.introText.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
    </section>
    <section className="section split split--flip" aria-labelledby="about-pair-title">
      <div className="pair-media"><ImageFigure photo={{ image: 'guests-counter.jpg', ...a.pairPhotos[0] }} /><ImageFigure photo={{ image: 'place-guests-lav.jpg', ...a.pairPhotos[1] }} /></div>
      <div className="split__copy"><h2 id="about-pair-title" className="t-title">{a.pairTitle}</h2><div className="rte"><p>{a.pairText}</p></div></div>
    </section>
    <section className="section section--lg split" aria-labelledby="about-care-title">
      <ImageFigure photo={{ image: 'team-counter.jpg', ...a.carePhoto }} className="feature-img feature-img--tall" />
      <div className="split__copy"><h2 id="about-care-title" className="t-title">{a.careTitle}</h2><div className="rte">{a.careText.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div><a className="btn" href={link('/speisekarte/')}>{a.careCta}</a></div>
    </section>
    <section className="visit visit--inset" aria-labelledby="about-visit-title">
      <div><h2 id="about-visit-title" className="t-title">{a.visitTitle}</h2><dl className="visit__facts"><div><dt>{a.address}</dt><dd>Schloss Arkaden<br />Karlstraße 12<br />89518 Heidenheim an der Brenz</dd></div><div><dt>{a.hoursTitle}</dt><dd className="hours"><span>{a.days}</span><span>09:30 – 19:00</span><span>{a.sunday}</span><span>{a.closed}</span></dd></div></dl><div className="actions"><MapsCTA /><a className="btn btn--line" href="https://www.instagram.com/monocha.heidenheim/" target="_blank" rel="noopener noreferrer">Instagram</a></div></div>
      <figure className="feature-img" style={{ aspectRatio: '3 / 2' }}><ResponsiveImage src="/redesign/ueber-monocha/about-counter-hero.webp" alt={a.visitAlt} width={1467} height={2200} loading="lazy" sizes="(max-width: 1024px) 100vw, 45vw" /></figure>
    </section>
  </>;
}
