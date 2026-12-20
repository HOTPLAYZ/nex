# Quality Assurance Report — Nexlancer Technologies

**Build date:** 20 December 2026  
**Implementation:** Static HTML5, CSS3 and Vanilla JavaScript

## Included in the build

- [x] Eight requested pages are present.
- [x] Shared header, navigation and footer are included across pages.
- [x] Mobile navigation uses an accessible button with `aria-expanded`, Escape-key closing and outside-click closing.
- [x] Active navigation is identified with `aria-current`.
- [x] Client and engineer forms include required-field, email/URL and minimum-length validation.
- [x] Form submission does not claim that data was stored or sent automatically.
- [x] Email and WhatsApp contact destinations are centrally configurable in `js/config.js`.
- [x] The header/footer use the approved `assets/images/logo.webp` when it is supplied; otherwise a text wordmark is shown.
- [x] Reduced-motion preference is respected.
- [x] Semantic page headings, skip link, labels, status messages and keyboard focus styles are included.
- [x] Per-page titles and descriptions, Open Graph tags, favicon, `robots.txt` and `sitemap.xml` are included.
- [x] No frontend framework, paid API, analytics pixel or external UI dependency is used.

## Automated checks completed

- [x] All eight HTML files were parsed and checked for one main region, one H1, unique page titles, shared header/footer and image alt text.
- [x] Internal page links and section-fragment targets were checked.
- [x] Form labels were checked against their input IDs.
- [x] Local CSS and JavaScript references were checked for missing files.
- [x] `sitemap.xml` was parsed as valid XML.
- [x] All three JavaScript files passed `node --check` syntax validation.
- [x] Responsive stylesheet contains the requested layout breakpoints (360/390 mobile rules covered by the max-560px media query, plus 768/820, 1024/1050 and desktop layouts) and reduced-motion handling.

## Browser tests not completed

A browser smoke test was attempted, but this execution environment blocked Chromium navigation to both local HTTP and file URLs. Therefore, actual rendered layout, menu interaction, form handoff and console behavior have **not** been confirmed in a live browser here. Test those locally in Chrome or Edge before launch at 360px, 390px, 768px, 1024px and 1440px.

## Owner configuration still required

- [ ] Replace the transparent 1×1 placeholder with the approved Nexlancer logo at `assets/images/logo.webp`.
- [ ] Add a real company email to `js/config.js`.
- [ ] Add the official WhatsApp business number to `js/config.js` (optional).
- [ ] Add social profile URLs only after the official accounts exist.
- [ ] Replace `YOUR-DOMAIN.example` in `robots.txt` and `sitemap.xml` with the live domain.
- [ ] Review the Privacy Policy and Terms with a qualified local professional before business launch.
- [ ] Confirm the business can supply each service and has suitable partners before accepting a contract.
- [ ] Test email/WhatsApp handoff after contact details have been configured.

## Known limitations

The static website does not store form submissions or support admin dashboards, user accounts, engineer verification, client/engineer matching, direct messaging, project tracking, payments or file uploads. These require a future backend and a separate security/privacy design.
