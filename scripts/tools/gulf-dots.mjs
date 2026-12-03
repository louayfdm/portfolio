import fs from 'node:fs';
import { geoMercator, geoContains } from 'd3-geo';
import { feature } from 'topojson-client';
const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json', 'utf8'));
const countries = feature(topo, topo.objects.countries).features;
const uae = countries.find((c) => c.id === '784');
const W = 640, H = 440, S = 8;
const proj = geoMercator().fitExtent([[0, 0], [W, H]], { type: 'MultiPoint', coordinates: [[47.5, 21.2], [59.8, 28.6]] });
const near = countries.filter((c) => ['784', '682', '634', '512', '048', '364', '414'].includes(c.id));
const dots = [];
for (let y = S / 2; y < H; y += S) for (let x = S / 2; x < W; x += S) {
  const ll = proj.invert([x, y]);
  if (geoContains(uae, ll)) { dots.push([x, y, 1]); continue; }
  if (near.some((c) => geoContains(c, ll))) dots.push([x, y, 0]);
}
const [ax, ay] = proj([54.37, 24.45]); // Abu Dhabi
fs.writeFileSync('src/data/gulf-dots.json', JSON.stringify({ w: W, h: H, s: S, dots, pin: [Math.round(ax), Math.round(ay)] }));
console.log(dots.length, dots.filter((d) => d[2]).length, ax, ay);
