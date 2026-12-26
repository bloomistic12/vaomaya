# VAOMAYA · The Essence of Divine Living

Open this folder in Codex. The current site is a static web application with plain JavaScript, strict TypeScript for selected logic and content, CSS and local images. The browser needs no package manager or runtime framework.

## Start here

For an immediate look, double-click original/index.html. This is the self-contained published snapshot from revision d0b8954c654dd6b803afd4573095738f53afb819. Local file mode may limit browser translation and preference storage.

For editing, install Node.js 24 LTS with npm. Open a terminal in the folder containing package.json and run

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4173 and refresh after each rebuild. Stop with Ctrl+C. Set PORT to change the local port. Installation downloads pinned development dependencies. The ZIP already includes a ready-to-serve dist folder.

## Where to make changes

| Location | Purpose |
| --- | --- |
| src/index.html | Page structure, inline SVG and ordered classic script tags |
| src/styles | Numbered stylesheets in cascade order |
| src/app/config.ts | Public WhatsApp destination |
| src/app/core.ts | Assessment scoring, keyword processing and wing animation |
| src/content/guidance.ts | Four themes with four readings each |
| src/app/guidance.js, prompts.js | Reading navigation and prompts |
| src/app/assessment.js, rituals.js, senses.js | Assessment, daily practices and the sensory experience |
| src/app/catalog.js, consultations.js | Gifts, sessions and contact interface |
| src/app/help.js, tara.js | Local help responses and the interactive tour |
| src/content/artwork.json, src/app/artwork.js | Artwork translations, story dialogs and enlargement |
| src/app/dictionary.js, languages.js | Translation tables, language selection and dynamic text handling |
| src/assets | All 35 runtime image files, including Tara's 22 frames |
| design | Blender source, PNG renders and three available master images |
| original | Frozen single-file backup |
| dist | Generated website, replaced on each build |

The versioned source and generated files are separate. The build compiles TypeScript into classic scripts, converts the artwork JSON into a browser script and copies the remaining static files. Keep tag order intact because scripts share bindings. Preserve the positions of the 42 entries in each artwork language. Indices 11–38 are paired story and closing lines for the 14 artworks. Language changes rely on English text keys. Update corresponding translations when changing copy.

## Checks

```sh
npm run check
npx playwright install chromium
npm run test:browser
```

The first command type-checks, builds and runs Node tests. Browser tests start a local server on port 4173, so stop the dev server first. CHROMIUM_PATH can point to an existing Chromium executable. Desktop and mobile Chromium tests exercise the reading paths, stories, translated artwork headings, tour and assessment. They do not certify translation quality, accessibility or every device. Additional browser languages depend on browser support and language packs. Review translated prose with native speakers before launch.

## Deployment

Push the contents of this folder to a private GitHub repository. Import the repository into Vercel with this folder as the project root and Node 24 selected. The supplied vercel.json installs dependencies, builds the site and serves only dist. An alternative static host can serve the contents of dist directly. Keep original and design outside the public web root. The GitHub Actions workflow checks changes without deploying them.

## Before accepting client enquiries

The WhatsApp destination in src/app/config.ts is intentionally blank in the archived version. Set it to a public business number including country code, using digits only, rebuild, and verify the intended recipient before sharing the site. Until configured, WhatsApp asks for a recipient. Messages are drafts that visitors review and send themselves.

The site has no server, account system, payment processing, booking calendar or client database. The assessment runs in the browser. Language selection can be remembered locally. Tara uses scripted guidance and pre-rendered animation. Review privacy wording and test contact flows on a real phone before accepting sensitive information. Never put credentials in client code.

## Tara artwork

The 3D model is built procedurally. Rendering is optional. Use Blender 4.3.2 in a fresh background process because the script resets the scene. From this folder, run

```sh
blender --background --python design/tara/model.py -- 0 11 f
blender --background --python design/tara/model.py -- 0 11 p
python design/tara/encode.py
npm run build
```

The first two commands replace the float and point PNG sequences in design/tara/renders. The Python 3 encoder needs ImageMagick 7 and replaces the corresponding WebP images under src/assets/tara. Back up custom renders before rerunning.
