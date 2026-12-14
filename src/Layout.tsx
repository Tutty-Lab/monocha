import React from 'react';
import ResponsiveImage from './ResponsiveImage';
import { Home } from './icons';
import { useUI } from './content/ui';

export type Crumb = { href?: string; label: string };

export function Crumbs({ items }: { items: Crumb[] }) {
  return <nav aria-label={useUI().crumbsLabel}><ol className="crumbs">{items.map((item, index) => <li key={item.label}>{item.href ? <a href={item.href}>{index === 0 ? <><Home /><span className="sr-only">{item.label}</span></> : item.label}</a> : <span aria-current="page">{item.label}</span>}</li>)}</ol></nav>;
}

/** Full-bleed photo with title in the lower left, followed by a rounded sheet. */
export function PageHero({ image, alt, crumbs, children }: { image: string; alt: string; crumbs?: Crumb[]; children: React.ReactNode }) {
  return <section className="page-hero">
    <ResponsiveImage src={image.startsWith('/') ? image : `/images/${image}`} alt={alt} width={2400} height={1350} loading="eager" fetchPriority="high" sizes="(max-width: 1024px) 100vw, 50vw" />
    <div className="page-hero__body">{crumbs && <Crumbs items={crumbs} />}{children}</div>
  </section>;
}

export function Photo({ image, alt, sizes, eager = false, className }: { image: string; alt: string; sizes?: string; eager?: boolean; className?: string }) {
  return <ResponsiveImage className={className} src={image.startsWith('/') ? image : `/images/${image}`} alt={alt} width={1067} height={1600} loading={eager ? 'eager' : 'lazy'} sizes={sizes} />;
}
