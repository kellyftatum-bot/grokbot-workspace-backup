# PatchWork domain setup — 2026-10-27 (America/Denver)

## Domain
- Registered patchworkslc.com on Cloudflare acct a288af43db93bdcf70073a55c7f5feea at about 10:51 AM MT.
- Price: $10.46 for 1 year. Renewal is also $10.46. Auto-renew is OFF, WHOIS is redacted, and the domain is locked. It expires 2027-10-27.
- Zone id aec1fce1ce9ea9cc9572a9da0a9a1a37 (active).
- Other candidates checked: patchworkwebslc.com and patchworkutah.com were $10.46; patchworksites.com was taken; getpatchwork.co was $30.

## Site
- The Worker "patchwork" is a reverse proxy of patchwork.grok.me. Source is in patchwork/domain/worker.js and the deploy file is patchwork/domain/deploy.js (run with gen.js, then $file deploy).
  - It strips the upstream `x-robots-tag: noindex` and the grok.me cookies.
  - It rewrites grok.me URLs to patchworkslc.com, decodes the CF-obfuscated mailto links, and adds a canonical tag.
  - It serves its own robots.txt and sitemap.xml.
- Custom domains: patchworkslc.com and www.patchworkslc.com. www returns a 301 to the apex.
- Verified: /, /robots.txt, /sitemap.xml and the assets all return 200. Mobile screenshot: patchwork/domain/mobile.png.
- Content updates on patchwork.grok.me show up automatically. patchwork.grok.me itself was not changed.

## Email
- AgentMail is on the Free plan (3 of 3 inboxes used). Custom domains need the Developer plan at $20/mo. I did NOT upgrade.
- Free alternative: Cloudflare Email Routing (inbound only) for hello@patchworkslc.com -> admin.patchwork@agentmail.to.
  - Routing is enabled and the destination address was created.
  - The forwarding rule could NOT be created yet because the destination is still unverified.
  - The verification link is in the admin.patchwork inbox ("[Action required] Verify your Email Routing address", 10:54 AM MT). dash.cloudflare.com bot-checks headless browsers, so a human needs to click it.
  - After it's clicked, create the rule: to hello@patchworkslc.com, forward to admin.patchwork@agentmail.to.
- Sending as hello@patchworkslc.com is not possible without paying for AgentMail Developer (or another paid sender).

## DNS records on patchworkslc.com
- MX @ route1.mx.cloudflare.net (73), route2 (58), route3 (41). Auto, from Email Routing.
- TXT @ "v=spf1 include:_spf.mx.cloudflare.net ~all". Auto.
- TXT cf2024-1._domainkey (Cloudflare DKIM). Auto.
- TXT _dmarc "v=DMARC1; p=none; rua=mailto:hello@patchworkslc.com". Added manually.
- AAAA @ and www 100::. Auto, from the Worker custom domains.
