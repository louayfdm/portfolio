// Builds src/data/map-dots.json: a dotted world map (Antarctica left out) for the Max it Signal Map.
// Run once with `node scripts/build-map.mjs`. Uses Natural Earth land (world-atlas, public domain) and d3-geo.
// The site ships only the dot positions, not these libraries.
import { readFileSync, writeFileSync } from 'node:fs';
import { geoNaturalEarth1, geoContains } from 'd3-geo';
import { feature } from 'topojson-client';

const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-50m.json', import.meta.url)));
const land = feature(topo, topo.objects.land);

const W = 1000;
const proj = geoNaturalEarth1().fitWidth(W, { type: 'Sphere' });
const S = 6.4, rowH = S * Math.sqrt(3) / 2, dots = [];
// The map stops just below South America; nothing lives further south but Antarctica.
const H = Math.ceil(proj([0, -57])[1] + S);
for (let r = 0, y = S / 2; y < H; r++, y += rowH) {
  for (let x = (r % 2 ? S : S / 2); x < W; x += S) {
    const ll = proj.invert([x, y]);
    if (ll && ll[1] > -57 && geoContains(land, ll)) dots.push([+x.toFixed(1), +y.toFixed(1)]);
  }
}

// Market points: each country's capital.
const cities = {
  ci: [-5.28, 6.82], cm: [11.5, 3.85], tn: [10.18, 36.8], jo: [35.93, 31.95],
  mg: [47.52, -18.88], cf: [18.56, 4.39], ma: [-6.84, 34.02], eg: [31.24, 30.04],
};
const points = Object.fromEntries(Object.entries(cities).map(([k, ll]) => {
  const [x, y] = proj(ll);
  return [k, [+x.toFixed(1), +y.toFixed(1)]];
}));

writeFileSync(new URL('../src/data/map-dots.json', import.meta.url), JSON.stringify({ w: W, h: H, s: S, dots, points }));
console.log(`${dots.length} dots`, points);
