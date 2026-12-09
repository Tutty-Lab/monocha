import React, { useEffect, useState } from 'react';

export const mapsDirectionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=MONOCHA%2C%20Karlstra%C3%9Fe%2012%2C%2089518%20Heidenheim%20an%20der%20Brenz%2C%20Deutschland';

export default function MapsCTA({ floating = false }: { floating?: boolean }) {
  const [inlineVisible, setInlineVisible] = useState(false);
  useEffect(() => {
    if (!floating) return;
    const targets = document.querySelectorAll('.visit-guide .maps-cta, .site-footer');
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
      setInlineVisible(visible.size > 0);
    }, { threshold: 0.1 });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, [floating]);
  return <a className={floating ? 'maps-cta maps-cta-floating' : 'maps-cta'} hidden={floating && inlineVisible} href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" aria-label="Route zu MONOCHA in Google Maps öffnen">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8"/></svg>
    <span className="maps-cta-label">Google Maps</span>
  </a>;
}
