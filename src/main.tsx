import '@fontsource/fraunces/latin-500.css';
import '@fontsource/fraunces/latin-600.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/dm-sans/latin-700.css';
import './blog.css';
import './tea-motion.css';
import './editorial.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import './experience.css';
const path = window.location.pathname.replace(/\/?$/, '/');
const root = document.getElementById('root')!;
if (root.children.length) hydrateRoot(root, <App path={path} />);
else createRoot(root).render(<App path={path} />);


import './matcha-world.css';

import './landing-refinement.css';
import './campaign-responsive.css';
import 'lenis/dist/lenis.css';
