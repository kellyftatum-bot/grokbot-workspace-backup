# Review tab: AP-CL136LC exclusion (2026-12-09)
Live sheet: BEC wholegoods inventory 1UIWPQ3MTNoFvee9KtKDzQ36tyD4H0WEz-2nnWEXW4dY
Layout: "Review" tab (the one Kelly sees) is built by FILTER formulas in A16, D16 and E16 from "Review log" rows whose column I "Still listed" = TRUE.
Change 1: Review!A16, D16, E16 - added to the FILTER condition: exclude rows where Issue Type = "Same attachment ID listed more than once" AND Tab = "Springville Loose Attachments" AND Model/Part normalizes to APCL136LC.
Change 2: Review log!I47:I54 (the 8 Springville AP-CL136LC duplicate rows, # 55-62) - wrapped each "Still listed" formula with IF(<same AP-CL136LC test>, FALSE, <original formula>). Original formulas saved in BACKUP_ReviewLog_I47_I54_formulas.json.
Result: Review went from 180 to 172 lines; the 8 AP-CL136LC duplicate lines are gone; all other issue types unchanged. Review log rows 47-54 now "Still listed" = FALSE; all other log rows unchanged.
Left as is: Review log row 176 (#185) "Non-checkbox mark in inventory column", St. George Loose Attachments row 155, AP-CL136LC - a different issue type, still listed.
Backups: Drive copy "BACKUP 2026-12-09 before Review AP-CL136LC exclusion - BEC wholegoods inventory" id 1P3_tTcyJSKjOYTO23ydr0-wN1uMo3e9U7Oab0o7DVZo (work Drive); box export BACKUP_wholegoods_before_review_APCL_2026-12-09.xlsx.
Side note: Sandy Equipment PDI Done Q40, Q46-Q48 changed from blank to No/Yes between the backup export and the after export; not part of this change.
