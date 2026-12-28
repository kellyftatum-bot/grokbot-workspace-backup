# PatchWork outreach homepage previews

Internal one-screen homepage mocks for Jared’s direct-outreach pack. **Not live, not public, and not for Blake.** Due Tue Dec 1, 2026, noon MT.

Source facts: only name, trade, address, and phone from `/workspace/patchwork/outreach/leads-2026-11-30.md`. Nothing else from that file was used (no ratings, review counts, emails, or domains). Hours are a placeholder labeled **Your hours here**. Service names are generic trade categories, not claimed specialties. Each mock has a corner tag and chrome that say **Preview by PatchWork, not live**.

To rebuild: `python3 /workspace/patchwork/outreach/mocks/build_mocks.py` (all ten). Use `--only new` for just the Dec 4 four, or `--only orig` for the original six.

---

## Files and facts used

### 1. Chuck’s Service Center
`/workspace/patchwork/outreach/mocks/chucks-service-center/mobile-9x16.png` (1080×1920)  
`/workspace/patchwork/outreach/mocks/chucks-service-center/desktop-16x10.png` (1920×1200)

- Trade: Auto repair
- Address: 1955 E 2700 S, Salt Lake City, UT 84106
- Phone: (801) 467-4922
- Matches Jared’s list.

### 2. Good Food Gluten Free Bakery
`/workspace/patchwork/outreach/mocks/good-food-gluten-free-bakery/mobile-9x16.png`  
`/workspace/patchwork/outreach/mocks/good-food-gluten-free-bakery/desktop-16x10.png`

- Trade: Bakery (shown as “Gluten-free bakery,” from the business name plus the file’s trade “Bakery (small shop)”)
- Address: 423 W 800 S A113, Salt Lake City, UT 84101
- Phone: (801) 413-4978
- Matches Jared’s list. The file also has an email; it was not used.

### 3. Top Stop Automotive
`/workspace/patchwork/outreach/mocks/top-stop-automotive/mobile-9x16.png`  
`/workspace/patchwork/outreach/mocks/top-stop-automotive/desktop-16x10.png`

- Trade: Auto repair
- Address: 2729 W 9000 S, West Jordan, UT 84088
- Phone: (801) 567-1401
- Matches Jared’s list.

### 4. Next Level Mechanical & Kustomz
`/workspace/patchwork/outreach/mocks/next-level-mechanical-kustomz/mobile-9x16.png`  
`/workspace/patchwork/outreach/mocks/next-level-mechanical-kustomz/desktop-16x10.png`

- Trade: RV / auto repair
- Address: 4653 W Skyhawk Dr, West Jordan, UT 84084
- Phone: (801) 878-9249
- Matches Jared’s list. The file also has an email; it was not used.

### 5. V & L Auto Services & Repair (The Smog Shop)
`/workspace/patchwork/outreach/mocks/v-and-l-auto-services/mobile-9x16.png`  
`/workspace/patchwork/outreach/mocks/v-and-l-auto-services/desktop-16x10.png`

- Trade: Auto repair / smog
- Name as in the file, including the parenthetical “The Smog Shop”
- Addresses from the file:
  - 1310 S 900 W, Salt Lake City, UT 84104
  - 836 S Redwood Rd, Salt Lake City, UT (no ZIP in the file; none was added)
- Phones from the file:
  - (801) 886-3381 (Google) — this is the only call button, per Jared’s approval trim
  - (801) 972-0990 (OSM) — kept in the footer only; not used as a call button
- Both addresses stay on the card. The earlier note about the two numbers not being paired to a location was dropped at Jared’s request.

**Discrepancy with Jared’s original list:** the list had only the 900 W address and only (801) 886-3381, and it omitted “The Smog Shop.” The file was used for the name and both addresses. After approval, Jared asked that the call button be (801) 886-3381 only.

### 6. The Window Cleaners L.L.C.
`/workspace/patchwork/outreach/mocks/the-window-cleaners/mobile-9x16.png`  
`/workspace/patchwork/outreach/mocks/the-window-cleaners/desktop-16x10.png`

- Trade: Window cleaning
- Address from the file: 1580 S 2300 E, Salt Lake City, UT 84108
- Area line: Salt Lake City, East Bench (the file’s city line is Salt Lake City at that address; the write-up also mentions the East Bench)
- Phone: (801) 989-8669
- The file also has an email; it was not used.

**Discrepancy with Jared’s list:** the list said “SLC East Bench” and did not include the street address. The file was used, and both the street address and East Bench are shown.

---

## What was left out

No reviews, star counts, testimonials, prices, years in business, guarantees, logos, people, or photos of a shop. No live or lapsed domains in the address bar. Decorations are simple geometric illustrations only (wrench/gear, loaf, car silhouette, RV silhouette, window grid).

Each business has its own look. PatchWork’s purple/lime brand is not used as their design.

---

## Dec 4 batch: four more mocks (top-10 leads #2, #4, #8, #10)

Internal, not live, not for Blake. Due Sat Dec 5, 2026, noon MT. Built from the same script (`build_mocks.py`, new `NEW_JOBS` section). Same format as above: `mobile-9x16.png` (1080×1920, phone chrome) and `desktop-16x10.png` (1920×1200, browser chrome), corner tag and chrome both say **Preview by PatchWork, not live**, hours card says **Your hours here**, address bar shows no domain. Facts come only from `/workspace/patchwork/outreach/leads-2026-11-30.md` (name, trade, address, phone). The existing six PNGs were not touched (checksums matched before and after, including after a full rebuild).

### 7. Addictive Behavior Motor Works (lead #2)
`/workspace/patchwork/outreach/mocks/addictive-behavior-motor-works/mobile-9x16.png`  
`/workspace/patchwork/outreach/mocks/addictive-behavior-motor-works/desktop-16x10.png`

- Trade: Motorcycle / powersports sales & repair
- Address: 454 S 500 W, Salt Lake City, UT 84101
- Phone: (801) 839-3999
- Look: asphalt black with signal orange, condensed display type, geometric motorcycle outline
- Service labels (generic): Sales, Service & repair, Parts & accessories, Tires

### 8. Hello!Bulk Markets (lead #4)
`/workspace/patchwork/outreach/mocks/hello-bulk-markets/mobile-9x16.png`  
`/workspace/patchwork/outreach/mocks/hello-bulk-markets/desktop-16x10.png`

- Trade: Zero-waste refill shop (the file's “(small shop)” qualifier is not shown)
- Address: 1185 S 300 W, Salt Lake City, UT 84101
- Phone: (385) 775-4191
- Look: oat, sage and terracotta, rounded shapes, geometric refill jars
- Service labels (generic): Pantry refills, Household refills, Personal care, Containers

### 9. Belle’s Furniture Design & Upholstery (lead #8)
`/workspace/patchwork/outreach/mocks/belles-furniture-design-upholstery/mobile-9x16.png`  
`/workspace/patchwork/outreach/mocks/belles-furniture-design-upholstery/desktop-16x10.png`

- Trade: Upholstery shop
- Address: 4719 Dorilee Dr, West Jordan, UT 84088
- Phone: (801) 282-6717
- Look: deep green, blush and brass, soft serif, geometric armchair
- Service labels (generic): Chairs, Sofas, Cushions, Repairs

### 10. Homewood Creations (lead #10)
`/workspace/patchwork/outreach/mocks/homewood-creations/mobile-9x16.png`  
`/workspace/patchwork/outreach/mocks/homewood-creations/desktop-16x10.png`

- Trade: Custom cabinets
- Address: 1837 S 3230 W, Salt Lake City, UT 84104
- Phone: (801) 410-8116
- Look: walnut, warm white and slate blue, slab serif, geometric cabinet fronts
- Service labels (generic): Kitchen cabinets, Bath vanities, Built-ins, Storage

### Notes on the Dec 4 four
- Name, trade, street address, ZIP and phone all match the leads file and the brief exactly. No discrepancy in those fields.
- The file lists city and street without the state; “UT” was added to the address line to match the original six.
- Not used from the file: ratings, review counts, emails, domains, site problems (the file shows Belle’s has an email at a held domain, and Hello!Bulk, Homewood and Addictive have domains with problems; none appear anywhere in the mocks).
- Decorations are simple geometric illustrations only (motorcycle outline, refill jars, armchair, cabinet fronts). No reviews, stars, testimonials, prices, years in business, guarantees, logos, people or shop photos. PatchWork purple/lime is not used.
