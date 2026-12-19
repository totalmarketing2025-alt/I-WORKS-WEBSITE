# I-WORKS v4.7 — HAVOC GUARD and IKARIUS

Static multilingual website for I-WORKS, with no build step. The site presents software directions and illustrative interface previews, not live camera or sensor services.

## Fire Eye concept shown on the site
- Forest and green-space wildfire early-warning network using overlapping wide-angle sectors, a separate optical PTZ verification camera, local AI processing and planned Starlink backhaul.
- Proposed 50 m towers and up-to-20 km² coverage per location are clearly labelled preliminary design targets, subject to vendor and terrain validation.
- The control-panel graphic is illustrative. There are no live Fire Eye towers, sensors, emergency-service dispatch connections or confirmed detection results.
- Camera zoom, coverage, AI performance, network resilience and power must be validated before operational capability claims.

## HAVOC GUARD and IKARIUS
- HAVOC GUARD is presented as ground-level CCTV/IP-camera monitoring for authorized facilities, with selectable 4, 8, 12, 24 or 36-camera layouts and locally provisioned AI models.
- IKARIUS is a separate airspace-monitoring module inside HAVOC GUARD, shown with six illustrative perimeter sectors. It is not the ground-monitoring interface.
- The HAVOC GUARD shield/lens SVG is traced from the Android application vector icon. IKARIUS uses a separate module emblem beside the same application mark; it is not a separate installed application.
- Both interactive panels are synthetic demonstrations. No real camera feed, live AI inference or aircraft tracking is connected to this website.

## Existing site limitations
- The page remains a static showcase without a backend or working contact form.
- StellarECC and SARISA panels are illustrative/source-based presentations; they are not live systems.
- HAVOC GUARD and IKARIUS panels show fictional demonstration data.

## Preview
`python -m http.server 8084 --bind 127.0.0.1`

## v6 — User experience redesign
- Four fully localized catalogues, separate software and technology pages, and individual product pages with the existing explanatory content and demonstrations. No build step required.
- Original brand assets: Stellar ECC Android launcher from Stellar-ECC-FINAL; Check My ID logo and SARISA emblem match their upstream app assets byte-for-byte; HAVOC GUARD mark from its `assets/branding/havoc_guard_mark.svg` (not its default Flutter launcher); e-PODNESOCI logo from ZDNP-PLATFORM's app assets. Fire Eye and IKARIUS retain the existing project emblems.
- Test APK link for Check My ID remains disabled pending a verified release. Existing canonical URLs and hreflang are preserved, with new URLs in the sitemap.
- Static validation: 56 HTML files, unique IDs, exactly one H1 per page, local images/links present, JavaScript syntax check. Browser rendering is still pending.
