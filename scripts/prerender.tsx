import React from 'react';
import sharp from 'sharp';
import { parseHTML } from 'linkedom';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { renderToString } from 'react-dom/server';
import { loadEnv } from 'vite';
import App, { pages, type Page } from '../src/App';
import { blogPostsIn } from '../src/blogData';
import { isGermanOnly, langs, localize, ogLocales } from '../src/i18n';
import { ui } from '../src/content/ui';
import { localFaq } from '../src/content/faq';
import { categoryFaqs } from '../src/CategoryEditorial';
import { homeHeroSizes, imageWidths } from '../src/imageWidths';
const template = await readFile('dist/index.html', 'utf8');
const configured = process.env.SITE_URL ?? loadEnv('production', process.cwd(), 'SITE_URL').SITE_URL;
let origin: string | undefined;
if (configured) {
  const url = new URL(configured);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) throw new Error('SITE_URL must be an HTTPS origin without path, query or credentials');
  origin = url.origin;
}
const verification = process.env.GOOGLE_SITE_VERIFICATION ?? loadEnv('production', process.cwd(), 'GOOGLE_SITE_VERIFICATION').GOOGLE_SITE_VERIFICATION;
if (process.argv.includes('--production') && !origin) throw new Error('Production requires SITE_URL in .env');
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const json = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
const organization = origin ? { '@type': 'Organization', '@id': `${origin}/#organization`, name: 'MONOCHA', url: origin + '/', logo: { '@type': 'ImageObject', url: `${origin}/images/brand-stacked.png` }, sameAs: ['https://www.instagram.com/monocha.heidenheim/'] } : undefined;
const heroes: Record<string, string> = {'/':'home/01-hero/hero-matcha.jpg','/bubble-tea/':'page-bubble-tea.jpg','/matcha/':'page-matcha.jpg','/sushi/':'page-sushi.jpg','/banh-mi/':'page-banh-mi.jpg','/kaffee/':'page-kaffee.jpg','/ueber-monocha/':'page-about.jpg'};
/** hreflang links for a page that exists in every language (all but Impressum and Datenschutz). */
const alternates = (base: string) => isGermanOnly(base) ? [] : [...langs.map(lang => ({ hreflang: lang, href: origin + localize(lang, base) })), { hreflang: 'x-default', href: origin + base }];
const sitemapImages = new Map<string,{path:string;caption:string}[]>();
const notFoundPage: Page = { path: '/404/', base: '/404/', lang: 'de', title: 'Seite nicht gefunden | MONOCHA', description: 'Diese Seite gibt es nicht.' };
for (const page of [...pages, notFoundPage]) {
  const notFound = page.path === '/404/';
  const { base, lang } = page;
  const posts = blogPostsIn(lang);
  const post = posts.find(item => base === `/blog/${item.slug}/`);
  const markup = renderToString(<App path={page.path} />);
  const { document } = parseHTML(markup);
  const redesigned = document.querySelector('.redesign-page');
  sitemapImages.set(page.path, [...document.querySelectorAll('main img')].map(img=>({path:img.getAttribute('src') ?? '',caption:img.getAttribute('alt') ?? ''})).filter((img,index,all)=>img.path.startsWith('/') && Boolean(img.caption.trim()) && all.findIndex(other=>other.path===img.path)===index));
  const currentHero = redesigned?.querySelector('img[fetchPriority="high"], img[fetchpriority="high"]')?.getAttribute('src');
  const renderedFaq = redesigned ? [...redesigned.querySelectorAll('.faq-item')].map(item => ({ question: item.querySelector('.faq-q')?.textContent?.trim() ?? '', answer: item.querySelector('.faq-a')?.textContent?.trim() ?? '' })).filter(item=>item.question && item.answer) : categoryFaqs[page.path];
  const imageFile = post?.image ?? heroes[base] ?? 'IMG_1830.jpg';
  const at = (path: string) => origin + localize(lang, path);
  const canonical = origin && !notFound ? `${origin}${page.path}` : undefined;
  const imagePath = currentHero ?? (imageFile.startsWith('/') ? imageFile : `/images/${imageFile}`);
  const imageUrl = origin ? `${origin}${imagePath}` : undefined;
  const imageMeta = await sharp(`dist${imagePath}`).metadata();
  const imageAlt = document.querySelector('main img')?.getAttribute('alt') ?? post?.alt ?? 'MONOCHA in Heidenheim';
  const meta = `${verification && page.path === '/' ? `<meta name="google-site-verification" content="${escape(verification)}">` : ''}<meta name="description" content="${escape(page.description)}"><meta name="robots" content="${notFound || !origin ? 'noindex, follow' : 'index, follow, max-image-preview:large'}"><meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}"><meta property="og:type" content="${post ? 'article' : 'website'}"><meta property="og:locale" content="${ogLocales[lang]}">${isGermanOnly(base) || notFound ? '' : langs.filter(other => other !== lang).map(other => `<meta property="og:locale:alternate" content="${ogLocales[other]}">`).join('')}<meta property="og:site_name" content="MONOCHA"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(page.title)}"><meta name="twitter:description" content="${escape(page.description)}">${canonical ? `<link rel="canonical" href="${escape(canonical)}"><meta property="og:url" content="${escape(canonical)}"><meta property="og:image" content="${escape(imageUrl!)}"><meta property="og:image:alt" content="${escape(imageAlt)}"><meta property="og:image:width" content="${imageMeta.width}"><meta property="og:image:height" content="${imageMeta.height}"><meta name="twitter:image" content="${escape(imageUrl!)}"><meta name="twitter:image:alt" content="${escape(imageAlt)}">${alternates(base).map(link => `<link rel="alternate" hreflang="${link.hreflang}" href="${escape(link.href)}">`).join('')}` : ''}`;
  const schema = post ? { '@type':'BlogPosting', '@id':`${canonical}#article`, headline:post.title, description:post.description, image:imageUrl, mainEntityOfPage:canonical, inLanguage:lang, author:organization, publisher:organization } : { '@type':base === '/blog/' ? 'CollectionPage' : base === '/ueber-monocha/' ? 'AboutPage' : 'WebPage', '@id':canonical, name:page.title,description:page.description,url:canonical,inLanguage:lang,isPartOf:{'@id':`${origin}/#website`}, ...(base === '/blog/' ? {hasPart:posts.map(item=>({'@type':'BlogPosting',headline:item.title,url:at(`/blog/${item.slug}/`)}))} : {}) };
  const crumbItems = [{'@type':'ListItem',position:1,name:ui[lang].home,item:at('/')}, ...(post ? [{'@type':'ListItem',position:2,name:'Blog',item:at('/blog/')},{'@type':'ListItem',position:3,name:post.title,item:canonical}] : [{'@type':'ListItem',position:2,name:page.title,item:canonical}])];
  const graph: unknown[] = [schema];
  // The local FAQ sits above the footer on every page; only the homepage marks it up.
  if (base === '/' && !notFound) graph.push({'@type':'FAQPage','@id':`${canonical}#faq`,mainEntity:localFaq[lang].items.map(f=>({'@type':'Question',name:f.question,acceptedAnswer:{'@type':'Answer',text:f.answer}}))});
  if (renderedFaq?.length) graph.push({'@type':'FAQPage','@id':`${canonical}#faq`,mainEntity:renderedFaq.map(f=>({'@type':'Question',name:f.question,acceptedAnswer:{'@type':'Answer',text:f.answer}}))});
  if (base === '/') graph.push(organization, {'@type':['CafeOrCoffeeShop','Restaurant'],'@id':`${origin}/#restaurant`,name:'MONOCHA',url:at('/'),image:`${origin}/images/home/04-features/03-auszeit.jpg`,servesCuisine:['Bubble Tea','Matcha','Sushi','Kaffee','Asiatisch'],priceRange:'€',hasMenu:at('/speisekarte/'),address:{'@type':'PostalAddress',streetAddress:'Karlstraße 12 (Schloss Arkaden)',postalCode:'89518',addressLocality:'Heidenheim an der Brenz',addressCountry:'DE'},openingHoursSpecification:[{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],opens:'09:30',closes:'19:00'}],hasMap:'https://www.google.com/maps/search/?api=1&query=MONOCHA%20Karlstra%C3%9Fe%2012%20Heidenheim',sameAs:['https://www.instagram.com/monocha.heidenheim/'],parentOrganization:{'@id':`${origin}/#organization`}}, {'@type':'WebSite','@id':`${origin}/#website`,url:origin+'/',name:'MONOCHA',inLanguage:langs,publisher:{'@id':`${origin}/#organization`}});
  if (base !== '/' && !notFound) graph.push({'@type':'BreadcrumbList',itemListElement:crumbItems});
  const structuredData = canonical ? `<script type="application/ld+json">${json({'@context':'https://schema.org','@graph':graph})}</script>` : '';
  const hero = post?.image ?? heroes[base];
  const preload = currentHero || hero?.startsWith('/') ? `<link rel="preload" as="image" href="${escape(currentHero ?? hero!)}" fetchpriority="high">` : hero ? `<link rel="preload" as="image" href="/images/${hero}" imagesrcset="${imageWidths(hero).map(width=>`/images/responsive/${hero.slice(0,-4)}-${width}.webp ${width}w`).join(', ')}" imagesizes="${base === '/' ? homeHeroSizes : '(max-width: 1024px) 100vw, 50vw'}" fetchpriority="high">` : '';
  const html = template.replace('<html lang="de">', `<html lang="${lang}">`).replace('<title>MONOCHA</title>', `<title>${escape(page.title)}</title>`).replace('<!--seo-->', meta + structuredData + preload).replace('<!--app-->', markup);
  const directory = `dist${page.path}`;
  await mkdir(directory, { recursive: true });
  await writeFile(notFound ? 'dist/404.html' : `${directory}index.html`, html);
}
const priority = (base: string) => base === '/' ? '1.0' : base === '/speisekarte/' ? '0.9' : isGermanOnly(base) ? '0.2' : '0.7';
const sitemapEntry = (p: Page) => `<url><loc>${escape(origin + p.path)}</loc>${alternates(p.base).map(link => `<xhtml:link rel="alternate" hreflang="${link.hreflang}" href="${escape(link.href)}"/>`).join('')}${(sitemapImages.get(p.path) ?? []).map(img=>`<image:image><image:loc>${escape(origin + img.path)}</image:loc><image:caption>${escape(img.caption)}</image:caption></image:image>`).join('')}<changefreq>${p.base === '/' || p.base === '/speisekarte/' ? 'weekly' : 'monthly'}</changefreq><priority>${priority(p.base)}</priority></url>`;
if (origin) await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${pages.map(sitemapEntry).join('')}</urlset>`);
await writeFile('dist/robots.txt', `User-agent: *\n${origin ? 'Allow: /' : 'Disallow: /'}\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`);
const hostname = origin ? new URL(origin).hostname : undefined;
const rules = ['# Apache / LiteSpeed (Hostinger shared hosting)', 'Options -Indexes -MultiViews', 'DirectoryIndex index.html', 'ErrorDocument 404 /404.html', '<IfModule mod_rewrite.c>', 'RewriteEngine On', 'RewriteRule (^|/)\\. - [F,L]', 'RewriteRule ^(?:src|scripts|analysis|node_modules)(?:/|$) - [F,L]', ...(origin ? [`RewriteCond %{HTTPS} !=on [OR]`, `RewriteCond %{HTTP_HOST} !^${hostname!.replace(/\./g,'\\.')}$ [NC]`, `RewriteRule ^ ${origin}%{REQUEST_URI} [R=301,L,NE]`] : []), 'RewriteRule ^blog/bowls-sushi-heidenheim/?$ /blog/sushi-heidenheim/ [R=301,L]', 'RewriteRule ^getraenke/?$ /bubble-tea/ [R=301,L]', 'RewriteRule ^bowls-sushi/?$ /sushi/ [R=301,L]', 'RewriteRule ^blog/was-ist-banh-mi/?$ /banh-mi/ [R=301,L]', 'RewriteCond %{THE_REQUEST} \\s/+(.*/)?index\\.html[\\s?] [NC]', 'RewriteRule ^(.*/)?index\\.html$ /$1 [R=301,L]', '</IfModule>', '<IfModule mod_headers.c>', 'Header always set X-Content-Type-Options "nosniff"', 'Header always set Referrer-Policy "strict-origin-when-cross-origin"', '<FilesMatch "\\.html$">', 'Header set Cache-Control "no-cache"', '</FilesMatch>', '<FilesMatch "\\.(?:webp|jpg|png|ico|woff2)$">', 'Header set Cache-Control "public, max-age=2592000"', '</FilesMatch>', '</IfModule>', '<IfModule mod_expires.c>', 'ExpiresActive On', 'ExpiresByType text/css "access plus 1 year"', 'ExpiresByType application/javascript "access plus 1 year"', '</IfModule>', '<IfModule mod_deflate.c>', 'AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml text/xml application/xml', '</IfModule>'];
await writeFile('dist/.htaccess', rules.join('\n')+'\n');
console.log(`Prerendered ${pages.length} pages (${langs.map(l => `${l.toUpperCase()} ${pages.filter(p => p.lang === l).length}`).join(', ')}) + 404. ${origin ? 'Canonical, schema, sitemap and Hostinger rules generated.' : 'Preview is noindex; set SITE_URL before deployment.'}`);


