# Dec 22, 2026 PatchWork website-lead scout
Source: claimed Nextdoor business pages (owner UserProfile ref, no "Claim page" text), SLC / West Jordan slugs from dec17/slc.txt not previously crawled/saved (remaining.txt, 5060 slugs). batch1.txt = first 250; res.json = extraction.
Nextdoor began returning HTTP 429 "Throttled, wait 3600 seconds" around 10:38 MT. My re-fetch overwrote 4 saved pages (shooting-star, tau-movers, cool-creations, utah-tree-solutions) with the throttle message; those pages were re-opened via web fetch and saved as pages/*.webfetch.md.
DNS checked via dns.google DoH (box DNS is proxied; NXDOMAIN shows as curl exit 35/52).
Domain checks saved in checks/.
Qualified (6): TAU Movers Utah, Shooting Star Beauty LLC, Mastersett Contractors, Popeye Strong: turf & tree, Dan Good Renovations, Sun Sweep.
Backups checked but not handed off: Cool Creations (no website field, chuparosa12@hotmail.com), Utah Tree Solutions (no website field, Bricopp@msn.com), TidyBreeze LLC (no website field).
Other broken-site candidates not used: Mountainside Spa (domain now serves a sweepstakes-casino site), Lincoln Legal Group (lincolnlegalutah.com NXDOMAIN, dhattorney.com parked), Wicked Remodeling, Raw Inside and Out, Dog Spa Mobile Grooming, Zensations (listed domains NXDOMAIN), The MORE Group Real Estate (domain redirects to unrelated site).
