# Illustrated User Guide

This step-by-step guide explains how to use the War Thunder SL Crate Simulator from a fresh installation. The default language is English; Portuguese remains available from the **Language** selector.

> This is an unofficial local simulator. It does not connect to a War Thunder account, spend real Silver Lions, or reproduce unpublished server-side odds. Official pool facts, community estimates, and manual values are labeled separately.

## 1. Start the app

Install [Node.js 22.13 or newer](https://nodejs.org/), open a terminal in the project folder, and run:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a modern browser. Stop the local server later with `Ctrl+C` in the terminal.

![Main simulator overview with the event header, probability chart, reel, and top prize](images/01-overview.png)

The first screen shows:

1. The selected event, its official date range, and the IS-7 display image.
2. Every configured reward category in the probability chart.
3. The opening reel and the latest result area.
4. The highest configured SL-equivalent reward in **Top prize in this pool**. This is not the latest drop.

## 2. Choose an event, language, and view

Use the main control bar below the reel.

![Main controls, quick-opening multipliers, exports, offline preparation, install, and reset](images/02-controls.png)

1. Select an **Event / pool**. The list contains SL-purchasable seasonal boxes; mission-only trophies are intentionally excluded.
2. Choose **English** or **Português** under **Language**.
3. Select **Simple** for the essential opening workflow or **Full** for Monte Carlo, editors, sources, and detailed history.
4. Set **Sound** to `On` or `Off`. Voice reactions remain disabled.

Simple and Full views share the same settings and results. Switching views never resets a session.

## 3. Set the balance and opening rules

In **Inputs**, enter the amount of Silver Lions available to the simulated session.

![Inputs with the full-balance automatic mode enabled](images/03-balance-auto-bet.png)

The fields mean:

- **Total / initial balance:** starting SL available to the session.
- **Box cost:** price of one box for the selected event.
- **Key cost:** additional key price, where the event used one.
- **Manual openings:** number used by **Simulate session** when automatic spending is off.
- **Monte Carlo sessions:** number of complete sessions used in the risk analysis.
- **1 GJN in SL:** editable conversion used only for equivalent-return calculations.

Enable **Auto-bet full balance in batches of 10 boxes** to keep opening groups of ten until another box is unaffordable. If fewer than ten openings remain affordable, the simulator opens that final remainder.

Enable **Reinvest SL rewards during the session** to let won SL fund additional openings. A safety limit prevents an extreme reinvestment loop from freezing the browser.

## 4. Open boxes

There are three ways to run an opening:

1. Click **Simulate session** to use the manual opening count or full-balance automatic mode.
2. Click `x1`, `x10`, `x50`, `x100`, or `x200` for an exact quick-opening amount.
3. Use **Auto-bet full balance** and then click **Simulate session** to consume the configured balance automatically.

Amounts above ten are processed in batches of up to ten and consolidated into one session. The selected quick-opening button stays highlighted correctly.

## 5. Read the reel and top prize

![Settled ten-box reel with the latest drop and top-prize display](images/04-opening-reel.png)

The weighted reel decelerates and places the last drawn reward under the center marker. After it stops:

- **Last drop** shows the actual final reward from the session.
- The status line reports openings, batches, and vehicles.
- **Top prize in this pool** continues to show the highest configured SL-equivalent item, even when that item was not won.
- Rarity colors and item art identify the reward. If an official image cannot load, a category fallback is displayed.

## 6. Read the session result

Below the controls, check:

- **Session spent:** SL consumed by openings.
- **Equivalent return:** SL rewards plus configured GJN values converted with the editable rate.
- **Net result:** equivalent return minus spending.
- **Vehicles obtained:** number of vehicle rewards in the session.
- **Distribution:** observed reward mix for this session.
- **Attempt history:** latest individual openings, balances, values, rarities, and event origin.

Hover a won vehicle card, or focus it with the keyboard, to see its market-value setting, premium status, rank, battle rating, nation, vehicle class, coupon/direct-delivery rule, and SL equivalent. A configured GJN value is not advertised as a live market quote.

## 7. Run Monte Carlo analysis

Switch to **Full**, set **Monte Carlo sessions**, and click **Run Monte Carlo**.

![Monte Carlo risk summary, result histogram, and most frequently observed rewards](images/05-monte-carlo.png)

The report estimates:

- Chance of at least one vehicle.
- Chance of at least one configured rare vehicle.
- Chance of an equivalent profit.
- Average vehicle count.
- Average, median, P10, and P90 net results.
- Net-result distribution and top observed rewards.

Monte Carlo results describe the editable model, not guaranteed in-game outcomes. Increase the session count for a steadier estimate, within the app's workload safety limit.

## 8. Edit probabilities, items, and values

![Full-mode editor tabs and the editable probability table](images/06-editors.png)

The Full view provides five tabs:

1. **Probabilities:** edit category chance, type, SL value, GJN value, and icon URL.
2. **Vehicles and GJN:** edit item weight, configured value, rare flag, coupon status, and art.
3. **Items:** browse and filter the complete event catalog across all available rarities and reward types.
4. **Audio:** import optional personal sound files for local reactions. They stay in IndexedDB and are not included in exports.
5. **Sources:** review official pages and community samples used by the selected preset.

If category percentages do not total exactly 100%, the engine normalizes them for the draw and clearly reports the edited total.

## 9. Save, move, or inspect results

- **Export JSON** downloads settings, edited probabilities, item values, and results.
- **Import** restores a JSON file previously exported by the app.
- **Export CSV** downloads the latest attempt history for spreadsheet analysis.

Imported personal audio is deliberately excluded from JSON and release files. Keep a separate local backup of any audio you want to preserve.

## 10. Install and use offline

1. While online, select the event whose artwork you want to cache.
2. Click **Prepare offline** and wait for the completion message.
3. Repeat for other events whose external art you need offline.
4. Click **Install** to request PWA installation. If the prompt does not appear, use the browser's **Install this site as an app** command.

The simulation engine and pool data are bundled. External official art can still fail offline when its original host blocks caching; the app uses local category fallbacks in that case.

## 11. Reset safely

- **Reset preset** restores only the selected event's costs, probabilities, and pool.
- **App defaults** clears the full local app state, results, filters, and personal audio, then returns to the initial event with English selected.

Export JSON before a full reset when you want to preserve a configuration or result set.

## 12. Troubleshooting

- **A multiplier is disabled:** the current balance cannot afford that many openings.
- **The Install button does nothing:** use HTTPS or `localhost`, then try the browser install menu.
- **Some art is missing offline:** reconnect, select that event, and run **Prepare offline** again.
- **Monte Carlo is refused:** reduce openings or the number of sessions to stay within the workload limit.
- **Old settings appear after an update:** use **App defaults** once, or import a known-good JSON configuration.
- **A data value looks wrong:** open the **Sources** tab, identify whether it is official, estimated, or manual, and submit a data-correction issue with the source URL.

For deeper methodology and publication notes, see [Data Methodology](DATA-METHODOLOGY.md) and [Publishing and Distribution](PUBLISHING.md).
