// OFF ISHLE catalog check — TikTok PDP pages bot-wall direct fetches, so
// prices/images are synced from Seller Center into catalog.json by hand/agent,
// then this stamps syncedAt and flags gaps. Usage: node sync.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const file = new URL('./catalog.json', import.meta.url);
const catalog = JSON.parse(readFileSync(file, 'utf8'));
let gaps = 0;
for (const p of catalog.products) {
  const bad = [!p.id && 'no id', !(p.price > 0) && 'no price', !p.img && 'no img'].filter(Boolean);
  if (bad.length) { gaps++; console.log(p.name, '-', bad.join(', ')); }
}
catalog.syncedAt = new Date().toISOString();
writeFileSync(file, JSON.stringify(catalog, null, 2));
console.log(catalog.products.length, 'products,', gaps, 'with gaps, syncedAt', catalog.syncedAt);
