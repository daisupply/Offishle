# OFF ISHLE shop site

Static catalog site with two pages:
- `index.html` — main shop: site-exclusive request drops plus the TikTok catalog.
- `tiktok-shop.html` — synced TikTok Shop catalog only; every card links to the
  exact TikTok Shop product page (`tiktok.com/shop/pdp/{id}`).
Site exclusives are not fake checkout listings: customers request the drop and
availability/payment are confirmed before any sale. This site never touches
cards or customer data.

## Sync
- `catalog.json` is the TikTok Shop source; `site-catalog.json` holds site-only
  variety beyond TikTok listing limits.
- To sync: compare against Seller Center > Manage Products, update
  prices/add new IDs, set `syncedAt`, redeploy. `node sync.mjs` stamps the
  sync time and lists products missing images.
- Live API sync needs TikTok Shop Open API app approval (developer app +
  shop authorization). Until then sync is this catalog pass — do not claim
  realtime sync.

## Encryption / security
- Deploy behind HTTPS only (Cloudflare Pages / GitHub Pages / Netlify all
  provide TLS). `_headers` sets HSTS, CSP, nosniff, frame denial.
- Public catalog pages are public by design — "end-to-end encrypted" applies
  to the buyer<->TikTok checkout leg, which TikTok handles. No accounts, no
  forms, no secrets in client code, nothing to leak.

## Deploy
Any static host: upload this folder. Point the domain (e.g. offishle.com)
at it, put the link in the TikTok bio.

## Deploy on Render (free)
1. render.com → New → Blueprint → connect GitHub repo `daisupply/Offishle`.
2. Render reads `render.yaml` automatically. Apply / Deploy.
3. Wait for "Live", open the `off-ishle.onrender.com` URL.
Free tier sleeps after inactivity (first load ~30-60s). GitHub Pages version keeps working either way.
Dynamic later: `/api/catalog` is live; `/api/orders` returns 501 until a payment provider + database are connected.

## Run on your PC + sync with 6ixNetworks
1. Put this folder next to your `6ixnetworks` folder.
2. Double-click `start-all.bat` — OFF ISHLE on http://localhost:3001, 6ixNetworks as usual.
   Or `start-pc.bat` for the shop alone.
3. Public link: in Cloudflare Tunnel (same sixhome tunnel), add public hostname
   `shop.usareme.site` -> `http://localhost:3001`. Then link it from 6ixNetworks.
4. Sync updates: `node sync-catalog.mjs` (git pull) then restart. Catalog changes
   pushed to GitHub flow to PC, Render, and GitHub Pages from the same repo.
