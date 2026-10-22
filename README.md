# TRAVORAN

Responsive travel homepage based on the supplied visual reference. Buildless HTML, CSS and JavaScript, with destination details, illustrative tour itineraries, experience browsing, local favorites and a two-step downloadable trip request.

Run locally: `python3 -m http.server 4173 --directory dist`

The supplied screenshot's exact photographs were not supplied as separate assets. This implementation uses externally hosted Unsplash photography. Typography uses Google Fonts with local fallbacks.

## Integration status

No online booking, payment, enquiry delivery, authentication or admin backend is configured. The planner explicitly downloads requests without sending personal information. Tour itineraries are suggestions and do not promise confirmed availability. Marketing quotes replace unsupported customer testimonials.

## Validation

JavaScript syntax checked with `node --check dist/app.js`. Browser visual and interaction QA unavailable in the current environment.
