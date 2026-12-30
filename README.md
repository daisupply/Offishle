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
