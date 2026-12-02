# WaveLab

Interactive physics simulations that run in the browser. Plain HTML, CSS and JavaScript. No backend, no paid APIs, no libraries.

**Status:** Session 1 complete. The homepage is built. The five simulations are not built yet.

## Files

| File | Purpose |
|---|---|
| `index.html` | Homepage structure and the five simulation cards with their illustrations |
| `styles.css` | All styling, colour tokens and responsive rules |
| `app.js` | Navigation, mobile menu, simulation registry, notices and the hero wave animation |
| `README.md` | This file |
| `PROJECT_STATUS.md` | What is done and what comes next |

## Save the files

1. Create a folder named `wavelab` on your computer.
2. Save each file inside it with exactly these names: `index.html`, `styles.css`, `app.js`, `README.md`, `PROJECT_STATUS.md`.
3. Keep all five files in the same folder, not in sub-folders.

Use a plain text editor or a code editor such as VS Code. Do not use Word. On Windows, make sure the extensions are `.html`, `.css` and `.js`, not `.txt`.

## Run on a computer

Double-click `index.html`. It opens in your default browser. No installation is needed.

Optional local server (useful for later sessions when simulations are split into more files):

```
cd wavelab
python -m http.server 8000
```

Then open `http://localhost:8000` in the browser.

## Run on an Android phone or tablet

1. Copy the `wavelab` folder to the phone using USB, Google Drive or any file manager.
2. Open `index.html` with Chrome, using a file manager that offers "Open with Chrome". If the file does not open, upload the folder to a free host such as GitHub Pages or Netlify and open the link instead.
3. Check the layout in portrait and landscape.

## Fonts

The heading font (Sora) loads from Google Fonts, so it needs an internet connection the first time. Without a connection the page falls back to the system font and still works.

## Add a simulation later

Open `app.js` and find the `SIMULATIONS` list near the top. When a simulation page is ready, set its `url`:

```js
"shm": { name: "Simple Harmonic Motion", url: "simulations/shm.html" },
```

The Open Simulation button on that card then opens the page. You can also remove the "Coming soon" tag from that card in `index.html`.

## Check list

- Menu links scroll to Simulations and About, and the menu closes on a phone.
- Move the pointer or tap in the hero: the violet wave source follows.
- Press Open Simulation on any card: a notice appears at the bottom.
- Resize the window: five cards become three columns, two columns, then one.
