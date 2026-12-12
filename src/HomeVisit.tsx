import React, { useEffect, useState } from 'react';
import ResponsiveImage from './ResponsiveImage';
import { readConsent } from './CookieBanner';
import { mapsDirectionsUrl } from './categories';
import { useUI } from './content/ui';

/** MONOCHA's place on Google Maps (Schloss Arkaden, Karlstraße 12). */
const embedUrl = 'https://maps.google.com/maps?cid=7938769932050256755&z=17&output=embed';

/** Static OpenStreetMap picture (links to Google Maps directions). The interactive Google map
 *  loads only after "Alle akzeptieren" in the cookie notice or a click on "Google Maps laden",
 *  as the Datenschutz page describes. */
function VisitMap() {
  const t = useUI();
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (readConsent() === 'all') setShow(true);
    const onConsent = (event: Event) => { if ((event as CustomEvent).detail === 'all') setShow(true); };
    window.addEventListener('monocha:consent', onConsent);
    return () => window.removeEventListener('monocha:consent', onConsent);
  }, []);
  return <div className="visit-tile visit-map">
    {show
      ? <iframe title={t.visit.mapTitle} src={embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      : <>
        <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer"><ResponsiveImage src="/images/visit-map.jpg" alt={t.visit.mapAlt} width={1200} height={700} loading="lazy" sizes="(max-width: 760px) 100vw, 50vw" /><span className="sr-only">{t.routeMaps}</span></a>
        <button type="button" className="btn visit-map__load" onClick={() => setShow(true)}>{t.visit.loadMap}</button>
      </>}
  </div>;
}

/** Home only, in the footer under the FAQ: the approved counter photo beside the map. */
export default function HomeVisit() {
  const t = useUI();
  return <section className="footer-visit" aria-labelledby="visit-title">
    <div className="footer-visit__head">
      <h2 id="visit-title" className="t-title-md">{t.visit.title}</h2>
      <p>Schloss Arkaden · Karlstraße 12 · 89518 Heidenheim an der Brenz</p>
    </div>
    <div className="footer-visit__grid">
      <figure className="visit-tile"><ResponsiveImage src="/redesign/ueber-monocha/about-counter-hero.webp" alt={t.visit.shopAlt} width={1467} height={2200} loading="lazy" sizes="(max-width: 760px) 100vw, 50vw" /></figure>
      <VisitMap />
    </div>
    <p className="footer-visit__note">{t.visit.mapNote}<a href="/datenschutz/" hrefLang="de">{t.cookieLink}</a>.</p>
  </section>;
}
