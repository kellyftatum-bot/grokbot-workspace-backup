# The Yard – deposit notes v2 (DRAFT – for review – not legal advice)
Source: source/v2/yard-source-7c4e9a2b.zip (Kelly's republished export), unzipped to source/v2/x. Earlier versions are kept as *_v1 files.
The zip has 114 files (121 before). Earliest file date 2026-10-10 00:14, latest 2026-10-29 22:48. These are the zip's own timestamps with no time zone; they look like export/edit times, not proof of when the code was created.

## Changes from v1
- **Removed:** 7 image files (icons, og.jpg, x-banner.jpg, install screenshots).
- **Changed:** NOTICE.txt now lists the "Bonneville Equipment, Alder, Defense Stack, and PatchWork desks", plus company-host.tsx, companies.functions.ts, fastfield.server.ts, movements.functions.ts, yard-photo route, index.tsx, login.tsx, yard-desk.tsx, and migration 0011.
- **Moved into settings:** each company now has domain, FastField email and FastField password columns. Which desk opens is looked up by host name (deskAtHost), the login brand comes from the company name, and there's a per-desk FastField on/off toggle and a Settings screen. The hardcoded FastField EMAIL/PASSWORD constants are gone, and the user-agent is now "YardDesk/1.0".
- **Still hardcoded:**
  - The Bonneville seed row ('Bonneville Equipment', with theyardbec.com as its default domain).
  - company_id defaults to 'bonneville' in migrations 0011 and companies.functions.ts.
  - The history seed only runs if the company is 'bonneville'.
  - The 'fastfield' sync id for Bonneville.
  - The Bonneville name check in fastfield.server.ts.
  - The "BonnevilleYardDesk" user-agent in scripts/pull-history.mjs.
  - lib/door.ts still exists but nothing imports it anymore.
- **Other desks:** Alder, Defense Stack and PatchWork are only seeded company rows that use the same shared desk code. No separate code for those desks was added. All changed files are dated 2026-10-29.
- **Dev login:** migrations/0007_dev_email.sql is unchanged, so Kelly's 2 Gmail addresses, the user IDs and the password hash are still in the code. They're redacted in the deposit. Rotate the password and remove that migration.
- **New security note:** FastField passwords are stored as plain text in the companies table (fastfield_password). That isn't a deposit issue, but they should be encrypted or kept outside the database.

## Deposit
The same 24 of Kelly's files in the same order: routes/index → login → company-host → yard-desk → door → companies → people → rental → movements → slip → fastfield.server → yard-photo → pull-history → styles → migrations 0002–0011. The Grok scaffold, libraries and images are excluded, as in v1.
5,890 source lines print to 6,139 lines (lines over 110 chars wrap, file headers added). At 50 lines/page that's 123 pages, so the deposit is pages 1–25 and 99–123, 50 PDF pages. Page 1 has the title, "Version as of October 29, 2026" and the claimant. Every page is numbered.

## Redactions (30, all shown as [REDACTED])
- 0007: emails, IDs and the password hash (24 replacements).
- "Bonneville"/"Bonneville Equipment"/"BonnevilleYardDesk" brand strings in yard-desk, door, companies, pull-history and 0011 (6 replacements).
- Lowercase identifiers and the theyardbec.com hostname were left as-is.
- No trade-secret option is needed. The deposit uses the standard first/last 25 pages under 37 CFR 202.20(c)(2)(vii) (the exact subsection lettering is [unverified]).
