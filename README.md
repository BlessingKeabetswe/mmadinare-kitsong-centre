# Mmadinare Kitsong Centre website

Open `Mmadinare_Kitsong_Homepage.html` for the single-file version. It contains the compiled Tailwind CSS, JavaScript and artwork. Google Fonts is optional: the page uses system fonts when offline.

Open `about.html` for the matching About page, or `Mmadinare_Kitsong_About.html` for a version with CSS and JavaScript inlined. Both pages link to each other. The About page includes three explicitly marked spaces for real exterior, workspace and team photos. See `photos/README.md` to add them; no stock or generated photographs are included.

Open `services.html` for the service catalogue, or `Mmadinare_Kitsong_Services.html` for its self-contained preview. It includes six service groups, category filters, expandable preparation guides, FAQs and three spaces for genuine service photos. Enquiry links open the Contact page form with the chosen service selected; only existing form options are accepted. Following a service-selection link does not send an enquiry.

Open `contact.html` for the local enquiry builder, contact-channel placeholders, visit information, FAQs and an entrance-photo slot. `Mmadinare_Kitsong_Contact.html` includes its CSS and JavaScript. Phone and email use the supplied screenshot: +267 76 662 888 and kozushasecretaries@gmail.com. Call/email actions are connected; WhatsApp uses the same number. Exact directions and hours still require confirmation. The map action opens a labelled search.

For the editable version, keep `index.html`, `tailwind.css`, `script.js` and `favicon.svg` together, then open `index.html`.

## Design intent

- Mascom-inspired yellow (#FFE500), dark charcoal (#171717), white and restrained red (#DF2027). These are design choices sampled visually, not certified brand-guide values.
- The selectable hero brings print, business and digital objects forward to explain the centre's service groups.
- Pointer movement is limited to five degrees in the hero and 1.6 degrees on service cards. Touch users use the same service controls without needing hover.
- Scroll reveals run once. Idle hero movement stops when offscreen or in a background tab. A visible motion control pauses animation, and reduced-motion preferences are respected automatically.
- Service filters, enquiry preselection, FAQs, validation, copying and text download work locally. No form is submitted to a backend and no customer details are stored. Email and WhatsApp draft links share the prepared text only when clicked; the visitor reviews and sends it in that app.
- The print designs and typographic MK mark are original concept artwork, not photographs of completed customer work or approved company branding.

## Edit and rebuild

Tailwind utilities are in the four page sources; homepage artwork and shared styles are in `styles.css`; About photo frames and layout are in `about.css`; Services details and preparation guides are in `services.css`; Contact layout is in `contact.css`; theme values are in `tailwind.input.css`. Shared navigation, motion and homepage behaviour are in `script.js`.

From the original workspace, run:

```powershell
node kitsong-website/build.mjs
```

From an extracted copy, install the pinned development dependencies once, then build:

```powershell
npm install
npm run build
```

The build updates `tailwind.css` and all four single-file versions. No build step is needed just to open the supplied pages.

For an optional local HTTP preview, run `node serve.mjs` from this folder, then open http://127.0.0.1:4187/contact.html, /services.html, /about.html or the homepage at /. The server exposes only the public pages, compiled assets and the seven documented photo filenames.

## Validation and remaining work

The About page was checked in Chrome on desktop and responsive 400px and 320px widths using local file access. The motion toggle, mobile menu opening, Escape-to-close and navigation back to homepage services worked. Tailwind compilation, JavaScript syntax and local navigation/asset references were checked. The local HTTP preview could not be reached from the browser in this environment.

The Services page was checked in Chrome on desktop and at a responsive 320px width. Category filtering returned the correct two services, preparation details expanded/collapsed, the mobile menu opened and closed with Escape, and the print enquiry link selected `Print & document services` on the enquiry form (now available on Contact as well as Home).

The Contact page was checked in Chrome on desktop and at 320px width. Required-field validation, service preselection, preparing a message, copying it and the mobile menu worked. No request was sent during testing. Enquiry prepare buttons become submit buttons only after their local JavaScript handlers are installed.

Before publishing, confirm services, current prices, exact location, opening hours and approved branding. Check the supplied phone/email are monitored and whether the same number accepts WhatsApp. See `RESEARCH.md` for source evidence and unresolved flyer conflicts.

## Complete ZIP

Extract the ZIP fully, then open `index.html`. All four source pages, four self-contained previews, compiled CSS, JavaScript, source styles, build/preview tools and photo instructions are included. Run `node validate.mjs` to repeat the package link and control checks. About-page audience links preselect a matching service category; results receive focus after enquiry preparation.
