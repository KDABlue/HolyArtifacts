# Holy Artifacts

A field guide to sacred, profane, and frankly ridiculous power. Catalogue any
relic by its **holiness vector**, score its **adjusted power**, and watch the
whole collection rank and plot itself live.

Built with **React + Vite**. Purple‑to‑black throughout. Zero chart libraries —
every visualization is hand‑drawn SVG.

![tier](https://img.shields.io/badge/tiers-Trinket→Legendary-8b5cf6) ![stack](https://img.shields.io/badge/React-Vite-a855f7)

---

## The idea

Every artifact carries a 3‑number vector `v = (holy, other, occult)`, each `0–10`:

| Axis | Meaning |
|------|---------|
| **Holy** | Sanctity within its home Abrahamic faith |
| **Other Faiths** | Reverence across the world's other religions |
| **Witchcraft** | Potency in witchcraft & the occult |

### Why not just use the magnitude?

Because raw magnitude *rewards being spread out*, which is nonsense:
`(6,6,6)` has magnitude `10.39`, beating the Holy Grail's `(10,0,0)` at `10.00`.
A relic that is holy in **one** tradition should out‑power a wishy‑washy
jack‑of‑all‑faiths.

So magnitude is scaled by **purity** — how concentrated the holiness is:

```
magnitude   ‖v‖ = √(H² + O² + W²)
purity      P   = ‖v‖² ⁄ (H + O + W)²        (Herfindahl, ranges 1/3 … 1)
POWER       ‖v‖ × P
```

| Vector | Magnitude | Purity | **Power** |
|--------|-----------|--------|-----------|
| `(10, 0, 0)` Holy Grail | 10.00 | 1.00 | **10.00** |
| `(8, 2, 2)` scattered   | 8.49  | 0.50 | **4.24** |
| `(6, 6, 6)` mediocre    | 10.39 | 0.33 | **3.46** |

A neat consequence: reaching the top requires being **both maxed and pure**, so
each tradition has exactly **one** apex relic (Grail, Mjölnir, Necronomicon).

### Tiers

Numeric tier = `ceil(power)`, banded every three, Legendary reserved for the 10s:

| Power | Tier |
|-------|------|
| 1 – 3  | Trinket |
| 4 – 6  | Blessed |
| 7 – 9  | Hallowed |
| 10     | Legendary |

---

## Features

- **30 starter relics** scaling from the Holy Grail down to a rubber duck, across
  Abrahamic, other‑faith, occult, and folk traditions.
- **Live dashboard**, all re‑rendering the instant anything changes:
  - **Power leaderboard** — sorted bar chart, click to inspect.
  - **Tradition map** — a ternary plot placing every relic by its holiness mix;
    corners are pure, the centre is diluted, dot size is power.
  - **Holiness profile** — a radar of the selected relic's three axes.
  - **The purity penalty** — magnitude vs adjusted power, showing how much power
    each relic loses to being spread thin.
- **Consecrate your own** — name it, upload an image *or* pick an emoji, drag the
  three sliders and watch it score in real time.
- **Filter / sort / search** the catalogue; **delete** any relic; **reset** to the
  original 30.
- Your catalogue is saved in the browser (`localStorage`) and survives refreshes.

---

## Running it

Node 18+ is required (this project was built and tested on **Node 24**).

```bash
npm install
npm run dev      # start the dev server (prints a http://localhost:5173 URL)
```

Other scripts:

```bash
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

---

## Project structure

```
src/
  main.jsx                 app entry
  App.jsx                  state + layout
  styles.css               the purple/black design system
  lib/
    power.js               the metric: magnitude, purity, power, tiers
    artifacts.js           the 30 default relics
    colors.js              categorical hues
    format.js              number formatting
  hooks/
    useArtifacts.js        list state + localStorage persistence
  components/
    Backdrop, Header, StatTiles, Legend, TierBadge,
    Leaderboard, RadarPanel, TernaryPlot, AdjustmentScatter,
    FormulaPanel, AddArtifactForm, Gallery, ArtifactCard
```

## Tweaking the metric

All scoring lives in [`src/lib/power.js`](src/lib/power.js). The purity
adjustment is a single line (`power = magnitude × purity`); change it there and
every chart, tier, and ranking follows automatically. The starter relics and
their vectors are in [`src/lib/artifacts.js`](src/lib/artifacts.js).

> Every artifact here is fictional and affectionately unserious.
