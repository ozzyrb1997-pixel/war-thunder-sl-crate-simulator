import { eventPresets } from "../app/simulatorData.ts";
import { officialItemPools } from "../app/officialItemPools.ts";
import { getVehicleProfile } from "../app/vehicleProfiles.ts";

const valueByVehicle = new Map();
for (const event of eventPresets) {
  for (const vehicle of event.vehicles) {
    const key = getVehicleProfile(vehicle.name)?.gameId ?? vehicle.name.toLowerCase();
    valueByVehicle.set(key, Math.max(valueByVehicle.get(key) ?? 0, vehicle.gjnValue));
  }
}
valueByVehicle.set("ussr_su_76m_5st_kav_corps", 30);

const missingProfiles = [];
const missingTradableValues = [];
let vehicleEntries = 0;
let itemEntries = 0;

for (const [eventId, items] of Object.entries(officialItemPools)) {
  if (!items.length) throw new Error(`Empty official pool: ${eventId}`);
  for (const item of items) {
    itemEntries += 1;
    if (item.kind !== "vehicle") continue;
    vehicleEntries += 1;
    const profile = getVehicleProfile(item.name);
    if (!profile) missingProfiles.push(`${eventId}: ${item.name}`);
    const key = profile?.gameId ?? item.name.toLowerCase();
    if (item.couponPossible && !(item.gjnValue > 0) && !(valueByVehicle.get(key) > 0)) {
      missingTradableValues.push(`${eventId}: ${item.name}`);
    }
  }
}

if (missingProfiles.length) {
  throw new Error(`Missing vehicle profiles:\n${missingProfiles.join("\n")}`);
}
if (missingTradableValues.length) {
  throw new Error(`Missing tradable GJN estimates:\n${missingTradableValues.join("\n")}`);
}

process.stdout.write(
  `Validated ${Object.keys(officialItemPools).length} event pools, ${itemEntries} item entries and ${vehicleEntries} vehicle entries.\n`,
);
