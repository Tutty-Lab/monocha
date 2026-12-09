import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
import { pages } from '../src/App';
import { parseHTML } from 'linkedom';
import { writeFile } from 'node:fs/promises';
const origin = 'https://monocha-heidenheim.de';
const results = await Promise.all(pages.map(async page => {
  const response = await run('curl.exe', ['--fail', '--silent', '--show-error', '--retry', '2', '--max-time', '30', origin + page.path], {maxBuffer: 2000000});
  const {document} = parseHTML(response.stdout);
  return {path:page.path,status:200,canonical:document.querySelector('link[rel="canonical"]')?.getAttribute('href'),robots:document.querySelector('meta[name="robots"]')?.getAttribute('content'),h1:document.querySelectorAll('h1').length};
}));
await writeFile('analysis/production-http-audit.json',JSON.stringify({date:new Date().toISOString(),origin,results},null,2));
if(results.some(item=>item.status!==200||item.canonical!==origin+item.path||item.robots?.includes('noindex')||item.h1!==1)) throw new Error('Production SEO check failed');
console.log(`Live SEO PASS: all ${results.length} routes return 200, canonical matches, indexing allowed, one H1`);

