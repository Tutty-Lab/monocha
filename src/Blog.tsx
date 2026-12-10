import React from 'react';
import ResponsiveImage from './ResponsiveImage';
import { blogPostsIn } from './blogData';
import { PostCard } from './HomeExperience';
import { Crumbs, PageHero } from './Layout';
import { ArrowRight } from './icons';
import { useLang, useLink } from './i18n';
import { useUI } from './content/ui';

export function BlogIndex() {
  const t = useUI();
  const b = t.blogUi;
  const link = useLink();
  return <>
    <section className="page-head"><Crumbs items={[{ href: link('/'), label: t.home }, { label: t.blog }]} /><h1 className="t-hero">{b.h1}</h1><div className="rte"><p>{b.intro}</p></div></section>
    <section className="section" style={{ paddingTop: 0 }} aria-label={b.allPosts}><ul className="journal-grid">{blogPostsIn(useLang()).map(post => <li key={post.slug}><PostCard post={post} /></li>)}</ul></section>
    <section className="visit visit--inset" aria-labelledby="local-title">
      <div><h2 id="local-title" className="t-title">{b.centerTitle}</h2><div className="rte" style={{ marginTop: 24, lineHeight: 1.6 }}><p>{b.centerText}</p></div><div className="actions" style={{ marginTop: 28 }}><a className="btn" href="https://www.instagram.com/p/DKv-p5VoTsn/" target="_blank" rel="noreferrer">{b.toPost}</a></div></div>
      <figure className="feature-img" style={{ aspectRatio: '3 / 2' }}><ResponsiveImage src="/images/monocha-schloss-arkaden.jpg" alt={b.centerAlt} width={1400} height={934} loading="lazy" sizes="(max-width: 1024px) 100vw, 45vw" /><figcaption className="sr-only">{b.centerCredit}</figcaption></figure>
    </section>
  </>;
}

export function BlogArticle({ slug }: { slug: string }) {
  const t = useUI();
  const b = t.blogUi;
  const link = useLink();
  const posts = blogPostsIn(useLang());
  const post = posts.find(item => item.slug === slug)!;
  const inlinePhoto = post.relatedHref.includes('sushi') ? { image: 'IMG_1833.jpg', alt: b.inlineAlts.sushi } : post.relatedHref.includes('kaffee') ? { image: 'winter-tiramisu-kaffee-lav.jpg', alt: b.inlineAlts.kaffee } : post.relatedHref.includes('matcha') ? { image: 'fresh-erdbeer-lav.jpg', alt: b.inlineAlts.matcha } : { image: 'counter-cheers-lav.jpg', alt: b.inlineAlts.tea };
  return <article>
    <PageHero image={post.image} alt={post.alt} crumbs={[{ href: link('/'), label: t.home }, { href: link('/blog/'), label: t.blog }, { label: post.category }]}>
      <p className="mono page-hero__meta">{b.by} · {post.category}</p>
      <h1 className="t-title">{post.title}</h1>
    </PageHero>
    <div className="sheet sheet--overlap">
      <div className="article-body">
        <p className="article-lead">{post.description}</p>
        <nav className="toc" aria-label={b.inThisArticle}><p className="mono">{b.inThisArticle}</p>{post.sections.map((section, index) => <a href={`#abschnitt-${index + 1}`} key={section.heading}>{section.heading}</a>)}</nav>
        <div className="prose">{post.sections.map((section, index) => <section id={`abschnitt-${index + 1}`} key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{index === 1 && <figure><ResponsiveImage src={`/images/${inlinePhoto.image}`} alt={inlinePhoto.alt} width={1067} height={1600} loading="lazy" sizes="(max-width: 900px) 92vw, 860px" /></figure>}</section>)}</div>
        {post.sources?.length ? <aside className="sources"><h2 className="t-card">{b.sources}</h2>{post.sources.map(source => <a href={source.url} key={source.url} target="_blank" rel="noreferrer">{source.label}</a>)}</aside> : null}
        <a className="btn" href={link(post.relatedHref)}>{post.relatedLabel}</a>
      </div>
      <section className="section section--lg" aria-labelledby="related-title" style={{ maxWidth: 1100, margin: '0 auto', boxSizing: 'content-box' }}>
        <h2 id="related-title" className="t-title" style={{ marginBottom: 28 }}>{b.keepExploring}</h2>
        <div className="related-list">{posts.filter(item => item.slug !== slug).map(item => <a href={link(`/blog/${item.slug}/`)} key={item.slug}>{item.title}<ArrowRight /></a>)}</div>
      </section>
    </div>
  </article>;
}
