# BEC inventory QC, 2026-12-08, after the rebuild (read-only on the sheet)

Compared: new tracker BEC_Inventory_Tracker_2026-12-08.xlsx (Kelly's personal Drive, Inventory folder, id 1ys_wHiP5xPmj-V4u8psflmYXwCz5IbnD) against the live Wholegoods sheet exported 2026-12-08 15:57 MT (1UIWPQ3MTNoFvee9KtKDzQ36tyD4H0WEz-2nnWEXW4dY). Nothing on the sheet was changed. Vendor files: Kubota xlsx, Werk Brau xlsx and Land Pride csv dated 2026-12-08.

## Score against the 27 issues in QC_FINDINGS_2026-12-08.md (issues 1, 2, 4-28)
- Fully cleared (10): 1, 2, 4, 7, 8, 9, 13, 14, 15, 27.
- Report now correct, but a person still has to fix rows on the sheet (10): 5, 6, 10, 11, 16, 17, 18, 19, 21, 22.
- Sheet-only, still open (6): 20, 23, 24, 25, 26, 28.
- Builder/report still open (1): 12.

## Counts in the new tracker
| Store | Machines on hand | Machines on order | Loose attachment units on hand | Attachment units on order |
|---|---|---|---|---|
| Sandy | 196 | 123 | 656 | 225 |
| Springville | 97 | 29 | 144 | 27 |
| St. George | 102 | 86 | 194 | 187 |
Machines moved to Sold - Still Listed: Sandy 7, Springville 3, St. George 8. Used Equipment: 17 rows, same as the live tab (4 trade-ins, 7 consignment, 6 rental). Werk Brau: 13 Sandy lines (17 units) counted, same as Kelly's On Order tab. Every sheet unit is in the tracker, and no tracker unit is missing from a store tab.

## (a) Builder / report issues still open
1. Issue 12: the 2026-10-21 physical-count additions (serial_additions_2026-10-21.json) skip the Sold Sheet check. Still counted Available although the serial is on the Sold Sheet: AP-HD80LC 2397927 (Sold Sheet 1930), AP-PFL4648 1210526K (2069), AP-EA20 1217456K (2067), AP-HD84LC 1140456K (2051), AP-HD84LC 1140457K (2050), AP-SC2560 1217148K (2084, 2089), AP-HD74LC 2380395 and AP-PFL4648 1190655K (2077), RGR1274 2553925 (on sold St. George L4802HST, Sold Sheet 2152). Not on the Sold Sheet, still counted: AP-HD74LT 2458564, AP-PFL4648 1190654K, AP-SBL3574 1159657K, BB2572 2551482 (qty 0), GS1572 2564135. Needs Kelly's call: should Sold Sheet serials override her 10/21 count? (AP-HD74LC 2503159 and AP-PFL4648 1190662K are no longer report-only rows.)
2. On Order vs Kelly's On Order tab: Werk Brau matches (13 Sandy). Land Pride: tab has 5 Sandy + 1 St. George lines; the tracker counts 1 Sandy + 1 St. George because 4 Sandy lines (AP-CPF1242 delivery 2026-11-02, three AP-CL148HC delivery 2026-11-30) are past their delivery date. Kubota: tracker counts 904 lines (Sandy 440, St. George 382, Springville 82); Kelly's tab has 869 (426, 363, 80). The tracker also counts 72 "Invoiced" lines. Not investigated further; Kelly to say which basis she wants.
3. Equipment models still replaced by the RIMSS model (Kelly's 10/22 rule, 25 units, mostly Sandy and St. George). Informational; the Model cell on the sheet is the fix.
4. Attachment part numbers are no longer rewritten from RIMSS. 27 attachments where RIMSS says a different model are listed as Low issues only.

## (b) Per-store sheet fixes (people)
### Sandy (tabs: Sandy Equipment, Sandy Loose Attachments)
Equipment
- Row 9 (KX018-4R1 KBCZ053CVS1L48918): serial is an SVL75 and Sold Sheet row 2136 has it as an SVL75-3HFCC dealer transfer to Springville. Confirm which unit it is, then fix the model or the status.
- Row 144 (RTVX2C-PKLH-1 A5KC2HDBKSG014617): On Hand but on Sold Sheet row 469. Confirm; mark Sold if gone.
- Row 207 (B2601HSD 95127): On Hand but Out Date is 2026-08-20. Clear the Out Date or mark it sold; serial is short.
- Rows 96, 133, 134: Status Sold / Sold - Not Delivered and none are on the Sold Sheet. Add to the Sold Sheet and take off the store tab.
- Row 119 (SVL97-3HFTCC KBCZ065CCT1B20853): Status Pending but Notes say SOLD (cash sale). Set the real status.
- Row 78: stray row with only Branch filled. Delete it. Rows 16, 61, 209, 242 are empty "Incomplete Row" lines; delete if not needed. Rows 187-188: set Row Type to Unit.
- Units A5KP1HDBKTG026174 and KBULMBHRTTGD29328 are on no tab and not on the Sold Sheet. Confirm they went to St. George and record them (KBULMBHRTTGD29328 may be St. George row 134, serial 29328).
- Near-identical serials, check for typos: rows 167 / 178, rows 169 / 181, row 21 (Sandy) / Springville row 28.
Loose attachments
- Marked Sold on the tab: rows 183, 388, 477, 632, 709, 724, 733, 734. Remove or zero them.
- On Hand but on the Sold Sheet as sold on its own: rows 18 (K7769-1000), 83, 205, 273, 410, 467, 495, 672. Confirm and mark sold or fix the Sold Sheet.
- On Hand but serial listed with a sold machine: rows 106, 107, 108, 258, 271, 307, 379, 436, 458, 470, 520, 521, 630. Confirm whether each attachment went with the sold machine.
- Also listed as mounted on a machine: rows 168, 308, 726. Pick loose or mounted.
- Listed on both Sandy and another store: K7870-6002 (row 157; Springville 67), K7968 23300 / 23305 / 23308 (rows 50, 49, 48; Springville 21, 25, 28), K7910-1102 (row 152; St. George 52), K7872-2494284 (row 193; St. George 64), Erskine 1187506 (row 374; Springville 233). Keep one.
- Notes say missing but ticked in the latest count: rows 632, 721, 728. Rows 21-33 and 499-784 sit under group headers that do not fit; add the right headers.

### Springville (Springville Equipment, Springville Loose Attachments)
Equipment
- Row 88 (SVL75-3HFCC KBCZ053CET1B52178): Status Sold, Status Group On Hand, not on the Sold Sheet. Add to the Sold Sheet and take it off the tab.
- Rows 68 and 83: Status "Unclear - See Original Status", original SHIPPED. Set the real status (the tracker treats them as sold).
- Row 43 (U55-5R3A KBCDZ57CHR3E14576): never ticked in a count. Verify on the lot.
Loose attachments
- 43 rows have no Row Type, Qty or Status (counted as 1 each from the 2026-12-04 tick): rows 47, 59-64, 73-78, 84-89, 92, 100-103, 137-143, 157-159, 171-172, 189, 197, 234-238. Fill in Row Type, Qty and Status.
- Row 216 (AP-HD68LC 2529970) marked Sold: remove.
- Rows 22, 64, 99, 152, 170, 229 are On Hand but their serial is on the Sold Sheet. Confirm each. Rows 242-249 are AP-CL136LC with the part number as serial; enter real serials.
- Duplicate: AP-HD74LC 2495559 rows 194 and 198. Delete one.
- Placeholder serials with "?": rows 38, 39, 113, 115, 116, 118, 119, 187, 188, 254, 255. Enter real serials.
- Also listed as mounted: rows 60, 64, 172. On two stores: K7130-108 (row 42; St. George 42), K7426-2000 (row 176; St. George 143, part K7428A).

### St. George (St. George Equipment, St. George Loose Attachments)
Equipment
- The tab was last counted 2026-10-26 (43 days). Do a count. Never ticked: rows 23, 24, 37, 47, 72, 106, 111, 126, 133, 142, 156.
- Row 37 (R630/R640, serial "\") and row 47 (SCL1000, no serial): enter the serials.
- Row 134 (L3902HST-1, serial 29328, Incomplete Row): enter the full serial.
- Row 14 (KX040 12147): short serial; Sold Sheet row 2020 shows it as DEALER RENTAL FLEET. Enter the full serial and confirm status. Rows 23 and 24 (KX040-4 54458, 54696) are short too and match Sold Sheet rows 381 and 324. 24 units have short serials in total.
- Row 126 (LX4020HSD KBUBDBHRAT1H13052): Branch blank. Fill in. Rows 82 and 156: Location says Sandy on this tab. Fix.
- Row 142 (L4802HST KBULMCHRHTGL17498): Status On Hand but Status Group Sold, original "Sold Not delivered". Fix the status.
- Rows 81, 141 (Sold, on Sold Sheet 2038 and 2152) and 154 (Sold - Not Delivered, not on the Sold Sheet): take off the tab and add 154 to the Sold Sheet. Row 139 is Pending but on Sold Sheet 2153. Confirm.
- Rows 50 (customer SOLD, status Needs Review), 85 and 153 (Pending, customer says "Sold"): set the real status.
- Row 53 (SSV65PHRC KBCZ131CJTGB28777): Out Date is text "Nov 18th". Enter a date.
- Row 95: header row with attachments but no model (RTV-X1100). Add the model. Rows 62 / 64 serials differ by one character; check.
Loose attachments
- Marked Sold on the tab: rows 22, 23, 42, 159, 177, 180, 181, 187, 198, 216, 229, 280, 284, 291. Remove.
- On the Sold Sheet: rows 145 (sold on its own); 161, 199, 220, 239, 253, 263 (with a sold machine). Confirm.
- Also listed as mounted: rows 168, 177, 188, 230-234, 241-243, 245-248, 254, 255, 262 (18 rows). Row 262 is on sold SSV65PHRC KBCZ131CJTGB28777.
- Duplicate: K7875A-2493752 rows 74 and 80. Row 89 "Thumb Kit U48" has no part number. K7130-108 row 42 and K7426/K7428A row 143 also appear at Springville (see above); K7910-1102 row 52 and K7872-2494284 row 64 also appear at Sandy.

### Used Equipment (all stores)
- Row 15 (SSV75PHRC 43583, "NOT IN YARD") matches Sold Sheet row 365; confirm. Row 17 (KX040-4R3A 26640) says SOLD - RANDY; take off when gone. Rows 3 and 13 have blank or ??? details. Row 6 (CASE TR320) is sale pending.
