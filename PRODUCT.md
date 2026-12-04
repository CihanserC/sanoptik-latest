# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary visitor is a local customer: someone who lives or works in and around Bayraklı, İzmir, needs glasses, lenses, an eye measurement, or a repair, and checks the site before going to the shop. The visitor wants to answer practical questions fast: what the shop offers, which brands it carries, where it is, when it is open, and how to reach someone. Most will then call, send a WhatsApp message, or walk in.

Turkish is the primary language. English is offered as a secondary language through the header toggle.

## Product Purpose

The site is SAN Optik's storefront on the web. It introduces the shop, explains its services, shows the brands it carries, and turns interest into contact: an appointment request through WhatsApp, a phone call, or a visit. Success means a nearby visitor trusts the shop enough to contact it or come in.

## Positioning

- **Personal attention.** Patient, one-to-one help, especially with choosing frames.
- **Brand range.** A broad selection of eyewear and sunglass brands (27 logos on hand), sold as original products.

Both are confirmed by the owner. Any other differentiator needs confirmation before it is presented as a claim.

## Operating Context

- A single physical shop: Adalet, 1586/13. Sk. No:1C, 35530 Bayraklı/İzmir. Monday to Saturday, 09:00–19:30.
- Contact happens through WhatsApp (an appointment form prefills a message, with 30-minute slots within opening hours), phone, Instagram (@san_optikk), and Google Maps.
- The visitor journey runs book or walk in → eye measurement → frame and lens choice → pickup → after-sales adjustment.
- Local search and Google Maps presence matter: the site carries LocalBusiness schema, a sitemap, and Turkish URL slugs.

## Capabilities and Constraints

- Stack: Create React App (react-scripts 5), React 19, React Router 7, Tailwind CSS 3, framer-motion, AOS, lucide-react. A single-page app with an SPA redirect (`public/_redirects`).
- Content lives in `src/data/` (site, services, brands, blog, FAQ, reviews), and UI strings live in `src/context/LanguageContext.js`. Every content change has to be made in both TR and EN.
- Routes: `/`, `/hizmetler`, `/markalar`, `/magazamiz`, `/hakkimizda`, `/blog`, `/sss`, `/iletisim`, `/randevu`, plus detail pages for services, brands, and blog posts, and a privacy page.
- There is no online sales and no backend. Appointments are requests sent over WhatsApp, not confirmed bookings.
- Domain: www.sanoptik.tr (used in package.json, schema, og:url, sitemap and robots.txt). The site shows no email address; the owner removed the unconfirmed one.

## Brand Commitments

- Name: **SAN Optik**. Logo: `src/assets/logo.PNG`.
- Sign-off line from the README: "Gözleriniz bizim için değerli."
- Voice: warm, local, and plain-spoken in Turkish. These are the owner's own words, not marketing copy.

## Evidence on Hand

- Real shop photos: `src/assets/Gallery/` (8 images).
- Brand logos: `src/assets/Brands/` (27 files).
- Short animation clips: `src/assets/animations/` (4 mp4).
- Content: 6 services, 4 blog posts, and 16 FAQ entries in `src/data/`.
- **Unverified. Do not present these as fact:** the stats in `site.js` ("15+ years of experience", "10,000+ customers", "27+ brands"), the reviews in `src/data/reviews.js` (Ayşe K., Mehmet Y. and others; these are placeholders and are not confirmed Google reviews), and the specific service claims (devices, examination length, free repair scope, 3–7 day delivery). Future work must not add new testimonials, figures, or ratings, and it should flag the existing placeholders for the owner rather than amplify them. The real Google reviews link is `googleReviewsUrl` in `site.js`.

## Product Principles

1. **Contact is the conversion.** Every page should make it easy to call, send a WhatsApp message, or find the shop.
2. **Truth over polish.** A small local shop earns trust with real photos and real facts. Invented numbers or reviews undo that trust.
3. **Local first.** Write for a neighbor in Bayraklı, not a national chain's audience. Address, hours, and directions are always close at hand.
4. **Show the range, keep the person.** Brand variety is a reason to visit. Personal help is the reason to choose this shop.
5. **Two languages, one truth.** Turkish leads, and English must stay complete and in sync.

## Accessibility & Inclusion

No product-specific standard has been set. Keep in mind that the visitors are people with vision needs, often older adults choosing progressive lenses, so legible text and generous tap targets matter on mobile.
