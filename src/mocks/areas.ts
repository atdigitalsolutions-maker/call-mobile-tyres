import { locationMicrosites } from "../data/locations";

export const areasData = locationMicrosites.map((loc) => ({
  id: loc.slug,
  slug: `mobile-tyre-fitting-${loc.slug}`,
  name: loc.name,
  region: loc.region,
  postcode: loc.postcodes,
  postcodes: loc.postcodes,
  description: `Fast roadside, home, and workplace tyre replacement across ${loc.name} (${loc.postcodes}) and ${loc.keyRoads}.`,
  shortDescription: `Fast roadside, home, and workplace tyre replacement across ${loc.name} (${loc.postcodes}) and ${loc.keyRoads}.`,
  tags: ["mobile tyre", "24 hour", "puncture repair"],
  roads: loc.keyRoads,
}));

export const areas = areasData;
export default areasData;
