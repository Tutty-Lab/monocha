# MONOCHA

React, TypeScript, Tailwind CSS v4, Vite. Editorial brand website; no ordering, cart, checkout, or invented prices.

## Run

1. `npm install`
2. `npm run dev`
3. Open the URL printed by Vite.

## Build

`npm run build` checks TypeScript, bundles assets, then prerenders every route to HTML. `npm run preview` serves the production result. Route navigation uses normal links so content remains available without JavaScript.

Before production, fill `SITE_URL` in `.env` with the actual HTTPS domain, then run `npm run build`. This generates absolute canonical URLs, social image URLs, and sitemap.xml. Shell environment variables take priority.

## Hostinger configuration

Fill the local `.env` using `.env.example` as a reference. Find FTP host, username, password and remote directory in Hostinger hPanel under Files > FTP Accounts. Use FTP account credentials, not your hPanel login. Upload the contents of `dist/` to the account's website directory, usually `/public_html`. The configuration does not deploy automatically. `.env` files are excluded from Git; never use a `VITE_` prefix for credentials because Vite exposes those variables to the browser.

Pages: `/`, `/getraenke/`, `/banh-mi/`, `/bowls-sushi/`, `/ueber-monocha/`. Configure the host to serve each directory's index.html and use 404.html for unknown paths; do not rewrite all paths to the home page.

Photos are original supplied assets from the three local folders, resized for web in analysis/stitch-assets. The supplied raster brand logo is retained as public/images/brand-original.png; the header currently uses the approved temporary MONOCHA wordmark treatment.

Before public launch: confirm German copy, brand typography/logo, actual business contact details, opening hours, and legal pages (Impressum/Datenschutz) with the owner. No location, hours, recipe, allergen or origin claims have been invented. Google Fonts currently provides DM Sans; self-host the licensed font before launch if required by the site's privacy setup. Motion respects prefers-reduced-motion.

## Technical SEO

See analysis/seo-checklist.md for completed checks and launch requirements. Run npm run seo:check after a build. Use npm run build:production for deployment: it requires a valid HTTPS SITE_URL and runs SEO checks. Upload only dist/ contents including .htaccess. Builds without SITE_URL deliberately block indexing. Hostinger redirects and HTTP 404 status need verification on the real host.

