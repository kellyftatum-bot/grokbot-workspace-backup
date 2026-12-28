# FastField Machine Movement dry run (2026-12-08)

Nothing was written to the sheet. Sheet snapshot: live Wholegoods export taken today after the FastField column was added.
**Coverage:** the mailbox has 289 Machine Movement emails from 2026-11-09 to 2026-12-08 (every FastField email in that window is a Machine Movement form). This dry run read the PDFs from 2026-12-01 through 2026-12-08 only (80 forms), pulled from the FastField Drive folder. The older November forms are the same form layout and were not downloaded; the script can run on them the same way if Kelly wants them back-filled.
All form serials are the short trailing digits (never the full VIN), so every match is a "trailing digits" match and each one was unique across the three equipment tabs.
Customer Repair / Customer Completed Check out units are customer-owned and mostly not on the sheet, so unmatched ones are listed separately and not reported by default.

PDFs examined: 80 (forms dated 2026-11-08 or later)

| Result | Count |
|---|---|
| Matched one row (would write a flag) | 12 |
| No row with that serial on the three equipment tabs | 62 |
| Attachment only (no machine serial) | 6 |

Matches by type: exact serial 0, trailing-digits partial 12.
Cells that would be written: 12 (a cell can carry several moves).

## Would write (cell: text)

- Sandy Equipment J49: Moved 2026-12-08: into Sandy yard, New Machine delivery (Machine Movement)
- Sandy Equipment J77: Moved 2026-12-01: into Sandy yard, Demo (Machine Movement)
- Sandy Equipment J96: Moved 2026-12-04: out of Sandy yard, Machine Sale (Machine Movement)
- Sandy Equipment J100: Moved 2026-12-03: out of Sandy yard, New Machine delivery (Machine Movement)
- Sandy Equipment J120: Moved 2026-12-07: out of Sandy yard, New Machine delivery (Machine Movement)
- Sandy Equipment J221: Moved 2026-12-08: into St. George yard, Branch Transfer (Bonneville Sandy) (Machine Movement)
- Springville Equipment J18: Moved 2026-12-01: into Springville yard, New Machine delivery (Machine Movement)
- Springville Equipment J26: Moved 2026-12-02: out of Springville yard, Machine Sale (Machine Movement)
- Springville Equipment J85: Moved 2026-12-08: out of Springville yard, Dealer Transfer (Machine Movement)
- Springville Equipment J88: Moved 2026-12-02: out of Springville yard, Machine Sale (Machine Movement)
- St. George Equipment J56: Moved 2026-12-08: out of Springville yard, Machine Sale (Machine Movement)
- St. George Equipment J124: Moved 2026-12-02: out of St. George yard, New Machine delivery (Machine Movement)

## Matched rows - check the model/branch looks right

| Form date | Yard | Dir | Dept | Form model / SN | Sheet row | Sheet serial | Sheet model | Sheet branch | Sheet status | Match | Model |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-01 | Sandy | in | Demo | scl1000 / 24368 | Sandy Equipment r77 | KBXLCA1UPTLJ24368 | SCL1000 | Sandy | On Hand | partial | ok |
| 2026-12-01 | Springville | in | New Machine delivery | U35-4 / 29914 | Springville Equipment r18 | KBCCZ78CTT3H29914 | U35-4R3A | Springville | On Hand | partial | ok |
| 2026-12-02 | Springville | out | Machine Sale | kx040-5r3a / 16607 | Springville Equipment r26 | KBCDZ18CLT3B16607 | KX040-5R3A | Springville | On Hand | partial | ok |
| 2026-12-02 | Springville | out | Machine Sale | svl75-hfcc / 52178 | Springville Equipment r88 | KBCZ053CET1B52178 | SVL75-3HFCC | Springville | Sold | partial | ok |
| 2026-12-02 | St. George | out | New Machine delivery | LX3520 / 13203 | St. George Equipment r124 | KBUBDAHCCT1C13203 | LX3520HSDC | St. George | On Hand | partial | ok |
| 2026-12-03 | Sandy | out | New Machine delivery | SVL75-3HWCC / 58137 | Sandy Equipment r100 | KBCZ053CLT1G58137 | SVL75-3HWCC | Sandy | Pending - Final Signature | partial | ok |
| 2026-12-04 | Sandy | out | Machine Sale | SVL75-3HCC / 51718 | Sandy Equipment r96 | KBCZ053CAT1A51718 | SVL75-3HCC | Sandy | Sold | partial | ok |
| 2026-12-07 | Sandy | out | New Machine delivery | SVL97-3HFCC / 22586 | Sandy Equipment r120 | KBCZ065CLT1D22586 | SVL97-3HFCC | Sandy | On Hand | partial | ok |
| 2026-12-08 | Sandy | in | New Machine delivery | KX057-5 / 26745 | Sandy Equipment r49 | KBCDZ37CET3J26745 | KX057-5R3AP | Sandy | On Hand | partial | ok |
| 2026-12-08 | Springville | out | Machine Sale | ssv65-phfrc / 28620 | St. George Equipment r56 | KBCZ131CVTGA28620 | SSV65PHFRC | St. George | On Hand | partial | ok |
| 2026-12-08 | Springville | out | Dealer Transfer | svl75-3 / 50920 | Springville Equipment r85 | KBCZ053CLS1M50920 | SVL75-3HFCC | Springville | Dealer transfer | partial | ok |
| 2026-12-08 | St. George | in | Branch Transfer | L2502HST / 28997 | Sandy Equipment r221 | KBULMDHRLSGJ28997 | L2502HST | Sandy | On Hand | partial | ok |

## No match / more than one match (the run would tell Kelly)

- 2026-12-01 Sandy out (Rental): KX080-4 SN 10310 - no_match
- 2026-12-01 Sandy out (Rental): KX080-4 SN 10310 - no_match
- 2026-12-01 Sandy in (Rental): svl75-3hcc SN 42885 - no_match
- 2026-12-01 St. George in (New Machine delivery): SVL75 SN 59218 - no_match
- 2026-12-01 St. George in (New Machine delivery): svl97 SN 26044 - no_match
- 2026-12-01 St. George in (New Machine delivery): svl97 SN 25933 - no_match
- 2026-12-01 St. George in (New Machine delivery): svl97 SN 25851 - no_match
- 2026-12-02 St. George out (Rental): SVL97-2 SN 89380 - no_match
- 2026-12-01 St. George in (New Machine delivery): Kx018 SN 48947 - no_match
- 2026-12-02 Sandy in (Branch Transfer): SVL65-2HC SN 37958 - no_match
- 2026-12-02 Sandy out (Rental): SSV75 SN 43803 - no_match
- 2026-12-02 St. George out (New Machine delivery): SVL75 SN 66166 - no_match
- 2026-12-03 Sandy out (Rental): Kx040-5 SN 10211 - no_match
- 2026-12-03 Sandy out (Rental): Kx040-5 SN 10211 - no_match
- 2026-12-03 Sandy out (Machine Sale): KX040-4R3A SN 48135 - no_match
- 2026-12-07 St. George in (New Machine delivery): L3970 SN 10322 - no_match
- 2026-12-07 Sandy in (New Machine delivery): RTVX2C-SKHL-1 SN 27187 - no_match
- 2026-12-07 Sandy in (Rental): Kx040-5 SN 10211 - no_match
- 2026-12-07 Sandy out (Rental): SVL97-2HC SN 81836 - no_match
- 2026-12-07 Sandy in (New Machine delivery): SCL1000 SN 19017 - no_match
- 2026-12-07 Sandy in (New Machine delivery): SCL1000 SN 19056 - no_match
- 2026-12-07 Sandy in (New Machine delivery): SCL1000 SN 19632 - no_match
- 2026-12-07 Sandy in (New Machine delivery): SVL65-2s SN 51734 - no_match
- 2026-12-07 Sandy in (Rental): Kx040-5 SN 10211 - no_match
- 2026-12-08 St. George in (Branch Transfer): LX2620 SN 21925 - no_match
- 2026-12-08 Springville out (Machine Sale): u55-5r3 SN 14413 - no_match

## No match but customer-owned (Customer Repair / Customer Completed Check out): 36 - kept quiet by default

- 2026-12-01 Sandy in (Customer Repair): Kaeser mobilair m55 SN 171739
- 2026-12-01 Sandy in (Customer Repair): svl95 SN 49664
- 2026-12-01 Sandy out (Customer Completed Check out): kx40 SN 27832
- 2026-12-02 Sandy out (Customer Completed Check out): Kx057 SN 25769
- 2026-12-02 Sandy out (Customer Completed Check out): Vermeer drill SN 5323
- 2026-12-02 Sandy out (Customer Completed Check out): rtv1100 SN 90559
- 2026-12-02 Sandy out (Customer Completed Check out): MX5400 SN 29419
- 2026-12-02 Sandy in (Customer Repair): RTVx-900 SN 44575
- 2026-12-02 Sandy in (Customer Repair): RTVX1140 SN 23346
- 2026-12-02 Springville in (Customer Repair): U35-4 SN 25658
- 2026-12-03 Sandy out (Customer Completed Check out): Concrete core cutter SN 158039
- 2026-12-03 Springville in (Customer Repair): SVL65-2 SN 33959
- 2026-12-03 Sandy in (Customer Repair): RTVx1100c SN 29546
- 2026-12-03 Sandy in (Customer Repair): b2650 SN 53420
- 2026-12-03 Sandy in (Customer Repair): Z421 SN 50071
- 2026-12-03 Sandy in (Customer Repair): Core concrete cutter SN 159039
- 2026-12-03 Sandy in (Customer Repair): b2650 SN 53420
- 2026-12-03 Sandy in (Customer Repair): KX057-5 SN 24148
- 2026-12-04 Sandy in (Customer Repair): Svl75-2 SN 60663
- 2026-12-04 Sandy in (Customer Repair): SCL1000 SN 20778
- 2026-12-04 Sandy out (Customer Completed Check out): 60663 SN 60663
- 2026-12-03 Sandy in (Customer Repair): KX057-5 SN 24148
- 2026-12-07 Sandy out (Customer Completed Check out): u27 SN 46592
- 2026-12-07 Springville in (Customer Repair): SCL1000 SN 22720
- 2026-12-07 Sandy out (Customer Completed Check out): rtv1100 SN 20301
- 2026-12-07 Sandy in (Customer Repair): M8580 SN 50264
- 2026-12-07 Springville in (Customer Repair): SVL65-2 SN 18058
- 2026-12-07 Springville out (Customer Completed Check out): U35 SN 25658
- 2026-12-07 Sandy out (Customer Completed Check out): Window SN Window
- 2026-12-07 Sandy in (Customer Repair): kx57 SN 32882
- 2026-12-07 St. George in (Customer Repair): RTV500 SN 10010
- 2026-12-08 Sandy out (Customer Completed Check out): CORE CUTTER CONCRETE SAW SN 159039
- 2026-12-08 Sandy in (Customer Repair): MT100 SN 52702
- 2026-12-08 Sandy in (Customer Repair): Svl97-2 SN 80425
- 2026-12-07 Sandy in (Customer Repair): M8580 SN 50264
- 2026-12-08 Sandy in (Customer Repair): Svl97-2 SN 45644

## Attachment-only forms (no machine serial; loose tabs have no FastField column, so nothing written)

- 2026-11-30 St. George out (Machine Sale): PFL4648 1189546K
- 2026-12-02 Springville out (Machine Sale): grapple claw 2503-02966
- 2026-12-07 Sandy out (Demo): APHD80LC 2258738 - 100-R76
- 2026-12-07 Sandy out (New Machine delivery): K7922 36" GB with BOCE k7922-5001
- 2026-12-07 Sandy in (Customer Repair): sweepster 1804005
- 2026-12-08 St. George in (Branch Transfer): LA535 F4983
