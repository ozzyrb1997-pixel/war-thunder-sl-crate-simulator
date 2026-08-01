# Codex Project Guide

## Goal

Maintain a web/PWA simulator for War Thunder Silver Lions seasonal crates. Preserve a strict distinction between official pool facts, community-estimated odds, and user-editable assumptions.

## Product invariants

- Simple and advanced views share one simulation engine and one saved state.
- English is the default for fresh installs and full reset; PT-BR remains a complete selectable translation.
- Switching view mode must never reset settings or results.
- The highlighted top prize is the highest configured SL-equivalent item in the selected pool; it is not the latest roll result.
- Official event costs, pools, and special rules must cite the source page.
- Category odds, internal item weights, rarity labels, GJN values, and GJN-to-SL conversion remain editable and labeled as estimated/manual where appropriate.
- Direct vehicle drops and tradable coupons must not be treated as the same market outcome.
- Imported personal audio stays in IndexedDB and is never silently bundled into exports or releases.
- The Steam edition is a separate future plan. Do not apply its branding/licensing changes to the current app unless the user explicitly requests a separate branch/version.

## Architecture

- `app/page.tsx`: client UI, simulation, persistence, PWA prompt, audio, import/export.
- `app/simulatorData.ts`: curated event settings, vehicle values, source metadata.
- `app/officialItemPools.ts`: generated official event-item catalog.
- `app/vehicleProfiles.ts`: generated fixed vehicle profiles from official Wiki lists.
- `app/rewardArt.ts`: category art fallbacks.
- `work/generate-official-pools.mjs`: official pool scraper/generator.
- `work/generate-vehicle-profiles.mjs`: official Wiki profile generator.

## Commands

```bash
npm ci
npm run dev
npm run check
```

Refresh source-derived data:

```bash
npm run data:refresh:pools
npm run data:refresh:vehicles
```

Always inspect generated diffs and rerun lint/tests. A page layout or wording change in an upstream site can silently change extraction quality even when the generator exits successfully.

## Data rules

- Prefer official War Thunder news/Wiki pages as primary sources.
- Use community samples only for unpublished odds and record sample size/date.
- Do not describe a configured GJN amount as a live market price.
- Keep special per-item chances, such as an officially stated `0.001%`, separate from estimated category probability.
- New seasons should be added only after confirming they consume SL; mission-only trophies belong outside this selector.
- Preserve all listed item categories, including non-vehicle rewards.

## UI rules

- Retain the saturated black/electric-blue identity and readable rarity accents.
- Every button needs an accessible name plus a visible-on-hover description.
- Keep the opening reel, top-prize showcase, last-drop state, and vehicle hover card responsive.
- Keep quick-open controls for x1, x10, x50, x100, and x200 on the shared simulation engine; larger counts run in batches of 10.
- Official image failures need a category fallback; never leave a won item as an unexplained blank tile.
- PT-BR and EN strings must be updated together.

## Release checklist

1. Run both data generators only when upstream data needs refresh.
2. Run `npm run lint` and `npm test`.
3. Smoke-test simple/advanced switching, a 10-box auto session, full-balance auto mode, Monte Carlo, reset, JSON round-trip, CSV export, audio import, and vehicle hover cards.
4. Verify the production URL, manifest, service worker and PWA installation flow.
5. Update guides, changelog, version, screenshots and release notes.

## Publishing

For web publication set `SITE_URL` to the canonical HTTPS origin before building. This repository contains `.openai/hosting.json`; when the user asks Codex to publish, use the Sites hosting workflow. For other providers, follow `docs/PUBLISHING.md`.

Useful Codex plugins for maintenance are Browser for visual QA, Sites for hosting, GitHub for repository/release work, and Figma for design handoff. The web application must not depend on those plugins at runtime.
