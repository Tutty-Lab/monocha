import React, { useEffect, useRef, useState } from 'react';
import MenuPage from './MenuPage';
import RedesignPage, { hasRedesign } from './RedesignPage';
import MapsCTA from './MapsCTA';
import HomeVisit from './HomeVisit';
import MotionDirector from './MotionDirector';
import HomeExperience from './HomeExperience';
import CategoryFAQ from './CategoryFAQ';
import { localFaq } from './content/faq';
import StoryFilm from './StoryFilm';
import BrandLogo from './BrandLogo';
import { BlogIndex, BlogArticle } from './Blog';
import { blogPosts, blogPostsIn } from './blogData';
import CategoryEditorial, { AboutEditorial, CategoryProducts } from './CategoryEditorial';
import { Impressum, Datenschutz } from './Legal';
import CookieBanner, { InstagramFloating, openCookieSettings } from './CookieBanner';
import { categories, categoriesIn, instagramUrl, mapsDirectionsUrl } from './categories';
import { PageHero, Photo } from './Layout';
import { ArrowRight, Burger, Instagram, Pin } from './icons';
import { LangContext, isGermanOnly, langNames, langs, localize, splitPath, useLang, useLink, type Lang } from './i18n';
import { useUI } from './content/ui';
import { pageMeta } from './content/pages';
import { aboutText } from './content/editorial';

export type Page = { path: string; base: string; lang: Lang; title: string; description: string };
/** Every prerendered page: German at the root, English under /en/, Vietnamese under /vi/.
 *  Impressum and Datenschutz exist in German only. */
export const pages: Page[] = langs.flatMap(lang => {
  const meta = pageMeta[lang];
  const fixed = Object.keys(meta).map(base => ({ base, ...meta[base] }));
  const posts = blogPostsIn(lang).map(post => ({ base: `/blog/${post.slug}/`, title: post.metaTitle ?? `${post.title} | MONOCHA`, description: post.description }));
  // Order: home, categories, about, blog, posts, menu, legal (as before).
  const ordered = [...fixed.filter(page => page.base !== '/speisekarte/' && !isGermanOnly(page.base)), ...posts, ...fixed.filter(page => page.base === '/speisekarte/' || isGermanOnly(page.base))];
  return ordered.map(page => ({ ...page, lang, path: localize(lang, page.base) }));
});

function useNavItems() {
  const t = useUI();
  return [...categoriesIn(useLang()).map(c => ({ href: c.href, label: c.title })), { href: '/ueber-monocha/', label: t.about }, { href: '/blog/', label: t.blog }];
}
/** `base` is the current page without its language prefix; nav hrefs are base paths too. */
const isCurrent = (base: string, href: string) => href === '/blog/' ? base.startsWith('/blog/') : base === href;

/** DE · EN · VI: links to the same page in each language. A German-only page (Impressum,
 *  Datenschutz) offers the other languages' home pages instead. */
function LangSwitch({ base, className }: { base: string; className: string }) {
  const current = useLang();
  const t = useUI();
  return <nav className={className} aria-label={t.language}>{langs.map(lang => {
    const target = isGermanOnly(base) && lang !== 'de' ? localize(lang, '/') : localize(lang, base);
    return <a key={lang} href={target} hrefLang={lang} lang={lang} aria-current={lang === current ? 'true' : undefined}><span aria-hidden="true">{lang.toUpperCase()}</span><span className="sr-only">{langNames[lang]}</span></a>;
  })}</nav>;
}
/** Transparent with white text over a page's photo hero (`overHero`), cream once scrolled;
 *  solid cream on every other page. */
function Header({ base, overHero }: { base: string; overHero: boolean }) {
  const [open, setOpen] = useState(false);
  const t = useUI();
  const link = useLink();
  const navItems = useNavItems();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    document.addEventListener('keydown', escape);
    document.documentElement.classList.add('menu-open');
    panel.current?.querySelector('a')?.focus();
    return () => { document.removeEventListener('keydown', escape); document.documentElement.classList.remove('menu-open'); };
  }, [open]);
  return <>
    <header className={overHero ? 'site-header site-header--over' : 'site-header'}>
      <div className="header-bar">
        <a className="header-logo" href={link('/')} aria-label={t.homeLabel}><BrandLogo /></a>
        <nav className="nav" aria-label={t.mainNav}>{navItems.map(item => <a key={item.href} href={link(item.href)} aria-current={isCurrent(base, item.href) ? 'page' : undefined}>{item.label}</a>)}</nav>
        <div className="header-actions">
          <a className="header-chip" href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer"><Pin /><span>Schloss Arkaden<span className="sr-only">{t.onMaps}</span></span></a>
          <a className="header-cta" href={link('/speisekarte/')} aria-current={base === '/speisekarte/' ? 'page' : undefined}>{t.menuCard}</a>
          <LangSwitch base={base} className="lang-switch" />
          <a className="header-icon header-icon--ig" href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={t.instagramLabel}><Instagram /></a>
          <button ref={toggle} type="button" className="header-icon menu-toggle" aria-expanded={open} aria-controls="drawer" aria-label={open ? t.closeMenu : t.openMenu} onClick={() => setOpen(!open)}><Burger open={open} /></button>
        </div>
      </div>
    </header>
    <div id="drawer" className={open ? 'drawer is-open' : 'drawer'} inert={!open}>
      <div className="drawer__backdrop" onClick={() => setOpen(false)} />
      <div className="drawer__panel" ref={panel} role="dialog" aria-modal="true" aria-label={t.menuDialog}>
        <nav className="drawer__nav" aria-label={t.mobileNav}>{[...navItems, { href: '/speisekarte/', label: t.menuCard }].map(item => <a key={item.href} href={link(item.href)} aria-current={isCurrent(base, item.href) ? 'page' : undefined} onClick={() => setOpen(false)}>{item.label}<ArrowRight /></a>)}</nav>
        <div className="drawer__lang"><span className="mono">{t.language}</span><LangSwitch base={base} className="lang-switch lang-switch--drawer" /></div>
        <div className="drawer__foot"><a className="btn" href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">{t.route}</a><a className="btn btn--line" href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a></div>
      </div>
    </div>
  </>;
}

function Footer({ home = false }: { home?: boolean }) {
  const t = useUI();
  const link = useLink();
  const faq = localFaq[useLang()];
  return <footer className="site-footer">
    <section className="footer-faq qa" aria-labelledby="faq-title">
      <div>
        <h2 id="faq-title" className="t-title-md">{faq.title}</h2>
        <p className="footer-faq__intro">{faq.intro}</p>
        <div className="actions"><MapsCTA /><a className="btn btn--line" href={link('/speisekarte/')}>{t.menuCard}</a></div>
      </div>
      <div className="faq-box"><CategoryFAQ items={faq.items} /></div>
    </section>
    {home && <HomeVisit />}
    <div className="footer-main">
      <div className="footer-brand">
        <a className="footer-logo" href={link('/')} aria-label={t.homeLabel}><BrandLogo /></a>
        <h2 className="t-card">{t.stayInTouch}</h2>
        <a className="footer-cta" href={instagramUrl} target="_blank" rel="noopener noreferrer"><span>{t.follow}</span><span><ArrowRight /></span></a>
        <p>Schloss Arkaden, Karlstraße 12, 89518 Heidenheim an der Brenz<br />{t.hours}</p>
        <div className="footer-social"><a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a><a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" aria-label="Google Maps"><Pin /></a></div>
      </div>
      <div className="footer-cols">
        <nav className="footer-col" aria-label={t.footerMenu}><h2 className="t-card">{t.footerMenu}</h2><ul>{categoriesIn(useLang()).map(c => <li key={c.href}><a href={link(c.href)}>{c.title}</a></li>)}<li><a href={link('/speisekarte/')}>{t.menuCard}</a></li></ul></nav>
        <nav className="footer-col" aria-label={t.aboutNav}><h2 className="t-card">{t.about}</h2><ul><li><a href={link('/ueber-monocha/')}>{t.ourStory}</a></li><li><a href={link('/blog/')}>{t.blog}</a></li><li><a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a></li><li><a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">{t.route}</a></li></ul></nav>
        <nav className="footer-col" aria-label={t.legalNav}><h2 className="t-card">{t.infos}</h2><ul><li><a href="/impressum/" hrefLang="de">{t.imprint}</a></li><li><a href="/datenschutz/" hrefLang="de">{t.privacy}</a></li><li><button type="button" onClick={openCookieSettings}>{t.cookieSettings}</button></li></ul></nav>
      </div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} MONOCHA</span><span>Made by <a href="https://tuttylab.vn" target="_blank" rel="noopener">TUTTYLAB</a></span></div>
  </footer>;
}

function CategoryPage({ index }: { index: number }) {
  const t = useUI();
  const link = useLink();
  const all = categoriesIn(useLang());
  const c = all[index];
  return <>
    <PageHero image={c.hero} alt={c.alt} crumbs={[{ href: link('/'), label: t.home }, { label: c.title }]}>
      <h1 className="t-hero">{c.h1}</h1>
      <div className="rte"><p>{c.body}</p></div>
      <div className="actions"><a className="btn" href="#sorten">{t.varieties}</a></div>
    </PageHero>
    <div className="sheet sheet--overlap">
      <CategoryProducts index={index} />
      <CategoryEditorial index={index} />
      <section className="section" aria-labelledby="more-title">
        <div className="sec-head"><h2 id="more-title" className="t-title">{t.more}</h2><a className="btn btn--line" href={link('/speisekarte/')}>{t.menuCard}</a></div>
        <div className="more-grid">{all.filter((_, i) => i !== index).map(item => <a className="cat-card" href={link(item.href)} key={item.href}><Photo image={item.image} alt={item.alt} sizes="(max-width: 760px) 100vw, 25vw" /><h3 className="label">{item.title}</h3></a>)}</div>
      </section>
    </div>
  </>;
}

function About() {
  const t = useUI();
  const link = useLink();
  const lang = useLang();
  const a = aboutText[lang];
  return <>
    <PageHero image="page-about.jpg" alt={a.heroAlt} crumbs={[{ href: link('/'), label: t.home }, { label: t.about }]}>
      <h1 className="t-hero">{a.h1}</h1>
      <div className="rte"><p>{a.heroText}</p></div>
    </PageHero>
    <div className="sheet sheet--overlap">
      <section className="section section--lg split" aria-labelledby="about-team-title">
        <figure className="film"><StoryFilm name="team-owner" label={a.teamFilm} /></figure>
        <div className="split__copy">
          <h2 id="about-team-title" className="t-title">{a.teamTitle}</h2>
          <div className="rte">{a.teamText.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
          <a className="btn" href={instagramUrl} target="_blank" rel="noopener noreferrer">{a.teamCta}</a>
        </div>
      </section>
      <section className="section" aria-labelledby="about-categories-title">
        <div className="sec-head"><h2 id="about-categories-title" className="t-title">{a.categoriesTitle}</h2></div>
        <div className="link-cards">{categoriesIn(lang).map(c => <a className="outline-card" href={link(c.href)} key={c.href}><h3 className="t-card">{c.title}</h3><p>{c.text}</p><ArrowRight /></a>)}</div>
      </section>
      <AboutEditorial />
    </div>
  </>;
}

function NotFound() {
  const t = useUI();
  const link = useLink();
  return <section className="not-found"><h1 className="t-hero">{t.notFoundTitle}</h1><p>{t.notFoundText}</p><div className="actions"><a className="btn" href={link('/')}>{t.toHome}</a><a className="btn btn--line" href={link('/speisekarte/')}>{t.menuCard}</a></div></section>;
}

export default function App({ path }: { path: string }) {
  const { lang, base } = splitPath(path);
  // Impressum and Datenschutz have no /en/ or /vi/ version: those addresses show "not found".
  const known = !(lang !== 'de' && isGermanOnly(base));
  const index = known ? categories.findIndex(c => c.href === base) : -1;
  const post = blogPosts.find(item => base === `/blog/${item.slug}/`);
  const redesigned = lang === 'de' && hasRedesign(base);
  const heroPage = redesigned || base === '/' || index >= 0 || base === '/ueber-monocha/' || Boolean(post);
  const content = !known ? <NotFound />
    : base === '/' ? <HomeExperience />
    : redesigned ? <RedesignPage base={base} />
    : base === '/speisekarte/' ? <MenuPage />
    : index >= 0 ? <CategoryPage index={index} />
    : base === '/ueber-monocha/' ? <About />
    : base === '/impressum/' ? <Impressum />
    : base === '/datenschutz/' ? <Datenschutz />
    : base === '/blog/' ? <BlogIndex />
    : post ? <BlogArticle slug={post.slug} />
    : <NotFound />;
  return <LangContext.Provider value={lang}>
    <SkipLink />
    <MotionDirector />
    <Header base={base} overHero={heroPage} />
    <main id="main" className={heroPage ? 'page-main page-main--hero' : 'page-main'}>{content}</main>
    <Footer home={base === '/'} />
    <MapsCTA floating />
    <InstagramFloating />
    <CookieBanner />
  </LangContext.Provider>;
}

function SkipLink() {
  return <a className="skip-link" href="#main">{useUI().skip}</a>;
}
