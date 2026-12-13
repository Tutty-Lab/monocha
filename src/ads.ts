import { readConsent, type Consent } from './CookieBanner';

/** Google Ads conversion tracking, consent "basic": nothing is requested from Google
 *  until the visitor picks "Alle akzeptieren". */
const TAG_ID = 'AW-18597306081';
/** Label of the conversion "Website – Route planen". Empty = the tag loads but no conversion is sent. */
const ROUTE_LABEL = 'd1pSCJqQl8sdEOG98aNF';

type Gtag = (...args: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }

const granted = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied', analytics_storage: 'denied' };
const denied = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };
let loaded = false;
let active = false;

function enable() {
  active = true;
  if (loaded) { window.gtag?.('consent', 'update', granted); return; }
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  // gtag.js only understands the real `arguments` object, not an array.
  window.gtag = function () { window.dataLayer!.push(arguments); };
  window.gtag('consent', 'default', denied);
  window.gtag('consent', 'update', granted);
  window.gtag('js', new Date());
  window.gtag('config', TAG_ID, { allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${TAG_ID}`;
  document.head.appendChild(script);
}

function disable() {
  active = false;
  if (loaded) window.gtag?.('consent', 'update', denied);
  // The tag sets its cookies on the widest domain it can, so clear every parent domain too.
  const parts = location.hostname.split('.');
  const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)];
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (name.startsWith('_gcl_')) for (const domain of domains) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
  try { Object.keys(localStorage).filter(key => key.startsWith('_gcl_')).forEach(key => localStorage.removeItem(key)); } catch { /* storage blocked */ }
}

function onClick(event: MouseEvent) {
  if (!active || !ROUTE_LABEL || event.button > 1) return;
  const link = (event.target as Element | null)?.closest?.('a[href*="google.com/maps/dir"]');
  if (link) window.gtag?.('event', 'conversion', { send_to: `${TAG_ID}/${ROUTE_LABEL}` });
}

export function initAds() {
  if (readConsent() === 'all') enable();
  window.addEventListener('monocha:consent', event => {
    if ((event as CustomEvent<Consent>).detail === 'all') enable(); else disable();
  });
  // Links are never blocked or delayed; "auxclick" covers the middle mouse button.
  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);
}
