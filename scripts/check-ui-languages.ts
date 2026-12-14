import {readFileSync,writeFileSync} from 'node:fs';
import {parseHTML} from 'linkedom';
const designs=JSON.parse(readFileSync('src/redesign/pages.json','utf8'));
const dictionary=JSON.parse(readFileSync('src/redesign/translations.json','utf8'));
const errors:string[]=[];let checked=0;
for(const base of Object.keys(designs)){
 let signature='';
 for(const lang of ['de','en','vi']){
  const path=lang==='de'?base:`/${lang}${base}`;
  const {document}=parseHTML(readFileSync(`dist${path}index.html`,'utf8'));
  const main=document.querySelector('main')!;
  const structure=Array.from(main.querySelectorAll('*')).filter(n=>!['path','svg'].includes(n.localName)).map(n=>`${n.localName}:${n.className}`).join('|');
  if(lang==='de')signature=structure;else if(structure!==signature)errors.push(`${path}: layout differs from DE`);
  if(!main.querySelector('.redesign-page'))errors.push(`${path}: missing V3`);
  if(document.documentElement.lang!==lang)errors.push(`${path}: incorrect lang`);
  for(const a of Array.from(main.querySelectorAll('a[href]'))){const href=a.getAttribute('href')!;if(lang!=='de'&&href.startsWith('/')&&!href.startsWith(`/${lang}/`)&&!['/impressum/','/datenschutz/'].includes(href))errors.push(`${path}: unlocalized ${href}`)}
  if(/\[\d{3}\]/.test(main.textContent||''))errors.push(`${path}: translation marker`);
  if(lang!=='de')for(const s of ['Gut zu wissen','Frisch belegt. Vier Varianten.','Ganze Speisekarte','Keine passenden Einträge gefunden'])if(main.textContent?.includes(s))errors.push(`${path}: untranslated ${s}`);
  checked++;
 }
}
writeFileSync('artifacts/ui-language-audit.json',JSON.stringify({checked,errors},null,2));
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(`PASS: ${checked} V3 pages, matching layouts, localized links, document languages and key copy`);
