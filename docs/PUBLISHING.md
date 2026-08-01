# Publishing And Distribution

## Release profiles

This repository supports two web profiles without changing the simulation model:

- **Local web:** development or private use with Node.js.
- **Public web/PWA:** HTTPS-hosted version installable from a compatible browser.

The possible Steam edition is deliberately outside these profiles and has its own planning document.

## Public web preparation

1. Set a canonical HTTPS URL through `SITE_URL` before the production build.
2. Run `npm ci`, `npm run lint` and `npm test`.
3. Check that remote Wiki/Gaijin images are permitted for the intended distribution and have stable fallbacks.
4. Confirm the disclaimer, privacy wording, source labels and data date.
5. Test installability, offline shell, JSON/CSV downloads, IndexedDB audio and mobile layout on the final origin.
6. Do not bundle user-imported audio files or third-party meme clips.

Production commands for a Node host:

```bash
npm ci
npm run build
SITE_URL=https://example.com npm run start
```

The server listens on `PORT` (default `3000`). Put it behind an HTTPS reverse proxy on a VPS or use a platform that supports a persistent Node process.

## Codex Sites

The repository includes `.openai/hosting.json`. When publication is explicitly requested in Codex, use the Sites hosting workflow, set the canonical URL, verify the deployed page and record the deployment target in release notes. Building locally does not publish anything by itself.

## Container hosts

The included `Dockerfile` produces a Node 22 production image. Build and run it with:

```bash
docker build -t sl-crate-simulator .
docker run --rm -p 3000:3000 -e SITE_URL=http://localhost:3000 sl-crate-simulator
```

Platforms such as a VPS, Render, Railway, Fly.io or another container host can use the same image. Verify current provider limits and pricing before choosing a platform.

## Git repository

### First GitHub publication

The package metadata is prepared for:

`https://github.com/ozzyrb1997-pixel/war-thunder-sl-crate-simulator`

Create an empty repository with that name on GitHub, then run the following commands from this project folder:

```bash
git add .
git commit -m "Initial web release"
git remote add origin https://github.com/ozzyrb1997-pixel/war-thunder-sl-crate-simulator.git
git push -u origin main
```

Review the staged file list before committing. The ignore rules exclude dependencies, builds, local environment files, scratch research material, and personal audio. GitHub Actions, issue forms, Dependabot, security guidance, contribution guidance, the MIT license, third-party notices, and the illustrated English guide are included.

After the first push, use `public/og.png` as the repository social preview in **Settings > General > Social preview**. Add a short repository description and the topics `war-thunder`, `silver-lions`, `monte-carlo`, `simulator`, and `pwa`.

Recommended release flow:

1. Commit source, lockfile, docs, tests, and the three reproducible `work/*.mjs` data scripts.
2. Do not commit `node_modules`, `dist`, scratch files under `work`, server logs, downloaded research images, or personal audio.
3. Tag semantic versions such as `v0.1.0`.
4. Attach release notes, screenshots and any optional static export to the repository release page.
5. Include the data cutoff date and separate official changes from model-estimate changes.

The included CI workflow validates lint, build and tests on pushes and pull requests. This edition does not ship Electron, an installer or a portable executable; desktop distribution belongs only to a possible separate future edition.

## Privacy

The app has no account login or server-side user database. Settings/results use localStorage; personal audio uses IndexedDB. External image URLs and clicked source links can still contact third-party domains. A hosted release should disclose this behavior in its privacy page and avoid adding analytics without explicit documentation.
