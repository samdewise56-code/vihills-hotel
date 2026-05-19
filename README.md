# Vihill Hotel

Static website for Vihill Hotel in Accra, Ghana. **HTML, CSS, and vanilla JavaScript only** — no npm, React, or build step.

## Project structure

```
index.html          Home (hero + about)
about.html          About
rooms.html          Rooms & suites
services.html       Amenities & facilities
gallery.html        Photo gallery
contact.html        Location & booking
css/style.css       All styles
js/script.js        Navbar, mobile menu, animations
js/images.js        Image path reference (optional)
assets/images/      Hotel photos
```

## Run locally

Double-click `index.html`, or serve the folder:

```bash
npx serve .
```

## GitHub Pages

1. Push this repository to GitHub.
2. **Settings → Pages →** deploy from branch `main`, folder **/ (root)**.
3. Site URL: `https://<username>.github.io/<repo-name>/`

The `.nojekyll` file ensures GitHub Pages serves the site as static files.

## Images

Photos live in `assets/images/`. Current mappings:

| Page / section | File |
|----------------|------|
| Hero | `Vihillheroimage.png` |
| About | `vihilllivingroom.png` |
| Standard room | `vihillstandard.png` |
| Deluxe room | `vihilldulexeroom.png` |
| Executive room | `vihillexecutiveroom.png` |
| Gallery (6 tiles, in order) | `vihillroom.png`, `vihillroom2.png`, `vihillroom3.png`, `vihillroomview.png`, `vihilloutview.png`, `vihillexecutiveroom2.png` |
