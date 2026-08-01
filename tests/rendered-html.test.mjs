import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the War Thunder SL simulator", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Local SL box simulator/);
  assert.match(html, /Auto-bet full balance in batches of 10 boxes/);
  assert.match(html, /Monte Carlo/);
  assert.match(html, /Editable probabilities/);
  assert.match(html, /Vehicles and GJN/);
  assert.match(html, /Simple/);
  assert.match(html, /Full/);
  assert.match(html, /App defaults/);
  assert.match(html, /Top prize in this pool/);
  assert.match(html, /Quick open x1\./);
  assert.match(html, /Quick open x10\./);
  assert.match(html, /Quick open x50\./);
  assert.match(html, /Quick open x100\./);
  assert.match(html, /Quick open x200\./);
  assert.match(html, /IS-7 \| USSR/);
  assert.match(html, /Profile background/);
  assert.match(html, /simulator-hangar\.png/);
  assert.match(html, /Prepare offline/);
  assert.match(html, /youtube\.com\/@OpFor473/);
  assert.doesNotMatch(html, /Your site is taking shape|react-loading-skeleton/);
});

test("documents the official-versus-estimated data boundary", async () => {
  const [readme, data, page, styles] = await Promise.all([
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    readFile(new URL("../app/simulatorData.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(readme, /official/i);
  assert.match(readme, /estimated/i);
  assert.match(readme, /0,001%|0\.001%/);
  assert.match(data, /real-drop-rates|realRates|8260/);
  assert.match(page, /autoSpendAllBatches|Auto-apostar|Auto-bet/i);
  assert.match(page, /builtInVoicesEnabled = false/);
  assert.match(page, /memeSoundsEnabled: false/);
  assert.match(page, /count === selectedQuickOpening/);
  assert.match(page, /aria-pressed=\{count === selectedQuickOpening\}/);
  assert.match(page, /probabilityLegend\.map/);
  assert.match(page, /reelWinnerIndex/);
  assert.match(styles, /\.quick-open-toolbar\s*\{[\s\S]*?grid-column:\s*1 \/ -1/);
  assert.match(styles, /\.console-toolbar\s*\{[\s\S]*?repeat\(6, minmax\(0, 1fr\)\)/);
  assert.match(styles, /animation:\s*slot-roll 3\.1s/);
  assert.doesNotMatch(readme, /Oplot-M/i);
});

test("documents web/PWA publishing and future Steam separation", async () => {
  const [readme, publishing, steamPlan, prompt, guide, manifest, serviceWorker, page, packageFile] = await Promise.all([
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    readFile(new URL("../docs/PUBLISHING.md", import.meta.url), "utf8"),
    readFile(new URL("../docs/STEAM-EDITION-PLAN.md", import.meta.url), "utf8"),
    readFile(new URL("../outputs/prompt-simulador-war-thunder-sl.md", import.meta.url), "utf8"),
    readFile(new URL("../docs/USER-GUIDE.md", import.meta.url), "utf8"),
    readFile(new URL("../public/manifest.webmanifest", import.meta.url), "utf8"),
    readFile(new URL("../public/sw.js", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(readme, /PWA/i);
  assert.match(readme, /web-only/i);
  assert.match(publishing, /SITE_URL/);
  assert.match(publishing, /web\/PWA/i);
  assert.match(publishing, /ozzyrb1997-pixel\/war-thunder-sl-crate-simulator/);
  assert.match(steamPlan, /planning only/i);
  assert.match(prompt, /Modo simples/i);
  assert.match(prompt, /Nao altere esta aplicacao para Steam/i);
  assert.match(prompt, /x1.*x10.*x50.*x100.*x200/i);
  assert.match(guide, /Illustrated User Guide/);
  assert.match(guide, /01-overview\.png/);
  assert.match(guide, /06-editors\.png/);
  assert.doesNotMatch(packageFile, /electron|desktop:portable|desktop:installer/i);
  assert.equal(JSON.parse(manifest).display, "standalone");
  assert.equal(JSON.parse(manifest).lang, "en");
  assert.match(page, /language: "en"/);
  assert.match(serviceWorker, /PREPARE_OFFLINE/);
  assert.match(serviceWorker, /MEDIA_CACHE_NAME/);

  const buttonBlocks = page.match(/<button\b[\s\S]*?<\/button>/g) ?? [];
  assert.ok(buttonBlocks.length > 10);
  for (const button of buttonBlocks) assert.match(button, /data-tooltip=/);
});

test("ships the illustrated English walkthrough and localized event facts", async () => {
  const [data, ...screenshots] = await Promise.all([
    readFile(new URL("../app/simulatorData.ts", import.meta.url), "utf8"),
    ...[
      "01-overview.png",
      "02-controls.png",
      "03-balance-auto-bet.png",
      "04-opening-reel.png",
      "05-monte-carlo.png",
      "06-editors.png",
    ].map((name) => readFile(new URL(`../docs/images/${name}`, import.meta.url))),
  ]);

  assert.match(data, /periodEn: "Apr 9, 2026 to May 6, 2026"/);
  assert.match(data, /officialStatusEn/);
  assert.match(data, /probabilityStatusEn/);
  for (const screenshot of screenshots) assert.ok(screenshot.length > 50_000);
});
