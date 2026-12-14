import {writeFileSync,readFileSync} from 'node:fs';
import {ui} from '../src/content/ui';
import {aboutText} from '../src/content/editorial';
import {blogPostsIn} from '../src/blogData';
import {menuGroups,menuPhotos} from '../src/MenuPage';
import {itemName,itemDescription,groupText,photoAlt} from '../src/content/menu';
const maps:{en:Record<string,string>,vi:Record<string,string>}={en:{},vi:{}};
for(const lang of ['en','vi'] as const){
 const m=maps[lang];
 function pair(a:any,b:any){if(typeof a==='string'&&typeof b==='string'){m[a]=b;m[a.trim()]=b.trim()}else if(a&&b&&typeof a==='object')for(const k of Object.keys(a))pair(a[k],b[k]);}
 pair(ui.de,ui[lang]);pair(aboutText.de,aboutText[lang]);pair(blogPostsIn('de'),blogPostsIn(lang));
 for(const g of menuGroups){pair({title:g.title,size:g.size,intro:g.intro},groupText(lang,g));for(const i of g.items){pair(i.name,itemName(lang,i.name));pair(i.description,itemDescription(lang,i.description))}}
 for(const [id,p] of Object.entries(menuPhotos))pair(p.alt,photoAlt(lang,id,p.alt));
}
const data=JSON.parse(readFileSync('src/redesign/pages.json','utf8'));const strings=new Set<string>();
function visit(n:any){if(typeof n==='string'){if(n.trim())strings.add(n.trim())}else{for(const k of ['alt','title','placeholder','aria-label'])if(typeof n.props[k]==='string')strings.add(n.props[k].trim());n.children.forEach(visit)}}
Object.values(data).forEach((d:any)=>d.nodes.forEach(visit));
writeFileSync('artifacts/redesign-seed.json',JSON.stringify(maps,null,2));
writeFileSync('artifacts/redesign-missing.json',JSON.stringify(Object.fromEntries(['en','vi'].map(lang=>[lang,[...strings].filter(s=>!maps[lang as 'en'|'vi'][s]&&!/^[\d\s€.,/%+–&↓↗×·—-]+$/.test(s)&&!s.startsWith('MONOCHA')&&!/^[A-Za-zÀ-ž ]*Bánh Mì\.?$/.test(s))])),null,2));
