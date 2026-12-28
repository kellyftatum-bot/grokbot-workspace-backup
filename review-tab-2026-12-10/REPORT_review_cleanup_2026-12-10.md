# Review tab cleanup (2026-12-10)
Request: "Ok the review tab, can you clean that up and remove missing rows?"
Change: deleted Review tab rows 2-15 (14 blank rows between the header and the list). The list formulas (A16, D16, E16) moved up to A2, D2, E2 unchanged, including the AP-CL136LC exclusion.
Result: Review items 171 before, 171 after, identical. No gaps, no error values. Formatting, frozen header and filter kept.
Check of items: all 152 Review items tied to a row on a store tab still match that row (serial/ID, model/part, source row). The other 19 are tab-level notes with no unit. Nothing qualified as missing.
Left in (Kelly to decide): 21 "Row without model or serial" / "Row without part number or serial" items (#102-123) pointing at Incomplete Row placeholders; 4 "Empty rows not carried over" notes (#201, 205, 207, 213).
Backup: Drive 109c8th7xVlzNW6dkjlmT_W1fArvSVN2swyVsu0l-aJI (private, owner only); local sheet_before.xlsx and BACKUP_Review*_before.csv.
Note: between the before and after exports, Sandy Loose Attachments Inventoried Date changed to 2026-12-10 on 15 rows and row 711 Status changed On Hand -> Needs Review / Missing. Not from this change.
