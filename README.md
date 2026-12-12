# Ember & Saffron

A fictional modern Indian restaurant demo. The palette combines espresso, warm ivory, saffron, and terracotta. All fonts and food photographs are local. The site uses plain HTML, CSS, and JavaScript.

## Preview it

Unzip the project and open index.html in your browser. If you have Python, you can also run `python -m http.server 3000` in that folder and open `http://localhost:3000`. For a phone presentation, use the hosted preview or the GitHub Pages link below.

## Make it yours

Edit the **restaurant** object at the top of **script.js**. Save and refresh after each change.

- **Menu** — copy a dish entry, change its name, description, category, and numeric rupee price. Add `veg: true` or `spicy: true` as appropriate. Signature dishes need `signature: true`, a relative image path, and descriptive alt text. They appear first in the full menu and in the hero carousel.
- **Hours** — give each weekday a list of shifts ordered by opening time. Use `[]` for a closed day. For example, `[["12:00","15:30"],["18:00","00:30"]]` serves lunch, closes for a break, and ends dinner half an hour after midnight. Status uses Asia/Kolkata and refreshes every 15 seconds.
- **Business** — fill in the address, booking note, international phone and WhatsApp numbers, and enquiry message. Use the actual Google Maps directions link for directionsUrl. For mapEmbedUrl, copy only the URL inside the iframe's src from Google Maps → Share → Embed a map. Add official social or delivery links as needed. Empty contact fields hide their shortcuts.
- **Appearance** — styles.css defines the four colors and responsive layouts. index.html contains the hero headline, navigation, and gallery. Keep the demo label while presenting sample content.

## Publish on GitHub Pages

1. Create a public repository. Upload index.html, styles.css, script.js, README.md, and the entire assets folder at the repository root. Commit to main.
2. Open Settings → Pages. Under Build and deployment choose **Deploy from a branch**, then **main** and **/(root)**. Save.
3. Once deployment finishes, open **Visit site** in Pages settings. The project URL usually looks like `https://USERNAME.github.io/REPOSITORY/`. Asset paths are relative, so the repository prefix works.

## Asset permissions

Photos are downloaded from Unsplash and displayed in natural color under the [Unsplash License](https://unsplash.com/license). Source images: [butter chicken](https://images.unsplash.com/photo-1603894584373-5ac82b2ae398), [chicken tikka](https://images.unsplash.com/photo-1599487488170-d11ec9c172f0), [paneer](https://images.unsplash.com/photo-1631452180519-c014fe946bc7), and [dining room](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4). These illustrate the fictional menu and setting.

Barlow Condensed and DM Sans are distributed under the SIL Open Font License. Their license files are included in assets.
