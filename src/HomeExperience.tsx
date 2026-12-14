import React, { useEffect, useRef, useState } from 'react';
import ResponsiveImage from './ResponsiveImage';
import type { BlogPost } from './blogData';
import { homeHeroSizes } from './imageWidths';
import { Instagram, Pin } from './icons';
import { instagramUrl, mapsDirectionsUrl } from './categories';
import { menuGroups } from './MenuPage';
import { formatPrice, useLang, useLink } from './i18n';
import { useUI, type Rich } from './content/ui';
import { itemName } from './content/menu';

export function PostCard({ post }: { post: BlogPost }) {
  const href = useLink()(`/blog/${post.slug}/`);
  const readMore = useUI().blogUi.readMore;
  return <article className="post-card">
    <a className="post-card__media" href={href} tabIndex={-1} aria-hidden="true"><ResponsiveImage src={post.image.startsWith('/') ? post.image : `/images/${post.image}`} alt={post.alt} width={1067} height={1600} loading="lazy" sizes="(max-width: 760px) 100vw, 33vw" /></a>
    <span className="mono">{post.category}</span>
    <h3 className="t-card"><a href={href}>{post.title}</a></h3>
    <p>{post.description}</p>
    <a className="link" href={href} aria-label={`${readMore}: ${post.title}`}>{readMore}</a>
  </article>;
}

/* Homepage: five sections, approved photos in public/images/home/. */
const photo = (path: string) => `/images/home/${path}`;

/** A paragraph whose links ([base path, text]) point into the current language. */
function RichText({ parts }: { parts: Rich }) {
  const link = useLink();
  return <>{parts.map((part, i) => typeof part === 'string' ? part : <a key={i} href={link(part[0])}>{part[1]}</a>)}</>;
}

function Hero() {
  const t = useUI();
  return <section className="home-hero" aria-labelledby="home-title">
    <div className="home-hero__text">
      <div className="home-hero__copy">
        <h2 id="home-title" className="home-hero__title">MONOCHA</h2>
        <p className="home-hero__address"><span>Schloss Arkaden · Karlstraße 12</span> <span>89518 Heidenheim an der Brenz</span></p>
      </div>
      <div className="home-hero__actions">
        <a className="btn" href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer"><Pin />{t.route}<span className="sr-only">{t.routeMaps}</span></a>
        <a className="home-hero__ig" href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={t.instagramLabel}><Instagram /></a>
      </div>
    </div>
    <div className="home-hero__media">
      <ResponsiveImage src={photo('01-hero/hero-matcha.jpg')} alt={t.homePage.heroAlt} width={1080} height={1350} loading="eager" fetchPriority="high" sizes={homeHeroSizes} />
    </div>
  </section>;
}

/** Welcome text with the page's H1, right after the hero (SEO copy, in MONOCHA's own words). */
function Intro() {
  const t = useUI().homePage;
  return <section className="home-intro" aria-labelledby="home-h1">
    <p className="home-intro__display">{t.introDisplay}</p>
    <h1 id="home-h1" className="home-intro__title">{t.introH1}</h1>
    <p className="home-intro__text"><RichText parts={t.intro} /></p>
  </section>;
}

// Matchasome-style collage: Matcha large on the left, Bubble Tea over Bánh mì in the middle,
// Kaffee tall on the right (each slot sets its own crop in site.css). Stacked on phones.
const collections = [
// Title and alt text come from content/ui.ts in the same order.
  { slot: 'matcha', href: '/matcha/', image: '02-collections/matcha.jpg' },
  { slot: 'bubble-tea', href: '/bubble-tea/', image: '02-collections/bubble-tea.jpg' },
  { slot: 'kaffee', href: '/kaffee/', image: '02-collections/kaffee.jpg' },
  { slot: 'banh-mi', href: '/banh-mi/', image: '02-collections/banh-mi.jpg' },
];

function Collections() {
  const t = useUI().homePage;
  const link = useLink();
  return <section className="home-collections" aria-labelledby="collections-title">
    <div className="home-head">
      <h2 id="collections-title" className="home-h2">{t.collectionsTitle}</h2>
      <a className="btn btn--line" href={link('/speisekarte/')}>{t.toMenu}</a>
    </div>
    <ul className="home-collage">{collections.map((item, i) => <li key={item.href} className={`home-collage__item home-collage__item--${item.slot}`}><a className="home-collection" href={link(item.href)}>
      <ResponsiveImage src={photo(item.image)} alt={t.collections[i].alt} width={1600} height={1600} loading="lazy" sizes="(max-width: 760px) 100vw, 40vw" />
      <h3 className="home-collection__label">{t.collections[i].title}</h3>
    </a></li>)}</ul>
  </section>;
}

/* No reliable match to a menu item, so every cup carries the neutral label "Bubble Tea" and no price. */
// Matched to the menu by what is visible in each cup; name, price and menu section come
// from menuGroups, so a renamed or removed menu item fails the build instead of showing stale data.
const drinks = [
// Alt text comes from content/ui.ts in the same order.
  { image: '03-essentials/drink-01.png', name: 'Matcha Erdbeer' },
  { image: '03-essentials/drink-02.png', name: 'Taro Dream Milk Tea' },
  { image: '03-essentials/drink-03.png', name: 'Brown Sugar Milk Tea' },
  { image: '03-essentials/drink-04.png', name: 'Mango Paradise Milk Tea' },
].map(drink => {
  const group = menuGroups.find(g => g.items.some(item => item.name === drink.name));
  const item = group?.items.find(entry => entry.name === drink.name);
  if (!group || !item) throw new Error(`Bubble Tea "${drink.name}" fehlt in der Speisekarte`);
  const [medium, large] = item.price.replace(/\s*€$/, '').split(' / ');
  return { ...drink, href: `/speisekarte/#${group.id}`, price: large ? `M ${medium} € · L ${large} €` : item.price };
});
function Essentials() {
  // On narrow screens the row scrolls sideways (swipe); then it takes keyboard focus too.
  const row = useRef<HTMLUListElement>(null);
  const lang = useLang();
  const t = useUI().homePage;
  const link = useLink();
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    const element = row.current;
    if (!element) return;
    const update = () => setScrollable(element.scrollWidth > element.clientWidth + 2);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section className="home-essentials" aria-labelledby="essentials-title">
    <div className="home-head">
      <h2 id="essentials-title" className="home-h2">{t.essentialsTitle}</h2>
      <a className="btn btn--line" href={link('/speisekarte/#milchtee')}>{t.allMilkTeas}</a>
    </div>
    <ul ref={row} className="home-drinks" tabIndex={scrollable ? 0 : undefined} aria-label={scrollable ? t.scrollable : undefined}>
      {drinks.map((drink, i) => <li className="home-drink" key={drink.image}><a href={link(drink.href)}>
        <span className="home-drink__media"><ResponsiveImage src={photo(drink.image)} alt={t.drinkAlts[i]} width={1122} height={1402} loading="lazy" sizes="(max-width: 760px) 74vw, 23vw" /></span>
        <span className="home-drink__title">{itemName(lang, drink.name)}</span>
        <span className="home-drink__price">{formatPrice(lang, drink.price)}</span>
      </a></li>)}
    </ul>
  </section>;
}

// Title, alt and text come from content/ui.ts in the same order.
const featureImages = ['04-features/01-handwerk.jpg', '04-features/02-kreationen.jpg', '04-features/03-auszeit.jpg'];
type FeatureItem = { title: string; alt: string; text: string; image: string };
/* Petrol cards with the photo set inside a thin frame, a lime number instead of a plus
   button, and the copy always visible (Matchasome uses black cards that expand). */
function Feature({ item, index }: { item: FeatureItem; index: number }) {
  return <li className="home-feature">
    <div className="home-feature__media"><ResponsiveImage src={photo(item.image)} alt={item.alt} width={1400} height={1400} loading="lazy" sizes="(max-width: 760px) 100vw, 33vw" /></div>
    <div className="home-feature__body">
      <div className="home-feature__top">
        <h3 className="home-feature__title">{item.title}</h3>
        <span className="home-feature__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <p>{item.text}</p>
    </div>
  </li>;
}
function Features() {
  const t = useUI().homePage;
  return <section className="home-features" aria-labelledby="features-title">
    <div className="home-head home-head--stack">
      <h2 id="features-title" className="home-h2">{t.featuresTitle}</h2>
      <p>{t.featuresIntro}</p>
    </div>
    <ul className="home-features__grid">{featureImages.map((image, index) => <Feature key={image} item={{ ...t.features[index], image }} index={index} />)}</ul>
  </section>;
}

function Brand() {
  const t = useUI().homePage;
  const link = useLink();
  return <section className="home-brand" aria-labelledby="brand-title">
    <div className="home-brand__media"><ResponsiveImage src={photo('05-brand/wide-lifestyle.jpg')} alt={t.brandAlt} width={2400} height={1350} loading="lazy" sizes="100vw" /></div>
    <div className="home-brand__body">
      <h2 id="brand-title" className="home-brand__title">{t.brandTitle}</h2>
      <div><p>{t.brandLine}</p><a className="btn" href={link('/ueber-monocha/')}>{t.moreAbout}</a></div>
    </div>
  </section>;
}

export default function HomeExperience() {
  return <div className="home"><Hero /><Intro /><Collections /><Essentials /><Features /><Brand /></div>;
}
