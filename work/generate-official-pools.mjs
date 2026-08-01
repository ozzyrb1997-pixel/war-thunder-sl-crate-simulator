const pages = [
  {
    id: "april-chest-2022",
    eventName: "April's Chest 2022",
    url: "https://warthunder.com/en/news/7632-event-children-of-arachis-desert-cinnamon-and-giant-worms-en",
  },
  {
    id: "summer-cocktail-2022",
    eventName: "Summer Cocktail 2022",
    url: "https://warthunder.com/en/news/7796-event-summer-quest-en",
  },
  {
    id: "ice-chest-2022",
    eventName: "Ice Chest 2022",
    url: "https://warthunder.com/en/news/8021-event-winter-quest-en",
  },
  {
    id: "lucky-pinata-2023",
    eventName: "Lucky Pinata 2023",
    url: "https://warthunder.com/en/news/8160-special-lucky-pi%C3%B1ata-en",
  },
  {
    id: "demolition-crate-2023",
    eventName: "Demolition Crate 2023",
    url: "https://warthunder.com/en/news/8227-event-legend-of-victory-bm-31-12-andryusha-en",
  },
  {
    id: "ice-cream-bucket-2023",
    eventName: "Ice Cream Bucket 2023",
    url: "https://warthunder.com/en/news/8384-event-summer-extreme-en",
  },
  {
    id: "snowman-2023",
    eventName: "Snowman 2023",
    url: "https://warthunder.com/en/news/8644-event-winter-extreme-earn-yourself-rewards-this-festive-season-en",
  },
  {
    id: "dragon-box-2024",
    eventName: "Dragon Box 2024",
    url: "https://warthunder.com/en/news/8719-special-the-dragon-box-en",
  },
  {
    id: "toolbox-2024",
    eventName: "Toolbox 2024",
    url: "https://warthunder.com/en/news/8843-the-toolbox-en",
  },
  {
    id: "travel-suitcase-2024",
    eventName: "Travel Suitcase 2024",
    url: "https://warthunder.com/en/news/9015-special-the-travel-suitcase-en",
  },
  {
    id: "snow-globe-2024",
    eventName: "Snow Globe 2024",
    url: "https://warthunder.com/en/news/9289-event-the-snow-globe-for-silver-lions-en",
  },
  {
    id: "snake-box-2025",
    eventName: "Snake Box 2025",
    url: "https://warthunder.com/en/news/9347-special-the-snake-box-en",
  },
  {
    id: "infantry-backpack-2025",
    eventName: "Infantry Backpack 2025",
    url: "https://warthunder.com/en/news/9463-special-the-infantry-backpack-en",
  },
  {
    id: "explosive-watermelon-2025",
    eventName: "Explosive Watermelon 2025",
    url: "https://warthunder.com/en/news/9628-special-the-explosive-watermelon-en",
  },
  {
    id: "festive-cupcake-2025",
    eventName: "Festive Cupcake 2025",
    url: "https://warthunder.com/en/news/9863-special-the-festive-cupcake-for-silver-lions-en",
  },
  {
    id: "horseshoe-pouch-2026",
    eventName: "Horseshoe Pouch 2026",
    url: "https://warthunder.com/en/news/9899-special-the-horseshoe-pouch-en",
  },
  {
    id: "nuclear-football-2026",
    eventName: "Nuclear Football 2026",
    url: "https://warthunder.com/en/news/9989-special-the-nuclear-football-en",
  },
];

const iconUrls = {
  "April's Chest":
    "https://staticfiles.warthunder.com/upload/image/!%202022%20NEWS/04_April/1stApril/news_arachis_001b2d44f9447d8f33060728f1e69282.jpg",
  "Summer Cocktail":
    "https://staticfiles.warthunder.com/upload/image/0_2022/8_August/Summer/news_summer_marathon_2022.jpg",
  "Ice Chest":
    "https://staticfiles.warthunder.com/upload/image/0_2022/12_December/Winter/news_winter_marathon_2023_541acba182a15d0681a23075aec1029f.jpg",
  "Soccer Ball Pinata":
    "https://staticfiles.warthunder.com/upload/image/Promo/trophy_march_en_23_878c3772cdca7f327e3a1ecbca09dcee.jpg",
  "Demolition crate":
    "https://staticfiles.warthunder.com/upload/image/0_2023/5_May/Legend%20of%20victory/silver_2023_may_box_bd681509d6cafaf317849d6354b0fae7.png",
  "Ice Cream Bucket":
    "https://staticfiles.warthunder.com/upload/image/0_2023/8_August/Summer/news_summer_marathon_2023_866b399742eb3ea5d43653f528346a79.jpg",
  Snowman:
    "https://staticfiles.warthunder.com/upload/image/0_2023/12_December/Winter/news_winter_marathon_2024_43933aa42825cd94da3dad1606cc213a.jpg",
  "Dragon Box":
    "https://staticfiles.warthunder.com/upload/image/0_2024/1_January/DragonBox/940x530_179b40404643cb8cc3a68087619ab933.jpg",
  Toolbox:
    "https://staticfiles.warthunder.com/upload/image/0_2022_Anons/Ground/tool_box_4181066c828c83fdf0dde94843549820.png",
  "Travel Suitcase":
    "https://staticfiles.warthunder.com/upload/image/0_2024/8_August/Trophy/summer_event_2024_d54738405d1a4b2a7a4db208f344f81e.png",
  "Snow Globe":
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/winter_event_2025_box_512_1e8ba86990238434933980916b5ee770.png",
  "Snake Box":
    "https://staticfiles.warthunder.com/upload/image/0_2025/1_January/SneakBox/news_snake_silver_chest512_96753b4f404852ac386b5726e2351d3f.jpg",
  "Infantry Backpack":
    "https://staticfiles.warthunder.com/upload/image/!2025/04/news/infantry_backpack_box/940x530_news_infantry_backpack_box_592309fd07150541a101fd048e537fe0.jpg",
  "Explosive Watermelon":
    "https://staticfiles.warthunder.com/upload/image/0_2025/8_August/Watermelon/summer_event_2025_5694401366bb4ab41bf080ccfe355d31.png",
  "Festive Cupcake":
    "https://staticfiles.warthunder.com/upload/image/0_2025/12_December/cupcake/winter_event_2026_silver_box_512_b024214dbd49b8567f6e6fe9d49ec9bd.png",
  "Horseshoe Pouch":
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/horseshoe_pouch_icon_fd1951773b117c63fd76d5f3583af904.png",
  "Nuclear Football":
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/nuclear_football_209b420a36dd303ec6afce71f4f9d4e5.png",
  "Lewis gun":
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/512_lewis_gun_3f2dbe890eb76075c76750ffca70256a.png",
  "2OP decal":
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/512_2OP_decal_216a21ab972a73468c3b8d9c6aafd86a.png",
  "April Son":
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/512_april_son_text_50c5c320468b19010309248c58b932f6.png",
  Mephisto:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/512_mephisto_decal_ebb925fbaff0abb6eb8c3d3bcebe38c1.png",
  "Tankman in a gas mask":
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/512_cardicon_gasmask_4bec1e520fbd37fcf4e8d93edb255030.png",
  Quadcopter:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/512_decor_black_quadrocopter_6b5785846489f22a29fe689a52eaa539.png",
  Gladius:
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/gladius_512_e0347386edb302a8bdc0f823eb5882e1.png",
  "Crocodile Jaws":
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/jaws5_decal_ea8b547c587410ff140d2130958ac09e.png",
  "Emblem of the Coldstream Guards":
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/coldstream_guard_emblem_6fd8bb599f4f8f14d6dde309bfbefa82.png",
  "Death valley":
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/death_valley_sign_512_c367d9bfe376fa90242a7fd91462198b.png",
  "Douglas MacArthur":
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/cardicon_douglas_macarthur_512_56c0b9b4f30a10151a4b676d5f1139c8.png",
  "Colt-Browning M1895":
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/colt_browning_m1895_512_2a98528fefe5c900259c37797e7de5af.png",
  "Flying Dustbin":
    "https://staticfiles.warthunder.com/upload/image/0_2025/8_August/Watermelon/decor_demolition_bomb_512_d923d5aa25f8625358dcfab5298a035e.png",
  MotoLady:
    "https://staticfiles.warthunder.com/upload/image/0_2025/8_August/Watermelon/cardicon_biker_girl_512_dde98468797014c0d69490abf6b78726.png",
  "Jalil Zandi":
    "https://staticfiles.warthunder.com/upload/image/0_2025/8_August/Watermelon/cardicon_jalil_zandi_512_ef4980d4f5d0400d64ca95e0a68a2a7d.png",
  Waffenhalter:
    "https://staticfiles.warthunder.com/upload/image/0_2025/8_August/Watermelon/waffenhalter_412dde86fd903ea88646fed62d1f9cd0.png",
  "Christmas Gnome":
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/christmas_gnome_512_ca5f0a37decc4ee6a8cdbca0b5bdf268.png",
  Sparkler:
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/bengal_light_decor_512_9393d0a35152c9371fea884a7d1d1cf9.png",
  "Cuckoo clock":
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/512x512_cuckoo_watch_455c9298be6be1f1f5bdcc72bc9cb682.png",
  Snowboarder:
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/cardicon_winter_marathon_2024_512_18d41671cbb1dfca87b6317d50bde9d3.png",
};

const entityMap = {
  amp: "&",
  quot: '"',
  apos: "'",
  nbsp: " ",
  rsquo: "'",
  lsquo: "'",
  ldquo: '"',
  rdquo: '"',
  mdash: "-",
  ndash: "-",
  hellip: "...",
  oacute: "o",
  Oacute: "O",
  uacute: "u",
  Uacute: "U",
  eacute: "e",
  Eacute: "E",
  aacute: "a",
  Aacute: "A",
  iacute: "i",
  Iacute: "I",
  yacute: "y",
  Yacute: "Y",
  ouml: "o",
  Ouml: "O",
  ograve: "o",
  Ograve: "O",
  ocirc: "o",
  Ocirc: "O",
  uuml: "u",
  Uuml: "U",
  euml: "e",
  Euml: "E",
  ccedil: "c",
  Ccedil: "C",
  ntilde: "n",
  Ntilde: "N",
};

const sectionTests = [
  ["vehicle", /^Vehicles?\b/i],
  ["camouflage", /^Camouflages?\b|^Camouflage\b/i],
  ["decoration", /^Decorations?\b|^Decoration\b/i],
  ["decal", /^Decals?\b|^Decal\b/i],
  ["profile-icon", /^(Player profile icons?|Profile icons?|Player icons?)\b/i],
  ["profile-frame", /^Profile icon frames?\b/i],
  ["profile-background", /^Profile backgrounds?\b/i],
  ["loading-screen", /^Loading screens?\b/i],
  ["naval-flag", /^(Naval|Maritime|Ship) Flags?\b/i],
  ["aerobatic-smoke", /^Aerobatic Smokes?\b/i],
  ["trophy", /^Trophies?\b|^Chest\b/i],
  ["silver-lions", /^Silver Lions?\b/i],
  ["expendable", /^(Expendable|Consumable) items?\b|^Consumables?\b/i],
];

const genericRewards = [
  ["sl-1000000", "1,000,000 Silver Lions", "sl", "common", 1_000_000],
  ["sl-500000", "500,000 Silver Lions", "sl", "common", 500_000],
  ["sl-100000", "100,000 Silver Lions", "sl", "common", 100_000],
  ["sl-50000", "50,000 Silver Lions", "sl", "common", 50_000],
  ["sl-25000", "25,000 Silver Lions", "sl", "common", 25_000],
  ["sl-15000", "15,000 Silver Lions", "sl", "common", 15_000],
  ["sl-10000", "10,000 Silver Lions", "sl", "common", 10_000],
  ["booster", "Random booster", "consumable", "common", 0],
  ["backup", "Universal backup", "consumable", "common", 0],
  ["wager", "Random wager", "consumable", "common", 0],
  ["order", "Random order", "consumable", "common", 0],
];

function decodeHtml(value) {
  return value.replace(/&(#x?[0-9a-f]+|[a-zA-Z]+);/g, (match, entity) => {
    if (entity.startsWith("#x")) return String.fromCodePoint(parseInt(entity.slice(2), 16));
    if (entity.startsWith("#")) return String.fromCodePoint(parseInt(entity.slice(1), 10));
    return entityMap[entity] ?? match;
  });
}

function toLines(html) {
  let text = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "");
  text = text.replace(/<li[^>]*>/gi, "\n* ");
  text = text.replace(/<\/(li|h[1-6]|p|div|ul|ol|br)>/gi, "\n");
  text = text.replace(/<br\s*\/?>/gi, "\n");
  text = text.replace(/<[^>]+>/g, "");
  return decodeHtml(text)
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => !/^[▼▽]+$/.test(line));
}

function getSection(line) {
  for (const [key, test] of sectionTests) {
    if (test.test(line.replace(/^#+\s*/, ""))) return key;
  }
  return null;
}

function slugify(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

function cleanName(raw) {
  return raw
    .replace(/[\u2012\u2013\u2014\u2015]/g, "-")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/^Coupon\s+[“"](.+)[”"]$/i, "$1")
    .replace(/^Coupon\s+(.+)$/i, "$1")
    .replace(/\((?:immediately activated on the account only|only direct to the account|only activated on your account|only activated on the account|first time as a coupon)\)/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function hasDirectOnly(raw) {
  return /immediately activated on the account only|only direct to the account|only activated on (?:your|the) account/i.test(raw);
}

function hasFirstCoupon(raw) {
  return /first time as a coupon/i.test(raw);
}

function iconFor(name) {
  const lower = name.toLowerCase();
  const match = Object.entries(iconUrls).find(([key]) => lower.includes(key.toLowerCase()));
  return match?.[1];
}

function normalizeSection(section, rawName) {
  if (section === "silver-lions") {
    const knownAmounts = [10_000, 15_000, 25_000, 50_000, 100_000, 500_000, 1_000_000];
    const slValue = Number(rawName.replace(/[^0-9]/g, ""));
    if (!knownAmounts.includes(slValue)) {
      return {
        categoryId: "skip",
        kind: "sl",
        rarity: "common",
        slValue: 0,
      };
    }
    return {
      categoryId: `sl-${slValue}`,
      kind: "sl",
      rarity: "common",
      slValue,
    };
  }
  if (section === "expendable") {
    const lower = rawName.toLowerCase();
    if (lower.includes("booster")) return { categoryId: "booster", kind: "consumable", rarity: "common" };
    if (lower.includes("back")) return { categoryId: "backup", kind: "consumable", rarity: "common" };
    if (lower.includes("wager") || lower.includes("bet")) return { categoryId: "wager", kind: "consumable", rarity: "common" };
    if (lower.includes("order")) return { categoryId: "order", kind: "consumable", rarity: "common" };
    return { categoryId: "award", kind: "consumable", rarity: "common" };
  }
  if (section === "vehicle") return { categoryId: "vehicle", kind: "vehicle", rarity: "epic" };
  if (section === "camouflage") return { categoryId: "camouflage", kind: "item", rarity: "rare" };
  if (section === "decoration") return { categoryId: "decoration", kind: "item", rarity: "uncommon" };
  if (section === "decal") return { categoryId: "decal", kind: "item", rarity: "uncommon" };
  if (section === "profile-icon") return { categoryId: "profile-icon", kind: "item", rarity: "rare" };
  if (section === "profile-frame") return { categoryId: "profile-frame", kind: "item", rarity: "rare" };
  if (section === "profile-background") return { categoryId: "profile-background", kind: "item", rarity: "rare" };
  if (section === "loading-screen") return { categoryId: "loading-screen", kind: "item", rarity: "rare" };
  return { categoryId: "award", kind: "item", rarity: "rare" };
}

function rareOverride(name) {
  if (/Object 279|IS-7|Type 62 \(USSR\)/i.test(name)) return "legendary";
  return null;
}

function findPoolStart(lines) {
  return lines.findIndex((line) =>
    /Full list of items|contains the following rewards|may contain|crate can contain|A full list of items|Demolition crate contains/i.test(line),
  );
}

function makeGenericItems(page, existingItems) {
  const existingCategories = new Set(existingItems.map((item) => item.categoryId));
  return genericRewards
    .filter(([categoryId]) => !existingCategories.has(categoryId))
    .map(([categoryId, name, kind, rarity, slValue]) => ({
      id: `${page.id}-${categoryId}-generic`,
      name,
      categoryId,
      kind,
      rarity,
      weight: 1,
      gjnValue: 0,
      slValue,
      source: "estimated",
      couponPossible: false,
      directOnly: false,
      iconUrl: iconFor(name),
      sourceUrl: page.url,
      eventName: page.eventName,
      note: "Generic consumable/SL outcome used when the official page names the reward class but not exact odds.",
    }));
}

async function extractPage(page) {
  const response = await fetch(page.url);
  if (!response.ok) throw new Error(`Failed to fetch ${page.url}: ${response.status}`);
  const lines = toLines(await response.text());
  const start = findPoolStart(lines);
  const relevant = start >= 0 ? lines.slice(start) : lines;
  const items = [];
  let current = null;

  for (const line of relevant) {
    const section = getSection(line);
    if (section) {
      current = section;
      continue;
    }
    if (!current) continue;
    if (/^Read more:|^Comments|^Commenting|^Rules$|^Popular$|^Show more|^More comments|^Share the news|^Home$|^Join us|^Game$|^Media$/i.test(line)) {
      break;
    }
    if (!line.startsWith("* ")) continue;

    const rawName = line.slice(2).trim();
    if (!rawName || /chance of|around 0\.001|opened before/i.test(rawName)) continue;
    if (/chances? of receiving|far lower than|around 0[,.]001/i.test(rawName)) continue;
    if (current !== "silver-lions" && /silver lions/i.test(rawName)) continue;
    if (/^You can complete tasks|^Tasks are updated|^Missed stars|^To get a star|^The exact terms|^Please note|^Multipliers? for/i.test(rawName)) continue;
    if (
      current === "vehicle" &&
      /premium account|coupons? for decals|camouflage for a purchased vehicle|boosters?|wagers? and orders?|universal backups?/i.test(rawName)
    ) {
      continue;
    }
    if (rawName.length > 180) continue;

    const normalized = normalizeSection(current, rawName);
    if (normalized.categoryId === "skip" || normalized.categoryId === "sl-0") continue;
    const name = current === "silver-lions" ? normalized.slValue.toLocaleString("en-US") + " Silver Lions" : cleanName(rawName);
    if (!name) continue;

    const rarity = rareOverride(name) ?? normalized.rarity;
    const directOnly =
      hasDirectOnly(rawName) ||
      ["loading-screen", "naval-flag", "profile-frame", "profile-background", "aerobatic-smoke"].includes(current);
    const couponPossible = !directOnly && normalized.kind !== "consumable" && normalized.kind !== "sl";
    const noteParts = [];
    if (directOnly) noteParts.push("Direct account activation only.");
    if (couponPossible) noteParts.push("May be available as a coupon according to official event text.");
    if (hasFirstCoupon(rawName)) noteParts.push("First time as a coupon.");
    if (rarity === "legendary") noteParts.push("Official event text/community references mark this as the ultra-rare vehicle band around 0.001% per box where stated.");

    items.push({
      id: `${page.id}-${normalized.categoryId}-${slugify(name)}`,
      name,
      categoryId: normalized.categoryId,
      kind: normalized.kind,
      rarity,
      weight: rarity === "legendary" ? 0.0026 : 1,
      gjnValue: 0,
      slValue: normalized.slValue ?? 0,
      source: "confirmed",
      couponPossible,
      directOnly,
      iconUrl: iconFor(name),
      sourceUrl: page.url,
      eventName: page.eventName,
      note: noteParts.join(" "),
    });
  }

  return [...items, ...makeGenericItems(page, items)];
}

const byPreset = {};
const pageCounts = {};

for (const page of pages) {
  const items = await extractPage(page);
  pageCounts[page.id] = items.length;
  byPreset[page.id] = [];
  for (const item of items) {
    const key = `${item.categoryId}::${item.name}`;
    if (!byPreset[page.id].some((existing) => `${existing.categoryId}::${existing.name}` === key)) {
      byPreset[page.id].push(item);
    }
  }
}

const output = `import type { RewardKind, SourceKind } from "./simulatorData";

export type ItemRarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

export type DroppableItem = {
  id: string;
  name: string;
  categoryId: string;
  kind: RewardKind;
  rarity: ItemRarity;
  weight: number;
  gjnValue: number;
  slValue?: number;
  source: SourceKind;
  couponPossible: boolean;
  directOnly: boolean;
  iconUrl?: string;
  sourceUrl: string;
  eventName: string;
  note: string;
};

// Generated from official War Thunder event pages. Probability bands, rarity
// labels, and generic consumable rows are simulator metadata; the official pages
// confirm item membership but do not publish full per-item odds.
export const officialItemPools = ${JSON.stringify(byPreset, null, 2)} satisfies Record<string, DroppableItem[]>;

export const officialItemPoolCounts = ${JSON.stringify(pageCounts, null, 2)} as const;
`;

await import("node:fs/promises").then(({ writeFile }) =>
  writeFile(new URL("../app/officialItemPools.ts", import.meta.url), output),
);

console.log(Object.fromEntries(Object.entries(byPreset).map(([key, items]) => [key, items.length])));
console.log(pageCounts);
