# FastField Machine Movement dry run (2026-12-09)

Nothing was written to the sheet. Sheet snapshot: live Wholegoods export taken today after the FastField column was added.
PDFs examined: 79 (forms dated 2026-12-01 or later)

| Result | Count |
|---|---|
| Matched one row (would write a flag) | 10 |
| No row with that serial on the three equipment tabs | 64 |
| Attachment only (no machine serial) | 5 |

Matches by type: exact serial 0, trailing-digits partial 10.
Cells that would be written: 10 (a cell can carry several moves).

## Would write (cell: text)

- Sandy Equipment J49: Moved 2026-12-08: into Sandy yard, New Machine delivery (Machine Movement)
- Sandy Equipment J77: Moved 2026-12-01: into Sandy yard, Demo (Machine Movement)
- Sandy Equipment J99: Moved 2026-12-03: out of Sandy yard, New Machine delivery (Machine Movement)
- Sandy Equipment J119: Moved 2026-12-07: out of Sandy yard, New Machine delivery (Machine Movement)
- Sandy Equipment J219: Moved 2026-12-08: into St. George yard, Branch Transfer (Bonneville Sandy) (Machine Movement)
- Springville Equipment J18: Moved 2026-12-01: into Springville yard, New Machine delivery (Machine Movement)
- Springville Equipment J26: Moved 2026-12-02: out of Springville yard, Machine Sale (Machine Movement)
- Springville Equipment J85: Moved 2026-12-08: out of Springville yard, Dealer Transfer (Machine Movement)
- St. George Equipment J56: Moved 2026-12-08: out of Springville yard, Machine Sale (Machine Movement)
- St. George Equipment J123: Moved 2026-12-02: out of St. George yard, New Machine delivery (Machine Movement)

## Matched rows - check the model/branch looks right

| Form date | Yard | Dir | Dept | Form model / SN | Sheet row | Sheet serial | Sheet model | Sheet branch | Sheet status | Match | Model |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-01 | Sandy | in | Demo | scl1000 / 24368 | Sandy Equipment r77 | KBXLCA1UPTLJ24368 | SCL1000 | Sandy | On Hand | partial | ok |
| 2026-12-01 | Springville | in | New Machine delivery | U35-4 / 29914 | Springville Equipment r18 | KBCCZ78CTT3H29914 | U35-4R3A | Springville | On Hand | partial | ok |
| 2026-12-02 | Springville | out | Machine Sale | kx040-5r3a / 16607 | Springville Equipment r26 | KBCDZ18CLT3B16607 | KX040-5R3A | Springville | On Hand | partial | ok |
| 2026-12-02 | St. George | out | New Machine delivery | LX3520 / 13203 | St. George Equipment r123 | KBUBDAHCCT1C13203 | LX3520HSDC | St. George | On Hand | partial | ok |
| 2026-12-03 | Sandy | out | New Machine delivery | SVL75-3HWCC / 58137 | Sandy Equipment r99 | KBCZ053CLT1G58137 | SVL75-3HWCC | Sandy | Pending - Final Signature | partial | ok |
| 2026-12-07 | Sandy | out | New Machine delivery | SVL97-3HFCC / 22586 | Sandy Equipment r119 | KBCZ065CLT1D22586 | SVL97-3HFCC | Sandy | On Hand | partial | ok |
| 2026-12-08 | Sandy | in | New Machine delivery | KX057-5 / 26745 | Sandy Equipment r49 | KBCDZ37CET3J26745 | KX057-5R3AP | Sandy | On Hand | partial | ok |
| 2026-12-08 | Springville | out | Machine Sale | ssv65-phfrc / 28620 | St. George Equipment r56 | KBCZ131CVTGA28620 | SSV65PHFRC | St. George | On Hand | partial | ok |
| 2026-12-08 | Springville | out | Dealer Transfer | svl75-3 / 50920 | Springville Equipment r85 | KBCZ053CLS1M50920 | SVL75-3HFCC | Springville | Dealer transfer | partial | ok |
| 2026-12-08 | St. George | in | Branch Transfer | L2502HST / 28997 | Sandy Equipment r219 | KBULMDHRLSGJ28997 | L2502HST | Sandy | On Hand | partial | ok |

## No match / more than one match (the run would tell Kelly)

- 2026-12-01 Sandy out (Rental): KX080-4 SN 10310 - no_match; not found anywhere on the sheet
- 2026-12-01 Sandy out (Rental): KX080-4 SN 10310 - no_match; not found anywhere on the sheet
- 2026-12-01 Sandy in (Rental): svl75-3hcc SN 42885 - no_match; on Sold Sheet row 1780 (SVL75-3HCC - rental)
- 2026-12-01 St. George in (New Machine delivery): SVL75 SN 59218 - no_match; not found anywhere on the sheet
- 2026-12-01 St. George in (New Machine delivery): svl97 SN 26044 - no_match; not found anywhere on the sheet
- 2026-12-01 St. George in (New Machine delivery): svl97 SN 25933 - no_match; not found anywhere on the sheet
- 2026-12-01 St. George in (New Machine delivery): svl97 SN 25851 - no_match; not found anywhere on the sheet
- 2026-12-02 St. George out (Rental): SVL97-2 SN 89380 - no_match; on Sold Sheet row 2124 (SVL97-2HCC - Rental Unit - Tj)
- 2026-12-01 St. George in (New Machine delivery): Kx018 SN 48947 - no_match; not found anywhere on the sheet
- 2026-12-02 Sandy in (Branch Transfer): SVL65-2HC SN 37958 - no_match; not found anywhere on the sheet
- 2026-12-02 Springville out (Machine Sale): svl75-hfcc SN 52178 - no_match; on Sold Sheet row 2160 (SVL75-3HFCC - Sold); on All Inventory row 271 (SVL75-3HFCC)
- 2026-12-02 Sandy out (Rental): SSV75 SN 43803 - no_match; not found anywhere on the sheet
- 2026-12-02 St. George out (New Machine delivery): SVL75 SN 66166 - no_match; on Sold Sheet row 2149 (SVL75-2 - Sold to Built Landscapes)
- 2026-12-03 Sandy out (Rental): Kx040-5 SN 10211 - no_match; on Sold Sheet row 385 (KX040-5R3A - SOLD MIKE D: SMITHCOR LLC)
- 2026-12-03 Sandy out (Rental): Kx040-5 SN 10211 - no_match; on Sold Sheet row 385 (KX040-5R3A - SOLD MIKE D: SMITHCOR LLC)
- 2026-12-03 Sandy out (Machine Sale): KX040-4R3A SN 48135 - no_match; on Sold Sheet row 2143 (KX040-4R3AP - SOLD - VICTOR - 18209)
- 2026-12-04 Sandy out (Machine Sale): SVL75-3HCC SN 51718 - no_match; on Sold Sheet row 2158 (SVL75-3HCC - Sold); on All Inventory row 73 (SVL75-3HCC - Pending - Waiting on Customer Docs; Pending)
- 2026-12-07 St. George in (New Machine delivery): L3970 SN 10322 - no_match; not found anywhere on the sheet
- 2026-12-07 Sandy in (New Machine delivery): RTVX2C-SKHL-1 SN 27187 - no_match; not found anywhere on the sheet
- 2026-12-07 Sandy in (Rental): Kx040-5 SN 10211 - no_match; on Sold Sheet row 385 (KX040-5R3A - SOLD MIKE D: SMITHCOR LLC)
- 2026-12-07 Sandy out (Rental): SVL97-2HC SN 81836 - no_match; on Used Equipment row 26 (SVL97-2HC)
- 2026-12-07 Sandy in (New Machine delivery): SCL1000 SN 19017 - no_match; not found anywhere on the sheet
- 2026-12-07 Sandy in (New Machine delivery): SCL1000 SN 19056 - no_match; not found anywhere on the sheet
- 2026-12-07 Sandy in (New Machine delivery): SCL1000 SN 19632 - no_match; not found anywhere on the sheet
- 2026-12-07 Sandy in (New Machine delivery): SVL65-2s SN 51734 - no_match; not found anywhere on the sheet
- 2026-12-07 Sandy in (Rental): Kx040-5 SN 10211 - no_match; on Sold Sheet row 385 (KX040-5R3A - SOLD MIKE D: SMITHCOR LLC)
- 2026-12-08 St. George in (Branch Transfer): LX2620 SN 21925 - no_match; not found anywhere on the sheet
- 2026-12-08 Springville out (Machine Sale): u55-5r3 SN 14413 - no_match; on Sold Sheet row 2154 (K6131)

## Kept quiet: 36 (customer-owned Customer Repair / Customer Completed Check out, or rental fleet)

- 2026-12-01 Sandy in (Customer Repair): Kaeser mobilair m55 SN 171739 - customer-owned; not found anywhere on the sheet
- 2026-12-01 Sandy in (Customer Repair): svl95 SN 49664 - customer-owned; not found anywhere on the sheet
- 2026-12-01 Sandy out (Customer Completed Check out): kx40 SN 27832 - customer-owned; not found anywhere on the sheet
- 2026-12-02 Sandy out (Customer Completed Check out): Kx057 SN 25769 - customer-owned; not found anywhere on the sheet
- 2026-12-02 Sandy out (Customer Completed Check out): Vermeer drill SN 5323 - customer-owned; not found anywhere on the sheet
- 2026-12-02 Sandy out (Customer Completed Check out): rtv1100 SN 90559 - customer-owned; not found anywhere on the sheet
- 2026-12-02 Sandy out (Customer Completed Check out): MX5400 SN 29419 - customer-owned; not found anywhere on the sheet
- 2026-12-02 Sandy in (Customer Repair): RTVx-900 SN 44575 - customer-owned; not found anywhere on the sheet
- 2026-12-02 Sandy in (Customer Repair): RTVX1140 SN 23346 - customer-owned; on Springville Loose Attachments ( row 19 (K7966-23346); on All Attachments row 508 (K7966)
- 2026-12-02 Springville in (Customer Repair): U35-4 SN 25658 - customer-owned; not found anywhere on the sheet
- 2026-12-03 Sandy out (Customer Completed Check out): Concrete core cutter SN 158039 - customer-owned; not found anywhere on the sheet
- 2026-12-03 Springville in (Customer Repair): SVL65-2 SN 33959 - customer-owned; not found anywhere on the sheet
- 2026-12-03 Sandy in (Customer Repair): RTVx1100c SN 29546 - customer-owned; not found anywhere on the sheet
- 2026-12-03 Sandy in (Customer Repair): b2650 SN 53420 - customer-owned; not found anywhere on the sheet
- 2026-12-03 Sandy in (Customer Repair): Z421 SN 50071 - customer-owned; on Sold Sheet row 1800 (Z421 - Delivered)
- 2026-12-03 Sandy in (Customer Repair): Core concrete cutter SN 159039 - customer-owned; not found anywhere on the sheet
- 2026-12-03 Sandy in (Customer Repair): b2650 SN 53420 - customer-owned; not found anywhere on the sheet
- 2026-12-03 Sandy in (Customer Repair): KX057-5 SN 24148 - customer-owned; not found anywhere on the sheet
- 2026-12-04 Sandy in (Customer Repair): Svl75-2 SN 60663 - customer-owned; not found anywhere on the sheet
- 2026-12-04 Sandy in (Customer Repair): SCL1000 SN 20778 - customer-owned; on Sold Sheet row 2053 (SCL1000 - SUMMERHAYS (DELIVERED))
- 2026-12-04 Sandy out (Customer Completed Check out): 60663 SN 60663 - customer-owned; not found anywhere on the sheet
- 2026-12-03 Sandy in (Customer Repair): KX057-5 SN 24148 - customer-owned; not found anywhere on the sheet
- 2026-12-07 Sandy out (Customer Completed Check out): u27 SN 46592 - customer-owned; on Sold Sheet row 401 (U27-4); on Sold Sheet row 849
- 2026-12-07 Springville in (Customer Repair): SCL1000 SN 22720 - customer-owned; on Sold Sheet row 1622 (AP-CTR1036)
- 2026-12-07 Sandy out (Customer Completed Check out): rtv1100 SN 20301 - customer-owned; not found anywhere on the sheet
- 2026-12-07 Sandy in (Customer Repair): M8580 SN 50264 - customer-owned; not found anywhere on the sheet
- 2026-12-07 Springville in (Customer Repair): SVL65-2 SN 18058 - customer-owned; not found anywhere on the sheet
- 2026-12-07 Springville out (Customer Completed Check out): U35 SN 25658 - customer-owned; not found anywhere on the sheet
- 2026-12-07 Sandy out (Customer Completed Check out): Window SN Window - customer-owned; on Sold Sheet row 223 (KX040-4R3T - Skip sold BLM (replacement window 7/29/24))
- 2026-12-07 Sandy in (Customer Repair): kx57 SN 32882 - customer-owned; not found anywhere on the sheet
- 2026-12-07 St. George in (Customer Repair): RTV500 SN 10010 - customer-owned; not found anywhere on the sheet
- 2026-12-08 Sandy out (Customer Completed Check out): CORE CUTTER CONCRETE SAW SN 159039 - customer-owned; not found anywhere on the sheet
- 2026-12-08 Sandy in (Customer Repair): MT100 SN 52702 - customer-owned; not found anywhere on the sheet
- 2026-12-08 Sandy in (Customer Repair): Svl97-2 SN 80425 - customer-owned; not found anywhere on the sheet
- 2026-12-07 Sandy in (Customer Repair): M8580 SN 50264 - customer-owned; not found anywhere on the sheet
- 2026-12-08 Sandy in (Customer Repair): Svl97-2 SN 45644 - customer-owned; not found anywhere on the sheet

## Attachment-only forms (no machine serial; loose tabs have no FastField column, so nothing written)

- 2026-12-02 Springville out (Machine Sale): grapple claw 2503-02966
- 2026-12-07 Sandy out (Demo): APHD80LC 2258738 - 100-R76
- 2026-12-07 Sandy out (New Machine delivery): K7922 36" GB with BOCE k7922-5001
- 2026-12-07 Sandy in (Customer Repair): sweepster 1804005
- 2026-12-08 St. George in (Branch Transfer): LA535 F4983
