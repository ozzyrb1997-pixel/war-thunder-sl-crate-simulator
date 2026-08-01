# War Thunder SL Crate Simulator

An unofficial, local-first web/PWA simulator for seasonal War Thunder crates purchased with Silver Lions. It combines sourced historical reward pools, editable probability assumptions, a weighted opening reel, session analysis, and Monte Carlo simulation.

The app does not connect to a Gaijin account, spend real Silver Lions, open real crates, trade items, or involve real-money wagering.

![War Thunder SL Crate Simulator preview](public/og.png)

## Guides

- [Illustrated user guide (English)](docs/USER-GUIDE.md)
- [Detailed user guide (English)](outputs/USER-GUIDE-EN.md)
- [Guia detalhado em PT-BR](outputs/GUIA-DE-USO-PT-BR.md)
- [Data methodology](docs/DATA-METHODOLOGY.md)
- [Publishing and deployment](docs/PUBLISHING.md)
- [Separate Steam edition plan](docs/STEAM-EDITION-PLAN.md)

English is the default interface language. PT-BR remains available from the **Language** selector, and switching languages does not reset settings or results.

## Quick Start

Requirements: Node.js 22.13 or newer and npm on Windows, macOS, or Linux.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If the port is occupied, use the address printed by the development server.

Run the complete local validation before contributing or publishing:

```bash
npm run check
```

## First Simulation

1. Choose **Simple** for the streamlined view or **Full** for every editor and analysis panel.
2. Select an **Event / pool**.
3. Enter the total starting balance in **Total / initial balance**.
4. Use `x1`, `x10`, `x50`, `x100`, or `x200`, or set a custom **Manual openings** value and select **Simulate session**.
5. Read the reel's **Latest drop**, the separate **Top prize**, spending, equivalent return, net result, and won vehicles.
6. In Full view, run **Monte Carlo** to compare many sessions or edit probabilities, items, weights, and GJN assumptions.

Every button provides a hover description and accessible name. The last quick-open multiplier used remains highlighted.

## Main Features

- 17 sourced SL-purchasable seasonal event pools from 2022 through 1 August 2026.
- Complete available event catalogs, including vehicles, camouflage, decals, decorations, profile items, loading screens, consumables, trophies, and SL rewards.
- 226 vehicle profiles with country, role, rank, AB/RB/SB battle ratings, and premium/squadron/standard status.
- Editable category probabilities, item weights, rarity labels, GJN values, and GJN-to-SL conversion.
- Direct-account vehicle drops kept separate from potentially tradable coupons.
- Weighted 48-item reel with rarity accents, deceleration, center-marker alignment, and reduced-motion support.
- Quick opening for `x1`, `x10`, `x50`, `x100`, and `x200` in automatic batches of up to 10.
- Full-balance automatic opening in batches of 10, including optional SL reward reinvestment.
- Single-session history, category/item distributions, spending, returns, net result, and vehicle tracking.
- Monte Carlo averages, median, percentiles, profit chance, and chances of at least one vehicle or rare vehicle.
- Separate **Latest drop** and persistent **Top prize** displays.
- English/PT-BR interface with Simple and Full views backed by one shared state.
- JSON configuration/result round-trip and CSV history export.
- Synthetic slot-machine effects with built-in voices disabled.
- Optional personal audio stored only in browser IndexedDB and excluded from exports/releases.
- Installable PWA with per-event offline artwork preparation.

## Data Integrity

The simulator deliberately keeps three evidence levels separate:

- **Official / confirmed:** event name, published cost, listed reward pool, special published rules, and fixed vehicle Wiki statistics.
- **Community estimate:** unpublished category odds inferred from identified historical samples, including sample size and source.
- **Manual / editable:** internal item weights, operational rarity labels, GJN values, and GJN-to-SL conversion.

Gaijin does not publish a complete odds table for these crates. Monte Carlo output therefore measures the configured model; it does not discover or predict private server odds. Special officially stated per-item chances, such as approximately `0.001%`, remain separate from estimated category probability.

See [DATA-METHODOLOGY.md](docs/DATA-METHODOLOGY.md) for normalization, market-value, direct-drop, and refresh rules.

## Included Events

- Nuclear Football 2026
- Horseshoe Pouch 2026
- Festive Cupcake 2025
- Explosive Watermelon 2025
- Infantry Backpack 2025
- Snake Box 2025
- Snow Globe 2024
- Travel Suitcase 2024
- Toolbox 2024
- Dragon Box 2024
- Snowman 2023
- Ice Cream Bucket 2023
- Demolition Crate 2023
- Lucky Pinata 2023
- Ice Chest 2022
- Summer Cocktail 2022
- April's Chest 2022

Mission-only trophies are intentionally excluded from this selector because they do not consume the simulated SL balance.

## Primary Sources

Official event pages:

- [Nuclear Football 2026](https://warthunder.com/en/news/9989-special-the-nuclear-football-en)
- [Horseshoe Pouch 2026](https://warthunder.com/en/news/9899-special-the-horseshoe-pouch-en)
- [Festive Cupcake 2025](https://warthunder.com/en/news/9863-special-the-festive-cupcake-for-silver-lions-en)
- [Explosive Watermelon 2025](https://warthunder.com/en/news/9628-special-the-explosive-watermelon-en)
- [Infantry Backpack 2025](https://warthunder.com/en/news/9463-special-the-infantry-backpack-en)
- [Snake Box 2025](https://warthunder.com/en/news/9347-special-the-snake-box-en)
- [Snow Globe 2024](https://warthunder.com/en/news/9289-event-the-snow-globe-for-silver-lions-en)
- [Travel Suitcase 2024](https://warthunder.com/en/news/9015-special-the-travel-suitcase-en)
- [Toolbox 2024](https://warthunder.com/en/news/8843-the-toolbox-en)
- [Dragon Box 2024](https://warthunder.com/en/news/8719-special-the-dragon-box-en)
- [Snowman 2023](https://warthunder.com/en/news/8644-event-winter-extreme-earn-yourself-rewards-this-festive-season-en)
- [Ice Cream Bucket 2023](https://warthunder.com/en/news/8384-event-summer-extreme-en)
- [Demolition Crate 2023](https://warthunder.com/en/news/8227-event-legend-of-victory-bm-31-12-andryusha-en)
- [Lucky Pinata 2023](https://warthunder.com/en/news/8160-special-lucky-pi%C3%B1ata-en)
- [Ice Chest 2022](https://warthunder.com/en/news/8021-event-winter-quest-en)
- [Summer Cocktail 2022](https://warthunder.com/en/news/7796-event-summer-quest-en)
- [April's Chest 2022](https://warthunder.com/en/news/7632-event-children-of-arachis-desert-cinnamon-and-giant-worms-en)

Vehicle and market references:

- [War Thunder Wiki](https://wiki.warthunder.com/)
- [IS-7 on the official Wiki](https://wiki.warthunder.com/unit/ussr_is_7)
- [Gaijin Market overview](https://wiki.warthunder.com/197-gaijin-market)

Community samples used for unpublished probabilities:

- [Real Drop Rates for Vehicles From SL Crates](https://forum.warthunder.com/t/the-real-drop-rates-for-vehicles-from-sl-crates/320624)
- [Travel Suitcase drop chances](https://forum.warthunder.com/t/travel-suitcase-drop-chances-what-we-found/152701)
- [Snake Box community project](https://forum.warthunder.com/t/community-project-calculating-the-snake-box-drop-changes/207294)

## PWA And Offline Use

The project remains web-only; it does not include Electron, a Windows installer, or a portable executable.

Use **Install** in a compatible Chromium browser to add the PWA. A public deployment requires HTTPS. While online, use **Prepare offline** after selecting an event to cache the app shell and available artwork for that event. Repeat for other events whose external images should work offline.

## Repository Structure

- `app/page.tsx`: client interface, simulation, persistence, audio, and import/export.
- `app/simulatorData.ts`: event presets, initial assumptions, and source metadata.
- `app/officialItemPools.ts`: generated official event-item catalog.
- `app/vehicleProfiles.ts`: generated official Wiki vehicle profiles.
- `app/rewardArt.ts`: category artwork fallbacks.
- `work/*.mjs`: tracked source-data generators and validator.
- `tests/`: server-render and product-invariant checks.
- `docs/`: illustrated guide, methodology, publishing, and separate Steam planning.
- `outputs/`: detailed bilingual guides and the consolidated future-use prompt.
- `.github/`: CI, issue forms, dependency updates, and pull-request template.

## Refreshing Source Data

Only refresh source-derived data when the upstream pages need an update:

```bash
npm run data:refresh:pools
npm run data:refresh:vehicles
npm run data:validate
npm run check
```

Inspect every generated diff. An upstream layout change can produce incomplete data even when a scraper exits successfully.

## GitHub Release Checklist

1. Run `npm ci` and `npm run check` from a clean checkout.
2. Smoke-test both views, both languages, quick opening, full-balance mode, Monte Carlo, resets, JSON/CSV, offline preparation, and vehicle cards.
3. Confirm the data cutoff and distinguish official changes from model-estimate changes.
4. Set `SITE_URL` to the final HTTPS origin before the production build.
5. Review third-party artwork and trademark permissions for the intended distribution.
6. Update `CHANGELOG.md`, version, screenshots, and release notes.
7. Tag semantic releases such as `v0.1.0`.

GitHub Actions runs lint, build, and tests on pushes to `main` and on pull requests.

## Deployment

For a normal Node host:

```bash
npm ci
npm run build
npm run start
```

Set `SITE_URL` to the canonical HTTPS origin in the host environment. The server uses `PORT` or defaults to `3000`. Docker and Codex Sites instructions are available in [PUBLISHING.md](docs/PUBLISHING.md).

## Privacy, Rights, And Disclaimer

Settings and simulation results use localStorage. Personal audio uses IndexedDB. External image URLs and source links can contact third-party domains. No analytics are included.

This is an unofficial community project with no affiliation or endorsement from Gaijin Entertainment. War Thunder, related names, images, and marks belong to their respective owners. Simulation results do not alter or guarantee real drops. The project offers no deposits, withdrawals, GJN purchases, item trading, or account integration.

Project code and original documentation are licensed under [MIT](LICENSE). Third-party content is not relicensed; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Creator

- [YouTube: @OpFor473](https://www.youtube.com/@OpFor473)
- [TikTok: @opfor197](https://www.tiktok.com/@opfor197)
- [GitHub: ozzyrb1997-pixel](https://github.com/ozzyrb1997-pixel)
