import { officialItemPools } from "../app/officialItemPools.ts";

const wikiLists = ["aviation", "ground", "helicopters", "ships", "boats"];

const countryLabels = {
  usa: "USA",
  germany: "Germany",
  ussr: "USSR",
  britain: "Great Britain",
  japan: "Japan",
  china: "China",
  italy: "Italy",
  france: "France",
  sweden: "Sweden",
  israel: "Israel",
};

const rankLabels = ["-", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

const aliases = {
  "a 7v": "germ_a7v",
  "amd 35 sa35": "fr_amd_35_sa35",
  "bf 109 f 4": "bf-109f-4_hungary",
  "bong s p 38j 15": "p_38j_15_bong",
  "eremin s yak 3 e": "yak_3_eremin",
  "f 5a": "f-5a",
  "f 5a g": "saab_j35a",
  "grant i": "uk_mk1_grant",
  "h 34": "h_34",
  "j26 david": "saab_j26_david",
  "jaguar": "germ_destroyer_class1924_jaguar1941",
  "kingcobra": "p_63c_5_kingcobra",
  "lvt a 4 zis 2": "us_lvt_4_zis_2",
  "lubeck": "germ_destroyer_lubeck",
  "m46": "fr_m46_patton",
  "m8 lac": "us_m8_greyhound",
  "merkava mk 1": "us_merkava_mk_1",
  "merkava mk 2b": "us_merkava_mk_2b_late",
  "mig 23mf": "mig_23mf_germany",
  "mpk pr 122bis": "ussr_mpk_122bis",
  "object 279": "ussr_object_279",
  "p 39q 25": "p_39q_25_france",
  "p 43a 1": "p-43a-1",
  "p 51c 11 nt": "p-51c-11-nt_japan",
  "p 63a 10": "p-63a-10_ussr",
  "p 63c 5": "p-63c-5_ussr",
  "ph ograve ng kh ocirc ng t 34": "ussr_type_65_aa",
  "phong khong t 34": "ussr_type_65_aa",
  "pz sp wg p204 f kwk": "germ_amd_35_kwk",
  "p 2": "po-2m",
  "p 2m": "po-2m",
  "sb2c 5": "sb2c_5_thailand",
  "spitfire mk ixc": "spitfire_ix_ussr",
  "t 34 85 partisan": "ussr_t_34_85_partisan",
  "34e": "ussr_t_34e",
  "t 34e": "ussr_t_34e",
  "tka 106": "ussr_g5_rct",
  "tiger": "germ_pzkpfw_vi_ausf_h1",
  "type 62": "ussr_type_62",
};

const nonVehicleEntries = [
  /premium account/i,
  /coupons? for decals/i,
  /camouflage for a purchased vehicle/i,
  /boosters?/i,
  /wagers? and orders?/i,
  /universal backups?/i,
];

function normalize(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2584\u25cc]/g, "")
    .replace(/\((?:usa|ussr|germany|great britain|britain|france|japan|china|italy|sweden|israel)\)/gi, "")
    .replace(/[^a-z0-9]+/gi, " ")
    .trim()
    .toLowerCase();
}

function tokenScore(left, right) {
  const a = new Set(normalize(left).split(" ").filter(Boolean));
  const b = new Set(normalize(right).split(" ").filter(Boolean));
  if (!a.size || !b.size) return 0;
  let overlap = 0;
  for (const token of a) if (b.has(token)) overlap += 1;
  return (2 * overlap) / (a.size + b.size);
}

function brValue(value) {
  if (typeof value !== "number") return null;
  return value === 0 ? 1 : Math.round((value / 3) * 10) / 10;
}

async function loadUnitList(path) {
  const response = await fetch(`https://wiki.warthunder.com/${path}`);
  if (!response.ok) throw new Error(`Wiki list ${path}: HTTP ${response.status}`);
  const html = await response.text();
  const marker = "WT_UnitList = '";
  const start = html.indexOf(marker);
  const end = start >= 0 ? html.indexOf("';", start + marker.length) : -1;
  if (start < 0 || end < 0) throw new Error(`WT_UnitList not found in ${path}`);
  return JSON.parse(html.slice(start + marker.length, end));
}

const rawLists = await Promise.all(wikiLists.map(loadUnitList));
const units = rawLists.flat().map((entry) => {
  const [gameId, name, country, rank, br, status, , details] = entry;
  const role = Array.isArray(details?.[0]) ? details[0][1] : "Vehicle";
  return {
    gameId,
    name,
    normalized: normalize(name),
    country: countryLabels[country] ?? country,
    rank: rankLabels[rank] ?? String(rank),
    role,
    premium: status === 1,
    status: status === 1 ? "premium" : status === 2 ? "squadron" : "standard",
    battleRating: {
      arcade: brValue(br?.ab),
      realistic: brValue(br?.rb),
      simulator: brValue(br?.sb),
    },
    imageUrl: `https://static.encyclopedia.warthunder.com/images/${gameId}.png`,
    wikiUrl: `https://wiki.warthunder.com/unit/${gameId}`,
  };
});

const unitById = new Map(units.map((unit) => [unit.gameId, unit]));
const unitByName = new Map();
for (const unit of units) {
  if (!unitByName.has(unit.normalized)) unitByName.set(unit.normalized, []);
  unitByName.get(unit.normalized).push(unit);
}

const vehicleNames = Array.from(
  new Set(
    Object.values(officialItemPools)
      .flat()
      .filter((item) => item.kind === "vehicle")
      .filter((item) => !nonVehicleEntries.some((pattern) => pattern.test(item.name)))
      .map((item) => item.name),
  ),
).sort((a, b) => a.localeCompare(b));

const profiles = {};
const unmatched = [];
for (const itemName of vehicleNames) {
  const key = normalize(itemName);
  let match = aliases[key] ? unitById.get(aliases[key]) : undefined;
  const exact = unitByName.get(key) ?? [];
  if (!match && exact.length === 1) match = exact[0];

  if (!match) {
    const candidates = units
      .map((unit) => ({ unit, score: tokenScore(itemName, unit.name) }))
      .filter(({ score }) => score >= 0.78)
      .sort((a, b) => b.score - a.score);
    if (candidates.length && (candidates.length === 1 || candidates[0].score > candidates[1].score)) {
      match = candidates[0].unit;
    }
  }

  if (match) profiles[key] = match;
  else unmatched.push(itemName);
}

const output = `// Generated from the official War Thunder Wiki vehicle lists on ${new Date()
  .toISOString()
  .slice(0, 10)}.\n// Run: node --experimental-strip-types work/generate-vehicle-profiles.mjs\n\nexport type VehicleProfile = {\n  gameId: string;\n  name: string;\n  country: string;\n  rank: string;\n  role: string;\n  premium: boolean;\n  status: \"standard\" | \"premium\" | \"squadron\";\n  battleRating: { arcade: number | null; realistic: number | null; simulator: number | null };\n  imageUrl: string;\n  wikiUrl: string;\n};\n\nexport const vehicleProfiles: Record<string, VehicleProfile> = ${JSON.stringify(
  profiles,
  null,
  2,
)};\n\nexport function vehicleProfileKey(value: string) {\n  return value\n    .normalize(\"NFKD\")\n    .replace(/[\\u0300-\\u036f]/g, \"\")\n    .replace(/[▄◌]/g, \"\")\n    .replace(/\\((?:usa|ussr|germany|great britain|britain|france|japan|china|italy|sweden|israel)\\)/gi, \"\")\n    .replace(/[^a-z0-9]+/gi, \" \")\n    .trim()\n    .toLowerCase();\n}\n\nexport function getVehicleProfile(name: string) {\n  return vehicleProfiles[vehicleProfileKey(name)];\n}\n`;

const finalizedOutput = output.replace(
  'export function getVehicleProfile(name: string) {\n  return vehicleProfiles[vehicleProfileKey(name)];\n}',
  'const vehicleProfileNameIndex = new Map(\n  Object.values(vehicleProfiles).map((profile) => [vehicleProfileKey(profile.name), profile]),\n);\n\nexport function getVehicleProfile(name: string) {\n  const key = vehicleProfileKey(name);\n  return vehicleProfiles[key] ?? vehicleProfileNameIndex.get(key);\n}',
);

await import("node:fs/promises").then(({ writeFile }) =>
  writeFile(new URL("../app/vehicleProfiles.ts", import.meta.url), finalizedOutput, "utf8"),
);
process.stderr.write(
  `Matched ${Object.keys(profiles).length}/${vehicleNames.length} vehicles. Unmatched: ${unmatched.join(
    ", ",
  )}\n`,
);

if (process.env.VEHICLE_PROFILE_DEBUG === "1") {
  for (const itemName of unmatched) {
    const candidates = units
      .map((unit) => ({ unit, score: tokenScore(itemName, unit.name) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(({ unit, score }) => `${unit.gameId}:${unit.name}=${score.toFixed(2)}`);
    process.stderr.write(`${itemName} -> ${candidates.join(" | ")}\n`);
  }
}
