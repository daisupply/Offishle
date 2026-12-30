// OFF ISHLE server — static site today, API-ready for dynamic features later.
const http=require('http'),fs=require('fs'),path=require('path');
const PORT=process.env.PORT||3000,ROOT=__dirname;
const MIME={'.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.css':'text/css','.js':'text/javascript','.md':'text/plain'};
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://x');
 if(url.pathname==='/healthz'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({ok:true,service:'off-ishle'}))}
 if(url.pathname==='/api/catalog'){res.writeHead(200,{'Content-Type':'application/json'});
   const t=JSON.parse(fs.readFileSync(path.join(ROOT,'catalog.json'))),s=JSON.parse(fs.readFileSync(path.join(ROOT,'site-catalog.json')));
   return res.end(JSON.stringify({tiktok:t.products,site:s.products,total:t.products.length+s.products.length}))}
 if(url.pathname==='/api/orders'&&req.method==='POST'){res.writeHead(501,{'Content-Type':'application/json'});
   return res.end(JSON.stringify({error:'Order endpoint not configured yet. Connect a payment provider (Stripe/Square) and database first.'}))}
 let file=url.pathname==='/'?'index.html':url.pathname.slice(1);
 const full=path.normalize(path.join(ROOT,file));
 if(!full.startsWith(ROOT)||!fs.existsSync(full)||fs.statSync(full).isDirectory()){res.writeHead(404);return res.end('Not found')}
 res.writeHead(200,{'Content-Type':MIME[path.extname(full)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'});
 fs.createReadStream(full).pipe(res);
});
server.listen(PORT,()=>console.log('OFF ISHLE on',PORT));
