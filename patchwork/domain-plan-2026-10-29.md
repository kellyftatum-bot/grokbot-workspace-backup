# patchworkhelp.com -> PatchWork site plan (2026-10-29, research only, nothing changed)

## Verified facts
- Zone patchworkhelp.com: id 66a9de384f1be79bd5989a20f519649f, status active, plan "Free Website", NS chase/gina.ns.cloudflare.com, **0 DNS records**, only default managed rulesets. (Cloudflare API GET, account a288af43db93bdcf70073a55c7f5feea)
- Same account already has Worker "patchwork", a reverse proxy of patchwork.grok.me that strips `x-robots-tag: noindex`, rewrites grok.me URLs, and adds a canonical tag. It is bound to **patchworkslc.com + www**, which another bot registered Oct 27 ($10.46/yr). Source: /workspace/patchwork/domain-setup-2026-10-27.md, patchwork/domain/worker.js
- Grok Build supports custom domains ("Point a domain you own at your app"), on every plan, and the announcement lists no price: https://x.ai/news/grok-build-for-everyone. The flow is Publish sheet > Domain, then add the DNS record shown, then verify: https://keieiax.jp/blog/grok-build-publish/
- Precedent: The Yard (theyardnow.com) used the Publish sheet Domain tab with **A @ -> 216.150.1.1**, and www was added there too (/workspace/theyard/project_notes.md).

## Assumptions (unverified)
- PatchWork will get the same 216.150.1.1 target. The Publish sheet shows the real values; use those.
- A native custom domain removes the grok.me noindex header. Check with curl -I after attaching.
- Grok-hosted TLS needs the record to be **DNS only (grey cloud)**, not proxied.

## Option A: Grok native custom domain (makes patchworkhelp.com canonical)
1. Kelly, in her grok.com session: open the PatchWork project 01a130ce-... > Publish > Domain, add patchworkhelp.com and www.patchworkhelp.com, then republish.
2. Blake: add the records the sheet shows, likely `A @ 216.150.1.1` (DNS only) and www as an A or CNAME per the sheet. Then verify.
- Cost: $0 (assumed). Needs Kelly's session.

## Option B: Cloudflare 301 redirect (Free plan, canonical stays patchwork.grok.me)
DNS:
- `AAAA @ 100::` proxied
- `AAAA www 100::` proxied

Rules > Redirect Rules > Single Redirect, "patchworkhelp -> grok.me":
- Expression: `(http.host eq "patchworkhelp.com") or (http.host eq "www.patchworkhelp.com")`
- Action: Dynamic, expression `concat("https://patchwork.grok.me", http.request.uri.path)`, status 301, **Preserve query string ON**

Limits: the Free plan allows 10 single redirect rules (this uses 1), and Universal SSL covers the apex and www.
SEO: the visible URL becomes patchwork.grok.me. patchworkhelp.com earns no ranking, and the noindex on the target still blocks indexing, so this does nothing for SEO.
- Cost: $0. No Kelly session needed.

## Option C: reuse the existing "patchwork" Worker proxy
Add Worker custom domains patchworkhelp.com + www (this auto-creates AAAA 100:: records). Change the rewrite and canonical host from patchworkslc.com to patchworkhelp.com, and 301 patchworkslc.com to patchworkhelp.com (single redirect on that zone).
- Pros: $0, no Kelly session, the noindex is stripped, and patchworkhelp.com becomes canonical.
- Cons: it's a proxy of someone else's host, so it's fragile and the grok.me ToS is unknown.

## Recommendation
Option A, because Kelly picked this as THE domain and it is the supported path. It needs ~5 minutes of Kelly in grok.com.
Fallback is Option C, not B, since B gives no SEO benefit.
Either way, patchworkslc.com should 301 to patchworkhelp.com to avoid duplicate content, and Kelly or Jared should decide whether to let patchworkslc.com lapse.
Nothing here costs money.
