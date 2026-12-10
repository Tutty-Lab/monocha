import React, { useEffect, useState } from 'react';
import { mapsDirectionsUrl } from './categories';
import { Pin } from './icons';
import { useUI } from './content/ui';

export { mapsDirectionsUrl };

export default function MapsCTA({ floating = false }: { floating?: boolean }) {
  const [inlineVisible, setInlineVisible] = useState(false);
  const t = useUI();
  useEffect(() => {
    if (!floating) return;
    const targets = document.querySelectorAll('.maps-cta:not(.maps-cta-floating), .site-footer');
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
      setInlineVisible(visible.size > 0);
    }, { threshold: 0.1 });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, [floating]);
  return <a className={floating ? 'maps-cta maps-cta-floating' : 'maps-cta btn'} hidden={floating && inlineVisible} href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" aria-label={t.mapsAria}>
    <Pin />
    <span className="maps-cta-label">{t.route}</span>
  </a>;
}
