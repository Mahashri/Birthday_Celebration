# 🎄 Captain Cool — Christmas & Birthday Celebration 🎂

A responsive, single-page birthday tribute website for December 25, celebrating Anna as our Manager, Mentor, Brother, Guide and Well-wisher.

## ✨ Features

- Festive Christmas snowfall and winter-inspired visual theme.
- Birthday countdown targeting **December 25, 2026 (India Standard Time)**.
- Personal birthday hero section and portrait.
- Five appreciation cards: Manager, Mentor, Brother, Guide and Well-wisher.
- Personal tribute message.
- A playful, CSS-illustrated cake-cutting scene with the team, Anna and an imagined MS Dhoni special guest cameo.
- Interactive birthday surprise message and confetti.
- Responsive layout for desktop, tablet and mobile.
- Reduced-motion accessibility support.
- No backend, database, framework, package installation or build step required.

## 🧰 Technologies

- HTML5
- CSS3 (Grid, Flexbox, media queries, keyframe animations)
- Vanilla JavaScript (DOM APIs, Date API, event listeners)
- Base project uses plain static files; no external libraries.

## 📁 Project structure

```text
Birthday_Celebration/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── README.md
    └── anna-photo.jpg   # Add the supplied birthday portrait here
```

## 🚀 Run locally

1. Clone or download this repository.
2. Add the birthday portrait as `assets/anna-photo.jpg` (see `assets/README.md`).
3. Open `index.html` in a browser.

For a convenient local development server, use the VS Code **Live Server** extension, or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## 🖼️ Add or replace the portrait

The hero image expects this exact relative path:

```text
assets/anna-photo.jpg
```

Use the photo you have permission to share. Keep the filename unchanged, or update the `src` in `index.html`.

## 🎨 Personalize the page

- Update the birthday year and date in `script.js` and the countdown caption in `index.html`.
- Edit the tribute copy directly in `index.html`.
- Adjust the colour palette at the top of `styles.css` under `:root`.
- The Dhoni moment is a playful imagined fan-scene, not a claim of an actual appearance.

## 🌐 Deploy

This is a static website and can be hosted using GitHub Pages:

1. Open the repository **Settings → Pages**.
2. Select **Deploy from a branch**.
3. Choose `main` and `/(root)`, then save.
4. Wait for the Pages URL to appear in the Pages settings.

---

Made with admiration, gratitude and birthday cheer. ❤️
