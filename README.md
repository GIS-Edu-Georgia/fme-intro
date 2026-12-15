# FME: მონაცემთა ავტომატიზაცია GIS-ში · FME: Data Automation for GIS

ორენოვანი (KA/EN) შესავალი FME-ში QGIS-ის მომხმარებლებისთვის: 26 სლაიდი + 22 საბეჭდი A5 ბარათი.
Bilingual (KA/EN) introduction to FME for QGIS users: 26 slides + 22 printable A5 cards.

- Slides: `presentations/fme-intro.html` — keys: `L` language, `S` presenter view, `N` notes, `P` print
- Cards: `dist/FME_cards_KA_EN.pdf` (A5 landscape, both languages side by side; print 2-up on A4 or one per A5)

## Build
```bash
CHROME=/path/to/chrome node build.mjs        # slides + cards HTML + PDF
node build.mjs --no-pdf                      # HTML only
```
One bilingual source: `src/content.mjs` generates both slides and cards, so they never drift apart. Slide engine: `assets/deck.{css,js}` (MIT, from the GIS-Edu-Georgia python-course / gis-day decks).

## Sources and licence
Text is original. Facts about FME follow Safe Software's public documentation; verify against the current FME version before teaching.
FME is a product of Safe Software Inc.; this is an independent educational resource, not affiliated with or endorsed by Safe. Training material from Safe is reusable under the [FME Training Terms of Use](https://www.safe.com/legal/#fme-training-terms-of-use); none is copied here.
Engine: MIT. Content: CC BY 4.0 (proposed — confirm before publishing).
