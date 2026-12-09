import React, { useEffect, useState } from 'react';

const KEY = 'monocha-consent-v1';
export type Consent = 'all' | 'necessary';

export function readConsent(): Consent | null {
  try { const v = localStorage.getItem(KEY); return v === 'all' || v === 'necessary' ? v : null; } catch { return null; }
}
/** Reopen the banner from anywhere (footer, Datenschutz). */
export function openCookieSettings() { window.dispatchEvent(new Event('monocha:cookie-settings')); }

export default function CookieBanner() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!readConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener('monocha:cookie-settings', reopen);
    return () => window.removeEventListener('monocha:cookie-settings', reopen);
  }, []);
  const choose = (value: Consent) => {
    try { localStorage.setItem(KEY, value); } catch { /* storage blocked: banner shows again next visit */ }
    window.dispatchEvent(new CustomEvent('monocha:consent', { detail: value }));
    setOpen(false);
  };
  if (!open) return null;
  return <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookie-Hinweis">
    <p><strong>Cookies & Datenschutz</strong>Wir verwenden nur technisch notwendige Speicherung, um deine Auswahl zu merken. Analyse- oder Werbe-Cookies setzen wir nicht. Mehr in der <a href="/datenschutz/">Datenschutzerklärung</a>.</p>
    <div className="cookie-actions">
      <button type="button" className="cookie-secondary" onClick={() => choose('necessary')}>Nur notwendige</button>
      <button type="button" className="cookie-primary" onClick={() => choose('all')}>Alle akzeptieren</button>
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

export const instagramUrl = 'https://www.instagram.com/monocha.heidenheim/';
export function InstagramIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>;
}
export function InstagramFloating() {
  const footer = useFooterVisible();
  return <a hidden={footer} className="ig-floating" href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="MONOCHA auf Instagram"><InstagramIcon size={22} /></a>;
}

export function ScrollTopButton() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const footer = useFooterVisible();
  return <a className={show && !footer ? 'scroll-top-floating is-visible' : 'scroll-top-floating'} href="#top" aria-label="Zurück nach oben" tabIndex={show ? 0 : -1}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2"/></svg></a>;
}
