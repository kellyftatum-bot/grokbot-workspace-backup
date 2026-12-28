# The Yard – deposit notes (DRAFT – for review – not legal advice)
Source: Kelly's zip (copied to source/orig.zip, unzipped to source/x; original untouched). 121 files in the zip; earliest file date 2026-10-10 00:14 and latest 2026-10-29 22:27. These are the zip's own timestamps with no time zone; they look like export/edit times, not proof of when the code was created.

## What's in the zip
- **Kelly's application code (deposited):** 24 files, 5,643 lines (TSX/TS, SQL, MJS, CSS). Most of it was edited on Oct 29, 2026.
- **Grok app-builder platform scaffold (excluded, not Kelly's):** about 73 files dated Oct 10 plus a few edited Oct 29: src/lib/auth/*, src/lib/app-data/*, src/lib/db.ts, the preview/multiplayer libs, router/routeTree.gen.ts (generated), and the scripts/* build/test/PWA tooling, server/*, vite/eslint/tsconfig/vercel config, migrations/0001_auth.sql and migrations/auth/*.
- **Third-party packages:** only referenced in package.json and package-lock.json (React, TanStack Start/Router/Query/Table, better-auth, PGLite, Radix UI (21 packages), Tailwind, Vite, Zod, and others). Not vendored into the zip.
- **Images:** public/* icons, og.jpg, x-banner.jpg. Not deposited.
- **Bonneville data:** none. No slip JSON, photos, or customer records. NOTICE.txt says live slips are excluded. The code does hardcode Bonneville logic: lib/door.ts (theyardbec.com → Bonneville door), a companies seed row in migration 0011 and companies.functions.ts, a default company_id 'bonneville', a "BonnevilleYardDesk" user-agent, the FastField Machine Movement importer (fastfield.server.ts, pull-history.mjs), and login/index display text.
- **Secrets:** the FastField EMAIL/PASSWORD constants are empty strings. migrations/0007_dev_email.sql seeds Kelly's dev login: 2 personal Gmail addresses, user/account IDs, and a **password hash**. Recommend rotating that password if this zip goes anywhere else. A test file in the scaffold has a dummy token (not deposited). No API keys or service-account files were found.
- **Other sites:** company-host.tsx lists the Defense Stack, Alder Chart and PatchWork hosts only as links. No code for those desks is in this zip.
- **Notices/terms:** no copyright notice, author header, license, or terms-of-service text in the code. NOTICE.txt is titled "The Yard / Bonneville Equipment desk".
- **Downloadability:** package.json has "private": true. Nothing offers the source for download. It's a server-rendered web app (TanStack Start/Vercel), and as with any web app, browsers receive the compiled client JS bundle.

## File order in the deposit (entry point → UI → logic → importer → schema)
routes/index.tsx, routes/login.tsx, components/company-host.tsx, components/yard-desk.tsx, lib/door.ts, lib/companies.functions.ts, lib/people.functions.ts, lib/rental.functions.ts, lib/movements.functions.ts, lib/slip.ts, lib/fastfield.server.ts, routes/api/yard-photo/$file.ts, scripts/pull-history.mjs, styles.css, migrations 0002–0011.

## Pagination
5,871 printed lines (lines over 110 chars wrap, file headers added) at 50 lines/page = 118 pages. The deposit has pages 1–25 (index.tsx through part of yard-desk.tsx) and 94–118 (end of slip.ts, fastfield.server.ts, yard-photo, pull-history, styles, migrations), so 50 PDF pages. Every page has a footer with its deposit page and source page number. Page 1 has the title, the version (Oct 29, 2026) and the claimant.

## Redactions (34 replacements, all shown as [REDACTED])
- Email addresses: Kelly's personal data in 0007.
- All long literals in 0007 (IDs and the password hash): credential.
- "Bonneville", "Bonneville Equipment", "BONNEVILLE EQUIPMENT", "BonnevilleYardDesk": Bonneville marks, excluded from the claim.
- Lowercase code identifiers (`bonneville`, `BONNEVILLE_DOOR`) and the theyardbec.com hostname were left as-is, because they're program logic.
- No other code was changed.

## Trade-secret option
Not needed for the current redactions. They are trivial (marks and personal data, not trade secrets) and are far below the proportionality limit, so the deposit is the standard first/last 25 pages under 37 CFR 202.20(c)(2)(vii)(A)(1) [unverified subsection lettering]. If Kelly wants to black out the FastField scraping logic as a trade secret, use the first/last-25 blocked-out option (§1509.1(F)(4)(b)): blocked portions must be proportionately less than what remains, and the filing must say so in the Note to CO.
