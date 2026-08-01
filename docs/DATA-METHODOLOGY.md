# Data Methodology

## Three evidence levels

Every relevant value belongs to one of these levels:

1. **Official/confirmed:** published by Gaijin or the official War Thunder Wiki. Examples: event pool, price, special stated chance, rank, BR, vehicle type and premium status.
2. **Community estimate:** inferred from a disclosed opening sample because complete official odds were not published.
3. **Manual/editable:** a simulator assumption, such as item weight, rarity grouping, GJN estimate or GJN-to-SL conversion.

The UI must not visually collapse these levels into a single claim.

## Event scope

The event selector covers seasonal containers that are purchased/opened with Silver Lions. Mission-only trophies are excluded because they do not consume the simulated SL balance. The catalog currently covers 17 events from April 2022 through 1 August 2026.

`app/simulatorData.ts` contains curated event metadata and citations. `app/officialItemPools.ts` contains the generated item lists.

## Probability model

The simulator first samples a reward category from editable category probabilities. It then samples an item inside that category using editable relative weights. If category probabilities do not total 100%, the engine normalizes them for the draw and reports the configuration state.

Special item probabilities declared by an official event page are modeled separately and must not be represented as the full category chance. Monte Carlo results are simulations of this configured model, not measurements of Gaijin's private server logic.

## Vehicle data

`work/generate-vehicle-profiles.mjs` extracts fixed fields from official Wiki vehicle lists:

- country
- rank
- role/class
- premium, squadron or standard status
- AB/RB/SB battle ratings
- official Wiki image and unit page

Name aliases are resolved to a Wiki game ID so variants of the same display name share a profile. Generated output is `app/vehicleProfiles.ts`. Manual review is required after every refresh.

## Market values

The Gaijin Market is driven by player supply and demand, and anonymous price requests currently require a session token. Therefore this app uses editable GJN estimates rather than a live price feed. A vehicle that drops directly to the account can legitimately show no market quote; it is not automatically equivalent to a tradable coupon.

When publishing results, call these values `configured GJN value` or `market estimate`, never `current official price`.

## Images

Vehicle images use official Wiki URLs. Other rewards prefer per-item art and fall back to an official category image. External assets can move, disappear, or have separate redistribution terms. A public/commercial release must review permissions independently from the source-code license.

## Refresh procedure

```bash
npm run data:refresh:pools
npm run data:refresh:vehicles
npm run lint
npm test
```

After generation, review event counts, unexpected category changes, unmatched names, duplicate vehicles, zero/invalid BRs, missing image URLs and any new special-rule wording on the official pages.
