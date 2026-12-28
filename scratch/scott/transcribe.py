import csv
# (vendor, section, group label, part, description, screenshot values "SaOH,SaOO,SpOH,SpOO,SgOH,SgOO")
T = []
def G(vendor, section, label, rows):
    for r in rows:
        p, d, v = (r + ("",))[:3] if len(r) < 3 else r
        T.append((vendor, section, label, p, d, v))
WB, LP, KB = "WERK-BRAU", "LAND PRIDE", "KUBOTA"
G(WB, "", "MINI 05 CLASS / KX018-4 / U17VR1", [("K7967-WB",'9" HD BUCKET',"3"),("K7968-WB",'12" HD BUCKET',"12"),("K7969-WB",'16" HD BUCKET',"6"),("K7970-WB",'18" HD BUCKET',"14"),
  ("05MNDCG30-5290",'30" GRADING BUCKET',""),("WBR04-5290","FROST RIPPER",""),("K7966-WB","QUICK COUPLER","17,,6,,3,3"),("EZG-5290-5","2-TINE HYDRAULIC THUMB","")])
G(WB, "", "MINI 76 CLASS / U25ST4 / U27-4", [("K7975-WB",'9" HD BUCKET',",,,,1"),("K7976-WB",'12" HD BUCKET',"1"),("K7977-WB",'16" HD BUCKET',""),("K7978-WB",'18" HD BUCKET',"1"),("K7979-WB",'24" HD BUCKET',""),
  ("05MNDCG36-5291",'36" GRADING BUCKET',""),("76MDCG365291BN","76MDCG24 - BUCKETS","1"),("WBR05-5291","FROST RIPPER",""),("K7974-WB","QUICK COUPLER (U25)",""),("K7912-WB","2-TINE HYDRAULIC THUMB (U25)",""),
  ("K7130-WB","QUICK COUPLER (U27)","1"),("K7131-WB","2-TINE HYDRAULIC THUMB (U27)","")])
G(WB, "", "MINI 1 CLASS / KX033-4 / KX040-4 / KX71-3S4 / U35-4", [("K7872-WB",'12" HD BUCKET',"10"),("K7873-WB",'16" HD BUCKET',""),("K7874-WB",'18" HD BUCKET',"1"),("K7875-WB",'24" HD BUCKET',"41"),("K7876-WB",'30" HD BUCKET',"3"),
  ("K7983-WB",'36" HD BUCKET',""),("WBR05862315292A",'24" FROST RIPPER',"1"),("K7877-WB",'36" GRADING BUCKET',"10,,,,3"),("K7473-WB",'36" HYDRAULIC TILTING GRADING BUCKET',""),("K7454-WB",'39" HYDRAULIC TILTING GRADING BUCKET',""),
  ("K7547-WB","FROST RIPPER",""),("K7870-WB","QUICK COUPLER","15,10,4,,7,4"),("K7910B-WB","2-TINE HYDRAULIC THUMB (KX033/KX040/U35)","23,10,6,,7,2"),("K7902-WB","2-TINE HYDRAULIC THUMB (KX71)","")])
G(WB, "", "MINI 1 CLASS / U48-5", [("K7252-WB",'12" HD BUCKET',""),("K7253-WB",'18" HD BUCKET',""),("K7254-WB",'24" HD BUCKET',""),("K7255-WB",'30" HD BUCKET',""),("K7922-WB",'36" GRADING BUCKET',"3"),
  ("WTB1-36-5306",'36" HYDRAULIC TILTING GRADING BUCKET',""),("K7032-WB","FROST RIPPER",""),("K7915WB","QUICK COUPLER","21,,,,3"),("K7262-WB","2-TINE HYDRAULIC THUMB",",,2")])
G(WB, "", "MINI 15 CLASS / KX057-5 / U55-5", [("K7917-WB",'12" HD BUCKET',"14,,,,1"),("K7918-WB",'18" HD BUCKET',"3"),("K7918C-WB",'K7918C 18" QA TRENCHING BUCKET WITHOUT TEETH',"4"),("K7919-WB",'24" HD BUCKET',"27"),
  ("K7920-WB",'30" HD BUCKET',""),("K7921-WB",'36" HD BUCKET',"2"),("K7924-WB",'48" GRADING BUCKET',"1"),("WTB1-48-5306",'48" HYDRAULIC TILTING GRADING BUCKET',""),("K7932-WB","FROST RIPPER",""),
  ("K7915-WB","QUICK COUPLER",",,,7,,3"),("K7937-WB","HYDRAULIC THUMB","13,,1,,2"),("K7937B-WB","2-TINE HYDRAULIC THUMB","2,,,,,3")])
G(WB, "", "MINI 4 CLASS / KX080-4S2", [("K7426-WB",'18" HD BUCKET',"9"),("K7427-WB",'24" HD BUCKET',"2"),("K7428-WB",'30" HD BUCKET',""),("K7429-WB",'36" HD BUCKET',"15"),("K7441-WB",'48" GRADING BUCKET',"2"),
  ("K7442-WB",'54" GRADING BUCKET',""),("K7444-WB",'54" HYDRAULIC TILTING GRADING BUCKET',""),("K7466-WB","FROST RIPPER",""),("K7402-WB","QUICK COUPLER","8,5,2,,2,2"),("K7405B-WB","2-TINE HYDRAULIC THUMB","8,5,,,2,2")])
G(WB, "", "K008 / U10", [("K7768-WB",'12" Pin on Bucket',",,1"),("(blank row)","","")])
G(LP, "", "U27", [("K7150-08",'9" PO TRENCHING BUCKET'),("K7151-08",'12" PO TRENCHING BUCKET'),("K7152-08",'16" PO TRENCHING BUCKET'),("K7153-08",'18" PO TRENCHING BUCKET'),("K7154-08",'24" PO TRENCHING BUCKET')])
G(LP, "", "U48", [("K7252-08",'12" QA TRENCHING BUCKET'),("K7253-08",'18" QA TRENCHING BUCKET'),("K7254-08",'24" QA TRENCHING BUCKET'),("K7255-08",'30" QA TRENCHING BUCKET'),("K7256-08",'36" QA TRENCHING BUCKET'),
  ("K7263-08",'18" QA TRENCHING BUCKET NO TEETH'),("K7264-08",'24" QA TRENCHING BUCKET NO TEETH')])
G(LP, "", "KX080", [("K7426A-08",'18" QA TRENCHING BUCKET'),("K7427A-08",'24" QA TRENCHING BUCKET'),("K7428A-08",'30" QA TRENCHING BUCKET'),("K7429A-08",'36" QA TRENCHING BUCKET'),("K7441A-08",'48" QA GRADING BUCKET'),
  ("K7442A-08",'54" QA GRADING BUCKET'),("K7443A-08",'60" QA GRADING BUCKET'),("K7444A-08",'54" QA TILT GRADING BUCKET'),("K7454A-08",'39" QA TILT GRADING BUCKET')])
G(LP, "", "KX030 / KX033 / U35 / KX040", [("K7473A-08",'36" QA TILT GRADING BUCKET'),("K7872A-08",'12" QA TRENCHING BUCKET'),("K7873A-08",'16" QA TRENCHING BUCKET'),("K7874A-08",'18" QA TRENCHING BUCKET'),
  ("K7874AC-08",'18" QA TRENCHING BUCKET NO TEETH'),("K7875A-08",'24" QA TRENCHING BUCKET'),("K7875AC-08",'24" QA TRENCHING BUCKET NO TEETH'),("K7876A-08",'30" QA TRENCHING BUCKET'),("K7877B-08",'36" QA GRADING BUCKET')])
G(LP, "", "U55 / KX057", [("K7917A-08",'12" QA TRENCHING BUCKET'),("K7918A-08",'18" QA TRENCHING BUCKET'),("K7918AC-08",'18" QA TRENCHING BUCKET NO TEETH'),("K7919A-08",'24" QA TRENCHING BUCKET'),
  ("K7919AC-08",'24" QA TRENCHING BUCKET NO TEETH'),("K7920A-08",'30" QA TRENCHING BUCKET'),("K7921A-08",'36" QA TRENCHING BUCKET'),("K7922A-08",'36" QA GRADING BUCKET'),("K7924A-08",'48" QA GRADING BUCKET'),
  ("K7967A-08",'9" QA TRENCHING BUCKET'),("K7968A-08",'12" QA TRENCHING BUCKET'),("K7969A-08",'16" QA TRENCHING BUCKET'),("K7970A-08",'18" QA TRENCHING BUCKET')])
G(LP, "", "U27", [("K7975A-08",'9" QA TRENCHING BUCKET'),("K7976A-08",'12" QA TRENCHING BUCKET'),("K7977A-08",'16" QA TRENCHING BUCKET'),("K7978A-08",'18" QA TRENCHING BUCKET'),
  ("K7978AC-08",'18" QA TRENCHING BUCKET NO TEETH'),("K7979A-08",'24" QA TRENCHING BUCKET')])
EX = "EXCAVATORS"
G(KB, EX, "K008 / U10", [("K7759",'8" TB'),("K7760",'10" TB'),("K7768",'12" TB',",,2"),("K7769",'16" TB',",,1")])
G(KB, EX, "U17 / KX018", [("K7780",'12" Pin on Bucket',"1"),("K7785",'18" Pin on bucket'),("K7966A","COUPLER","1,,9,,4,3"),("K7911","THUMB",",3"),("K7967",'9" TB',"1,,1"),("K7968",'12" TB',",,9"),("K7969",'16" TB',"3,,4"),("K7970",'18" TB',"1,,2,,4")])
G(KB, EX, "U27", [("K7130","COUPLER","1,,1,,1"),("K7131","THUMB",",,1,,2"),("K7975",'9" TB'),("K7976",'12" TB',",,,,,1"),("K7977",'16" TB'),("K7978",'18" TB',"1"),("K7978AC",'18" GB'),("K7979",'24" TB')])
G(KB, EX, "KX71 / KX030 / KX033 / U35 / KX040", [("K7870A","COUPLER",",10,13,,4"),("K7910A","THUMB","3,,16"),("K7910B","THUMB",",10,,,5,2"),("K7872A",'12" TB',"18,,,,3"),("K7873A",'16" TB',"2,,,,1"),
  ("K7874A",'18" TB',",,1,,2"),("K7874C",'18" GB'),("K7875A",'24" GB (as written; probably TB)',"25,,2,,2"),("K7875C",'24" GB')])
G(KB, EX, "KX040", [("K7876",'30" TB',"2,,,,1"),("K7877B",'36" GB',"6,,,,3")])
G(KB, EX, "(label blank in screenshot; parts suggest U48)", [("K7262","THUMB",",,5"),("K7252",'12" TB',"6"),("K7253",'18" TB',",,2"),("K7263",'18" GB'),("K7254",'24" TB',"6,,2"),("K7264",'24" GB'),("K7255",'30" TB',"1"),
  ("K7256",'36" GB'),("K7474A",'36" BOCE'),("K7926",'36" CEM B',",,1")])
G(KB, EX, "QUICK ATTACH / U55 / KX057", [("K7915","COUPLER","6,,10,7,5,3"),("K7937B","THUMB","9,,10,,3,3"),("K7917",'12" TB',"1,,9"),("K7918",'18" TB',",,2"),("K7918C",'18" GB'),("K7919",'24" TB',"11,,11"),
  ("K7919C",'24" GB'),("K7920",'30" TB'),("K7921",'36" TB'),("K7922",'36" GB',"3"),("K7924",'48" GB')])
G(KB, EX, "PIN GRABBER / U55 / KX057", [("K6131","COUPLER","2,1,1"),("K6126","THUMB","1,1"),("K6152","COMP KIT"),("K6163H",'12" TB'),("K6164",'18" TB'),("K6164C",'18" GB'),("K6165H",'24" TB'),("K6165C",'24" GB'),
  ("K6166",'30" TB'),("K6167",'36" TB'),("K6134",'36" GB'),("K6136",'48" GB'),("K7878A",'48" BOCE')])
G(KB, EX, "QUICK ATTACH / KX080", [("K7402A","COUPLER","9,5,5,,2,2"),("K7405A","THUMB","7,,5"),("K7405B","(blank)",",5,,2,2,2"),("K7545A","THUMB KIT TLB",",,2"),("K7426A",'18" TB',"8,,3"),("K7427",'24" TB',"1"),
  ("K7428",'30" TB',"1"),("K7429",'36" TB',"14,,4,,1"),("K7441",'48" GB',",,,,1"),("K7442",'54" GB'),("K7443",'60" GB')])
G(KB, EX, "PIN GRABBER / KX080", [("K6141","COUPLER",",1"),("K6142","(blank)",",1"),("K6125","THUMB",",1"),("K7404","COMP KIT",",1"),("K7416",'18" TB'),("K7417",'24" TB'),("K7418",'30" TB'),("K7419",'36" TB'),
  ("K7436",'48" GB'),("K7451A",'48" BOCE'),("K7437",'54" GB'),("K7452A",'54" BOCE'),("K7438",'60" GB'),("K7453A",'60" BOCE')])
SK = "SKID / TRACK / WHEEL LOADER"
G(KB, SK, "SSV65 / SSV75 / SVL65 / SVL75 / SVL97 / SVL110", [("AP-HD68LC",'68" C',",,2,,5"),("AP-HD68LT",'68" T'),("AP-HD68LLC",'68" LLC'),("AP-HD68LLT",'68" LLT'),("AP-HD74LC",'74" C',",,7,,6"),("AP-HD74LT",'74" T',"2"),
  ("AP-HD74LLC",'74" LLC',",,1,,1"),("AP-HD74LLT",'74" LLT'),("AP-HD80LC",'80" C',"5,,3,,6"),("AP-HD80LT",'80" T',",,2"),("AP-HD80LLC",'80" LLC'),("AP-HD80LLT",'80" LLT'),("AP-HD80HC",'80" HC C',",,2"),("AP-HD80HT",'80" HC T')])
G(KB, SK, "SCL1000", [("AP-CL136LC",'36" C',",18,7,10,,6"),("AP-CL136LT",'36" T'),("AP-CL142LC",'42" C',"1,,1,,,3"),("AP-CL142LT",'42" T'),("AP-CL148HC",'48" HC',"3"),("AP-CL148HT",'48" HT'),
  ("AP-CL236LC","(blank)","2"),("AP-CPFL1242","(blank)",",,1"),("AP-CPF1242",'42" FORKS',"3")])
G(KB, SK, "PALLET FORKS", [("AP-PFL2042","(blank)","3,,,,2"),("AP-PFL1242","(blank)",",,,,4"),("AP-PFL3048","(blank)",",,,,3"),("AP-PFL6448","(blank)","6"),("AP-PFL4648",'48" FORKS',"23,,18,,20")])
G(KB, SK, "(label blank in screenshot)", [("AP-SC6072","(blank)",",,,,1"),("AP-SRB1574","(blank)",",,,,2")])
G(KB, SK, "R430", [("K9715","COUPLER"),("K9716","COUPLER"),("K9163A",'62" GP'),("K9723",'62" BOCE'),("K9164",'68" LM')])
G(KB, SK, "R430 BACKHOE", [("K7710A",'12" TB'),("K7711A",'16" TB'),("K7861A",'18" TB'),("K7713A",'24" TB')])
G(KB, SK, "R540", [("K7163","COUPLER"),("K7164","COUPLER",",3,,3,,4"),("K7172",'72" GP'),("K9724",'72" BOCE'),("K7173",'74" LM')])
G(KB, SK, "(label blank in screenshot; follows R540)", [("K7174",'74" GP'),("K7175",'74" LM',",3,,3,1,4"),("K7176",'74" BOCE',",3,,3,,4")])
cols = ["Sandy On Hand", "Sandy On Order", "Springville On Hand", "Springville On Order", "St. George On Hand", "St. George On Order"]
tot = [0]*6
with open("/workspace/inventory/scott_format_template.csv", "w", newline="") as fh:
    w = csv.writer(fh)
    w.writerow(["Template Row", "Vendor Band", "Section Header", "Machine Group Label", "Part Number", "Description"] + ["Screenshot " + c for c in cols] + ["Read Note"])
    for i, (v, sec, lab, p, d, vals) in enumerate(T, 1):
        vv = (vals.split(",") + [""]*6)[:6]
        for j, x in enumerate(vv):
            if x: tot[j] += int(x)
        note = "unclear in screenshot" if "(blank" in lab or "as written" in d else ""
        w.writerow([i, v, sec, lab, p, d] + vv + [note])
    w.writerow(["", "", "", "TOTAL (screenshot)", "", ""] + ["493", "96", "200", "35", "128", "56"] + ["totals as printed in the screenshot"])
print(len(T), "rows; summed values", tot, "vs printed [493, 96, 200, 35, 128, 56]")
