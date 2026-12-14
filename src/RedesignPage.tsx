import React, { useState } from 'react';
import pageData from './redesign/pages.json';
import translations from './redesign/translations.json';
import CategoryFAQ from './CategoryFAQ';
import { useLang, useLink, formatPrice } from './i18n';

type Node = string | { tag: string; props: Record<string, string | boolean | undefined>; children: Node[] };
type Design = { className: string; nodes: Node[] };
const designs = pageData as Record<string, Design>;
export const hasRedesign = (base: string) => Boolean(designs[base]);
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function rows(nodes: Node[]): Node[] { return nodes.flatMap(n => typeof n === 'string' ? [] : n.props['data-search'] ? [n] : rows(n.children)); }

/** Approved editorial layouts, rendered as React elements inside the existing site shell. */
export default function RedesignPage({ base }: { base: string }) {
  const [query, setQuery] = useState('');
  const lang = useLang();
  const link = useLink();
  const dictionary: Record<string,string> = lang === 'de' ? {} : translations[lang];
  const text = (value:string) => {
    if (lang === 'de') return value;
    const trimmed=value.trim();
    if (!trimmed) return value;
    const translated=dictionary[value] ?? dictionary[trimmed] ?? trimmed;
    return value.slice(0,value.indexOf(trimmed)) + formatPrice(lang,translated) + value.slice(value.indexOf(trimmed)+trimmed.length);
  };
  const design = designs[base];
  const nodeText = (node:Node):string => typeof node==='string' ? text(node) : node.children.map(nodeText).join(' ');
  const matches = (node: Node) => typeof node !== 'string' && normalize(nodeText(node)).includes(normalize(query.trim()));
  const count = rows(design.nodes).filter(matches).length;
  function matchingGroups(nodes: Node[]): number {
    return nodes.reduce((total, node) => typeof node === 'string' ? total : total + (node.props.className === 'sk-group' ? Number(rows(node.children).some(matches)) : matchingGroups(node.children)), 0);
  }
  const groupCount = matchingGroups(design.nodes);
  function render(node: Node, key: number): React.ReactNode {
    if (typeof node === 'string') return text(node);
    const props: Record<string, unknown> = { ...node.props, key };
    const cls = String(props.className || '');
    for (const key of ['alt','title','placeholder','aria-label']) if (typeof props[key] === 'string') props[key]=text(props[key] as string);
    if (typeof props.href==='string' && props.href.startsWith('/') && !props.href.startsWith('//')) props.href=link(props.href);
    if (props['data-search']) props['data-search']=text(String(props['data-search']));
    if (cls === 'faq-list' && node.children.some(child => typeof child !== 'string' && child.tag === 'details')) {
      const items = node.children.filter((child): child is Exclude<Node,string> => typeof child !== 'string' && child.tag === 'details').map(item => ({
        question: item.children.filter(child => typeof child !== 'string' && child.tag === 'summary').map(nodeText).join('').trim(),
        answer: item.children.filter(child => typeof child !== 'string' && child.tag !== 'summary').map(nodeText).join(' ').trim(),
      }));
      return <CategoryFAQ key={key} items={items} />;
    }
    if (cls.includes('bm-button')) props.className = cls.includes('outline') ? 'btn btn--line' : 'btn';
    if (node.tag === 'a' && (props['data-cat'] || node.children.some(child => typeof child === 'object' && child.children.includes('↗')) && !cls)) props.className = 'btn btn--line';
    if (cls === 'blog-read') props.className = 'blog-read btn btn--line';
    if (props['data-search']) props.hidden = !matches(node);
    if (cls === 'sk-group') props.hidden = !rows(node.children).some(matches);
    if (props.id === 'sk-search') { props.value = query; props.onChange = (event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value); }
    if (cls === 'sk-clear') { props.hidden = !query; props.onClick = () => setQuery(''); }
    if (cls.includes('sk-empty')) props.hidden = count > 0;
    if (props.id === 'sk-count') return <p key={key} id="sk-count" aria-live="polite">{lang==='de' ? `${count} Einträge · ${groupCount} Kategorien` : lang==='en' ? `${count} items · ${groupCount} categories` : `${count} món · ${groupCount} danh mục`}</p>;
    return React.createElement(node.tag, props, node.children.length ? node.children.map(render) : undefined);
  }
  return <div className={`redesign-page redesign-${base.split('/')[1]}`}><div className={design.className}>{design.nodes.map(render)}</div></div>;
}
