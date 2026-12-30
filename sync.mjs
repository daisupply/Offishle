// OFF ISHLE catalog check. catalog.json = synced TikTok Shop products;
// site-catalog.json = site-only request drops (not TikTok listings).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
let total=0,gaps=0;
for (const name of ['catalog.json','site-catalog.json']) {
  const file=new URL('./'+name,import.meta.url);
  if(!existsSync(file)) continue;
  const catalog=JSON.parse(readFileSync(file,'utf8'));
  for(const p of catalog.products){
    total++;
    const bad=[!p.id&&'no id',!(p.price>0)&&'no price',!p.img&&'no img'].filter(Boolean);
    if(bad.length){gaps++;console.log(name,p.name,'-',bad.join(', '));}
  }
  if(name==='catalog.json'){catalog.syncedAt=new Date().toISOString();writeFileSync(file,JSON.stringify(catalog,null,2));console.log(name,catalog.products.length,'TikTok products, syncedAt',catalog.syncedAt);}
  else console.log(name,catalog.products.length,'site-only products');
}
console.log(total,'total products,',gaps,'with gaps');
