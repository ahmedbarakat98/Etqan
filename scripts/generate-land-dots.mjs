// Rebuilds lib/land-dots.json, the land dots on the hero globe: node scripts/generate-land-dots.mjs
import assert from "node:assert";
import { readFileSync, writeFileSync } from "node:fs";

const CANDIDATES = 14000;
const { features } = JSON.parse(
  readFileSync("node_modules/dotted-map/src/countries.geo.json", "utf8"),
);
const polygons = features.flatMap(({ geometry }) =>
  geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates,
);

const inRing = (lng, lat, ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi)
      inside = !inside;
  }
  return inside;
};
const isLand = (lng, lat) =>
  polygons.some(
    ([outer, ...holes]) =>
      inRing(lng, lat, outer) && !holes.some((hole) => inRing(lng, lat, hole)),
  );

assert(isLand(31, 27) && isLand(44, 33), "Egypt and Iraq are land");
assert(!isLand(-30, 30) && !isLand(80, -20), "open ocean is not land");

// A Fibonacci sphere spaces dots evenly; a lat/lng grid would crowd the poles.
const dots = [];
for (let i = 0; i < CANDIDATES; i++) {
  const lat = (Math.asin(1 - (2 * (i + 0.5)) / CANDIDATES) * 180) / Math.PI;
  const lng = ((i * 137.50776405) % 360) - 180;
  if (lat > -60 && isLand(lng, lat)) dots.push([+lat.toFixed(1), +lng.toFixed(1)]);
}
writeFileSync("lib/land-dots.json", JSON.stringify(dots));
console.log(`${dots.length} land dots`);
