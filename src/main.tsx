import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/dm-mono/latin-400.css';
import '@fontsource/dm-mono/latin-500.css';
import 'lenis/dist/lenis.css';
import './site.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { splitPath } from './i18n';
import { initAds } from './ads';
const path = window.location.pathname.replace(/\/?$/, '/');
// The prerendered pages already carry their language; this covers the dev server.
document.documentElement.lang = splitPath(path).lang;
const root = document.getElementById('root')!;
if (root.children.length) hydrateRoot(root, <App path={path} />);
else createRoot(root).render(<App path={path} />);
initAds();

import './redesign/pages.css';
