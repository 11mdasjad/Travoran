# TRAVORAN

Travel website with a MakeMyTrip-inspired blue-and-white discovery layout and Travoran branding. Buildless HTML, CSS and JavaScript.

## Included

- Responsive homepage and 106 additional pages: destination listings and details, tour listings and day-by-day itineraries, travel stories, services, about, FAQs, privacy, gallery, saved journeys and trip planning.
- Standalone two-step WhatsApp trip enquiries, local saved favorites, filtered destination gallery and tour finder.
- Locally served travel photography, canonical metadata on detail pages, Open Graph metadata, breadcrumbs, sitemap and robots.txt.

## Development

Run `python3 -m http.server 4173 --directory dist`.

After updating homepage navigation or content arrays in `dist/app.js`, run `node scripts/build-pages.mjs` to regenerate dedicated pages.

Check with `node --check dist/app.js`, `node --check dist/home.js`, and `python3 scripts/check-site.py`.

## Verification

All 107 pages passed local link, image reference, H1 and image alternative text checks. Desktop Safari inspection covered destination rendering and the two-step planner, including preservation of destination and budget on back navigation. Mobile layouts were previewed in Safari using 320px and 390px frames for the homepage, gallery and trip planner; the mobile navigation was checked. Physical-device testing remains outstanding.

## Remaining integrations

Trip enquiries open WhatsApp for +91 75790 21702 with the completed details; visitors review the message and tap Send. The homepage holiday search opens filtered tour results; hotel, transfer, guide and custom-trip tabs open the trip planner. Contact, footer and floating buttons link to WhatsApp. Email delivery, a database, authentication and a secure admin CMS are not implemented. Business credentials, team profiles and genuine customer reviews must be supplied before publication of those claims. Itineraries are illustrative and do not guarantee availability or package inclusions.

Images are sourced from Unsplash; the corrected Varanasi image is https://unsplash.com/s/photos/varanasi-ghat (photo-1561359313-0639aad49ca6). Other asset IDs are retained in their filenames. Fonts load from Google Fonts with system fallbacks.

## Navigation and layout revision

Every main navigation item and content card links to a dedicated page. Includes separate experience detail pages, individual gallery pages, Contact and Search. Homepage summaries use four destination cards, three tour cards, four experiences and three journal cards. Shared layout rules align section widths, card heights, typography, form controls and footer columns. Modal content has been removed.

## Imported gallery (local preview)

Added 53 unique travel photos from publicly accessible pages on India Inolvidable. The importer inspected 28 linked pages; five source page URLs failed. Duplicate files and decorative patterns are excluded from the visitor gallery. See `reference-images.json` for download provenance and `gallery-data.json` for reviewed captions and categories. Original image files and optimized WebP card images are stored in `dist/assets/reference/`. Source credits remain visible on gallery pages.

The gallery has six category filters, batches of 12 photos, individual photo pages, previous/next navigation and a header gallery icon. All edits are available on the local preview requested by the user.

## Vercel deployment

Import the repository with its root directory unchanged. `vercel.json` builds the dedicated pages and publishes `dist` as the site root. This makes `/`, assets and nested page URLs resolve correctly.

## Travel storefront redesign — November 2026

The homepage now includes a service category bar, wide holiday search, getaway banners, six destination cards, holiday category filters, custom-trip callout and travel guides. `dist/travel.css` supplies the shared blue-and-white theme for the homepage and all generated detail pages; `dist/home.js` handles homepage tabs, keyboard navigation, destination shortcuts and package filters.

Search destination and travel style narrow suggested itineraries. Preferred dates, travelers and service selection carry into the trip planner through URL parameters and session storage. Dates collect preferences; results do not represent live availability or confirmed prices. Existing WhatsApp enquiries, saved tours, gallery and detail routes remain available.

Validation: generated all 106 detail pages, checked JavaScript syntax and validated local links, images and headings across all 107 pages. Safari inspection covered desktop layout, Kerala holiday search and mobile navigation. Responsive layouts were inspected in 320px, 390px and 768px browser frames; this is not physical-device testing. Changes are local; this revision has not been deployed.

## Landmark hero banner

The homepage uses an original world-landmark collage, a centered headline with two live action links, and a glass-style search panel with destination suggestions. `dist/banner.css` styles the homepage hero. `dist/site-shell.css` provides the same fixed blue navigation, responsive menu, page spacing, blue title banners, and rounded white panels across all 107 pages. The header remains visible while scrolling; page content and anchor targets have an offset matching its height. The optimized artwork is `dist/assets/world-travel-hero-v1.jpg`, generated using the built-in image tool; the exact prompt is saved in `design/banner-image-prompt.txt`.

Verified the banner in Safari on desktop and in 320px, 390px and 768px frames. The mobile search opens the five suggested tour results. The existing local preview remains at http://localhost:4173.


## Holiday package pricing and presentation

The homepage and holiday listing now show all five journeys with nights/days, route highlights, planned services and INR pricing. The listing supports destination and budget filters plus price and duration sorting. Each itinerary has a price summary, a two-adult estimate, planned inclusions, exclusions and a package-specific enquiry link. The trip planner carries the package name, duration and indicative price into the editable request.

Prices in `packageDetails` in `dist/app.js` are illustrative planning estimates supplied for this design, not verified supplier rates: Golden Triangle ₹24,999; Rajasthan ₹34,999; Varanasi ₹12,999; Kerala ₹27,999; Himalayas ₹29,999 per adult. They assume 2 adults on twin sharing and exclude flights, taxes and optional activities. The same source feeds generated detail pages; run `node scripts/build-pages.mjs` after editing pricing. Replace estimates and planning assumptions with the business's confirmed rates and inclusions before using them as selling prices.

Validation: all 107 pages pass the existing local link, image and heading checks; JavaScript syntax checks pass. Functional checks covered price ordering, combined budget/destination filters and empty results. Safari inspection covered the package detail and enquiry prefill; 320px and 390px iframe previews covered package cards and mobile pricing. These are browser layout checks, not physical-device tests. Changes remain local and have not been deployed.
