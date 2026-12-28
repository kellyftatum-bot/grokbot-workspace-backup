# PatchWork domain cutover, 2026-10-29 (Blake)

## 1. patchworkslc.com -> patchworkhelp.com 301
Zone patchworkslc.com id aec1fce1ce9ea9cc9572a9da0a9a1a37 (account a288af43db93bdcf70073a55c7f5feea).
Rulesets BEFORE change (all managed defaults): 70339d97bdb34195bbf054b1ebe81f76 Normalization (http_request_sanitize); b42644f558d04e41ba6afa4c79b51009 Managed Response Firewall Default; 77454fe2d30c4220b5701f6fdfb893ba Managed Free Ruleset; 4d21379b4f9f4bb088e0729962c8b3cf DDoS L7. No http_request_dynamic_redirect entrypoint existed (404).
CHANGE (~3:44 PM MT): created entrypoint ruleset 0d47ee62a7614931bd1f438a5adfc2a5 (phase http_request_dynamic_redirect), rule 77017ae7997443dba7eefc7d599a24de "patchworkslc -> patchworkhelp 301":
  expr (http.host eq "patchworkslc.com") or (http.host eq "www.patchworkslc.com"); target concat("https://patchworkhelp.com", http.request.uri.path); 301; preserve_query_string true.
Worker "patchwork", its routes, DNS, registration/auto-renew: untouched.
Rollback: DELETE /zones/aec1.../rulesets/0d47ee62a7614931bd1f438a5adfc2a5 (or disable the rule).
Verification (curl -sI):
- https://patchworkslc.com -> 301 https://patchworkhelp.com/
- https://www.patchworkslc.com -> 301 https://patchworkhelp.com/
- https://patchworkslc.com/some/path?x=1 -> 301 https://patchworkhelp.com/some/path?x=1
- http:// variants: NOT verifiable from the box. Box egress blocks plain port 80 (http://example.com also returns "500 Server: Pingora", resolved to 198.18.0.1 sandbox proxy). Rule matches by host only, so http should redirect too; recheck from a normal network.

## 2. patchworkhelp.com SEO check (~3:44 PM MT)
- Headers: HTTP/2 200, server Vercel, HSTS. NO X-Robots-Tag -> noindex is gone.
- HTML: title "PatchWork — Simple sites for local businesses"; meta description present.
  - meta robots: none
  - link rel=canonical: none
  - og:url: none
  - og:title "PatchWork"; og:image https://patchwork.grok.me/og.jpg (absolute old host; 1200x630); twitter:card summary_large_image
  - Only absolute old-host URL in HTML: that og:image. No patchworkslc.com references.
- /robots.txt: 404 (site's HTML "Not Found" page). /sitemap.xml: 404 likewise.
Needs fixing (not edited): add canonical https://patchworkhelp.com/, og:url, move og:image to patchworkhelp.com, add robots.txt + sitemap.xml.
Staged fixes /workspace/patchwork/site-seo-staged-2026-10-23/ that need URL swap patchwork.grok.me -> patchworkhelp.com:
- index.html: 3x https://patchwork.grok.me/ (canonical/og:url/JSON-LD), #business anchor, favicon.svg, 3x og-1200x630.png
- robots.txt: Sitemap line
- sitemap.xml: loc
(Pricing lines in staged files still need Kelly's decision, per earlier audit.)

## 3. www.patchworkhelp.com (rechecked 3:57-4:00 PM MT)
DoH (1.1.1.1): apex A 216.150.1.1; www A 216.150.1.1; no AAAA/CNAME.
TLS: cert served for www is CN=patchworkhelp.com, SAN only DNS:patchworkhelp.com, Let's Encrypt YR1, valid Oct 29 20:42:59 2026 GMT to Jan 27 2027 -> "no alternative certificate subject name matches target hostname 'www.patchworkhelp.com'". Browsers fail.
With -k: HTTP/2 307 -> https://patchworkhelp.com/ (Vercel). So the host knows www, but no cert has been issued for it.
Likely fix: in grok.com PatchWork project > Publish > Domain, make sure www.patchworkhelp.com is added as its own domain entry (The Yard precedent: added theyardnow.com AND www.theyardnow.com in Domain tab), set to redirect to apex if offered, then verify/republish so a www cert gets issued. If it's already listed, it may show pending/verify; click verify. DNS is already correct.
