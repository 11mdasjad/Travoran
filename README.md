# TRAVORAN

Travel website matching the supplied green-and-gold visual direction. Buildless HTML, CSS and JavaScript.

## Included

- Responsive homepage and 53 additional pages: destination listings and details, tour listings and day-by-day itineraries, travel stories, services, about, FAQs, privacy, gallery, saved journeys and trip planning.
- Standalone two-step downloadable trip requests, local saved favorites, filtered destination gallery and tour finder.
- Locally served travel photography, canonical metadata on detail pages, Open Graph metadata, breadcrumbs, sitemap and robots.txt.

## Development

Run `python3 -m http.server 4173 --directory dist`.

After updating homepage navigation or content arrays in `dist/app.js`, run `node scripts/build-pages.mjs` to regenerate dedicated pages.

Check with `node --check dist/app.js` and `python3 scripts/check-site.py`.

## Verification

All 54 pages passed local link, image reference, H1 and image alternative text checks. Desktop Safari inspection covered destination rendering and the two-step planner, including preservation of destination and budget on back navigation. Mobile CSS is implemented but not visually verified on a mobile viewport.

## Remaining integrations

Online enquiry delivery, a database, authentication and a secure admin CMS are not implemented. Trip requests download in the browser and are not sent. Company contact information is needed before adding email or WhatsApp enquiry links. Business credentials, team profiles and genuine customer reviews must be supplied before publication of those claims. Itineraries are illustrative and do not guarantee availability or package inclusions.

Images are sourced from Unsplash; the corrected Varanasi image is https://unsplash.com/s/photos/varanasi-ghat (photo-1561359313-0639aad49ca6). Other asset IDs are retained in their filenames. Fonts load from Google Fonts with system fallbacks.

## Navigation and layout revision

Every main navigation item and content card links to a dedicated page. Includes separate experience detail pages, individual gallery pages, Contact and Search. Homepage summaries use four destination cards, three tour cards, four experiences and three journal cards. Shared layout rules align section widths, card heights, typography, form controls and footer columns. Modal content has been removed.
