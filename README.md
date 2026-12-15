# FME: მონაცემთა ავტომატიზაცია GIS-ში · FME: Data Automation for GIS

ორენოვანი (KA/EN) შესავალი FME-ში QGIS-ის მომხმარებლებისთვის: 27 სლაიდი + 24 საბეჭდი A5 ბარათი.
Bilingual (KA/EN) introduction to FME for QGIS users: 27 slides + 24 printable A5 cards.

- Slides: `presentations/fme-intro.html` — keys: `L` language, `S` presenter view, `N` notes, `P` print
- Cards: `dist/FME_cards_KA_EN.pdf` (A5 landscape, both languages side by side; print 2-up on A4 or one per A5)

## Build
```bash
CHROME=/path/to/chrome node build.mjs        # slides + cards HTML + PDF
node build.mjs --no-pdf                      # HTML only
```
One bilingual source: `src/content.mjs` generates both slides and cards, so they never drift apart. Slide engine: `assets/deck.{css,js}` (MIT, from the GIS-Edu-Georgia python-course / gis-day decks).

## Licence and Safe Software material
Engine and scripts: MIT. Teaching text: CC BY 4.0 (see [LICENSE](LICENSE)).
Screenshots, diagrams and logos come from Safe Software and are **not** under these licences: see [NOTICE](NOTICE). FME® is a registered trademark of Safe Software Inc.; this is an independent resource, not endorsed by Safe.
