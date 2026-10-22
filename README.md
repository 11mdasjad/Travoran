# TRAVORAN

Travel website matching the supplied green-and-gold visual direction. Buildless HTML, CSS and JavaScript.

## Included

- Responsive homepage and 106 additional pages: destination listings and details, tour listings and day-by-day itineraries, travel stories, services, about, FAQs, privacy, gallery, saved journeys and trip planning.
- Standalone two-step WhatsApp trip enquiries, local saved favorites, filtered destination gallery and tour finder.
- Locally served travel photography, canonical metadata on detail pages, Open Graph metadata, breadcrumbs, sitemap and robots.txt.

## Development

Run `python3 -m http.server 4173 --directory dist`.

After updating homepage navigation or content arrays in `dist/app.js`, run `node scripts/build-pages.mjs` to regenerate dedicated pages.

Check with `node --check dist/app.js` and `python3 scripts/check-site.py`.

## Verification

All 107 pages passed local link, image reference, H1 and image alternative text checks. Desktop Safari inspection covered destination rendering and the two-step planner, including preservation of destination and budget on back navigation. Mobile layouts were previewed in Safari using 320px and 390px frames for the homepage, gallery and trip planner; the mobile navigation was checked. Physical-device testing remains outstanding.

## Remaining integrations

Trip enquiries open WhatsApp for +91 75790 21702 with the completed details; visitors review the message and tap Send. The home finder, contact page, footer and floating button also link to WhatsApp. Email delivery, a database, authentication and a secure admin CMS are not implemented. Business credentials, team profiles and genuine customer reviews must be supplied before publication of those claims. Itineraries are illustrative and do not guarantee availability or package inclusions.

Images are sourced from Unsplash; the corrected Varanasi image is https://unsplash.com/s/photos/varanasi-ghat (photo-1561359313-0639aad49ca6). Other asset IDs are retained in their filenames. Fonts load from Google Fonts with system fallbacks.

## Navigation and layout revision

Every main navigation item and content card links to a dedicated page. Includes separate experience detail pages, individual gallery pages, Contact and Search. Homepage summaries use four destination cards, three tour cards, four experiences and three journal cards. Shared layout rules align section widths, card heights, typography, form controls and footer columns. Modal content has been removed.

## Imported gallery (local preview)

Added 53 unique travel photos from publicly accessible pages on India Inolvidable. The importer inspected 28 linked pages; five source page URLs failed. Duplicate files and decorative patterns are excluded from the visitor gallery. See `reference-images.json` for download provenance and `gallery-data.json` for reviewed captions and categories. Original image files and optimized WebP card images are stored in `dist/assets/reference/`. Source credits remain visible on gallery pages.

The gallery has six category filters, batches of 12 photos, individual photo pages, previous/next navigation and a header gallery icon. All edits are available on the local preview requested by the user.

## Vercel deployment

Import the repository with its root directory unchanged. `vercel.json` builds the dedicated pages and publishes `dist` as the site root. This makes `/`, assets and nested page URLs resolve correctly.
