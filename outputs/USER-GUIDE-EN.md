# User Guide - SL Crate Simulator

For a shorter walkthrough with real screenshots, see [`docs/USER-GUIDE.md`](../docs/USER-GUIDE.md).

This guide covers the first opening through the advanced tools. The application is a local simulator: it does not access your account, spend real Silver Lions, or predict War Thunder server outcomes.

## 1. Open the web edition

This edition is web/PWA only. Install Node.js 22.13 or newer and run these commands in the project folder:

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. To use it like an app, click **Install** in the control bar. If no prompt appears, open the Chrome/Edge menu and select **Install this site as an app**. This edition has no installer or portable executable.

### Prepare for use without internet

1. While online, select the event you want to use.
2. Click **Prepare offline**.
3. Wait for the message reporting how many files were saved.
4. Repeat for every event whose artwork you want available offline.

The engine, pools, and settings are already bundled with the application. Offline preparation additionally downloads the current event's external official artwork. Some image servers may reject storage; the app reports those failures and keeps the category fallback where possible.

## 2. Two-minute quick start

1. Select **View: Simple** at the top.
2. Choose **Português** or **English**.
3. Pick a season/container under **Event**.
4. Enter the starting **SL balance**.
5. Choose `x1`, `x10`, `x50`, `x100`, or `x200` on the console, or enter a custom **Openings** count.
6. Click the desired multiplier or **Simulate session**.
7. Read the reel result, financial summary, and won vehicles.

Hover over any button to see a short description of its action.

## 3. Simple and Full views

Both views use the same draw engine and saved state.

**Simple** keeps the event, balance, openings, costs, full-balance batch mode, reel, top prize, latest drop, core results, and won vehicles.

**Full** adds Monte Carlo, editable odds/pools, full history, import/export, sources, and the personal-audio manager.

Switching views does not erase settings or results.

## 4. Select an event

The selector contains 17 SL-purchasable seasonal containers from 2022 through 1 August 2026. Selecting an event loads its published costs, available official reward list, special rules, initial estimated probability model, and configured vehicle values.

Mission-only trophies are excluded because they do not consume the simulated SL balance.

## 5. Balance, cost, and openings

**Starting balance:** Silver Lions available to the session.

**Box cost:** price of one container.

**Key cost:** extra opening cost when applicable.

**Cost per opening:** box plus key.

**Openings:** count used by a manual session.

**Quick open:** `x1`, `x10`, `x50`, `x100`, and `x200` open exactly that amount. The last button used stays blue to show the active selection. Counts above 10 are processed automatically in batches of 10 and reported as one consolidated session.

If the balance cannot pay for every requested opening, the session stops before the next unaffordable one.

## 6. Automatically spend the balance in batches of 10

Enable **Auto-bet full balance in batches of 10 boxes**.

The simulator runs groups of 10 while possible. If the remaining balance pays for fewer than 10, it opens the affordable remainder. It stops when another opening cannot be paid.

With **Keep SL rewards in balance** enabled, SL rewards are reinvested and can fund additional batches. A local safety limit prevents an unusually long reinvestment loop from freezing the browser.

## 7. Read the opening display

**Latest drop** is the reward actually drawn in the most recent opening. The reel uses real items from the selected pool according to configured weights, decelerates, and aligns that reward under the center marker before revealing it. Rarity colors remain visible throughout the roll.

The scrollable **Probabilities** legend includes every configured category and uses the exact color of its corresponding donut segment.

**Top prize** is the highest configured SL-equivalent item in the selected pool. It remains highlighted beside the reel to show the best possible reward.

The top prize is not a winning result by itself; the actual result is always the latest drop.

## 8. Vehicle stat cards

Hover a won vehicle card or focus it with the keyboard. It shows:

- official Wiki image;
- country and vehicle role;
- rank;
- premium, squadron, or standard status;
- Arcade, Realistic, and Simulator BR;
- configured GJN value;
- SL equivalent;
- Wiki and Gaijin Market links.

Fixed stats come from official Wiki lists. GJN is an editable estimate, not a live quote. A vehicle delivered directly to an account may have no tradable market coupon and should not be valued as one automatically.

## 9. Read the session summary

**Boxes opened:** completed draws.

**Total spent:** all opening costs.

**SL return:** Silver Lions awarded directly.

**GJN return:** sum of configured tradable-item values.

**Equivalent return:** converts GJN with the selected GJN-to-SL rate and adds SL rewards.

**Net result:** equivalent return minus spending.

**Vehicles/rare vehicles:** count won in the session.

These metrics compare scenarios. GJN and SL are not freely interchangeable in the real game.

## 10. Monte Carlo

In Full view, enter a session count and click **Run Monte Carlo**. The app repeats the configured scenario and reports average/median outcomes, profit/loss ranges, distributions, simulated vehicle/rare-vehicle chance, and equivalent-profit chance.

Monte Carlo measures your configured model. It does not discover Gaijin's private odds.

## 11. Edit probabilities and pools

Full view provides five tabs:

**Probabilities:** category chance and SL return.

**Vehicles & GJN:** relative weight, value, rarity, and coupon behavior.

**Items:** full event catalog, rarity, weight, value, and art URL.

**Audio:** personal reactions by language and outcome.

**Sources:** official pages and community samples.

Official, estimated, and manual data are labeled separately. If probabilities do not total 100%, the engine normalizes them for drawing, but review the model before interpreting the output.

## 12. Sounds and reactions

**Sound** controls synthesized slot effects. **Audio reactions** is off by default and controls only imported personal clips. Built-in synthesized voices are disabled.

The Audio tab accepts local clips for loss, weak item, valuable vehicle, and jackpot moments. Files stay in this browser profile's IndexedDB. They are not uploaded, embedded in JSON, or bundled into published releases. Use only audio you have the right to use before publishing the app.

## 13. Save and export

**Export JSON:** saves event, settings, edited pool, and results.

**Import JSON:** restores a previous export.

**Export CSV:** creates a spreadsheet-friendly history of the latest single session.

The browser also saves state automatically. Personal audio is intentionally excluded from JSON.

## 14. Reset correctly

**Reset preset** restores only the selected event/pool.

**App defaults** clears simulator customizations, results, history, and personal audio, then restores the initial event/settings.

To remove only one audio category without resetting anything else, use **Clear** for that group in the Audio tab.

## 15. Troubleshooting

**Missing image:** official URLs are external. Check connectivity; update the URL in Full view or use the category fallback.

**No install prompt:** the app may already be installed, the browser may not support a prompt in this context, or the hosted page may not use HTTPS. Use the Chrome/Edge installation menu. Localhost normally qualifies.

**More openings than expected:** SL reward reinvestment is probably enabled.

**Outdated market value:** edit the GJN estimate. The app has no authenticated live-market feed.

## 16. Important notices

- Unofficial community project, not affiliated with or endorsed by Gaijin Entertainment.
- No real-money wagering, deposits, withdrawals, item purchases, or account integration.
- Unpublished odds are estimates, not official confirmation.
- Past results and simulations do not guarantee future drops.
- Third-party names, images, and marks remain the property of their respective owners.

## 17. Creator profiles

- YouTube: https://www.youtube.com/@OpFor473
- TikTok: https://www.tiktok.com/@opfor197
- GitHub: https://github.com/ozzyrb1997-pixel
