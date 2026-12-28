EQ=[("Sandy Equipment"),("Springville Equipment"),("St. George Equipment")]
LO=[("Sandy Loose Attachments"),("Springville Loose Attachments"),("St. George Loose Attachments")]
def R(t,c): return f"'{t}'!${c}$1:${c}"
# K formula
K=("=IF(OR(J2=\"\",A2=\"\",B2=\"Unlabeled column in source\",B2=\"Out Date column\",B2=\"Notes in Salesman / Customer columns\",B2=\"Year assumed for inventory headers\",B2=\"Inventory header dated after today\",B2=\"Empty rows not carried over\",B2=\"Serial kept in Customer column\",B2=\"Header was a number\",B2=\"Inventory columns were dates\",B2=\"Dates in Sale Status column\",B2=\"Description and serial in mixed positions\"),\"\","
"LET(i,J2,ser,UPPER(TRIM(G2&\"\")),src,TRIM(D2&\"\"),"
"serR,CHOOSE(i,"+",".join([R(t,'D') for t in EQ]+[R(t,'H') for t in LO])+"),"
"srcR,CHOOSE(i,"+",".join([R(t,'T') for t in EQ]+[R(t,'R') for t in LO])+"),"
"sA,ARRAYFORMULA(UPPER(TRIM(serR&\"\"))=ser),"
"rA,ARRAYFORMULA(TRIM(srcR&\"\")=src),"
"both,IF(OR(ser=\"\",src=\"\"),\"\",IFERROR(MATCH(TRUE,ARRAYFORMULA(sA*rA=1),0),\"\")),"
"only,IF(ser=\"\",\"\",IFERROR(MATCH(TRUE,sA,0),\"\")),"
"fb,IF(src=\"\",\"\",IFERROR(MATCH(TRUE,rA,0),\"\")),"
"fbOk,IF(fb=\"\",FALSE,LET(c,UPPER(TRIM(INDEX(serR,fb)&\"\")),AND(c<>\"\",ISNUMBER(SEARCH(c,ser))))),"
"IF(ser=\"\",fb,IF(both<>\"\",both,IF(only<>\"\",only,IF(fbOk,fb,\"\"))))))")
open('K.txt','w').write(K)

norm='REGEXREPLACE(UPPER({0}&""),"[^A-Z0-9]","")'
def eqf(t):
    D,E,F,C,B=[R(t,c) for c in 'DEFCB']
    return (f'IFERROR(TEXTJOIN("; ",TRUE,FILTER(ARRAYFORMULA("{t} row "&ROW({D})&" ("&{E}&", "&IF({F}&""="","no location",{F})&", "&{C}&", "&{B}&")"),ARRAYFORMULA(UPPER(TRIM({D}&""))=UPPER(s)))),"")')
eqList='eqList,LAMBDA(s,IF(s="","",TEXTJOIN("; ",TRUE,'+",".join(eqf(t) for t in EQ)+'))),'
eqCnt='eqCnt,LAMBDA(s,IF(s="",0,'+"+".join(f'SUMPRODUCT(--(UPPER(TRIM({R(t,"D")}&""))=UPPER(s)))' for t in EQ)+')),'
def lof(t):
    H,C,D,F,K=[R(t,c) for c in 'DFGBK']
    n=norm.format(H)
    cond=f'ARRAYFORMULA(({n}<>"")*((({n}=key)+(LEN({n})>=5)*(LEN(key)>=5)*((RIGHT({n},LEN(key))=key)+(LEFT({n},LEN(key))=key)+(RIGHT(key,LEN({n}))={n})+(LEFT(key,LEN({n}))={n})))>0))=1'
    return (f'IFERROR(TEXTJOIN("; ",TRUE,FILTER(ARRAYFORMULA("{t} row "&ROW({H})&" ("&{C}&", "&{F}&", "&{H}&", "&{K}&")"),{cond})),"")')
loList='loList,LAMBDA(key,IF(key="","",TEXTJOIN("; ",TRUE,'+",".join(lof(t) for t in LO)+'))),'
SOLD="'Sold Sheet '!$A$1:$AH$2506"
sold=(f'soldFlags,LAMBDA(key,eqMode,LET(m,ARRAYFORMULA({norm.format(SOLD)}),'
      f'hit,ARRAYFORMULA(IF(N(eqMode)*(m=key)+(1-N(eqMode))*ISNUMBER(SEARCH(key,m))>0,1,0)),'
      f'MMULT(hit,SEQUENCE(COLUMNS(m),1,1,0))>0)),'
      f'soldRows,LAMBDA(key,eqMode,IFERROR(TEXTJOIN(", ",TRUE,FILTER(SEQUENCE(2506),soldFlags(key,eqMode))),"")),'
      f'soldText,LAMBDA(key,eqMode,IFERROR(LET(r,INDEX(FILTER(SEQUENCE(2506),soldFlags(key,eqMode)),1),v,INDEX(\'Sold Sheet \'!$A$1:$J$2506,r,0),LEFT(TEXTJOIN(" | ",TRUE,FILTER(v,NOT(ISLOGICAL(v)))),200)),"")),')
qty="IFERROR(INDEX(CHOOSE(i-3,"+",".join(R(t,'E') for t in LO)+"),K2)&\"\",\"\")"
P=("=IF(A2=\"\",\"\",IFERROR(LET(i,J2,issue,B2,ser,TRIM(G2&\"\"),det,H2&\"\","
 + eqList+eqCnt+loList+sold +
 'IFS('
 'AND(issue="Same serial at two stores",K2<>""),"Listed "&eqCnt(ser)&" times: "&eqList(ser),'
 'AND(issue="Unit listed on another store\'s tab",K2<>""),"Row is on the "&C2&" tab but Branch says "&L2&" (Location \'"&N2&"\')",'
 'AND(issue="Possible duplicate serial (one character different)",K2<>""),LET(a,IFERROR(REGEXEXTRACT(det,"character:\\s*([A-Z0-9]+)"),""),b,IFERROR(REGEXEXTRACT(det," vs ([A-Z0-9]+)"),""),IF(OR(a="",b=""),det,"Serials differ by one character: "&a&" ["&IF(eqList(a)="","no longer listed",eqList(a))&"] vs "&b&" ["&IF(eqList(b)="","no longer listed",eqList(b))&"] - possibly the same unit")),'
 'AND(issue="Unit also on Sold Sheet",K2<>"",ser<>""),LET(k,UPPER(REGEXREPLACE(ser,"[^A-Za-z0-9]","")),"Status here: "&O2&". Sold Sheet row(s) "&soldRows(k,TRUE)&": "&soldText(k,TRUE)),'
 'AND(issue="Attachment on Sold Sheet but listed on hand",K2<>"",ser<>""),LET(k,UPPER(REGEXREPLACE(ser,"[^A-Za-z0-9]","")),"Status here: "&O2&" (QTY "&'+qty+'&"). Sold Sheet row(s) "&soldRows(k,FALSE)&": "&soldText(k,FALSE)),'
 'AND(issue="Same attachment ID listed more than once",K2<>""),"Listed at: "&loList(UPPER(REGEXREPLACE(ser,"[^A-Za-z0-9]",""))),'
 'issue="Notes in Salesman / Customer columns",det&" (row numbers as of 2026-12-02)",'
 'TRUE,det)),H2&""))')
open('P.txt','w').write(P)
print(len(K),len(P))
