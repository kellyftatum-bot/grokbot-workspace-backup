# BEC inventory QC, 2026-12-08 (read-only)

Compared:
- Wholegoods sheet "BEC wholegoods inventory" (1UIWPQ3MTNoFvee9KtKDzQ36tyD4H0WEz-2nnWEXW4dY), export weekly_2026-12-08/sheet_live_2026-12-08.xlsx. Last edited 2026-12-08 14:48 MT by Kaden Valerio.
- Newest tracker in the Inventory folder of Kelly's personal Drive: BEC_Inventory_Tracker_2026-11-30.xlsx (id 1COzbwq6x6ETkTAyqWg1F6cxsK4o84OQm, uploaded 2026-11-30 08:40 MT). No newer tracker.
- Builder /workspace/inventory/build_tracker.py (modified 2026-12-08 12:50 MT).
- Vendor on-order files dated 2026-12-08 (saved 12:26-12:33 MT).
Prior write-up: QC_FINDINGS_2026-12-01.md (its issue list is in the 2026-12-04 handoff).
Nothing on the sheet, the tracker or the Desk was changed. The Desk was not checked (sign-in not set up); it is not needed for this comparison.

## Verdict: 27 issues found (the vendor on-order note below is not counted)

Equipment counts
| Store | Sheet equipment rows (with model/serial) | Sheet rows with Status Sold / Sold - Not Delivered | Report Equipment rows |
|---|---|---|---|
| Sandy | 203 | 3 | 198 |
| Springville | 100 | 1 | 100 |
| St. George | 110 (2 have no usable serial) | 3 | 98 |
St. George sheet rows with model but no usable serial: row 37 R630/R640 serial "\", row 47 SCL1000 blank serial.

## Report, builder, staleness
1. Report is stale. Newest tracker 2026-11-30 08:40 MT; sheet last edited 2026-12-08 14:48 MT.
2. Builder cannot read the new loose-attachment layout. parse_loose looks for header "Attachments"; the three loose tabs now have "Part Number" (column B) and "Serial" (column D). Rebuild failed: RuntimeError header 'Attachments' not found in Sandy Loose Attachments. Equipment layout (A Inventoried Date ... G Wholegood Attachments, K Out Date, L Intake Date) is read by the builder; the old St. George column L header "2522422" is gone.
Note (not counted): Vendor on-order files are dated 2026-12-08, saved 12:26-12:33 MT, before the 14:48 MT sheet edit. Sheet On Order tab cites the 2026-12-08 Kubota, Land Pride and Werk Brau lists. Line contents were not compared.

## Sandy
4. Equipment on the sheet, not in the report at all: row 49 KX057-5R3AP KBCDZ37CET3J26745 (On Hand, intake 2026-12-08); rows 185-188 RTVX2C-SKLH-1 A5KC2HDBHTG027197 (intake 2026-11-30), A5KC2HDBETG027203 (2026-12-01), A5KC2HDBCTG027498 (2026-12-03), A5KC2HDBETG027248 (2026-12-03), all On Hand.
5. Equipment on the sheet marked On Hand, but the report only has it on "Sold - Still Listed":
   - row 9 KX018-4R1 KBCZ053CVS1L48918. Sold Sheet row 2136 has the same serial as SVL75-3HFCC, Springville, dealer transfer. Model and store differ.
   - row 144 RTVX2C-PKLH-1 A5KC2HDBKSG014617. Sold Sheet row 469.
   - row 207 B2601HSD 95127, Out Date 2026-08-20, customer "dealer transfer in". Report reason: Date-Out filled, treated as sold/out.
6. Status Sold on the sheet, still counted on hand in the report:
   - row 133 RTV520-H A5KA1DGATTG032555 Sold (Status Group On Hand). Report Available. Not on Sold Sheet.
   - row 96 SVL75-3HCC KBCZ053CAT1A51718 Sold (Status Group Pending, original "Waiting Cust Docs"). Report Sale in progress. Not on Sold Sheet.
   - row 134 RTV520-H A5KA1DGAKTG032557 Sold - Not Delivered. Report has it on Sold - Still Listed. Not on Sold Sheet.
7. Pending on the sheet, Available in the report: row 101 SVL75-3HFWVRCC KBCZ053CVT1H59112, row 106 SVL75-3HCC KBCZ053CHS1M50854, row 117 SVL75-3HFCC KBCZ053CKT1H58313, all "Pending - Docs Sent to Customer".
8. Report Equipment rows not on any current store tab:
   - SSV65PHFRC KBCZ131CPSGL28454, Sale in progress. Sold Sheet row 2146 (Welch Equipment, Final Signature).
   - RTV520-H A5KA1DGACTG032559, Available. Sold Sheet row 2148 (slc school district, Delivered).
   - RTVX2-SKLH-1 A5KP1HDBKTG026174, Customer assigned, "Dealer Transfer - Out", "TFR TO ST. GEORGE". Not found on any tab including Sold Sheet and old-layout copies.
   - L3902HST KBULMBHRTTGD29328, Customer assigned, salesman STG, customer TRANSFER, mounted LA526-G8464. Not found on any tab. St. George Equipment row 134 has L3902HST-1 serial 29328 with mounted LA526-G8464 (see St. George).
9. Loose K7769-1000: Sandy Loose row 18 K7769 16'' Pin on Bucket, serial K7769-1000, On Hand, qty 1. Sold Sheet row 624 is K7769-1000. Report has row 18 on Sold - Still Listed, but report Attachments also counts K7769-1000 qty 1 Available, sourced from Sandy Loose row 53. Sandy Loose row 53 is K7969 16" Trenching Bucket, serial K7969-1000, On Hand (report flag MODEL-FROM-RIMSS, sheet: K7969). The report therefore uses K7769-1000 for two different buckets.
10. Loose rows marked Sold still on the Sandy Loose tab (7): row 183 K7872-5001; row 477 AP-SBL3074 1171476K; row 632 L3951 qty 2; row 709 TL1810 qty 1; row 724 V5007 qty 4; row 733 V5272 qty 8; row 734 V5273 qty 4. Report has these on Sold - Still Listed except 1171476K, which the report Attachments still counts Available qty 1. 1171476K and K7872-5001 are not on the Sold Sheet.
11. Loose rows marked On Hand whose serial is on the Sold Sheet; report puts them on Sold - Still Listed (16): row 83 K7130-1001 (sold 632), 106 K7976 2520937 (sold 1954), 107 K7976-2000 (1510), 108 K7976-2001 (1659), 205 K7873-2000 (2122, sold Lemon Grove), 258 K7255-100 (46), 271 K7917-4000 (1661), 273 K7918-2000 (509), 307 K7937-2000 (490), 436 AP-HD80LC 2381036 (1846), 458 AP-PFL4648 1190653K (2091), 467 PFL6448 2095072 (775), 470 PFL2042 2451100 (1975), 495 AP-EA20 1217461K (2061), 521 BB1260 2394522 (2081), 672 LR1672 2455307 (908).
12. Report-only attachment rows from the 10/21/2026 physical count, not on the current loose tabs, counted Available, and on the Sold Sheet: AP-HD80LC 2397927 (sold 1930, mounted on sold SVL75 KBCZ053CVS1K47748), AP-HD74LC 2380395 and AP-PFL4648 1190655K (sold 2077), AP-PFL4648 1210526K (2069), AP-EA20 1217456K (2067), AP-HD84LC 1140456K (2051), AP-HD84LC 1140457K (2050), AP-SC2560 1217148K (2084, 2089). Also RGR1274 2553925, which is mounted on St. George L4802HST KBULMCHRJTGD16475 (Sold - Not Delivered, Sold Sheet 2152). Other physical-count rows not found elsewhere: AP-HD74LT 2458564, AP-PFL4648 1190654K, AP-SBL3574 1159657K, BB2572 2551482 (qty 0), GS1572 2564135. Report-only Sandy loose rows not on the loose tab: AP-HD74LC 2503159 (mounted on Sandy Equipment row 106), AP-PFL4648 1190662K (Sold Sheet 2147).
13. Date-In: Sandy Equipment row 52 KX080-5 KBCDZ85CTT3B13757, sheet Intake Date 2026-05-18, report Date-In blank (flag DATE-IN-MISSING).

## Springville
14. Equipment on the sheet, not in the report: row 18 U35-4R3A KBCCZ78CTT3H29914 (On Hand, intake 2026-12-01); row 122 SVL97-3HFCC KBCZ065CCT1K26420 (On Hand, intake 2026-12-01).
15. Report Equipment rows not on current store tabs:
   - K008-5 KBCAZ05CJR3A11884, Available. Only on All Inventory row 202 and the old-layout copy. One character from Sandy row 3 K008-5 KBCAZ05CJT3A11884.
   - SVL65-2HC KBCZ021CKSLJ39891, Sale in progress, and the same serial under St. George, Available. Sold Sheet row 2157 (Sold, delivered 11-25-26, Wasatch Equipment Rental).
16. Status: row 88 SVL75-3HFCC KBCZ053CET1B52178 Sold (Status Group On Hand), report Available, not on Sold Sheet. Rows 68 SSV75PHRC KBCZ141CCSGJ44375 and 83 SVL75-3HFCC KBCZ053CKS1L48798 "Unclear - See Original Status" (original SHIPPED / sold-delivered), report has them on Sold - Still Listed.
17. 42 Springville Loose rows dated 2026-12-04 with blank Status, blank Qty and no Row Type (serials ending SP, rows 47, 59-64, 73-78, 84-89, 92, 100-103, 137-143, 157-159, 171-172, 189, 234-238). None are in the report. Plus row 197 AP-HD74LC 2495552 On Hand not in the report.
18. Serial spelling changed on the sheet: Springville Loose rows 164-169 now K7937B-1001SP to K7937B-1006SP; report has K7937B-23310 to K7937B-23315. Rows 111-112 now K7262-80290-1/-2; report has K7262-23458/23459. (All Attachments and the old-layout copy show the old serial with note "SN:1001SP" etc.) Row 170 K7937B-1005 On Hand on the sheet; report has it on Sold - Still Listed (Sold Sheet 2085 lists K7937-1005 with sold U55 KBCDZ57CAS3E15391).
19. Loose sold / on Sold Sheet:
   - row 216 AP-HD68LC 2529970 Status Sold; report Attachments counts it Available qty 1; not on Sold Sheet.
   - On Hand on sheet but on Sold Sheet, report Sold - Still Listed: row 22 K7968-23301 (sold 1990), row 152 K7919-110 (2085), row 229 AP-PFL4648 1190661K (1864); row 99 K7875-6007 Unclear (sold 2130, rental unit).
20. Duplicates on Springville Loose: 2495559 AP-HD74LC rows 194 and 198; AP-CL136LC repeated 8 times rows 242-249 with serial = part number. Placeholder serials: K7926-??? rows 38-39, K7262-??? row 113, K7253-???? rows 115-116, K7254-???? rows 118-119, K7405 - ???? rows 187-188, K7545A-???? rows 254-255.

## St. George
21. Equipment on the sheet, not in the report:
   - row 72 SVL75-3HFCC KBCZ053CVT1J59834 On Hand
   - row 126 LX4020HSD KBUBDBHRAT1H13052 On Hand, Branch blank, Yard-Crated
   - row 133 L3902HST-1 KBULVBHRATGLF1635 On Hand
   - row 134 L3902HST-1 serial 29328 (partial), Pending - Waiting on Attachments, Incomplete Row. Report has Sandy L3902HST KBULMBHRTTGD29328 with the same mounted LA526-G8464.
   - row 142 L4802HST KBULMCHRHTGL17498 Status On Hand, but Status Group "Sold" and Original Status Text "Sold Not delivered".
22. Sold rows still on St. George Equipment: row 81 SVL75-3HCC KBCZ053CHT1D54663 Sold (Sold Sheet 2038, dealer transfer, location Springville); row 141 L4802HST KBULMCHRJTGD16475 Sold - Not Delivered (Sold Sheet 2152); row 154 MX5400HSTC KBUL3BHCCT8C39930 Sold - Not Delivered (not found on Sold Sheet). Report has all three on Sold - Still Listed. Rows 85 SVL97-3HTCC KBCZ065CHT1H25209 (Pending - Docs Sent to Customer, customer "Sold to:") and 153 MX6000HSTC KBUL3CHCPS8E29802 (Pending - Waiting on Items to Complete Sale, "Sold: George the Greek") and row 50 SCL1000 21782 (Needs Review / Missing, customer "SOLD") are also on report Sold - Still Listed.
23. KX040 partial serial 12147, St. George Equipment row 14, On Hand; report Available; Sold Sheet row 2020 KX040-5R3A 12147 "DEALER RENTAL FLEET".
24. Branch conflicts on St. George Equipment: row 82 SVL75-3HCC KBCZ053CES1H45246 Branch Sandy (customer "stg transfer"); row 156 MX5400HST KBUL3BHRPR8F35014 Branch Sandy, Location Front Lot. Report places both at St. George with LOC-MISMATCH. Row 126 Branch blank.
25. Loose attachments listed loose and also mounted on a machine (24 St. George Loose rows, prior count 16): rows 177, 188, 230-234, 239, 241-243, 245-248, 251, 252, 254, 255, 261, 262, 266, 267, 292. Sandy: loose rows 168 K7870-6015, 481 AP-SBL3584 1197881K, 726 V5008 246487 (On Hand) also mounted. Springville: loose row 66 K7870-6000, row 97 K7875-6005.
   St. George loose marked Sold still on the tab: rows 22 HK01-3-31977, 23 HK01-3-31893, 216 PD15 2489898 (report Sold - Still Listed).

## Across stores
26. Duplicates:
   - Equipment, two stores in the report only: KX018-4R1 KBCGF15CATZD48873 Sandy and Springville in report (sheet: Sandy row 8 only); SVL75-3HCC KBCZ053CCT1D54665 Springville and St. George in report (sheet: St. George row 58 only; report Springville copy Date-In 2026-06-15, sheet 2026-06-12); SVL65-2HC KBCZ021CKSLJ39891 Springville and St. George in report (sheet: Sold Sheet only).
   - Loose, two stores on the sheet: K7870-6002 Sandy Loose 157 and Springville Loose 67; K7130-108 Springville Loose 42 On Hand and St. George Loose 42 Needs Review / Missing ("RIMSS shows sold 2026-03-30"); K7426-2000 Springville Loose 176 (K7426) and St. George Loose 143 (part K7428A); Erskine 1187506 Sandy Loose 374 and Springville Loose 233. K7870-6005/6006: sheet Sandy Loose 160-161 only; report also has Springville copies.
   - Same store twice: St. George Loose K7875A-2493752 rows 74 and 80.
   - Near-duplicate equipment serials (one character): KX040-5R3A Sandy row 21 KBCDZ18CCT3B16277 vs Springville row 28 KBCDZ18CCT3B16577; Sandy RTVX2C-SKLH-1 row 167 A5KC2HDBCTG024021 vs row 178 A5KC2HDBCTG024027; Sandy row 169 A5KC2HDBCTG023855 vs row 181 A5KC2HDBCTG023850; St. George SSV75P row 62 KBCZ141CCSGF43877 vs SSV75PHRC row 64 KBCZ141CCSGF43807.

## Used Equipment
27. Used Equipment differs from the report (details below).
- Sheet trade-ins: SVL75-2HC (no serial), BOBCAT S770 12751, L3302HST C7810, CASE TR320 62805 (SALE PENDING - VICTOR, St. George). Report trade-ins: SVL75-2HC, S770, L3302HST, U27 44408 (Sale Pending: David Combe), SVL65-2 37955.
- Sheet consignment: Blue Diamond, F2690 13447, SSV75PHRC 43583, B3030HSDC 50556, KX040-4R3A 26640 (SOLD - RANDY), KX080-4SR3A 42216, BIG TEX trailer 51643. Report consignment: Blue Diamond, F2690, SSV75PHRC, B3030HSDC, KX040-4R3A 26640 (sold column blank), KX040-4R1A 49329, one MISSING-DETAILS row.
- Rentals match.

## Blank serials
28. St. George Equipment row 37 R630/R640 serial "\\" and row 47 SCL1000 blank serial. Neither is in the report.

## Prior issues (2026-12-01 write-up / 2026-12-04 handoff)
- St. George column L header "2522422": fixed on the sheet. New problem: builder fails on loose header "Part Number".
- Six Sandy 10/21 physical-count rows skipping the Sold check (2397927, 1210526K, 1217456K, 1140456K, 1140457K, 1217148K): still open.
- K7769-1000 counted on hand but on Sold Sheet: still open (sheet row 18 On Hand; report counts a K7769-1000 from row 53, which is K7969-1000).
- No near-duplicate check: near-duplicate pairs still present.
- Two-store equipment KBCGF15CATZD48873, KBCZ053CCT1D54665, KBCZ021CKSLJ39891: fixed on the store tabs; still duplicated in the 2026-11-30 report.
- K7870-6005/6006 two stores: fixed on the sheet; report still has Springville copies.
- K008-5 near-duplicate pair: Springville copy gone from current store tab; still in report.
- KX040-5R3A near-duplicate pair: still open.
- Two Sandy units gone with no Sold entry (A5KP1HDBKTG026174, KBULMBHRTTGD29328): still in report, not on any tab.
- 16 St. George loose also mounted: still open, now 24 rows.
- St. George KX040 12147: still open.
- Report older than sheet: still open. Vendor order files refreshed 2026-12-08.

Not counted as issues: model spelling differences flagged MODEL-FROM-RIMSS (report uses the RIMSS model), except the K7769/K7969 part swap in issue 9. Report "Available" for sheet "On Hand". Springville Out Date FALSE (unchecked box). Sheet "On Hand" with a customer named, report "Customer assigned".
