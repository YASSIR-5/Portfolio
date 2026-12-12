# Interactive engineering portfolio

Next.js static portfolio for Yassir Ait Ali. French is the default language. The language switch remembers the reader's preference in browser storage.

## Run locally

Requires Node.js 20.9 or later.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

The development site uses port 3000 by default. The production preview uses port 4173. The static site is in `out/`. Use that directory as the public root. It has HTML for the homepage and all five project routes.

## Asset and content updates

- `assets/` contains the original handoff. The project keeps verified derivatives under `public/media/` and selected evidence under `src/content/evidence/`. The production build works with these derivatives and has no dependency on the raw handoff.
- `scripts/prepare_media.py` regenerates the curated media and evidence from the raw handoff with Pillow and pypdf. The included ENIAC music-face MP4 is a separately encoded 1080px-wide silent derivative. Existing browser video files for BLEU were already supplied as web derivatives.
- `src/content/freelance.ts` defines the placeholder gallery entries. Add real screenshots, stack, role, and URL to an entry when approved client assets arrive.
- `src/content/erasmus.ts` defines the photo captions, categories, dates, and optional short-film media. The helix distributes the entries in array order. Replace its image and caption fields and set `placeholder` to false as originals arrive.
- `src/content/public-contact.json` holds the public contact fields and optional approved CV URL. The current CV remains in the raw handoff. Once a corrected copy is approved, add that PDF to the curated media and set `cv` to its public path.
- NASA stills retain their NASA image IDs where displayed. The BLEU promotional clip is the supplied silent derivative. The internship PDF contains the topology and interface outputs from the final report, with the original report kept in the source handoff. The full audit is in `ASSET_AUDIT.md`.

Erasmus placeholders under `public/media/erasmus/` were cropped from a contact sheet made with built-in ImageGen. The prompt requested six independent documentary-style scenes showing Berlin's elevated train, anonymous climate-workshop materials, a lakeside path, an unbranded analog camera, a brick courtyard, and distant film-making silhouettes. The images are explicitly labelled as illustrations in the gallery and lightbox.
