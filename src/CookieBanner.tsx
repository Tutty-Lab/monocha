import React, { useEffect, useState } from 'react';
import { instagramUrl } from './categories';
import { Instagram } from './icons';
import { useUI } from './content/ui';

// v2: the notice now covers Google Ads, so choices made under the old text are asked again.
const KEY = 'monocha-consent-v2';
export type Consent = 'all' | 'necessary';

export function readConsent(): Consent | null {
  try { const v = localStorage.getItem(KEY); return v === 'all' || v === 'necessary' ? v : null; } catch { return null; }
}
/** Reopen the banner from anywhere (footer, Datenschutz). */
export function openCookieSettings() { window.dispatchEvent(new Event('monocha:cookie-settings')); }

export default function CookieBanner() {
  const [open, setOpen] = useState(false);
  const t = useUI();
  useEffect(() => {
    if (!readConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener('monocha:cookie-settings', reopen);
    return () => window.removeEventListener('monocha:cookie-settings', reopen);
  }, []);
  const choose = (value: Consent) => {
    try { localStorage.setItem(KEY, value); localStorage.removeItem('monocha-consent-v1'); } catch { /* storage blocked: banner shows again next visit */ }
    window.dispatchEvent(new CustomEvent('monocha:consent', { detail: value }));
    setOpen(false);
  };
  if (!open) return null;
  return <div className="cookie-banner" role="dialog" aria-live="polite" aria-label={t.cookieLabel}>
    <p><strong>{t.cookieTitle}</strong>{t.cookieText}<a href="/datenschutz/">{t.cookieLink}</a>.</p>
    <div className="cookie-actions">
      <button type="button" className="btn btn--dark" onClick={() => choose('all')}>{t.acceptAll}</button>
      <button type="button" className="btn btn--dark" onClick={() => choose('necessary')}>{t.necessaryOnly}</button>
    </div>
  </div>;
}

/** True while the footer is on screen, so floating buttons step aside. */
function useFooterVisible() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const footer = document.querySelector('.site-footer');
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);
  return visible;
}

export { instagramUrl };
export function InstagramFloating() {
  const footer = useFooterVisible();
  const t = useUI();
  return <a hidden={footer} className="ig-floating" href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={t.instagramLabel}><Instagram /></a>;
}
