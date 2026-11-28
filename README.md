# Nero Marquina Stone Factory

English B2B and B2C site for Nero Marquina Stone Factory in Shuitou, Nan'an, Fujian. The pages, photography, and visual language are reconstructed from the live site at [neromarquina.com](https://neromarquina.com/). This repository is the source for that site. It is a static [Astro](https://astro.build/) project.

The production site was uploaded directly to Cloudflare Pages and had no Git build. This project does not deploy, and it does not change any Cloudflare account or Pages connection.

## Build

Use npm. Node.js 22 or newer is enough.

```bash
npm install
npm run build
```

The production build writes a static site to `dist/`. Other commands:

```bash
npm run dev       # local site at http://localhost:4321
npm run preview   # serve the production build
npm test          # legacy URL 410 matcher
npm run verify    # checks dist/ after a build
```

When this repository is later connected to Cloudflare Pages, use:

- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: repository root

Pages will pick up `functions/` and `dist/_routes.json` on its own. Do not set a separate build for the Functions folder.

## Routes

The build keeps the 22 public routes from the live sitemap:

- `/`
- `/about/`
- `/blog/` and the three journal articles
- `/contact/`
- `/products/`
- four category pages under `/products/category/`
- ten product pages under `/products/`

`/sitemap.xml` is a urlset for those routes. Each entry has `lastmod` `2026-11-28`, the date this source revision updated titles, descriptions, the footer, the contact form, and the layout fixes. Journal articles keep their original publication dates in the page and in Article structured data.

`/sitemap-index.xml` is still generated and points at the same entries, so the previous sitemap index address does not 404. `robots.txt` points at `https://neromarquina.com/sitemap.xml`.

## Removed legacy URLs (410 Gone)

A previous site on this domain left hundreds of URLs that Search Console reports as Not found (404). Those addresses are not part of the factory site. `functions/_middleware.js` answers **410 Gone** for:

- any path whose file ends in `.php`, including nested paths and a trailing slash (`/bionic.php`, `/hidey.php?id=1`, `/old/cache.php`)
- root-level numeric `.htm` or `.html` files (`/7277378458.htm`)

Current pages are not matched. `public/_routes.json` sends page requests through the Function and leaves images, fonts, and hashed CSS out of it, so a missing PHP or numeric `.htm` URL hits the middleware instead of the static 404 page. The response is `noindex` and explains that the address was removed.

`npm test` checks the matcher.

## SEO and contact

The homepage title and description are set to the agreed wording. Other pages have their own titles and descriptions. Every page includes Open Graph and Twitter card tags. The shared share image is `/og/nero-marquina-og.jpg` at 1200×630, cropped from the warehouse hero. Organization structured data is on every page. Product pages add Product structured data, and journal articles add Article structured data.

The contact email is a normal `mailto:info@neromarquina.com` link. The page does not depend on Cloudflare Email Address Obfuscation. The inquiry form posts to the existing Formspree endpoint. That name is not shown in the page. The `_gotcha` honeypot stays in the form for spam filtering, is removed from the accessibility tree with `aria-hidden`, and is not in the tab order.

Phone and WhatsApp stay `+86 187 0262 0038` and `https://wa.me/8618702620038`.

## Layout fixes in this source

- Sticky header sits above page content (`z-index`) with a solid cream background, so product photos no longer paint through it.
- The About heading wraps inside its column, at a size that keeps long words such as “communication” off the photograph.
- The contact page clips horizontal overflow, and its content column leaves room for the WhatsApp button so the FAQ is not cut off or covered.
- The mobile hero is no longer locked to a full viewport height. The eyebrow balances onto two even lines, and the mobile navigation closes on scroll, Escape, and link activation.
- The footer no longer says “Pure static site for Cloudflare Pages.” The contact FAQ no longer has the Cloudflare Pages question.
- Favicon files match the black circular NM mark used in the header. The live site’s `/favicon.ico` was missing.

`public/_headers` adds a basic content-security policy, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, and `Permissions-Policy` for static files.

## Brand images

`npm` does not need Sharp to build the site. To regenerate the favicon PNG, `favicon.ico`, and the Open Graph image after Sharp is installed:

```bash
npm install --no-save sharp
node scripts/generate-brand-assets.mjs
```
