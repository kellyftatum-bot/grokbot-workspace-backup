# Owned marking from Kelly's PDF - working summary (2026-12-11)

Status: STOPPED BEFORE EDITING. Nothing in the Wholegoods sheet was changed and no backup was made, because most PDF items are not clean one-to-one matches on the three store Equipment tabs.

## What the PDF is

- 6-page ScanSnap scan (2026-12-11 15:10 MT), no title or header printed on the pages.
- Columns: Rimss Loc, WG Id, Stock #, Sales Status, Model, Description, Make, Year, Serial Number, Cost, Liability, New Used. Sorted by Cost, highest first (52,129.35 down to 27.33).
- The sheet has an empty tab 'Paid Inventory > $5000 ' titled 'RIMSS WG REPORT  Paid Inventory > $5000' with the same columns. The PDF goes well below $5,000, so it is not limited to that tab's filter.
- 280 items: pages 1-5 have 48 each, page 6 has 40. By store: Sandy 241, St. George 28, Springville 11. Sales Status: AFS 256, Sales Order 24. Mostly attachments (buckets, thumbs, hitches, blades, spreaders), plus about 20 machines.
- 9 serials are shown in scientific notation (e.g. 2.50722E+11), so the full serial can't be read: #33, #35, #71, #72, #73, #74, #76, #97, #166.
- Items #111 (TL1810-101) and #274-#278 (60267-1 to 60267-5, Reysun trailer hitch) have a blank Model on the PDF.

## Where the 280 items are in the live sheet

- Machine row on a store Equipment tab (serial in column F): 10
- Machine row on a store Equipment tab, and also on Sold Sheet: 2
- Only in column I (Wholegood Attachments) of a machine row: 8
- Column I of a machine row, and also on Sold Sheet: 2
- Column I of a machine row and a Loose Attachments tab: 4
- Loose Attachments tab only: 76
- Loose Attachments tab and Sold Sheet: 7
- Used Equipment tab only: 3
- Sold Sheet only: 21
- Serial not found on any live tab: 147

## Clean one-to-one machine matches on the store Equipment tabs (6)

- #5 (p1) PDF: Sandy, AFS, SSV75P, serial KBCZ141CHRGJ42164, stock 42164 -> Sandy Equipment row 88 (col F serial): status 'On Hand', model 'SSV75P', serial 'KBCZ141CHRGJ42164', branch 'Sandy'
- #6 (p1) PDF: Sandy, AFS, MX6000HSTC, serial KBUL3CHCKS8B29193, stock 29193 -> Sandy Equipment row 266 (col F serial): status 'On Hand', model 'MX6000HSTC', serial 'KBUL3CHCKS8B29193', branch 'Sandy'
- #10 (p1) PDF: Sandy, AFS, F3710, serial KBGKDCD0PS6K20088, stock 20088 -> Sandy Equipment row 279 (col F serial): status 'On Hand', model 'F3710', serial 'KBGKDCD0PS6K20088', branch 'Sandy'
- #14 (p1) PDF: Sandy, AFS, RTVX4-SKLH-1, serial A5KD2HDBJSG014364, stock 14364 -> Sandy Equipment row 191 (col F serial): status 'On Hand', model 'RTVX4-SKLH-1', serial 'A5KD2HDBJSG014364', branch 'Sandy'
- #16 (p1) PDF: Sandy, AFS, RTVXG850SLAS23, serial A5KH1RGNCPG050735, stock 50735 -> Sandy Equipment row 137 (col F serial): status 'On Hand', model 'RTV-XG850-SLAS23', serial 'A5KH1RGNCPG050735', branch 'Sandy'
- #19 (p1) PDF: Sandy, AFS, BX1880V-1, serial KBUC1AHRLS6CH5946, stock H5946 -> Sandy Equipment row 212 (col F serial): status 'On Hand', model 'BX1880V-1', serial 'KBUC1AHRLS6CH5946', branch 'Sandy'

(#14 row 191 has salesman Jordan and customer OKLAND CONST, but Status is On Hand. #16 model text differs only in punctuation.)

## Machine rows that match but need Kelly's confirmation

- #4 (p1) PDF: Sandy, AFS, L6060HSTC, serial KBUL5FHCJR8B55669, stock 55669 -> Sandy Equipment row 251 (col F serial): status 'On Hand', model 'L6060HSTC-1', serial 'KBUL5FHCJR8B55669', branch 'Sandy'
- #11 (p1) PDF: Sandy, Sales Order, L3902HST, serial KBULM8HRTTGD29328, stock 29328 -> St. George Equipment row 137 (col F serial): status 'Pending - Waiting on Attachments', model 'L3902HST-1', serial '29328', branch 'St. George'
- #15 (p1) PDF: Sandy, Sales Order, L2502HST, serial KBULMDHRLSGJ28997, stock 28997 -> Sandy Equipment row 237 (col F serial): status 'On Hand', model 'L2502HST', serial 'KBULMDHRLSGJ28997', branch 'Sandy'
- #17 (p1) PDF: Sandy, AFS, RTVXG850RLA24, serial A5KH1RGNERG054737, stock 54737 -> Sandy Equipment row 138 (col F serial): status 'On Hand', model 'RTV-XG850RLA23', serial 'A5KH1RGNERG054737', branch 'Sandy' ;; Sold Sheet row 1941: RTV-XG850 | A5KH1RGNERG054737 | St. George | Yard | Skip | Transfered to sandy | Picked up by TJ
- #22 (p1) PDF: Sandy, AFS, Z452KWTI-60, serial KBGHGCN0HSGC11219, stock 11219 -> Sandy Equipment row 288 (col F serial): status 'On Hand', model 'Z452KWI-60', serial 'KBGHGCN0HSGC11219', branch 'Sandy' ;; Sold Sheet row 6: Z452KWTI-60 | 11219 | Sandy | Crate | Transfered To Springville | Tranfered to STG
- #280 (p6) PDF: Sandy, AFS, RTVX2-SKLH-1, serial A5KP1HDBKTG026174, stock 26174 -> St. George Equipment row 98 (col F serial): status 'On Hand', model 'RTVX2-SKLH-1', serial 'A5KP1HDBKTG026174', branch 'St. George'

## Only in column I (Wholegood Attachments) of a machine row (8)

- #23 (p1) PDF: Sandy, AFS, LA1065A, serial G1492 -> Sandy Equipment row 266 (col I attachments): status 'On Hand', model 'MX6000HSTC', serial 'KBUL3CHCKS8B29193', branch 'Sandy', attachments 'LA1065A-G1492, L2236-G9965'
- #24 (p1) PDF: Sandy, AFS, LA1055, serial C4266 -> Sandy Equipment row 251 (col I attachments): status 'On Hand', model 'L6060HSTC-1', serial 'KBUL5FHCJR8B55669', branch 'Sandy', attachments 'LA1055-C4266, L2296-F1631'
- #26 (p1) PDF: Sandy, Sales Order, LA526, serial G1836 -> Sandy Equipment row 237 (col I attachments): status 'On Hand', model 'L2502HST', serial 'KBULMDHRLSGJ28997', branch 'Sandy', attachments 'LA526-G1836, L2248-C2482'
- #27 (p1) PDF: Sandy, Sales Order, LA526, serial G8464 -> St. George Equipment row 137 (col I attachments): status 'Pending - Waiting on Attachments', model 'L3902HST-1', serial '29328', branch 'St. George', attachments 'LA526-G8464 L2248, BH77-G0447'
- #34 (p1) PDF: Sandy, Sales Order, LA344S, serial I4397 -> Sandy Equipment row 212 (col I attachments): status 'On Hand', model 'BX1880V-1', serial 'KBUC1AHRLS6CH5946', branch 'Sandy', attachments 'LA344-I4397, BX2414 BOCE INSTALLED '
- #88 (p2) PDF: Sandy, AFS, APHD80LC, serial 2381049 -> Sandy Equipment row 127 (col I attachments): status 'On Hand', model 'SVL97-3HTCC', serial 'KBCZ065CTT1G24899', branch 'Sandy', attachments 'DCU6770-866226066279229, S6973, AP-HD80LC-2381049'
- #94 (p2) PDF: Sandy, AFS, AP-HD80LC, serial 2397936 -> Springville Equipment row 100 (col I attachments): status 'On Hand', model 'SVL97-3HFCC', serial 'KBCZ065CES1M19012', branch 'Springville', attachments 'AP-HD80LC (2397936)'
- #112 (p3) PDF: Sandy, AFS, AP-HD74LC, serial 2380382, stock 2380382A -> Sandy Equipment row 133 (col I attachments): status 'On Hand', model 'SVL110-3HFDCC', serial 'KBCZ071CCT1G11208', branch 'Sandy', attachments 'DCU6770-866226066338470 , AP-HD74LC 2380382'

## Column I of a machine row, and also on Sold Sheet (2)

- #89 (p2) PDF: Sandy, AFS, APHD80LC, serial 2381051 -> Sold Sheet row 503: SVL97-3HCC | KBCZ065CHS1G14156 | Sandy | Overflow | 0.0 | AP-HD80HC-1003 | AP-HD80LC - 2381051 ;; St. George Equipment row 90 (col I attachments): status 'On Hand', model 'SVL97-3HFTCC', serial 'KBCZ065CJT1B20843', branch 'St. George', attachments 'AP-HD80LC-2381051'
- #98 (p3) PDF: Sandy, AFS, APHD80LC, serial 2166294 -> Sold Sheet row 1674: SVL97-3HCC | KBCZ065CCS1F13595 | Springville | SHOP | CF OLSEN (CASH SALE) | AP-HD80LC-2166294 ;; St. George Equipment row 85 (col I attachments): status 'On Hand', model 'SVL97-3HTCC', serial 'KBCZ065CET1H25289', branch 'St. George', attachments 'AP-HD80LC-2166294'

## Column I of a machine row and a Loose Attachments tab (4)

- #13 (p1) PDF: Sandy, AFS, BB1248, serial 1170542K -> Sandy Equipment row 131 (col I attachments): status 'On Hand', model 'SVL110-3HFCC', serial 'KBCZ071CCT1E10609', branch 'Sandy', attachments 'BB3069 - 1170542K' ;; Sandy Loose Attachments row 758: status 'On Hand', part 'AP-BB3096', serial '1170542K', qty '1.0', branch 'Sandy'
- #28 (p1) PDF: Sandy, Sales Order, V5008, serial 246487 -> Sandy Equipment row 150 (col I attachments): status 'Pending - Final Signature', model 'RTVX2C-SKLH-1', serial 'A5KC2HDBCTG022844', branch 'Sandy', attachments 'V5008 - SN: 246487' ;; Sandy Loose Attachments row 729: status 'On Hand', part 'V5008', serial '246487', qty '1.0', branch 'Sandy', customer 'SUNPRO - 18196'
- #80 (p2) PDF: Sandy, AFS, 900338, serial 1187507 -> Sandy Equipment row 69 (col I attachments): status 'On Hand', model 'SCL1000', serial 'KBXLCA1UTTLJ24336', branch 'Sandy', attachments 'Erskin 4 foot Snow blade SN# 1187507' ;; Sandy Loose Attachments row 364: status 'On Hand', part 'Erskine', serial '1187507', qty '1.0', branch 'Sandy'
- #99 (p3) PDF: Sandy, AFS, APHD80LC, serial 2166288 -> St. George Equipment row 86 (col I attachments): status 'Pending - Docs Sent to Customer', model 'SVL97-3HTCC', serial 'KBCZ065CHT1H25209', branch 'St. George', attachments 'AP-HD80Cl-2166288' ;; St. George Loose Attachments row 227: status '', part 'AP-HD80LC', serial '2166288', qty '', branch 'St. George'

## Loose Attachments tab only (76)

- #18 (p1) PDF: St George, Sales Order, BH92, serial C5185 -> St. George Loose Attachments row 221: status 'On Hand', part 'BH92', serial 'C5185', qty '', branch 'St. George'
- #21 (p1) PDF: Sandy, AFS, R02P, serial 07PA0589 -> Sandy Loose Attachments row 762: status 'On Hand', part 'R07P Breaker', serial '07pa0589', qty '1.0', branch 'Sandy'
- #25 (p1) PDF: Sandy, AFS, V5291, serial 22210704 -> Sandy Loose Attachments row 742: status 'On Hand', part 'V5291', serial '22210704', qty '1.0', branch 'Sandy'
- #37 (p1) PDF: Sandy, AFS, V5291, serial 22603916 -> Sandy Loose Attachments row 744: status 'On Hand', part 'V5291', serial '22603916', qty '1.0', branch 'Sandy'
- #38 (p1) PDF: Sandy, Sales Order, BX2814A, serial 22606529 -> Sandy Loose Attachments row 551: status 'On Hand', part 'BX2814A', serial '22606529', qty '1.0', branch 'Sandy'
- #40 (p1) PDF: Sandy, AFS, F2535D, serial 22102737 -> Sandy Loose Attachments row 570: status 'On Hand', part 'F2535D', serial '22102737', qty '1.0', branch 'Sandy'
- #42 (p1) PDF: Sandy, AFS, V5291, serial 22210710 -> Sandy Loose Attachments row 743: status 'On Hand', part 'V5291', serial '22210710', qty '1.0', branch 'Sandy'
- #56 (p2) PDF: Sandy, AFS, AP-SSP1596, serial 1192854K -> Sandy Loose Attachments row 483: status 'On Hand', part 'AP-SSP1596', serial '1192854K', qty '1.0', branch 'Sandy'
- #57 (p2) PDF: Sandy, AFS, AP-SSP1596, serial 1192656K -> Sandy Loose Attachments row 482: status 'On Hand', part 'AP-SSP1596', serial '1192656K', qty '1.0', branch 'Sandy'
- #62 (p2) PDF: Sandy, AFS, 900338, serial 1185669 -> Sandy Loose Attachments row 362: status 'On Hand', part 'Erskine', serial '1185669', qty '1.0', branch 'Sandy'
- #63 (p2) PDF: Sandy, AFS, 900338, serial 1185670 -> Sandy Loose Attachments row 361: status 'On Hand', part 'Erskine', serial '1185670', qty '1.0', branch 'Sandy', customer 'transfer to SPR for show'
- #66 (p2) PDF: Sandy, AFS, 300168, serial 1175229, stock 75229 -> Sandy Loose Attachments row 487: status 'On Hand', part 'Erskine', serial '1175229', qty '1.0', branch 'Sandy'
- #75 (p2) PDF: Sandy, AFS, RTA1258, serial 2461665 -> St. George Loose Attachments row 204: status 'On Hand', part 'RTA1258', serial '2461665', qty '', branch 'St. George', customer 'Trans from Sandy 6/3/2026'
- #77 (p2) PDF: Sandy, AFS, 900338, serial 1187494 -> Sandy Loose Attachments row 365: status 'On Hand', part 'Erskine', serial '1187494', qty '1.0', branch 'Sandy'
- #78 (p2) PDF: Sandy, AFS, 900338, serial 1187508 -> Sandy Loose Attachments row 366: status 'On Hand', part 'Erskine', serial '1187508', qty '1.0', branch 'Sandy'
- #79 (p2) PDF: Sandy, AFS, 900338, serial 1187493 -> Sandy Loose Attachments row 367: status 'On Hand', part 'Erskine', serial '1187493', qty '1.0', branch 'Sandy'
- #81 (p2) PDF: Sandy, AFS, 900338, serial 1187495 -> Sandy Loose Attachments row 363: status 'On Hand', part 'Erskine', serial '1187495', qty '1.0', branch 'Sandy'
- #84 (p2) PDF: Sandy, AFS, RTA1250, serial 2451794 -> Sandy Loose Attachments row 381: status 'On Hand', part 'RTA1250', serial '2451794', qty '1.0', branch 'Sandy'
- #85 (p2) PDF: Sandy, AFS, RTA1250, serial 2451938 -> Sandy Loose Attachments row 380: status 'On Hand', part 'RTA1250', serial '2451938', qty '1.0', branch 'Sandy'
- #86 (p2) PDF: Sandy, AFS, BB2584, serial 2444006 -> Sandy Loose Attachments row 519: status 'On Hand', part 'BB2584', serial '2444006', qty '1.0', branch 'Sandy'
- #101 (p3) PDF: Sandy, AFS, PFL6448, serial 2186592 -> Sandy Loose Attachments row 464: status 'On Hand', part 'PFL6448', serial '2186592', qty '1.0', branch 'Sandy'
- #102 (p3) PDF: Sandy, Sales Order, PFL6448, serial 2095071 -> Sandy Loose Attachments row 462: status 'Sold', part 'PFL6448', serial '2095071', qty '1.0', branch 'Sandy'
- #104 (p3) PDF: Sandy, AFS, RCR1260, serial 2373880 -> Sandy Loose Attachments row 387: status 'On Hand', part 'RCR1260', serial '2373880', qty '1.0', branch 'Sandy'
- #110 (p3) PDF: St George, AFS, K7876, serial K7876-1002 -> St. George Loose Attachments row 80: status 'On Hand', part 'K7876', serial 'K7876-1002', qty '', branch 'St. George'
- #135 (p3) PDF: Sandy, AFS, K7254, serial K7254-104 -> Sandy Loose Attachments row 252: status 'On Hand', part 'K7254', serial 'K7254-104', qty '1.0', branch 'Sandy'
- #141 (p3) PDF: Sandy, AFS, PD15, serial 2012102 -> Sandy Loose Attachments row 403: status '', part 'PD15', serial '2012102', qty '1.0', branch 'Sandy'
- #142 (p3) PDF: Sandy, AFS, PD15, serial 2011747 -> St. George Loose Attachments row 214: status 'On Hand', part 'PD15', serial '2011747', qty '', branch 'St. George'
- #143 (p3) PDF: Springville, AFS, AP-PFL4648, serial 1201579K -> St. George Loose Attachments row 285: status 'Unclear - Date in Status Column', part 'AP-PFL4648', serial '1201579K', qty '', branch 'St. George'
- #145 (p4) PDF: Sandy, AFS, HK01-3, serial 32079 -> St. George Loose Attachments row 20: status 'On Hand', part 'HK01-3', serial 'HK01-3-32079', qty '1.0', branch 'St. George'
- #146 (p4) PDF: Sandy, AFS, HK01-3, serial 32077 -> St. George Loose Attachments row 21: status 'On Hand', part 'HK01-3', serial 'HK01-3-32077', qty '1.0', branch 'St. George'
- #150 (p4) PDF: Sandy, AFS, AP-PFL4648, serial 1194161K -> Springville Loose Attachments row 190: status 'On Hand', part 'AP-PFL4648 48"', serial '1194161K', qty '1.0', branch 'Springville'
- #151 (p4) PDF: Sandy, AFS, AP-PFL4648, serial 1194160K -> Springville Loose Attachments row 189: status 'On Hand', part 'AP-PFL4648 48"', serial '1194160K', qty '1.0', branch 'Springville'
- #152 (p4) PDF: Sandy, AFS, AP-PFL4648, serial 1194159K -> Springville Loose Attachments row 188: status 'On Hand', part 'AP-PFL4648 48"', serial '1194159K', qty '1.0', branch 'Springville'
- #153 (p4) PDF: Sandy, AFS, FSP700, serial 2067628 -> Sandy Loose Attachments row 406: status 'On Hand', part 'FSP700', serial '2067628', qty '1.0', branch 'Sandy'
- #160 (p4) PDF: Sandy, AFS, PD10, serial 2252788 -> Sandy Loose Attachments row 400: status '', part 'PD10', serial '2252788', qty '1.0', branch 'Sandy'
- #161 (p4) PDF: Sandy, AFS, PD10, serial 2252787 -> Sandy Loose Attachments row 401: status 'On Hand', part 'PD10', serial '2252787', qty '1.0', branch 'Sandy'
- #162 (p4) PDF: Sandy, AFS, RB1660, serial 2295553 -> Sandy Loose Attachments row 415: status 'On Hand', part 'RB1660', serial '2295553', qty '1.0', branch 'Sandy'
- #167 (p4) PDF: Sandy, AFS, ST01-2, serial 31778 -> Sandy Loose Attachments row 5: status 'On Hand', part 'ST01-2', serial '31778', qty '1.0', branch 'Sandy'
- #168 (p4) PDF: Sandy, AFS, ST01-2, serial 31777 -> Sandy Loose Attachments row 4: status 'On Hand', part 'ST01-2', serial '31777', qty '1.0', branch 'Sandy'
- #171 (p4) PDF: Sandy, AFS, K7252, serial K7252-107 -> Sandy Loose Attachments row 243: status 'On Hand', part 'K7252', serial 'K7252-107', qty '1.0', branch 'Sandy'
- #172 (p4) PDF: Sandy, AFS, K7252, serial K7252-106 -> Sandy Loose Attachments row 242: status 'On Hand', part 'K7252', serial 'K7252-106', qty '1.0', branch 'Sandy'
- #173 (p4) PDF: Sandy, AFS, K7252, serial K7252-105 -> Sandy Loose Attachments row 241: status 'On Hand', part 'K7252', serial 'K7252-105', qty '1.0', branch 'Sandy'
- #175 (p4) PDF: Sandy, AFS, K7252, serial K7252-103 -> Sandy Loose Attachments row 240: status 'On Hand', part 'K7252', serial 'K7252-103', qty '1.0', branch 'Sandy'
- #177 (p4) PDF: Sandy, AFS, FSP500, serial 2446969 -> Sandy Loose Attachments row 407: status '', part 'FSP500', serial '2446969', qty '1.0', branch 'Sandy'
- #178 (p4) PDF: Sandy, AFS, RB1672, serial 2338112 -> St. George Loose Attachments row 205: status 'On Hand', part 'RB1672', serial '2338112', qty '', branch 'St. George', customer 'Trans from Sandy 6/3/2026'
- #179 (p4) PDF: Sandy, AFS, PFL2042, serial 2451099 -> Sandy Loose Attachments row 467: status 'On Hand', part 'PFL2042', serial '2451099', qty '1.0', branch 'Sandy'
- #183 (p4) PDF: Sandy, AFS, ST01-2, serial 31570 -> Sandy Loose Attachments row 7: status 'On Hand', part 'ST01-2', serial '31570', qty '1.0', branch 'Sandy'
- #185 (p4) PDF: Sandy, AFS, ST01-2, serial 31901 -> Sandy Loose Attachments row 6: status 'On Hand', part 'ST01-2', serial '31901', qty '1.0', branch 'Sandy'
- #187 (p4) PDF: Sandy, AFS, FSP500, serial 2447024 -> Sandy Loose Attachments row 410: status 'On Hand', part 'FSP500', serial '2447024', qty '1.0', branch 'Sandy'
- #188 (p4) PDF: Sandy, AFS, FSP500, serial 2447023 -> Sandy Loose Attachments row 409: status 'On Hand', part 'FSP500', serial '2447023', qty '1.0', branch 'Sandy'
- #189 (p4) PDF: Sandy, AFS, FSP500, serial 2447022 -> Sandy Loose Attachments row 408: status 'On Hand', part 'FSP500', serial '2447022', qty '1.0', branch 'Sandy'
- #191 (p4) PDF: Sandy, AFS, BB1254, serial 2505379 -> St. George Loose Attachments row 180: status 'On Hand', part 'BB1254', serial '2505379', qty '', branch 'St. George'
- #193 (p5) PDF: Sandy, AFS, BS30, serial 2435086 -> Sandy Loose Attachments row 378: status 'On Hand', part 'BS30', serial '2435086', qty '1.0', branch 'Sandy'
- #199 (p5) PDF: Springville, AFS, BS20, serial 2479384 -> St. George Loose Attachments row 168: status 'Unclear - Date in Status Column', part 'BS20', serial '2479384', qty '', branch 'St. George'
- #200 (p5) PDF: Sandy, AFS, BB1248, serial 2378412 -> Sandy Loose Attachments row 514: status 'On Hand', part 'BB1248', serial '2378412', qty '1.0', branch 'Sandy'
- #202 (p5) PDF: Sandy, AFS, RB0560, serial 2450045 -> St. George Loose Attachments row 189: status 'On Hand', part 'RB0560', serial '2450045', qty '', branch 'St. George'
- #205 (p5) PDF: Sandy, AFS, RB0560, serial 2457324 -> St. George Loose Attachments row 192: status 'On Hand', part 'RB0560', serial '2457324', qty '', branch 'St. George', customer 'Trans from Sandy 6/3/2026'
- #217 (p5) PDF: Sandy, AFS, PFL1242, serial 2449974 -> St. George Loose Attachments row 260: status 'On Hand', part 'PFL1242', serial '2449974', qty '', branch 'St. George'
- #218 (p5) PDF: Sandy, AFS, PFL1242, serial 2449973 -> St. George Loose Attachments row 259: status 'On Hand', part 'PFL1242', serial '2449973', qty '', branch 'St. George'
- #219 (p5) PDF: Sandy, AFS, PFL1242, serial 2449972 -> St. George Loose Attachments row 256: status 'On Hand', part 'PFL1242', serial '2449972', qty '', branch 'St. George'
- #222 (p5) PDF: Sandy, AFS, WB10, serial 2103667 -> Sandy Loose Attachments row 756: status 'On Hand', part 'WB10', serial '2103667', qty '1.0', branch 'Sandy'
- #223 (p5) PDF: Sandy, AFS, WB10, serial 2103666 -> Sandy Loose Attachments row 757: status 'On Hand', part 'WB10', serial '2103666', qty '1.0', branch 'Sandy'
- #227 (p5) PDF: Sandy, AFS, RB1672, serial 2475033 -> Sandy Loose Attachments row 421: status 'On Hand', part 'RB0560', serial '2475033', qty '1.0', branch 'Sandy'
- #233 (p5) PDF: Sandy, AFS, 85219, serial 85219 -> Sandy Loose Attachments row 774: status 'On Hand', part '85219', serial '', qty '1.0', branch 'Sandy'
- #236 (p5) PDF: Sandy, AFS, QH16, serial 2019140 -> Sandy Loose Attachments row 399: status 'On Hand', part 'QH16', serial '2019140', qty '1.0', branch 'Sandy'
- #237 (p5) PDF: Sandy, AFS, QH16, serial 2019141 -> Sandy Loose Attachments row 398: status 'On Hand', part 'QH16', serial '2019141', qty '1.0', branch 'Sandy'
- #238 (p5) PDF: Sandy, AFS, QH16, serial 2019142 -> Sandy Loose Attachments row 397: status '', part 'QH16', serial '2019142', qty '1.0', branch 'Sandy'
- #261 (p6) PDF: Sandy, AFS, QH05, serial 2363989 -> St. George Loose Attachments row 173: status 'On Hand', part 'QH05', serial '2363989', qty '', branch 'St. George', customer 'transferred from sandy'
- #262 (p6) PDF: Sandy, AFS, QH05, serial 2363996 -> Sandy Loose Attachments row 391: status 'On Hand', part 'QH05', serial '2363996', qty '1.0', branch 'Sandy'
- #263 (p6) PDF: Sandy, AFS, QH05, serial 2364000 -> Sandy Loose Attachments row 395: status 'On Hand', part 'QH05', serial '2364000', qty '1.0', branch 'Sandy'
- #264 (p6) PDF: Sandy, AFS, QH05, serial 2363998 -> Sandy Loose Attachments row 393: status 'On Hand', part 'QH05', serial '2363998', qty '1.0', branch 'Sandy'
- #265 (p6) PDF: Sandy, AFS, QH05, serial 2363997 -> Sandy Loose Attachments row 392: status 'On Hand', part 'QH05', serial '2363997', qty '1.0', branch 'Sandy'
- #266 (p6) PDF: Sandy, AFS, QH05, serial 2363999 -> Sandy Loose Attachments row 394: status 'On Hand', part 'QH05', serial '2363999', qty '1.0', branch 'Sandy'
- #267 (p6) PDF: Sandy, AFS, QH05, serial 2363995 -> Sandy Loose Attachments row 390: status 'On Hand', part 'QH05', serial '2363995', qty '1.0', branch 'Sandy'
- #268 (p6) PDF: Sandy, AFS, QH05, serial 2363991 -> St. George Loose Attachments row 171: status 'On Hand', part 'QH05', serial '2363991', qty '', branch 'St. George', customer 'BX Quick Hitch'
- #269 (p6) PDF: Sandy, AFS, QH05, serial 2363992 -> St. George Loose Attachments row 172: status 'On Hand', part 'QH05', serial '2363992', qty '', branch 'St. George', customer 'BX Quick Hitch'

## Loose Attachments tab and Sold Sheet (7)

- #35 (p1) PDF: Sandy, AFS, 77765, serial 2.50717E+16, stock 77765 -> Sandy Loose Attachments row 769: status 'On Hand', part '77765', serial '', qty '1.0', branch 'Sandy' ;; Sold Sheet row 499: RTVX2C-SKLH-1 | A5KC2HDBTSG018552 | Sandy | Overflow | JORDAN SCHOOL DIS. | SP-225: 251202302515, 77765 ;; Sold Sheet row 500: RTVX2C-SKLH-1 | A5KC2HDBHSG018496 | Sandy | Overflow | JORDAN SCHOOL DIS.  | SP-225: 251202302575, 77765 ;; Sold Sheet row 1444: RTVX2C-SKLH-1 | A5KC2HDBKSG018201 | Sandy | Overflow | Primary Children's Medical Center | SP225: 251202302588, V5003, 77765 ;; Sold Sheet row 1537: RTVX2C-SKLH-1 | A5KC2HDBCSG018380 | Sandy | Overflow | JORDAN SCHOOL DIS. | 77765 SnowEx Blade, 
- #90 (p2) PDF: Sandy, AFS, APHD80LC, serial 2381036 -> Sandy Loose Attachments row 431: status 'On Hand', part 'AP-HD80LC', serial '2381036', qty '1.0', branch 'Sandy' ;; Sold Sheet row 1846: SVL97-3 | KBCZ065CVS1D11616 | Sandy | Overflow | AUSTIN | LANNY SMITH | AP-HD80LC-2381036
- #103 (p3) PDF: Sandy, AFS, PFL6448, serial 2095072 -> Sandy Loose Attachments row 463: status 'On Hand', part 'PFL6448', serial '2095072', qty '1.0', branch 'Sandy' ;; Sold Sheet row 775: 2095072.0 | 1.0 | SOLD AGRIPOWER SOLAR, LLC
- #121 (p3) PDF: Sandy, AFS, LR1672, serial 2455307 -> Sandy Loose Attachments row 675: status 'On Hand', part 'LR1672', serial '2455307', qty '1.0', branch 'Sandy' ;; Sold Sheet row 908: LR1672 | 2455307.0 | WAYFIND RANCH
- #180 (p4) PDF: Sandy, AFS, PFL2042, serial 2451100 -> Sandy Loose Attachments row 466: status 'On Hand', part 'PFL2042', serial '2451100', qty '1.0', branch 'Sandy' ;; Sold Sheet row 1975: LX2620HSD | KBUBFAHRCS1M19051 | Sandy | Front Lot | VICTOR | JERRY HANSON - 17550 | Sold Not delivered | LA535 -E4142, BB1248-2394518, PFL2042-2451100
- #186 (p4) PDF: Sandy, AFS, ST01-2, serial 31900, stock 31900-STG -> Sold Sheet row 1639: KUBOTA | SCL1000 | 10020.0 | 2021.0 | 31900.0 | 31900.0 | SOLD - VICTOR ;; Sold Sheet row 1639: KUBOTA | SCL1000 | 10020.0 | 2021.0 | 31900.0 | 31900.0 | SOLD - VICTOR ;; St. George Loose Attachments row 4: status 'On Hand', part 'ST01-2', serial 'ST01-2-31900', qty '', branch 'St. George'
- #203 (p5) PDF: Sandy, Sales Order, AP-CPF1236, serial 1220971K -> Sold Sheet row 2097: CPFL 1236 | PALLETT FORKS  | 2026-10-28 00:00:00 | 30641.0 | CHRIS  | COMPLETE POOLS  | 1220971K | TRANSFERED FROM SANDY TO STG 10-29-26 ;; St. George Loose Attachments row 158: status 'On Hand', part 'AP-CPF-1236', serial '1220971K', qty '1.0', branch 'St. George', customer 'Transfer to STG for SO- 30641 Complete pools - TL 10-28-26'

## Used Equipment tab only (3)

- #7 (p1) PDF: Springville, AFS, SVL75-2HC, serial KBCZ052CEN1H70184, stock 70184 -> Used Equipment row 3 (col I attachments): status 'SVL75-2HC', model '70184.0', serial '37000.0', branch '35500.0'
- #8 (p1) PDF: St George, AFS, S770, serial AT5A12751, stock 12751 -> Used Equipment row 4 (col I attachments): status 'S770', model '12751.0', serial '34000.0', branch '32100.0'
- #12 (p1) PDF: Sandy, AFS, L3302 HST, serial KBULMAHRAPJKC7810, stock C7810 -> Used Equipment row 5 (col I attachments): status 'L3302HST', model 'C7810', serial '24500.0', branch '22400.0'

## Sold Sheet only (21)

- #1 (p1) PDF: Sandy, AFS, SSV75PHRC, serial KBCZ141CVSGJ44336, stock 44336A -> Sold Sheet row 2126: SSV75PHRC | KBCZ141CVSGJ44336 | Springville | NORTH LOT | SEAVER | DEALER TRANSFER
- #2 (p1) PDF: Sandy, Sales Order, KX040-4R1A, serial KBCDZ15CHR3G55016, stock 55016 -> Sold Sheet row 1663: KX040-4R1A | KBCDZ15CHR3G55016 | Springville | NORTH LOT | LMS | SHIPPED | Key in bag
- #3 (p1) PDF: Springville, AFS, SSV75HRC, serial KBCZ141CHPJK33693, stock 33693 -> Sold Sheet row 2127: SSV75HRC | KBCZ141CHPJK33693 | Springville | NORTH LOT | SEAVER | DEALER TRANSFER | Key in bag
- #9 (p1) PDF: St George, Sales Order, U27-4R1, serial KBCGH12CKPZA44408, stock 44408 -> Sold Sheet row 1065: KBCGH12CKPZA44408 | Springville | Dealer transfer | K7130 | Key in bag | Dealer transfer to Las Vegas
- #29 (p1) PDF: Sandy, AFS, RCK72R-F36, serial 14474 -> Sold Sheet row 1949: Rck72r-F36 | mower deck: 14474 | 1.0 | John M.
- #41 (p1) PDF: Sandy, AFS, V5291, serial 22210711 -> Sold Sheet row 1820: RTVX2-SKLH-1 | 18555.0 | Sandy | Overflow | SKIP | Salt Lake City Corp  SLC-16804 | Delivered | V5289- 22503079, V5291- 22210711
- #59 (p2) PDF: Sandy, AFS, K7921, serial K7921-202694 -> Sold Sheet row 1858: K7921 | K7921-202694 | 1.0 | RANDY | CEDAR RIDGE HOMES
- #65 (p2) PDF: Sandy, AFS, 300168, serial 1176016 -> Sold Sheet row 590: 901121.0 | 8' Snowpush Utility SN:1176016 | Sold to Haven Landscape - Rus ;; Sold Sheet row 2179: ERSKIN | SN# 1176016 | Springville | TENT | Sold | SNOW BOX - Fits SSV65 / SSV75 / SVL65 / SVL75 / SVL97
- #67 (p2) PDF: Sandy, AFS, RTR1242, serial 2266870 -> Sold Sheet row 1707: RTR1242 | 2266870.0 | 1.0 | DAVE | DARRYL GREEN | SOLD
- #70 (p2) PDF: Sandy, AFS, AP-HD80HC, serial AP-HD80HC-1002 -> Sold Sheet row 495: SVL97-3HCC | KBCZ065CHS1E12935 | Sandy | Front Lot | BRAD REYNOLDS (SOLD) | Sold Not delivered | DCU6770-4677200066, AP-HD80HC-1002 | AP-HD80HC- 2258783
- #91 (p2) PDF: Sandy, Sales Order, AP-HD84LC, serial 1140456K -> Sold Sheet row 2051: AP-HD84LC | 1140456K | 1.0 | Dave | Dry Creek Structures
- #92 (p2) PDF: Sandy, Sales Order, AP-HD84LC, serial 1140457K -> Sold Sheet row 2050: AP-HD84LC | 1140457K | 1.0 | Dave | Dry Creek Structures
- #93 (p2) PDF: Sandy, Sales Order, AP-HD80LC, serial 2397935 -> Sold Sheet row 2123: SVL97-2 | KBCZ064CJR1C84278 | Springville | NORTH LOT | Rental UNit - Tj  | DCU6700, S6780, AP-HD80LC (2397935) | Key in bag
- #105 (p3) PDF: Sandy, AFS, K7426, serial K7426-2001 -> Sold Sheet row 1351: True | True | KX080-5R3A | KBCDZ85CJS3G12819 | overflow  | RANDY | SCOTT PERKES - (SOLD) | Sold Not delivered | DCU6770-4677185879 , K7426-2001, K7405-2000
- #113 (p3) PDF: Sandy, Sales Order, APHD74LC, serial 2380393 -> Sold Sheet row 2173: SVL75-3HWCC | KBCZ053CLT1G58137 | Sandy | Overflow | PINE MOUNTAIN DIRT WORKS | Sold | S6763, DCU6770-866226066342837 , AP-HD74LC-2380393
- #114 (p3) PDF: Sandy, AFS, AP-HD74LC, serial 2442229 -> Sold Sheet row 1506: False | 2.0 | SVL75-3HFCC | KBCZ053CLS1G44088 | SOLD | DAVE | HOMETOWN EXCAVATION  | ap-hd74lc 2442229
- #115 (p3) PDF: Sandy, AFS, AP-HD74LC, serial 2458542 -> Sold Sheet row 2135: SVL75-3HWCC | KBCZ053CLS1G43944 | Springville | NORTH LOT | JORDAN | PCL UTAH | Final Signature | DCU6770-4677186340 AP-HD74LC (2458542)
- #116 (p3) PDF: Sandy, Sales Order, AP-HD68LC, serial 2460094 -> Sold Sheet row 2004: SSV65PHRC | KBCZ131CJTGB28794 | Springville | ALLEY | KENNY | LMS Landscaping (RTO) | sold Not Delivered | AP-HD68LC - 2460094
- #125 (p3) PDF: Sandy, AFS, K7968, serial K7968-1001 -> Sold Sheet row 653: K7968 | K7968-1001 | Committed in Inventory
- #156 (p4) PDF: Sandy, AFS, HK01-3, serial 32071 -> Sold Sheet row 1574: True | True | U17-5 | KBCAZ26CLS3K11370 | Front Lot | DAVID | FRDM | DCU6770-866226062964196 , K7966-2008, HK01-3-32071
- #182 (p4) PDF: Sandy, AFS, K7872A, serial 2520926 -> Sold Sheet row 1922: K7976-2520926 | 1.0 | Dave | Jasper plumbing

## Serial not found on any live tab (147)

#20 AP-SBL2574 1159657K, #30 10615 811440, #31 V5005 V5005-1925115-3, #32 V5005 V5005-1925115-2, #33 77765 2.50722E+11, #36 V5004 V5004-192586, #39 901611 1174643, #43 K7545 K7545A-1001, #44 K7545 K7545-104, #45 K7545 K7545-103, #46 K7545 K7545-102, #47 K7545 K7545-101, #48 K7262 K7262-110, #49 K7262 K7262-109, #50 K7262 K7262-108, #51 K7262 K7262-107, #52 K7262 K7262-106, #53 K7262 K7262-105, #54 K7262 K7262-104, #55 K7262 K7262-103, #58 K7902 K7902-102, #60 K7937B K7937B-14413, #61 V5232A V5232-12, #64 AP-HD74LT AP-HD74LT-1002, #68 K7428 K7428-102, #69 K7428 K7428-101, #71 77860 2.60505E+11, #72 77860 2.60505E+11, #73 77860 2.50605E+11, #74 77860 2.50605E+11, #76 77765 2.50806E+11, #82 S6606 S6606-1002, #83 RCR1272 2224368, #87 ALR6802 ALR6802-1001, #95 AMXR6897 AMXR6897-1001, #96 AP-HD80LLT 2260084, #97 SP-225-1 2.60203E+11, #100 K6164 K6164-1000, #106 K7255 K7255-102, #107 K7255 K7255-101, #108 RCR1248 2379124, #109 K7875 K7875A-5026, #111 (blank) TL1810-101, #117 K7875A K7875A-6008, #118 K7919 K7919-14413, #119 108015-25 205249, #120 K7254 K7254-112, #122 L2296 L2296-101, #123 K7874 K7874A-17482, #124 K7874 K7874-2002, #126 L3951 L3951-1001, #127 K7917 K7917-22621, #128 K7254 K7254-111, #129 K7254 K7254-110, #130 K7254 K7254-109, #131 K7254 K7254-108, #132 K7254 K7254-107, #133 K7254 K7254-106, #134 K7254 K7254-105, #136 K7872A K7872A-17482, #137 K7873A K7873A-1002, #138 K7979 K7979-1003, #139 SBX-6 2204-08325, #140 PD10 2094536, #144 AP-PFL4648 1190643K, #147 K7252 K7252-1002, #148 K7253 K7253-102, #149 K7253 K7253-101, #154 K7915 K7915-14413, #155 K7976 K7976-202688, #157 V5289 V5289-12, #158 FCM-59 B3709, #159 FCM-59 B3883, #163 V5289 V5289-11, #164 V5289 V5289-10, #165 V5289 V5289-09, #166 SP-225 2.51202E+11, #169 K7252 K7252-1001, #170 K7252 K7252-108, #174 K7252 K7252-104, #176 TL2381 TL2381-101, #181 MX2132 MX2132-101, #184 SP-225-1 260129306008-1, #190 E1134 E1134-2026124, #192 ALR8708A ALR8708A-1001, #194 L3951 L3951-01, #195 E1134 E1134-1001, #196 AP-CL142LC AP-CL142LC-2026243, #197 AP-CL142LC AP-CL142LC-2026242, #198 AP-CL142LC AP-CL142LC-2026241, #201 AMXR6896 AMXR6896-1001, #204 BT1952A BT1952-1001, #206 AP-CL136LC APCL136LC-1009, #207 AP-CL136LC AP-CL136LC-2009, #208 AP-CL136LC AP-CL136LC-2026246, #209 AP-CL136LC AP-CL136LC-2026245, #210 AP-CL136LC AP-CL136LC-2026244, #211 AP-CL136LC AP-CL136LC-2026243, #212 AP-CL136LC AP-CL136LC-2026242, #213 L2248 L2248-3, #214 TL1800 TL1811-2026129, #215 K7130 K7130-110, #216 L2236 L2236-101, #220 B2372 B2372-007, #221 E1133 E1133-05, #224 RB0560 2450046, #225 M9129 M9129-101, #226 V5272 V5272-05, #228 BT1951 BH1951A-1001, #229 BX2448 BX2448-1001, #230 FH2510 FH2510-192585, #231 BT2416 BT2416-101, #232 F5311 F5311-1925105, #234 S6651 S6651-01, #235 K7759 K7759-101, #239 BR510 BR510-1002, #240 BR510 BR510-1001, #241 V5272 V5272-113, #242 V5272 V5272-112, #243 V5272 V5272-111, #244 V5272 V5272-110, #245 M1808 M1808-2026136, #246 V5233A V5233-08, #247 V5233A V5233-07, #248 V5233A V5233-09, #249 10615 10901, #250 K6748 K6748-1925877, #251 K6748 K6748-1925876, #252 K6748 K6748-1925875, #253 BX6315 BX6315-1001, #254 K9784 K9784-102, #255 K9784 K9784-101, #256 M6909 M6909-1002, #257 M6909 M6909-1001, #258 TL1748 TL1748-E7450, #259 B7345 B7345-1925104, #260 TL1748 TL1748-E7451, #270 BX2506 BX2506-1002, #271 L2130 L2130-2026124, #272 B2373 B2373-1000, #273 123070 173363, #274 (blank) 60267-5, #275 (blank) 60267-4, #276 (blank) 60267-3, #277 (blank) 60267-2, #278 (blank) 60267-1, #279 L8067A L8067A-1001
