import React, { useState } from 'react';
import pageData from './redesign/pages.json';

type Node = string | { tag: string; props: Record<string, string | boolean | undefined>; children: Node[] };
type Design = { className: string; nodes: Node[] };
const designs = pageData as Record<string, Design>;
export const hasRedesign = (base: string) => Boolean(designs[base]);
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function rows(nodes: Node[]): Node[] { return nodes.flatMap(n => typeof n === 'string' ? [] : n.props['data-search'] ? [n] : rows(n.children)); }

/** Approved editorial layouts, rendered as React elements inside the existing site shell. */
export default function RedesignPage({ base }: { base: string }) {
  const [query, setQuery] = useState('');
  const design = designs[base];
  const matches = (node: Node) => typeof node !== 'string' && normalize(String(node.props['data-search'])).includes(normalize(query.trim()));
  const count = rows(design.nodes).filter(matches).length;
  function matchingGroups(nodes: Node[]): number {
    return nodes.reduce((total, node) => typeof node === 'string' ? total : total + (node.props.className === 'sk-group' ? Number(rows(node.children).some(matches)) : matchingGroups(node.children)), 0);
  }
  const groupCount = matchingGroups(design.nodes);
  function render(node: Node, key: number): React.ReactNode {
    if (typeof node === 'string') return node;
    const props: Record<string, unknown> = { ...node.props, key };
    const cls = String(props.className || '');
    if (cls.includes('bm-button')) props.className = cls.includes('outline') ? 'btn btn--line' : 'btn';
    if (node.tag === 'a' && (props['data-cat'] || node.children.some(child => typeof child === 'object' && child.children.includes('↗')) && !cls)) props.className = 'btn btn--line';
    if (cls === 'blog-read') props.className = 'blog-read btn btn--line';
    if (props['data-search']) props.hidden = !matches(node);
    if (cls === 'sk-group') props.hidden = !rows(node.children).some(matches);
    if (props.id === 'sk-search') { props.value = query; props.onChange = (event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value); }
    if (cls === 'sk-clear') { props.hidden = !query; props.onClick = () => setQuery(''); }
    if (cls.includes('sk-empty')) props.hidden = count > 0;
    if (props.id === 'sk-count') return <p key={key} id="sk-count" aria-live="polite">{count} Einträge · {groupCount} Kategorien</p>;
    return React.createElement(node.tag, props, node.children.length ? node.children.map(render) : undefined);
  }
  return <div className={`redesign-page redesign-${base.split('/')[1]}`}><div className={design.className}>{design.nodes.map(render)}</div></div>;
}
