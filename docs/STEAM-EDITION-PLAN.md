# Separate Steam Edition Plan

Status: planning only. Do not apply these changes to the current local/web/repository version automatically.

## Feasibility

A separate desktop simulator can technically be submitted as software or a game through Steamworks. The current project is web/PWA only. The main risk for a future edition is not the package format; it is the right to distribute third-party names, vehicle art, event art, sounds and marketing materials.

Current official checkpoints:

- Steam Direct charges a per-app fee and requires onboarding paperwork.
- Valve reviews both the store page and product build before release.
- The content survey must accurately disclose relevant themes and pre-generated AI content.
- The publisher promises that the build does not include unlawful or infringing content.
- Gaijin's content-creator guidelines restrict commercial use and redistribution of extracted game materials without applicable permission.

Sources:

- [Steam Direct fee](https://partner.steamgames.com/doc/gettingstarted/appfee)
- [Steam review process](https://partner.steamgames.com/doc/store/review_process)
- [Steam content survey](https://partner.steamgames.com/doc/gettingstarted/contentsurvey)
- [Gaijin content-creator guidelines](https://legal.gaijin.net/contentrules)

## Recommended separate product

Create a separate branch/repository and product identity rather than changing this project in place. Keep the statistical engine, but perform these tasks independently:

1. Obtain written permission from Gaijin for every intended use of War Thunder names, marks and hosted/bundled artwork, or replace them with original licensed assets and neutral terminology.
2. Use an original product name and icon, with a prominent non-affiliation statement.
3. Remove all unlicensed meme audio and prevent imported personal audio from entering store builds or cloud saves.
4. Decide whether externally hosted images are allowed; if not, replace them with licensed local assets.
5. Describe the product as a probability/Monte Carlo simulator with no real-money wagering, deposits, withdrawals, item trading or account integration.
6. Add a dedicated privacy policy, EULA, support address, age/content disclosures and accessibility review.
7. Declare the pre-generated AI social artwork if it ships with the Steam build or appears in store materials.
8. Add Steamworks build scripts, depot layout, launch options, cloud-save exclusions and achievements only after the legal/content review.
9. Build and sign a new Windows package for that separate edition, then test it through a private Steam branch.
10. Submit the store page and build at least seven business days before the target release window to leave room for requested changes.

## Commercial decision gate

Do not pay the app fee or announce a release until written asset permissions, product identity, support ownership, pricing and data-maintenance responsibility are settled. Treat approval by Valve as separate from permission by Gaijin; one does not replace the other.
