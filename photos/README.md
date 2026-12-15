# Real photos for the website

The About, Services and Contact pages intentionally use placeholders. No stock or generated people, building or workspace photos are included.

| Slot | Filename | Suggested minimum size | What to photograph |
| --- | --- | --- | --- |
| 01 | `centre-exterior.jpg` | 1200 × 1350 px | The actual entrance and centre sign |
| 02 | `centre-workspace.jpg` | 1200 × 1050 px | The actual workspace or service counter |
| 03 | `centre-team.jpg` | 1200 × 900 px | The actual team, with their permission |
| 04 | `services-counter.jpg` | 1200 x 900 px | The actual service counter |
| 05 | `services-print-work.jpg` | 1200 x 900 px | Genuine print or design work produced by the centre |
| 06 | `services-digital-workspace.jpg` | 1200 x 900 px | The actual computer or digital workspace |
| 07 | `contact-entrance.jpg` | 1200 x 900 px | The real entrance and visible centre sign |

Save approved JPEGs in this folder. In `about.html` (slots 01-03) , `services.html` (slots 04-06) or `contact.html` (slot 07), find each `REAL PHOTO SLOT` comment and replace its following `div.photo-placeholder` (including that div's contents) with the `img` example in the comment. Keep the `about-photo-media` wrapper and the figure caption. Write specific alt text describing the real photo. The fixed aspect ratios and `object-fit: cover` prevent layout shifts; adjust `object-position` if a face or sign is cropped.

The exterior and service-counter slots keep their subtle 3D frame motion after you add photos. Other photos stay still. Use compressed images, ideally below 300 KB each. Avoid visible customer paperwork, ID numbers and screen contents.

Run `node kitsong-website/build.mjs` from the repository root after editing HTML. Keep this folder beside the HTML and CSS when sharing the site. The single-file previews inline CSS and JavaScript, but any real photos you later add remain external assets.
