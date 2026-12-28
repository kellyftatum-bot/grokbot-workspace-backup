import json
EQ=['Sandy Equipment','Springville Equipment','St. George Equipment']
LO=['Sandy Loose Attachments','Springville Loose Attachments','St. George Loose Attachments']
def q(t): return "'%s'!"%t
def choose(eqcol,locol):
    parts=[f"{q(t)}${eqcol}$1:${eqcol}" for t in EQ]+[f"{q(t)}${locol}$1:${locol}" for t in LO]
    return "CHOOSE(i,"+",".join(parts)+")"
tabs='{"Sandy Equipment";"Springville Equipment";"St. George Equipment";"Sandy Loose Attachments";"Springville Loose Attachments";"St. George Loose Attachments"}'
rowless=["Unlabeled column in source","Out Date column","Notes in Salesman / Customer columns","Year assumed for inventory headers","Inventory header dated after today","Empty rows not carried over","Serial kept in Customer column","Header was a number","Inventory columns were dates","Dates in Sale Status column","Description and serial in mixed positions"]
rl="OR("+",".join(f'B2="{x}"' for x in rowless)+")"
J=f'=IF(A2="","",IFERROR(MATCH(C2,{tabs},0),""))'
K=("=IF(OR(J2=\"\",A2=\"\","+rl+"),\"\",LET(i,J2,ser,UPPER(TRIM(G2&\"\")),src,TRIM(D2&\"\"),"
 "serR,"+choose('D','H')+",srcR,"+choose('T','R')+","
 "IF(ser<>\"\",IFERROR(MATCH(TRUE,ARRAYFORMULA(UPPER(TRIM(serR&\"\"))=ser),0),\"\"),IF(src<>\"\",IFERROR(MATCH(TRUE,ARRAYFORMULA(TRIM(srcR&\"\")=src),0),\"\"),\"\"))))")
def att(name,eqcol,locol):
    return f'=IF(K2="","",LET(i,J2,INDEX({choose(eqcol,locol)},K2)&""))'
L=att('Branch','E','C'); M=att('Model','C','F'); N=att('Loc','F','D'); O=att('Status','B','K')
gids={'Sandy Equipment':1548844889,'Sandy Loose Attachments':1681200671,'Springville Equipment':91588162,'Springville Loose Attachments':507786772,'St. George Equipment':1610182319,'St. George Loose Attachments':1492498688}
gidchoose="CHOOSE(J2,"+",".join(str(gids[t]) for t in EQ+LO)+")"
Q=f'=IF(K2="","","#gid="&{gidchoose}&"&range=A"&K2)'
json.dump({'J':J,'K':K,'L':L,'M':M,'N':N,'O':O,'Q':Q},open('cols.json','w'))
print(K)
