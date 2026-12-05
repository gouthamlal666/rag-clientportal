# RAG Holdings · Client Portal (front-end prototype)

HTML + Tailwind CSS + Alpine.js. Built from *RAG Customer Portal Wireframes (v2)*, using the ragroup.ae visual language (deep navy `#001024`, champagne gold gradient, Montserrat).

## Run

```bash
python3 -m http.server 5178
```

Open http://localhost:5178 to see the login page. Any email or password signs you in to the demo.

## Structure

| File | What it is |
|---|---|
| `index.html` | Login, sign-up and forgot-password page (wireframe 1) |
| `app.html` | The portal shell (sidebar, top bar, mobile bottom bar) and every view, switched by the hash router |
| `assets/js/app.js` | Alpine component: routing, state, cart and VAT math, corporate-services wizard, **demo data** |
| `assets/js/tailwind.config.js` | Brand tokens (navy, gold, fonts) |
| `assets/css/styles.css` | Component layer: buttons, cards, inputs, navy panels, stepper |
| `assets/img/logo-rag-holdings.png` · `-dark.png` | Official logo, trimmed. The white version is for navy backgrounds (login, sidebar). The navy version is for white backgrounds (invoices, favicon). |
| `favicon.ico` · `assets/img/favicon/` · `site.webmanifest` | Browser-tab icon, iPhone home-screen icon and Android app icons: the white RAG mark with a gold bar on a navy square |
| `assets/img/photo-fallback.jpg` · `login-hero.jpg` | Shown only if a stock photo can't load (for example offline) |

## Imagery

Stock photos come from [Unsplash](https://unsplash.com/license), which is free for commercial use with no attribution required. All of them are listed in one place, the `IMG` map at the top of `assets/js/app.js`. Each entry is an Unsplash photo ID, so you can swap in RAG's own photography by changing that map. If a remote image can't load (for example offline), it falls back to `assets/img/photo-fallback.jpg`.

The images are linked from Unsplash's CDN, not copied into the project. Before launch, swap in real photos of RAG Tower, RAG BIZ HQ and RAG Global so customers see the actual centres.

## 360° virtual tours

Each business centre has a 360° tour, in the style of a 3DVista tour. Open it from **360° Virtual Tours** in the sidebar, the **360°** badge on the dashboard centre cards, the **360°** button or photo overlay on Find Workspace, or the **360° Virtual Tour** button on any space's photos. Each centre's tour has its own link that can be shared: `app.html#/tour/tower`, `#/tour/bizhq` or `#/tour/global`.

- A fly-in animation when the tour opens, and a short step-in zoom on each new room
- Gold arrows on the floor for walking between rooms, a strip of room thumbnails, and previous/next room buttons
- Call, directions and share buttons; zoom, auto-rotate and full screen controls

- The viewer is [Pannellum](https://pannellum.org) (MIT licence, free). It is loaded from a CDN only the first time a tour is opened, so it doesn't slow down other pages.
- The tours are set up in the `TOURS` map in `assets/js/app.js`: rooms per centre, the starting direction (`yaw`), and the gold rings (`links`).
- **The current panoramas are placeholders.** They are free (CC0) interior panoramas from [Poly Haven](https://polyhaven.com/license), not RAG's buildings. Before launch, shoot each centre with a 360° camera (for example Insta360 or Ricoh Theta), export 2:1 equirectangular JPGs (about 6000×3000, under 3 MB each), put them in `assets/img/360/`, and point each `img` at them. A Matterport or Google Street View tour can be embedded instead if RAG already has one.

## Routes → wireframes

| Route | Screen |
|---|---|
| `#/dashboard` | 2 Dashboard |
| `#/workspace` | 3 Find location |
| `#/spaces?type=…&centre=…` | 4 Spaces listing (also Meeting Rooms, Day Pass and Virtual Office in the sidebar) |
| `#/space/:id` | 5 Space details |
| `#/packages/:id` → `#/customize` | 6 Choose package, 7 Customize package |
| add-to-cart modal → `#/cart` | 8 Added to cart, 9 Cart summary |
| `#/checkout` | 10 Checkout and 11 Payment (3 steps) |
| `#/confirmed` | 12 Booking confirmed |
| `#/bookings` | 13 My bookings, including the Service Requests tab |
| `#/invoices` | 14 Invoices (preview and print to PDF) |
| `#/profile` | 15 Account & profile |
| `#/corporate` | 16–17 Corporate Services hub |
| `#/cs/formation` · `#/cs/visa` · `#/cs/attestation` · `#/cs/general` | 18–23 Wizard (jurisdiction, activities, visa, attestation, upload, call back) |
| `#/cs-done` | 24 Request submitted |
| `#/support` | Support (contact, FAQ, ticket) |

## Wiring up a backend

Every constant at the top of `app.js` (`CENTRES`, `SPACES`, `PACKAGES`, `ADDONS`, `ACTIVITIES` and the rest), plus the seed `bookings`, `invoices` and `serviceRequests`, should come from an API with the same object shape. The cart and history are saved to `localStorage` only for the demo. Before go-live:

- Auth (login, sign-up, OTP or 2FA, password reset)
- Availability and pricing API
- Payment gateway redirect: card details are never collected in the portal
- Invoice PDF generation
- File upload storage for corporate-services documents
- Push corporate-services requests to the CRM as leads (wireframe 24 note)

For production, replace the Tailwind Play CDN with a Tailwind CLI build.

## Motion & UX

All motion lives in `assets/css/styles.css` (the "MOTION SYSTEM" section) and in the Alpine directives at the top of `assets/js/app.js`. Everything is turned off for visitors whose device is set to reduce motion (`prefers-reduced-motion`).

| Directive / class | Effect |
|---|---|
| `x-reveal` · `x-reveal:left` / `:right` | Fades and lifts an element in, with a blur, when it scrolls into view. Items that enter together play one after another. |
| `x-tilt` | 3D tilt and a soft spotlight that follows the pointer on photo cards. Mouse and trackpad only. |
| `x-parallax="0.14"` | Slow parallax on banner photos, combined with a gentle zoom (`.kenburns`) |
| `x-count` · `x-count.aed` | Numbers count up when they come into view |
| `x-burst` | A burst of gold particles on success screens |
| `.enter`, `.line-mask` | Login page entrance and the line-by-line headline reveal |

Also included: a gold progress bar at the top on each page change, a scroll-progress line and drop shadow on the header, a staggered sidebar entrance, a ripple on every button, photos that fade in once loaded, modals that open with a soft scale and blur, and an animated gold gradient on headlines.
