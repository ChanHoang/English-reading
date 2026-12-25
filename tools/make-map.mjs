// Makes data/map.js, the land outline of the story map, from Natural Earth 1:50m (public domain).
// Only needed when the map itself must change:
//   mkdir /tmp/map && cd /tmp/map && npm i world-atlas topojson-client && node <repo>/tools/make-map.mjs /tmp/map
import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const dir = process.argv[2], root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { feature } = await import(pathToFileURL(path.join(dir, 'node_modules/topojson-client/src/index.js')));
const t = JSON.parse(fs.readFileSync(path.join(dir, 'node_modules/world-atlas/land-50m.json')));
const f = feature(t, t.objects.land), W = 1000, R = W / (2 * Math.PI);
const mil = la => 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * la * Math.PI / 180)), top = mil(83.5), bot = mil(-58), H = (top - bot) * R;   // Miller projection
const xy = (lo, la) => [(lo + 180) / 360 * W, (top - mil(la)) * R];
const area = p => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return Math.abs(a / 2); };
let d = '', n = 0;
const put = p => {
  const out = []; for (const q of p) { const l = out[out.length - 1], r = [Math.round(q[0] * 10), Math.round(q[1] * 10)]; if (!l || Math.hypot(r[0] - l[0], r[1] - l[1]) >= 3.2) out.push(r); }
  if (out.length < 3) return; let [x, y] = out[0]; d += 'M' + x + ' ' + y + 'l';
  d += out.slice(1).map(r => { const s = (r[0] - x) + ' ' + (r[1] - y); x = r[0]; y = r[1]; return s; }).join(' ').replace(/ -/g, '-') + 'z'; n++;
};
for (const g of f.type === 'FeatureCollection' ? f.features.map(x => x.geometry) : [f.geometry]) for (const poly of g.type === 'Polygon' ? [g.coordinates] : g.coordinates) for (const ring of poly) {
  if (ring.every(c => c[1] < -57)) continue;
  let off = 0, last = null; const p = ring.map(c => { if (last != null) { if (c[0] - last > 180) off -= 360; else if (c[0] - last < -180) off += 360; } last = c[0]; return xy(c[0] + off, Math.max(c[1], -60)); });
  if (area(p) < 0.12) continue; put(p);
  const xs = p.map(q => q[0]); if (Math.min(...xs) < -1) put(p.map(q => [q[0] + W, q[1]])); if (Math.max(...xs) > W + 1) put(p.map(q => [q[0] - W, q[1]]));   // land that crosses 180° is drawn on both edges
}
fs.writeFileSync(path.join(root, 'data/map.js'), `/* Land outline for the story map: Natural Earth 1:50m (public domain), from the npm package world-atlas, Miller projection, simplified by tools/make-map.mjs.
   Units: tenths of a map unit; the map is 1000 units wide. */
EI.map({ w: 1000, h: ${Math.round(H)}, top: ${top.toFixed(5)}, land: '${d}' });
`);
console.log(n + ' outlines, ' + Math.round(d.length / 1024) + ' KB');
