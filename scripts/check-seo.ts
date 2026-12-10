import { readFile, access } from 'node:fs/promises';
import { parseHTML } from 'linkedom';
import { pages } from '../src/App';
import { isGermanOnly, langs, localize } from '../src/i18n';
const errors: string[] = [];
const titles = new Set<string>(), descriptions = new Set<string>();
const production = process.argv.includes('--production');
const assert = (ok: unknown, message: string) => { if (!ok) errors.push(message); };
let checkedLinks = 0;
for (const page of pages) {
  const { document } = parseHTML(await readFile(`dist${page.path}index.html`, 'utf8'));
  const title = document.title;
  const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
  assert(title && !titles.has(title), `${page.path}: missing/duplicate title`); titles.add(title);
  assert(description && !descriptions.has(description), `${page.path}: missing/duplicate description`); descriptions.add(description ?? '');
  // Google cuts longer snippets: titles at about 60 characters, descriptions at about 155.
  assert([...title].length <= 60, `${page.path}: title longer than 60 characters`);
  assert([...(description ?? '')].length <= 155, `${page.path}: description longer than 155 characters`);
  assert(document.documentElement.lang === page.lang, `${page.path}: language`);
  // Every page links to its own address in each language (DE · EN · VI switch).
  if (!isGermanOnly(page.base)) for (const lang of langs) assert(document.querySelector(`.lang-switch a[lang="${lang}"][href="${localize(lang, page.base)}"]`), `${page.path}: language switch to ${lang}`);
  assert(document.querySelectorAll('h1').length === 1, `${page.path}: H1 count`);
  assert(document.querySelector('main')?.textContent!.length! > 300, `${page.path}: prerendered content`);
  if (production) {
    assert(canonical?.startsWith('https://') && new URL(canonical).pathname === page.path, `${page.path}: canonical`);
    assert(!document.querySelector('meta[name="robots"]')?.getAttribute('content')?.includes('noindex'), `${page.path}: noindex`);
    assert(document.querySelector('meta[property="og:image"]')?.getAttribute('content')?.startsWith('https://'), `${page.path}: OG image`);
    assert(document.querySelector('script[type="application/ld+json"]'), `${page.path}: schema missing`);
    const hreflangs = [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(link => `${link.getAttribute('hreflang')} ${new URL(link.getAttribute('href')!).pathname}`);
    const expected = isGermanOnly(page.base) ? [] : [...langs.map(lang => `${lang} ${localize(lang, page.base)}`), `x-default ${page.base}`];
    assert(hreflangs.join() === expected.join(), `${page.path}: hreflang`);
  }
  for (const node of document.querySelectorAll('script[type="application/ld+json"]')) {
    try { const data = JSON.parse(node.textContent!); assert(data['@context'] === 'https://schema.org', `${page.path}: schema context`); assert(!node.textContent!.includes('undefined'), `${page.path}: undefined schema`); } catch { errors.push(`${page.path}: invalid JSON-LD`); }
  }
  for (const image of document.querySelectorAll('img')) {
    assert(image.hasAttribute('alt') && image.hasAttribute('width') && image.hasAttribute('height'), `${page.path}: image alt/dimensions`);
    const src = image.getAttribute('src');
    if (src?.startsWith('/')) try { await access(`dist${src}`); } catch { errors.push(`${page.path}: missing image ${src}`); }
    for (const candidate of (image.getAttribute('srcset') ?? '').split(',').filter(Boolean)) try { await access(`dist${candidate.trim().split(' ')[0]}`); } catch { errors.push(`${page.path}: missing responsive image ${candidate}`); }
  }
  for (const link of document.querySelectorAll('a[href]')) {
    const href = link.getAttribute('href')!;
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const url = new URL(href, `https://check.invalid${page.path}`);
    if (url.pathname.startsWith('/downloads/') && url.pathname.endsWith('.pdf')) {
      try { await access(`dist${url.pathname}`); } catch { errors.push(`${page.path}: missing download ${href}`); }
    } else assert(pages.some(item => item.path === url.pathname), `${page.path}: broken route ${href}`);
    if (url.hash && url.pathname === page.path) assert(document.getElementById(decodeURIComponent(url.hash.slice(1))), `${page.path}: broken anchor ${href}`);
    checkedLinks++;
  }
}
const notFound = await readFile('dist/404.html', 'utf8');
assert(notFound.includes('noindex') && !notFound.includes('rel="canonical"'), '404 must be noindex without canonical');
const robots = await readFile('dist/robots.txt','utf8');
if (production) {
  assert(robots.includes('Sitemap: https://') && !robots.includes('Disallow: /'), 'Production robots');
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  assert((sitemap.match(/<loc>/g) ?? []).length === pages.length, 'Sitemap route count');
  assert((sitemap.match(/<xhtml:link /g) ?? []).length === pages.filter(page => !isGermanOnly(page.base)).length * (langs.length + 1), 'Sitemap hreflang count');
}
await access('dist/.htaccess');
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`SEO PASS: ${pages.length} pages (${langs.join(', ')}), ${checkedLinks} internal links, metadata, headings, images, schema, robots, 404${production ? ', canonical and sitemap' : ' (preview mode)'}`);
