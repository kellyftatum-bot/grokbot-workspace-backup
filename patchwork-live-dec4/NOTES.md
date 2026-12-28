# PatchWork live fixes — Dec 4, 2026 (Jake)
## Changed on the live zone (patchworkhelp.com, Cloudflare)
1. Redirect rule (ruleset b178c8b38a72476a9785dbdff5e8acc4, phase http_request_dynamic_redirect, rule 36621d5a1a5247b5bbc375f76278660c):
   http.host eq "www.patchworkhelp.com" -> 301 https://patchworkhelp.com + path, query kept.
2. DNS record www.patchworkhelp.com (07a6836a355f7b77490de4d39b5c437f) proxied false -> true. Content unchanged (A 216.150.1.1).
   Apex record bd38dac81d974c03ae35a7c1db2a230a NOT touched (DNS-only to Vercel). No zone settings changed.
Rollback: PATCH www record proxied=false; delete the redirect rule/ruleset. Before-state: zone-state-before-20261204.json.
## Not live
- rewrite-test-worker/: patchwork-live-rewrite-test.kelly-f-tatum.workers.dev (workers.dev only, noindex, GA blocked by CSP). Proxies live origin + applies approved edits; form left as live. 236 PASS headless (rewrite-test-results.txt).
- form-endpoint/: prepared, NOT deployed. Needs admin.patchwork@agentmail.to verified as Email Routing destination (unverified since Oct 27).
## Box note
Plain http:// from this box returns "500 Server: Pingora" for every site (sandbox egress), not the real site. Real: http apex -> 308 https (Vercel); http www -> 301 https apex (Cloudflare).
## Phone number (2:49 PM MT): Kelly confirmed (385) 419-1332. Preview + test worker rebuilt with tel:/sms:+13854191332.
(385) 313-8272 removed from everything served (0 hits in 35 files x 3 hosts + headless after hydration, phone-scan-results.txt).
Old number survives only in local backups: /workspace/patchwork-preview-dec4/bak-jake-20261204-phone/, rewrite-test-worker/*.bak-jake-20261204, testenv/browser-test.js.bak-jake-20261204.
